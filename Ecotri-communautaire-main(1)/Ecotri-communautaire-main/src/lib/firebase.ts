import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getFirestore, 
  initializeFirestore,
  setLogLevel,
  collection, 
  addDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Suppress Firestore SDK internal 10s backend connection warning logs
try {
  setLogLevel('error');
} catch {}

// Initialize Firebase with Observatoire de Surveillance credentials
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

let firestoreInstance;
try {
  firestoreInstance = initializeFirestore(app, {
    experimentalAutoDetectLongPolling: true,
  });
} catch {
  firestoreInstance = getFirestore(app);
}

export const db = firestoreInstance;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: []
    },
    operationType,
    path
  };
  console.warn(`[Firestore Safe] ${operationType} on ${path}:`, errInfo.error);
  return errInfo;
}

// Lightweight non-blocking connection check that avoids forcing 10s backend timeouts
export async function testFirestoreConnection(): Promise<{ connected: boolean; status: string }> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);
    const firestoreUrl = `https://firestore.googleapis.com/v1/projects/observatoire-de-surveillance/databases/(default)/documents?key=AIzaSyB4PoD3mUoG85agY2lCGZkDQ3AvCf4vcnI&pageSize=1`;
    const res = await fetch(firestoreUrl, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (res.ok) {
      return { connected: true, status: 'En ligne' };
    }
    return { connected: false, status: 'Hors ligne / Cache local actif' };
  } catch {
    return { connected: false, status: 'Hors ligne / Cache local actif' };
  }
}

// Model interface for dispatch tickets
export interface DispatchTicket {
  id?: string;
  title: string;
  type?: string;
  category: 'espace_public' | 'residence_urgence' | 'non_passage' | 'inscription' | string;
  description: string;
  status: 'NOUVEAU' | 'EN_ATTENTE' | 'ASSIGNE' | 'EN_COURS' | 'RESOLU';
  priority: 'URGENT' | 'HAUTE' | 'NORMALE';
  commune?: string;
  quartier?: string;
  address?: string;
  landmark?: string;
  lat?: number;
  lng?: number;
  photo?: string | null;
  reporterName?: string;
  reporterPhone?: string;
  householdId?: string;
  role?: string;
  source?: string;
  metadata?: Record<string, any>;
  createdAt?: any;
  created_at_iso?: string;
}

// Local persistence queue key for tickets awaiting dispatch
const PENDING_TICKETS_KEY = 'ecoTri_pending_dispatch_tickets';

