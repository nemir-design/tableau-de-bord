import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AlertItem,
  BusinessCensusRecord,
  CitizenReport,
  DashboardStore,
  EnterpriseData,
  EnvironmentInspection,
  HouseholdCensusRecord,
  NavigationPage,
  PoleId,
  ProviderFollowup,
  RoleConfig,
  SanitaryReport,
  Subscriber,
  SystemSettings,
  UnifiedRegistryEntry,
  UserAccount,
  UserProfile,
  UserRole,
} from '../types';
import { defaultStore } from '../data/initialData';
import { initialHouseholds, initialBusinesses, initialUnifiedRegistry } from '../data/initialCityRegistry';
import {
  subscribeToDashboardMetrics,
  subscribeToAlerts,
  saveDashboardMetricsToFirestore,
  pushAlertToFirestore,
} from '../firebase/firestoreService';
import { subscribeDashboardEvents } from '../lib/dashboardBridge';

const STORAGE_KEY = 'bukaclean_store_v1';
const THEME_KEY = 'nova_theme_preference';
const ROLE_CONFIGS_KEY = 'nova_role_configs_v1';
const USER_ACCOUNTS_KEY = 'nova_user_accounts_v1';
const ACTIVE_ROLE_KEY = 'nova_active_role_v1';
const USER_PROFILE_KEY = 'nova_user_profile_v1';

export const defaultUserProfile: UserProfile = {
  id: 'usr_glory_kjangu',
  name: 'Glory Kjangu',
  email: 'glory.kjangu@nova.bukavu.cd',
  phone: '+243 998 123 456',
  title: 'Directeur des Systèmes d’Information & Environnement',
  department: 'Mairie de Bukavu - Direction Générale ONEC',
  role: 'super_admin',
  zone: 'Territoire Urbain de Bukavu (Total)',
  avatarColor: 'from-blue-600 to-indigo-700',
  bio: 'Supervision générale et coordination technique de l’Observatoire Numérique Environnemental, Climatique et Sanitaire de Bukavu.',
  status: 'Actif',
  lastActive: 'En ligne',
  matricule: 'BK-ONEC-2026-001',
  notificationsEnabled: true,
};

export const defaultRoleConfigs: Record<UserRole, RoleConfig> = {
  super_admin: {
    id: 'super_admin',
    label: 'Super Administrateur (Direction / Mairie)',
    description: 'Accès total à l’ensemble des 4 Pôles, aux arbitrages d’aide à la décision et à la configuration système.',
    badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
    allowedPoles: ['dechets', 'environnement', 'sante', 'gouvernance'],
    allowedPages: [
      'overview',
      'dispatch',
      'decision-support',
      'communes',
      'entreprises',
      'city-registry',
      'statistiques',
      'ai-insights',
      'weather',
      'lake-kivu',
      'sanitary',
      'environmental',
      'trees',
      'settings',
      'patch-data',
    ],
  },
  dechets_operator: {
    id: 'dechets_operator',
    label: 'Opérateur Salubrité & Déchets (Pôle 1)',
    description: 'Gestion exclusive du Pôle Déchets : triage des signalements, ordres de mission aux entreprises concessionnaires et registre des pesées.',
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    allowedPoles: ['dechets'],
    allowedPages: ['dispatch', 'communes', 'entreprises', 'city-registry', 'patch-data'],
  },
  environnement_inspector: {
    id: 'environnement_inspector',
    label: 'Inspecteur Environnemental (Pôle 2)',
    description: 'Surveillance du Pôle Environnement : état du Lac Kivu, alertes crues/caniveaux, bilan carbone et reboisement.',
    badgeColor: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300',
    allowedPoles: ['environnement'],
    allowedPages: ['lake-kivu', 'weather', 'environmental', 'trees'],
  },
  sante_agent: {
    id: 'sante_agent',
    label: 'Agent Santé Publique & RECO (Pôle 3)',
    description: 'Surveillance épidémiologique : réseau des Relais Communautaires (RECOs), alertes maladies et surveillance sanitaire.',
    badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
    allowedPoles: ['sante'],
    allowedPages: ['sanitary'],
  },
  gouvernance_analyst: {
    id: 'gouvernance_analyst',
    label: 'Analyste Métrologie & Données (Pôle 4)',
    description: 'Indicateurs globaux, statistiques territoriales, modélisation prédictive et matrices d’aide à la décision.',
    badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    allowedPoles: ['gouvernance'],
    allowedPages: ['overview', 'statistiques', 'ai-insights', 'decision-support', 'city-registry'],
  },
  entreprise_rep: {
    id: 'entreprise_rep',
    label: 'Prestataire Concessionnaire',
    description: 'Accès limité au suivi de sa flotte, aux tonnages déclarés et à la soumission des bordereaux de pesée.',
    badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    allowedPoles: ['dechets'],
    allowedPages: ['entreprises', 'city-registry', 'patch-data'],
  },
};

