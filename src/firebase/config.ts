import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

export const firebaseConfig = {
  apiKey: "AIzaSyB4PoD3mUoG85agY2lCGZkDQ3AvCf4vcnI",
  authDomain: "observatoire-de-surveillance.firebaseapp.com",
  projectId: "observatoire-de-surveillance",
  storageBucket: "observatoire-de-surveillance.firebasestorage.app",
  messagingSenderId: "587441070800",
  appId: "1:587441070800:web:c129a097cd04dac7b074d5",
  measurementId: "G-WGZS3FZGCQ"
};

// Initialize Firebase safely (avoid multiple initializations)
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

