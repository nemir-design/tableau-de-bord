import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './config';
import { DispatchTicket, DispatchTicketStatus, AlertItem, DashboardStore } from '../types';

/**
 * Collections names used across both applications
 */
export const COLLECTIONS = {
  METRICS: 'dashboard_metrics',
  TICKETS: 'dispatch_tickets',
  ALERTS: 'alertes_salubrite',
  DIRECTIVES: 'directives_entreprises',
  COMMUNES: 'communes_status',
  ENTREPRISES: 'entreprises_status',
};

/**
 * Listen to real-time dispatch tickets from Firestore
 * Compatible with both structured tickets and raw incident reports from external apps
 */
export const subscribeToDispatchTickets = (
  onData: (tickets: DispatchTicket[]) => void,
  onError?: (error: Error) => void
) => {
  try {
    const mainColRef = collection(db, COLLECTIONS.TICKETS);
    const altColRef = collection(db, 'signalements');

    let mainTickets: DispatchTicket[] = [];
    let altTickets: DispatchTicket[] = [];

    const mergeAndNotify = () => {
      const mergedMap = new Map<string, DispatchTicket>();
      [...mainTickets, ...altTickets].forEach((t) => {
        mergedMap.set(t.id, t);
      });
      const combined = Array.from(mergedMap.values());
      combined.sort((a, b) => {
        if (a.status === 'nouveau' && b.status !== 'nouveau') return -1;
        if (b.status === 'nouveau' && a.status !== 'nouveau') return 1;
        return 0;
      });
      onData(combined);
    };

    const unsubMain = onSnapshot(
      mainColRef,
      (snapshot) => {
        const list: DispatchTicket[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as any;
          const communeVal = (['Ibanda', 'Kadutu', 'Bagira'].includes(data.commune) ? data.commune : 'Ibanda') as 'Ibanda' | 'Kadutu' | 'Bagira';
          const urgencyVal = (data.urgency === 'Critique' || data.severity === 'critique' ? 'Critique' : (data.urgency === 'Moyenne' || data.severity === 'faible' ? 'Moyenne' : 'Haute')) as 'Critique' | 'Haute' | 'Moyenne';
          
          list.push({
            id: docSnap.id,
            code: data.code || `TKT-${docSnap.id.slice(0, 5).toUpperCase()}`,
            source: data.source || 'Signalement Citoyen Mobile',
            contact: data.contact || data.citizenPhone || data.telephone || '+243 990 000 000',
            commune: communeVal,
            quartier: data.quartier || data.lieu || 'Bukavu Centre',
            locationDetails: data.locationDetails || data.adresse || data.quartier || 'Localisation non spécifiée',
            incidentType: data.incidentType || 'Dépôt sauvage d’ordures',
            description: data.description || data.detail || data.message || 'Signalement transmis depuis l’application terrain',
            estimatedVolume: data.estimatedVolume || '3 m³',
            urgency: urgencyVal,
            createdAt: data.createdAt || 'Aujourd’hui',
            status: (data.status as DispatchTicketStatus) || 'nouveau',
            beforePhoto: data.beforePhoto || data.photoUrl || data.image || data.photo || 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80',
            afterPhoto: data.afterPhoto || data.completionProofPhotoUrl,
            assignedCompany: data.assignedCompany || data.entreprise,
            officialDirective: data.officialDirective,
            deadline: data.deadline,
            assignedBy: data.assignedBy,
            assignedAt: data.assignedAt,
            directiveRefCode: data.directiveRefCode,
            aiTriage: data.aiTriage,
            proofAudit: data.proofAudit,
          });
        });
        mainTickets = list;
        mergeAndNotify();
      },
      (err) => {
        console.warn('Firestore tickets subscription warning:', err.message);
        if (onError) onError(err);
      }
    );

    const unsubAlt = onSnapshot(
      altColRef,
      (snapshot) => {
        const list: DispatchTicket[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data() as any;
          const communeVal = (['Ibanda', 'Kadutu', 'Bagira'].includes(data.commune) ? data.commune : 'Ibanda') as 'Ibanda' | 'Kadutu' | 'Bagira';
          
          list.push({
            id: `alt_${docSnap.id}`,
            code: data.code || `SIG-${docSnap.id.slice(0, 5).toUpperCase()}`,
            source: data.source || 'Application Citoyenne',
            contact: data.contact || data.telephone || '+243 990 000 000',
            commune: communeVal,
            quartier: data.quartier || data.lieu || 'Bukavu Centre',
            locationDetails: data.locationDetails || data.adresse || data.quartier || 'Signalement citoyen',
            incidentType: data.incidentType || 'Dépôt sauvage d’ordures',
            description: data.description || data.detail || data.message || 'Signalement terrain reçu via Firestore',
            estimatedVolume: data.estimatedVolume || '4 m³',
            urgency: 'Haute',
            createdAt: 'À l’instant',
            status: (data.status as DispatchTicketStatus) || 'nouveau',
            beforePhoto: data.beforePhoto || data.photoUrl || data.image || data.photo || 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80',
          });
        });
        altTickets = list;
        mergeAndNotify();
      },
      (err) => {
        // Alt collection might not exist yet
      }
    );

    return () => {
      unsubMain();
      unsubAlt();
    };
  } catch (err: any) {
    console.warn('Could not establish Firestore subscription:', err.message);
    return () => {};
  }
};

