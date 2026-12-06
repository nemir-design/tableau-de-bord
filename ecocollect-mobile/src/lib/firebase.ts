import { initializeApp, getApps, getApp } from 'firebase/app';
import { addDoc, collection, doc, getFirestore, serverTimestamp, setDoc } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function syncToObservatoire(
  eventType: string,
  payload: Record<string, any> = {},
  options: { source?: string; collectionName?: string } = {}
) {
  try {
    const source = options.source || payload.source || 'EcoCollect Mobile';
    const collectionName = options.collectionName || 'dispatch_tickets';

    const eventPayload = {
      ...payload,
      source,
      eventType,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      created_at_iso: new Date().toISOString(),
    };

    const ticketRef = await addDoc(collection(db, collectionName), eventPayload);

    await setDoc(
      doc(db, 'dashboard_metrics', 'live_metrics'),
      {
        lastEvent: eventType,
        lastSource: source,
        lastUpdatedAt: new Date().toISOString(),
        syncStatus: 'connected',
        appName: 'EcoCollect Mobile',
        lastTicketId: ticketRef.id,
      },
      { merge: true }
    );

    return { success: true, ticketId: ticketRef.id };
  } catch (error) {
    console.warn('[Observatoire sync] Unable to reach shared dashboard:', error);
    return { success: false, error };
  }
}