export function getPendingDispatchTickets(): any[] {
  try {
    const raw = localStorage.getItem(PENDING_TICKETS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function savePendingDispatchTicket(ticket: any) {
  try {
    const list = getPendingDispatchTickets();
    const existingIndex = list.findIndex(t => t.localId === ticket.localId);
    if (existingIndex >= 0) {
      list[existingIndex] = ticket;
    } else {
      list.unshift(ticket);
    }
    localStorage.setItem(PENDING_TICKETS_KEY, JSON.stringify(list.slice(0, 100)));
  } catch (e) {
    console.warn('Erreur sauvegarde locale ticket:', e);
  }
}

export function removePendingDispatchTicket(localId: string) {
  try {
    const list = getPendingDispatchTickets().filter(t => t.localId !== localId);
    localStorage.setItem(PENDING_TICKETS_KEY, JSON.stringify(list));
  } catch {}
}

/**
 * Tente de synchroniser les tickets en attente vers dispatch_tickets
 */
export async function flushPendingDispatchTickets(): Promise<number> {
  const pending = getPendingDispatchTickets();
  if (pending.length === 0) return 0;
  let synced = 0;

  for (const item of pending) {
    try {
      const addDocPromise = addDoc(collection(db, 'dispatch_tickets'), {
        ...item,
        createdAt: serverTimestamp()
      });
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Timeout backend Firestore')), 3000)
      );
      const docRef = await Promise.race([addDocPromise, timeoutPromise]);
      if (docRef?.id) {
        removePendingDispatchTicket(item.localId);
        synced++;
      }
    } catch {
      // Keep in queue for next retry
    }
  }
  return synced;
}

/**
 * Envoie un ticket de signalement directement vers la collection dispatch_tickets
 * du projet Firebase observatoire-de-surveillance.
 */
export async function sendDispatchTicketToFirebase(
  ticket: Omit<DispatchTicket, 'id' | 'createdAt'>
): Promise<{ id: string; success: boolean; error?: string; queuedLocally?: boolean }> {
  const path = 'dispatch_tickets';
  const localId = `ticket_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
  
  const cleanPayload: Record<string, any> = {
    localId,
    title: ticket.title || 'Signalement EcoTri',
    type: ticket.type || 'Déchets / Salubrité',
    category: ticket.category || 'espace_public',
    description: ticket.description || '',
    status: ticket.status || 'NOUVEAU',
    priority: ticket.priority || 'NORMALE',
    source: ticket.source || 'EcoTri Bukavu App',
    commune: ticket.commune || 'Ibanda',
    quartier: ticket.quartier || 'Non spécifié',
    address: ticket.address || 'Non spécifié',
    landmark: ticket.landmark || '',
    lat: typeof ticket.lat === 'number' ? ticket.lat : -2.5026,
    lng: typeof ticket.lng === 'number' ? ticket.lng : 28.8662,
    reporterName: ticket.reporterName || 'Citoyen EcoTri',
    reporterPhone: ticket.reporterPhone || '',
    householdId: ticket.householdId || '',
    role: ticket.role || 'menage',
    created_at_iso: new Date().toISOString(),
  };

  // Keep photo if provided and size permits
  if (ticket.photo) {
    cleanPayload.photo = ticket.photo;
  }

  if (ticket.metadata) {
    cleanPayload.metadata = ticket.metadata;
  }

  // Always save locally first so user never loses report
  savePendingDispatchTicket(cleanPayload);

  try {
    const addDocPromise = addDoc(collection(db, path), {
      ...cleanPayload,
      createdAt: serverTimestamp()
    });
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Backend timeout')), 3000)
    );
    const docRef = await Promise.race([addDocPromise, timeoutPromise]);
    console.log(`[Firebase dispatch_tickets] Signalement enregistré avec succès. Document ID: ${docRef.id}`);
    removePendingDispatchTicket(localId);
    return { id: docRef.id, success: true };
  } catch (error: any) {
    handleFirestoreError(error, OperationType.CREATE, path);
    
    // Attempt fallback via REST API in case SDK is blocked by client configuration
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const firestoreUrl = `https://firestore.googleapis.com/v1/projects/observatoire-de-surveillance/databases/(default)/documents/dispatch_tickets?key=AIzaSyB4PoD3mUoG85agY2lCGZkDQ3AvCf4vcnI`;
      const restRes = await fetch(firestoreUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          fields: {
            title: { stringValue: cleanPayload.title },
            type: { stringValue: cleanPayload.type },
            category: { stringValue: cleanPayload.category },
            description: { stringValue: cleanPayload.description },
            status: { stringValue: cleanPayload.status },
            priority: { stringValue: cleanPayload.priority },
            commune: { stringValue: cleanPayload.commune },
            quartier: { stringValue: cleanPayload.quartier },
            address: { stringValue: cleanPayload.address },
            reporterName: { stringValue: cleanPayload.reporterName },
            reporterPhone: { stringValue: cleanPayload.reporterPhone },
            householdId: { stringValue: cleanPayload.householdId },
            source: { stringValue: cleanPayload.source },
            created_at_iso: { stringValue: cleanPayload.created_at_iso }
          }
        })
      });
      clearTimeout(timeoutId);
      if (restRes.ok) {
        const d = await restRes.json();
        const genId = d.name?.split('/').pop() || localId;
        removePendingDispatchTicket(localId);
        return { id: genId, success: true };
      }
    } catch {}

    return { 
      id: localId, 
      success: true, 
      queuedLocally: true, 
      error: error?.message || 'Enregistré localement, synchronisation en attente' 
    };
  }
}