/**
 * Save or update a single dispatch ticket in Firestore
 */
export const saveDispatchTicketToFirestore = async (ticket: DispatchTicket) => {
  try {
    const ticketRef = doc(db, COLLECTIONS.TICKETS, ticket.id);
    await setDoc(ticketRef, {
      ...ticket,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    return true;
  } catch (error: any) {
    console.warn('Error writing ticket to Firestore:', error.message);
    return false;
  }
};

/**
 * Listen to live metrics shared between apps
 */
export const subscribeToDashboardMetrics = (
  onData: (metrics: Partial<DashboardStore['dashboard']>) => void
) => {
  try {
    const metricsRef = doc(db, COLLECTIONS.METRICS, 'live_metrics');
    return onSnapshot(
      metricsRef,
      (docSnap) => {
        if (docSnap.exists()) {
          onData(docSnap.data() as Partial<DashboardStore['dashboard']>);
        }
      },
      (err) => {
        console.warn('Firestore live_metrics subscription warning:', err.message);
      }
    );
  } catch (err: any) {
    console.warn('Firestore metrics connection notice:', err.message);
    return () => {};
  }
};

/**
 * Update live metrics in Firestore so the other app receives them
 */
export const saveDashboardMetricsToFirestore = async (metrics: Partial<DashboardStore['dashboard']>) => {
  try {
    const metricsRef = doc(db, COLLECTIONS.METRICS, 'live_metrics');
    await setDoc(metricsRef, {
      ...metrics,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    return true;
  } catch (error: any) {
    console.warn('Error saving metrics to Firestore:', error.message);
    return false;
  }
};

/**
 * Listen to live terrain alerts shared between apps
 */
export const subscribeToAlerts = (onData: (alerts: AlertItem[]) => void) => {
  try {
    const q = query(collection(db, COLLECTIONS.ALERTS), orderBy('date', 'desc'), limit(50));
    return onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const alerts: AlertItem[] = [];
          snapshot.forEach((docSnap) => {
            alerts.push(docSnap.data() as AlertItem);
          });
          onData(alerts);
        }
      },
      (err) => {
        console.warn('Firestore alerts subscription notice:', err.message);
      }
    );
  } catch (err: any) {
    console.warn('Firestore alerts error:', err.message);
    return () => {};
  }
};

/**
 * Push an alert to Firestore
 */
export const pushAlertToFirestore = async (alert: AlertItem) => {
  try {
    const alertsCol = collection(db, COLLECTIONS.ALERTS);
    await addDoc(alertsCol, {
      ...alert,
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error: any) {
    console.warn('Error pushing alert to Firestore:', error.message);
    return false;
  }
};

/**
 * Push a general directive to companies to Firestore
 */
export const pushDirectiveToFirestore = async (directive: {
  ref: string;
  company: string;
  subject: string;
  priority: string;
  date: string;
  content?: string;
}) => {
  try {
    const directivesCol = collection(db, COLLECTIONS.DIRECTIVES);
    await addDoc(directivesCol, {
      ...directive,
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error: any) {
    console.warn('Error pushing directive to Firestore:', error.message);
    return false;
  }
};