export const defaultUserAccounts: UserAccount[] = [
  {
    id: '1',
    name: 'Glory Kjangu',
    email: 'glory.kjangu@nova.bukavu.cd',
    role: 'super_admin',
    zone: 'Territoire de Bukavu (Total)',
    status: 'Actif',
    lastActive: 'En ligne',
  },
  {
    id: '2',
    name: 'Dieudonné Bahati (Chef Dispatch)',
    email: 'dieudonne.b@nova.cd',
    role: 'dechets_operator',
    zone: 'Ibanda / Kadutu / Bagira',
    status: 'Actif',
    lastActive: 'Il y a 12 min',
  },
  {
    id: '3',
    name: 'Ing. Claire Mweze (Inspection Eau & Lac)',
    email: 'claire.mweze@environnement.cd',
    role: 'environnement_inspector',
    zone: 'Bassin Lac Kivu & Ruzizi',
    status: 'Actif',
    lastActive: 'Il y a 45 min',
  },
  {
    id: '4',
    name: 'Dr. Karume (Coordinateur RECO/DPS)',
    email: 'dr.karume@sante.sudkivu.cd',
    role: 'sante_agent',
    zone: 'Zones de Santé Urbaines',
    status: 'Actif',
    lastActive: 'Il y a 2h',
  },
  {
    id: '5',
    name: 'Responsable Flotte EcoPro Bukavu',
    email: 'operations@ecopro-bukavu.com',
    role: 'entreprise_rep',
    zone: 'Commune d’Ibanda',
    status: 'Actif',
    lastActive: 'Il y a 4h',
  },
];

