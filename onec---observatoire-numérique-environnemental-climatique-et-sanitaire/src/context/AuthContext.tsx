import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  signInAnonymously,
} from 'firebase/auth';
import { auth } from '../firebase/config';

export interface AppAdminProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  isDemo?: boolean;
}

interface AuthContextType {
  user: User | AppAdminProfile | null;
  loading: boolean;
  isAdmin: boolean;
  isDemoActive: boolean;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  registerWithEmail: (email: string, pass: string) => Promise<void>;
  loginAsGuestAdmin: () => Promise<void>;
  logout: () => Promise<void>;
}

const DEMO_USER_KEY = 'nova_admin_demo_session';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [localDemoUser, setLocalDemoUser] = useState<AppAdminProfile | null>(() => {
    try {
      const saved = localStorage.getItem(DEMO_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setFirebaseUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const loginWithEmail = async (email: string, pass: string) => {
    setLocalDemoUser(null);
    try {
      localStorage.removeItem(DEMO_USER_KEY);
    } catch {}
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const registerWithEmail = async (email: string, pass: string) => {
    setLocalDemoUser(null);
    try {
      localStorage.removeItem(DEMO_USER_KEY);
    } catch {}
    await createUserWithEmailAndPassword(auth, email, pass);
  };

  const loginAsGuestAdmin = async () => {
    try {
      // Tenter Firebase Anonymous Auth en premier
      await signInAnonymously(auth);
    } catch (err) {
      console.warn('Firebase Anonymous non configuré, activation de la session Démo Admin locale réussie :', err);
    }
    // Assurer que la session Admin Démo est toujours active et réussit systématiquement
    const adminDemo: AppAdminProfile = {
      uid: 'demo-admin-glory-kjangu',
      email: 'admin.glory@nova-bukavu.cd',
      displayName: 'Glory Kjangu (Super Administrateur)',
      isDemo: true,
    };
    setLocalDemoUser(adminDemo);
    try {
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(adminDemo));
    } catch {}
  };

  const logout = async () => {
    setLocalDemoUser(null);
    try {
      localStorage.removeItem(DEMO_USER_KEY);
    } catch {}
    try {
      await signOut(auth);
    } catch (e) {
      console.error('Erreur déconnexion', e);
    }
  };

  const activeUser = firebaseUser || localDemoUser;

  return (
    <AuthContext.Provider
      value={{
        user: activeUser,
        loading,
        isAdmin: true, // Droits Super Admin
        isDemoActive: !!localDemoUser?.isDemo,
        loginWithEmail,
        registerWithEmail,
        loginAsGuestAdmin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