interface StoreContextType {
  store: DashboardStore;
  currentPage: NavigationPage;
  setCurrentPage: (page: NavigationPage) => void;
  selectedCommune: string;
  setSelectedCommune: (key: string) => void;
  selectedEnterprise: string;
  setSelectedEnterprise: (key: string) => void;
  firebaseConnected: boolean;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  roleConfigs: Record<UserRole, RoleConfig>;
  updateRolePermissions: (role: UserRole, allowedPages: NavigationPage[], allowedPoles: PoleId[]) => void;
  userAccounts: UserAccount[];
  addUserAccount: (user: UserAccount) => void;
  deleteUserAccount: (id: string) => void;
  currentUserProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;
  isPageAllowed: (page: NavigationPage) => boolean;
  isPoleAllowed: (pole: PoleId) => boolean;
  saveDashboardMetrics: (metrics: Partial<DashboardStore['dashboard']>) => void;
  addAlert: (alert: AlertItem) => void;
  addReport: (report: CitizenReport) => void;
  addSanitary: (sanitary: SanitaryReport) => void;
  addInspection: (inspection: EnvironmentInspection) => void;
  addProviderFollowup: (followup: ProviderFollowup) => void;
  addEnterprise: (key: string, data: EnterpriseData) => void;
  addSubscriber: (subscriber: Subscriber) => void;
  updateSettings: (settings: Partial<SystemSettings>) => void;
  executeAiCommunePlan: (communeKey: string) => void;
  resetStore: () => void;
  // Registre Urbain de la Ville (Recensement)
  cityHouseholds: HouseholdCensusRecord[];
  cityBusinesses: BusinessCensusRecord[];
  addHouseholdCensus: (record: Omit<HouseholdCensusRecord, 'id' | 'code'>) => HouseholdCensusRecord;
  updateHouseholdCensus: (id: string, record: Partial<HouseholdCensusRecord>) => void;
  deleteHouseholdCensus: (id: string) => void;
  addBusinessCensus: (record: Omit<BusinessCensusRecord, 'id' | 'code'>) => BusinessCensusRecord;
  updateBusinessCensus: (id: string, record: Partial<BusinessCensusRecord>) => void;
  deleteBusinessCensus: (id: string) => void;
  resetCityRegistry: () => void;
  // Registre Municipal Unifié (Image & Cadastre Sanitaire)
  unifiedRegistry: UnifiedRegistryEntry[];
  addUnifiedRegistryEntry: (record: Omit<UnifiedRegistryEntry, 'id' | 'matriculeId'> & { matriculeId?: string }) => UnifiedRegistryEntry;
  updateUnifiedRegistryEntry: (id: string, record: Partial<UnifiedRegistryEntry>) => void;
  deleteUnifiedRegistryEntry: (id: string) => void;
  resetUnifiedRegistry: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [store, setStore] = useState<DashboardStore>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.error('Error loading stored dashboard data', e);
    }
    return defaultStore;
  });

  const [currentPage, setCurrentPage] = useState<NavigationPage>('overview');
  const [selectedCommune, setSelectedCommune] = useState<string>('ibanda');
  const [selectedEnterprise, setSelectedEnterprise] = useState<string>('ecopro');
  const [firebaseConnected, setFirebaseConnected] = useState<boolean>(true);

  // Global Dark / Light Theme
  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
      // Also check if user had dark sidebar stored
      const oldTheme = localStorage.getItem('bukaclean_sidebar_theme');
      if (oldTheme === 'light' || oldTheme === 'dark') return oldTheme;
    } catch {}
    return 'dark';
  });

  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(THEME_KEY, newTheme);
      localStorage.setItem('bukaclean_sidebar_theme', newTheme);
    } catch {}
  };

  useEffect(() => {
    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [theme]);

  // Role-Based Access Control State
  const [activeRole, setActiveRoleState] = useState<UserRole>(() => {
    try {
      const saved = localStorage.getItem(ACTIVE_ROLE_KEY) as UserRole;
      if (saved && defaultRoleConfigs[saved]) return saved;
    } catch {}
    return 'super_admin';
  });

  const setActiveRole = (role: UserRole) => {
    setActiveRoleState(role);
    try {
      localStorage.setItem(ACTIVE_ROLE_KEY, role);
    } catch {}
  };

  const [roleConfigs, setRoleConfigs] = useState<Record<UserRole, RoleConfig>>(() => {
    try {
      const saved = localStorage.getItem(ROLE_CONFIGS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return defaultRoleConfigs;
  });

  const [userAccounts, setUserAccounts] = useState<UserAccount[]>(() => {
    try {
      const saved = localStorage.getItem(USER_ACCOUNTS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return defaultUserAccounts;
  });

  const updateRolePermissions = (role: UserRole, allowedPages: NavigationPage[], allowedPoles: PoleId[]) => {
    setRoleConfigs((prev) => {
      const next = {
        ...prev,
        [role]: {
          ...prev[role],
          allowedPages,
          allowedPoles,
        },
      };
      try {
        localStorage.setItem(ROLE_CONFIGS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const addUserAccount = (user: UserAccount) => {
    setUserAccounts((prev) => {
      const next = [user, ...prev];
      try {
        localStorage.setItem(USER_ACCOUNTS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const deleteUserAccount = (id: string) => {
    setUserAccounts((prev) => {
      const next = prev.filter((u) => u.id !== id);
      try {
        localStorage.setItem(USER_ACCOUNTS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  // Profil Utilisateur Connecté
  const [currentUserProfile, setCurrentUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem(USER_PROFILE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return defaultUserProfile;
  });

  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const updateUserProfile = (updatedFields: Partial<UserProfile>) => {
    setCurrentUserProfile((prev) => {
      const next: UserProfile = { ...prev, ...updatedFields };
      try {
        localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });

    // Synchronisation automatique du rôle actif si modifié
    if (updatedFields.role) {
      setActiveRole(updatedFields.role);
    }

    // Synchronisation dans l'annuaire des collaborateurs
    setUserAccounts((prev) => {
      const exists = prev.some(
        (u) =>
          u.id === currentUserProfile.id ||
          u.id === '1' ||
          u.email === currentUserProfile.email ||
          (updatedFields.email && u.email === updatedFields.email)
      );
      if (exists) {
        const next = prev.map((u) => {
          if (
            u.id === currentUserProfile.id ||
            u.id === '1' ||
            u.email === currentUserProfile.email ||
            (updatedFields.email && u.email === updatedFields.email)
          ) {
            return {
              ...u,
              name: updatedFields.name ?? u.name,
              email: updatedFields.email ?? u.email,
              role: updatedFields.role ?? u.role,
              zone: updatedFields.zone ?? u.zone,
            };
          }
          return u;
        });
        try {
          localStorage.setItem(USER_ACCOUNTS_KEY, JSON.stringify(next));
        } catch {}
        return next;
      }
      return prev;
    });
  };

  const isPageAllowed = (page: NavigationPage): boolean => {
    if (activeRole === 'super_admin') return true;
    const config = roleConfigs[activeRole];
    return config ? config.allowedPages.includes(page) : true;
  };

  const isPoleAllowed = (pole: PoleId): boolean => {
    if (activeRole === 'super_admin') return true;
    const config = roleConfigs[activeRole];
    return config ? config.allowedPoles.includes(pole) : true;
  };

  // Synchronisation locale
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      console.error('Error saving dashboard state', e);
    }
  }, [store]);

  // Écouteur en temps réel Cloud Firestore pour les métriques partagées entre les deux apps
  useEffect(() => {
    const unsubscribeMetrics = subscribeToDashboardMetrics((liveMetrics) => {
      setFirebaseConnected(true);
      setStore((prev) => ({
        ...prev,
        dashboard: {
          ...prev.dashboard,
          ...liveMetrics,
        },
      }));
    });

    const unsubscribeAlerts = subscribeToAlerts((liveAlerts) => {
      if (liveAlerts && liveAlerts.length > 0) {
        setStore((prev) => {
          // Fusionner sans doublons par titre et date
          const existingTitles = new Set(prev.alerts.map((a) => `${a.title}_${a.date}`));
          const newAlerts = liveAlerts.filter((a) => !existingTitles.has(`${a.title}_${a.date}`));
          if (newAlerts.length === 0) return prev;
          return {
            ...prev,
            alerts: [...newAlerts, ...prev.alerts],
          };
        });
      }
    });

    const unsubscribeBridgeEvents = subscribeDashboardEvents((event) => {
      setFirebaseConnected(true);
      setStore((prev) => ({
        ...prev,
        dashboard: {
          ...prev.dashboard,
          lastEvent: event.type,
          lastSource: event.source,
          lastUpdatedAt: event.createdAt,
          syncStatus: 'bridge-online',
        },
      }));

      if (event.type === 'user_registered' || event.type === 'signalement' || event.type === 'mission' || event.type === 'alert') {
        const alertText = event.payload?.description || event.payload?.title || 'Nouvelle activité reçue';
        const newAlert = {
          id: event.id,
          title: event.payload?.title || event.type,
          date: new Date(event.createdAt).toLocaleDateString('fr-FR'),
          severity: event.payload?.priority === 'URGENT' || event.payload?.priority === 'HAUTE' ? 'high' : 'medium',
          src: event.source,
          message: alertText,
          status: 'new',
        } as any;

        setStore((innerPrev) => ({
          ...innerPrev,
          alerts: [newAlert, ...innerPrev.alerts.filter((a) => a.id !== event.id)].slice(0, 12),
        }));
      }
    });

    return () => {
      unsubscribeMetrics();
      unsubscribeAlerts();
      unsubscribeBridgeEvents();
    };
  }, []);

  const saveDashboardMetrics = (metrics: Partial<DashboardStore['dashboard']>) => {
    setStore((prev) => ({
      ...prev,
      dashboard: {
        ...prev.dashboard,
        ...metrics,
      },
    }));
    // Synchroniser vers Firestore pour alimenter l'autre application
    saveDashboardMetricsToFirestore(metrics);
  };

  const addAlert = (alert: AlertItem) => {
    setStore((prev) => ({
      ...prev,
      alerts: [alert, ...prev.alerts],
    }));
    // Synchroniser vers Firestore
    pushAlertToFirestore(alert);
  };

  const addReport = (report: CitizenReport) => {
    setStore((prev) => ({
      ...prev,
      manual: {
        ...prev.manual,
        reports: [report, ...prev.manual.reports],
      },
    }));
  };

  const addSanitary = (sanitary: SanitaryReport) => {
    setStore((prev) => ({
      ...prev,
      manual: {
        ...prev.manual,
        sanitarySurveillance: [sanitary, ...prev.manual.sanitarySurveillance],
      },
    }));
  };

  const addInspection = (inspection: EnvironmentInspection) => {
    setStore((prev) => ({
      ...prev,
      manual: {
        ...prev.manual,
        environmentInspections: [inspection, ...prev.manual.environmentInspections],
      },
    }));
  };

  const addProviderFollowup = (followup: ProviderFollowup) => {
    setStore((prev) => ({
      ...prev,
      manual: {
        ...prev.manual,
        providerFollowups: [followup, ...prev.manual.providerFollowups],
      },
    }));
  };

  const addEnterprise = (key: string, data: EnterpriseData) => {
    setStore((prev) => ({
      ...prev,
      entreprises: {
        ...prev.entreprises,
        [key]: data,
      },
    }));
  };

  const addSubscriber = (subscriber: Subscriber) => {
    setStore((prev) => ({
      ...prev,
      subscribers: [subscriber, ...prev.subscribers],
      dashboard: {
        ...prev.dashboard,
        abonnes: prev.dashboard.abonnes + 1,
      },
    }));
  };

  const updateSettings = (settings: Partial<SystemSettings>) => {
    setStore((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...settings,
      },
    }));
  };

  const executeAiCommunePlan = (communeKey: string) => {
    setStore((prev) => {
      const commune = prev.communes[communeKey];
      if (!commune) return prev;
      return {
        ...prev,
        alerts: [
          {
            title: `Plan IA Exécuté (${commune.name})`,
            desc: commune.aiAction,
            type: 'success',
            time: 'À l’instant',
            commune: commune.name,
            lieu: commune.name,
            date: new Date().toISOString().split('T')[0],
            status: 'En cours',
          },
          ...prev.alerts,
        ],
      };
    });
  };

  const resetStore = () => {
    setStore(defaultStore);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  // === Registre Urbain de la Ville (Recensement des Ménages & Entreprises) ===
  const [cityHouseholds, setCityHouseholds] = useState<HouseholdCensusRecord[]>(() => {
    try {
      const saved = localStorage.getItem('nova_city_households_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialHouseholds;
  });

  const [cityBusinesses, setCityBusinesses] = useState<BusinessCensusRecord[]>(() => {
    try {
      const saved = localStorage.getItem('nova_city_businesses_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialBusinesses;
  });

  useEffect(() => {
    try {
      localStorage.setItem('nova_city_households_v1', JSON.stringify(cityHouseholds));
    } catch {}
  }, [cityHouseholds]);

  useEffect(() => {
    try {
      localStorage.setItem('nova_city_businesses_v1', JSON.stringify(cityBusinesses));
    } catch {}
  }, [cityBusinesses]);

  const addHouseholdCensus = (record: Omit<HouseholdCensusRecord, 'id' | 'code'>): HouseholdCensusRecord => {
    const communeCode = record.commune === 'Ibanda' ? 'IBD' : record.commune === 'Kadutu' ? 'KDT' : 'BGR';
    const newId = `men_${Date.now()}`;
    const newCode = `REC-MEN-${communeCode}-2026-${String(cityHouseholds.length + 1).padStart(3, '0')}`;
    const newRecord: HouseholdCensusRecord = {
      ...record,
      id: newId,
      code: newCode,
    };

    setCityHouseholds((prev) => [newRecord, ...prev]);

    // Also update total subscribers in store
    setStore((prev) => ({
      ...prev,
      dashboard: {
        ...prev.dashboard,
        abonnes: prev.dashboard.abonnes + 1,
      },
      alerts: [
        {
          id: `rec-men-${Date.now()}`,
          title: `Nouveau ménage recensé (${newCode})`,
          detail: `${record.chefDeMenage} (${record.commune}, ${record.quartier}) — Enregistré au Registre Urbain.`,
          desc: `${record.chefDeMenage} (${record.commune}, ${record.quartier}) — Enregistré au Registre Urbain.`,
          commune: record.commune,
          lieu: `${record.quartier} - ${record.avenue}`,
          date: record.dateRecensement || new Date().toISOString().split('T')[0],
          time: 'À l’instant',
          type: 'info',
          status: 'Clos',
        },
        ...prev.alerts,
      ],
    }));

    return newRecord;
  };

  const updateHouseholdCensus = (id: string, record: Partial<HouseholdCensusRecord>) => {
    setCityHouseholds((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...record } : h))
    );
  };

  const deleteHouseholdCensus = (id: string) => {
    setCityHouseholds((prev) => prev.filter((h) => h.id !== id));
  };

  const addBusinessCensus = (record: Omit<BusinessCensusRecord, 'id' | 'code'>): BusinessCensusRecord => {
    const communeCode = record.commune === 'Ibanda' ? 'IBD' : record.commune === 'Kadutu' ? 'KDT' : 'BGR';
    const newId = `ent_${Date.now()}`;
    const newCode = `REC-ENT-${communeCode}-2026-${String(cityBusinesses.length + 1).padStart(3, '0')}`;
    const newRecord: BusinessCensusRecord = {
      ...record,
      id: newId,
      code: newCode,
    };

    setCityBusinesses((prev) => [newRecord, ...prev]);

    // Also update businesses/merchants count in dashboard
    setStore((prev) => ({
      ...prev,
      dashboard: {
        ...prev.dashboard,
        commercants: prev.dashboard.commercants + 1,
      },
      alerts: [
        {
          id: `rec-ent-${Date.now()}`,
          title: `Nouvelle entreprise recensée (${newCode})`,
          detail: `${record.raisonSociale} (${record.commune} - ${record.secteurActivite}) — Enregistrée au Registre Urbain.`,
          desc: `${record.raisonSociale} (${record.commune} - ${record.secteurActivite}) — Enregistrée au Registre Urbain.`,
          commune: record.commune,
          lieu: `${record.quartier} - ${record.avenue}`,
          date: record.dateRecensement || new Date().toISOString().split('T')[0],
          time: 'À l’instant',
          type: 'info',
          status: 'Clos',
        },
        ...prev.alerts,
      ],
    }));

    return newRecord;
  };

  const updateBusinessCensus = (id: string, record: Partial<BusinessCensusRecord>) => {
    setCityBusinesses((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...record } : b))
    );
  };

  const deleteBusinessCensus = (id: string) => {
    setCityBusinesses((prev) => prev.filter((b) => b.id !== id));
  };

  const resetCityRegistry = () => {
    setCityHouseholds(initialHouseholds);
    setCityBusinesses(initialBusinesses);
    try {
      localStorage.removeItem('nova_city_households_v1');
      localStorage.removeItem('nova_city_businesses_v1');
    } catch {}
  };

  // === Registre Municipal Unifié (Format Visuel Image Officielle) ===
  const [unifiedRegistry, setUnifiedRegistry] = useState<UnifiedRegistryEntry[]>(() => {
    try {
      const saved = localStorage.getItem('nova_unified_registry_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialUnifiedRegistry;
  });

  useEffect(() => {
    try {
      localStorage.setItem('nova_unified_registry_v1', JSON.stringify(unifiedRegistry));
    } catch {}
  }, [unifiedRegistry]);

  const addUnifiedRegistryEntry = (
    record: Omit<UnifiedRegistryEntry, 'id' | 'matriculeId'> & { matriculeId?: string }
  ): UnifiedRegistryEntry => {
    const communeCode = record.commune === 'Ibanda' ? 'IBN' : record.commune === 'Kadutu' ? 'KDT' : 'BGR';
    const newId = `reg_${Date.now()}`;
    const newMatricule =
      record.matriculeId || `BKV-${communeCode}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const newEntry: UnifiedRegistryEntry = {
      ...record,
      id: newId,
      matriculeId: newMatricule,
    };

    setUnifiedRegistry((prev) => [newEntry, ...prev]);

    // Push alert
    setStore((prev) => ({
      ...prev,
      alerts: [
        {
          id: `rec-entry-${Date.now()}`,
          title: `Nouvelle inscription registre (${newMatricule})`,
          detail: `${record.nomEntite} (${record.commune}, ${record.quartier}) — Enregistré au Registre Municipal.`,
          desc: `${record.nomEntite} (${record.commune}, ${record.quartier}) — Enregistré au Registre Municipal.`,
          commune: record.commune,
          lieu: `${record.quartier} - ${record.avenue}`,
          date: new Date().toISOString().split('T')[0],
          time: 'À l’instant',
          type: 'info',
          status: 'Clos',
        },
        ...prev.alerts,
      ],
    }));

    return newEntry;
  };

  const updateUnifiedRegistryEntry = (id: string, record: Partial<UnifiedRegistryEntry>) => {
    setUnifiedRegistry((prev) => prev.map((e) => (e.id === id ? { ...e, ...record } : e)));
  };

  const deleteUnifiedRegistryEntry = (id: string) => {
    setUnifiedRegistry((prev) => prev.filter((e) => e.id !== id));
  };

  const resetUnifiedRegistry = () => {
    setUnifiedRegistry(initialUnifiedRegistry);
    try {
      localStorage.removeItem('nova_unified_registry_v1');
    } catch {}
  };


  return (
    <StoreContext.Provider
      value={{
        store,
        currentPage,
        setCurrentPage,
        selectedCommune,
        setSelectedCommune,
        selectedEnterprise,
        setSelectedEnterprise,
        firebaseConnected,
        theme,
        setTheme,
        activeRole,
        setActiveRole,
        roleConfigs,
        updateRolePermissions,
        userAccounts,
        addUserAccount,
        deleteUserAccount,
        currentUserProfile,
        updateUserProfile,
        isProfileModalOpen,
        setIsProfileModalOpen,
        isPageAllowed,
        isPoleAllowed,
        saveDashboardMetrics,
        addAlert,
        addReport,
        addSanitary,
        addInspection,
        addProviderFollowup,
        addEnterprise,
        addSubscriber,
        updateSettings,
        executeAiCommunePlan,
        resetStore,
        cityHouseholds,
        cityBusinesses,
        addHouseholdCensus,
        updateHouseholdCensus,
        deleteHouseholdCensus,
        addBusinessCensus,
        updateBusinessCensus,
        deleteBusinessCensus,
        resetCityRegistry,
        unifiedRegistry,
        addUnifiedRegistryEntry,
        updateUnifiedRegistryEntry,
        deleteUnifiedRegistryEntry,
        resetUnifiedRegistry,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
