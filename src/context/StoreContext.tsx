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
  NyumbaKumiIntervention,
  NyumbaKumiRequest,
  NyumbaKumiUnit,
  PoleId,
  ProfessionalNetwork,
  ProviderFollowup,
  RoleConfig,
  SanitaryReport,
  Subscriber,
  SystemSettings,
  UnifiedRegistryEntry,
  UserAccount,
  UserProfile,
  UserRole,
  WeighingComparisonRecord,
} from '../types';
import { defaultStore } from '../data/initialData';
import { initialHouseholds, initialBusinesses, initialUnifiedRegistry } from '../data/initialCityRegistry';
import {
  initialNyumbaKumiUnits,
  initialProfessionalNetworks,
  initialNyumbaKumiRequests,
  initialNyumbaKumiInterventions,
  initialWeighingComparisons,
} from '../data/initialNyumbaKumiData';
import {
  subscribeToDashboardMetrics,
  subscribeToAlerts,
  saveDashboardMetricsToFirestore,
  pushAlertToFirestore,
} from '../firebase/firestoreService';
import { subscribeDashboardEvents, publishDashboardEvent, DashboardBridgeEvent } from '../lib/dashboardBridge';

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
  title: 'Directeur des Systèmes d’Information',
  department: 'Mairie de Bukavu - Direction Générale ONEC',
  role: 'super_admin',
  zone: 'Territoire Urbain de Bukavu (Total)',
  avatarColor: 'from-blue-600 to-indigo-700',
  bio: 'Supervision générale et coordination technique de l’Observatoire Numérique de Gestion des Déchets et de la Santé de Bukavu.',
  status: 'Actif',
  lastActive: 'En ligne',
  matricule: 'BK-ONEC-2026-001',
  notificationsEnabled: true,
};

export const defaultRoleConfigs: Record<UserRole, RoleConfig> = {
  super_admin: {
    id: 'super_admin',
    label: 'Super Administrateur (Direction / Mairie)',
    description: 'Accès total à l’ensemble des 3 Pôles, aux arbitrages d’aide à la décision et à la configuration système.',
    badgeColor: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
    allowedPoles: ['dechets', 'sante', 'gouvernance'],
    allowedPages: [
      'overview',
      'dispatch',
      'decision-support',
      'communes',
      'entreprises',
      'city-registry',
      'nyumba-kumi',
      'statistiques',
      'ai-insights',
      'sanitary',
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
    allowedPages: ['dispatch', 'communes', 'entreprises', 'city-registry', 'nyumba-kumi', 'patch-data'],
  },
  sante_agent: {
    id: 'sante_agent',
    label: 'Agent Santé Publique & RECO (Pôle 2)',
    description: 'Surveillance épidémiologique : réseau des Relais Communautaires (RECOs), alertes maladies et surveillance sanitaire.',
    badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
    allowedPoles: ['sante'],
    allowedPages: ['sanitary'],
  },
  gouvernance_analyst: {
    id: 'gouvernance_analyst',
    label: 'Analyste Métrologie & Données (Pôle 3)',
    description: 'Indicateurs globaux, statistiques territoriales, modélisation prédictive et matrices d’aide à la décision.',
    badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    allowedPoles: ['gouvernance'],
    allowedPages: ['overview', 'statistiques', 'ai-insights', 'decision-support', 'city-registry', 'nyumba-kumi'],
  },
  entreprise_rep: {
    id: 'entreprise_rep',
    label: 'Prestataire Concessionnaire',
    description: 'Accès limité au suivi de sa flotte, aux tonnages déclarés et à la soumission des bordereaux de pesée.',
    badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    allowedPoles: ['dechets'],
    allowedPages: ['entreprises', 'city-registry', 'nyumba-kumi', 'patch-data'],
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
  updateRoleConfig: (role: UserRole, partial: Partial<RoleConfig>) => void;
  resetRoleConfigs: () => void;
  userAccounts: UserAccount[];
  addUserAccount: (user: Omit<UserAccount, 'id'> & { id?: string }) => void;
  updateUserAccount: (id: string, partial: Partial<UserAccount>) => void;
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
  // Applications Interconnectées
  connectedAppsEvents: DashboardBridgeEvent[];
  triggerConnectedAppSimulation: (appId: 'sanitaire' | 'wasteops' | 'ecotri', actionType?: string) => void;
  // Nyumba Kumi (Chefs de 10 Ménages), Réseaux Professionnels, Demandes, Interventions & Pesées
  nyumbaKumiUnits: NyumbaKumiUnit[];
  addNyumbaKumiUnit: (unit: Omit<NyumbaKumiUnit, 'id' | 'code' | 'tauxEnlevementPct'> & { code?: string }) => NyumbaKumiUnit;
  updateNyumbaKumiUnit: (id: string, partial: Partial<NyumbaKumiUnit>) => void;
  professionalNetworks: ProfessionalNetwork[];
  addProfessionalNetwork: (network: Omit<ProfessionalNetwork, 'id' | 'code'> & { code?: string }) => ProfessionalNetwork;
  nyumbaKumiRequests: NyumbaKumiRequest[];
  addNyumbaKumiRequest: (request: Omit<NyumbaKumiRequest, 'id' | 'code'>) => NyumbaKumiRequest;
  updateNyumbaKumiRequestStatus: (id: string, statut: NyumbaKumiRequest['statut']) => void;
  nyumbaKumiInterventions: NyumbaKumiIntervention[];
  addNyumbaKumiIntervention: (intervention: Omit<NyumbaKumiIntervention, 'id' | 'code'>) => NyumbaKumiIntervention;
  updateNyumbaKumiInterventionStatus: (id: string, statut: NyumbaKumiIntervention['statut']) => void;
  weighingComparisons: WeighingComparisonRecord[];
  addWeighingComparison: (record: Omit<WeighingComparisonRecord, 'id' | 'statut'>) => WeighingComparisonRecord;
  resetNyumbaKumiData: () => void;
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

  // Initial seed events for the 3 satellite apps
  const defaultBridgeEvents: DashboardBridgeEvent[] = [
    {
      id: 'init-sanitaire-01',
      source: 'ONEC-Sanitaire',
      app: 'ONEC-Sanitaire',
      type: 'sanitary_investigation',
      payload: {
        title: 'Enquête Clinique Choléra • Kadutu',
        description: 'Prélèvement négatif au Centre de Santé Nyamugo, surveillance renforcée le long de la rivière Kahuwa.',
        commune: 'Kadutu',
        quartier: 'Nyamugo',
        casConfirmes: 0,
      },
      createdAt: new Date(Date.now() - 14 * 60 * 1000).toISOString(),
    },
    {
      id: 'init-ecocollect-01',
      source: 'EcoCollect Mobile',
      app: 'EcoCollect Mobile',
      type: 'bon_collecte_valide',
      payload: {
        title: 'Bordereau Benne #BC-849 Validé (+3.2 T)',
        description: 'Évacuation du point noir Marché Feu Rouge vers décharge contrôlée.',
        commune: 'Ibanda',
        quartier: 'Nyalukemba',
        poidsTonnes: 3.2,
      },
      createdAt: new Date(Date.now() - 32 * 60 * 1000).toISOString(),
    },
    {
      id: 'init-ecotri-01',
      source: 'EcoTri Bukavu',
      app: 'EcoTri',
      type: 'tri_pesee',
      payload: {
        title: 'Pesée Tri Plastique #TRI-104 (+280 kg)',
        description: 'Lot de 280 kg de PET collecté pour transformation en pavés écologiques.',
        commune: 'Bagira',
        quartier: 'Lumumba',
        poidsKg: 280,
        typeRecyclage: 'Plastiques PET',
      },
      createdAt: new Date(Date.now() - 55 * 60 * 1000).toISOString(),
    },
  ];

  const [connectedAppsEvents, setConnectedAppsEvents] = useState<DashboardBridgeEvent[]>(() => {
    try {
      const saved = localStorage.getItem('nova_connected_apps_events');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return defaultBridgeEvents;
  });

  const triggerConnectedAppSimulation = (appId: 'sanitaire' | 'wasteops' | 'ecotri', actionType?: string) => {
    if (appId === 'sanitaire') {
      publishDashboardEvent(
        'ONEC-Sanitaire',
        'sanitary_alert',
        {
          title: 'Signalement Urgent Relais Communautaire (RECO)',
          description: 'Alerte cas de gastro-entérite aiguë près du marché Kadutu transmise au CS Nyamugo.',
          commune: 'Kadutu',
          quartier: 'Nyamugo',
          maladie: 'Diarrhée fébrile suspecte',
          casConfirmes: 2,
          priority: 'HAUTE',
        },
        'ONEC-Sanitaire'
      );
    } else if (appId === 'wasteops') {
      publishDashboardEvent(
        'EcoCollect Mobile',
        'bon_collecte_valide',
        {
          title: 'Pesée Benne Validée #TRK-Bagira',
          description: 'Pesée certifiée sur pont-bascule : 2.4 tonnes d’immondices évacuées vers le centre d’enfouissement.',
          commune: 'Bagira',
          quartier: 'Fariala',
          poidsTonnes: 2.4,
        },
        'EcoCollect Mobile'
      );
    } else if (appId === 'ecotri') {
      publishDashboardEvent(
        'EcoTri',
        'tri_pesee',
        {
          title: 'Pesée Tri Citoyen Valorisé',
          description: 'Lot de 150 kg de cartons et résidus végétaux acheminés pour production de briquettes écologiques.',
          commune: 'Ibanda',
          quartier: 'Nyalukemba',
          poidsKg: 150,
          typeRecyclage: 'Briquettes écologiques',
        },
        'EcoTri Bukavu'
      );
    }
  };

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
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, RoleConfig>;
        const migrated = localStorage.getItem('nova_nk_perm_migrated_v1') === 'true';
        const sanitized = { ...defaultRoleConfigs };
        (Object.keys(defaultRoleConfigs) as UserRole[]).forEach((roleKey) => {
          if (parsed[roleKey]) {
            const basePages = (parsed[roleKey].allowedPages || defaultRoleConfigs[roleKey].allowedPages).filter(
              (pg) => !['weather', 'lake-kivu', 'environmental', 'trees', 'connected-apps'].includes(pg as string)
            ) as NavigationPage[];
            if (
              !migrated &&
              defaultRoleConfigs[roleKey].allowedPages.includes('nyumba-kumi') &&
              !basePages.includes('nyumba-kumi')
            ) {
              basePages.push('nyumba-kumi');
            }
            sanitized[roleKey] = {
              ...defaultRoleConfigs[roleKey],
              ...parsed[roleKey],
              allowedPoles: (parsed[roleKey].allowedPoles || defaultRoleConfigs[roleKey].allowedPoles).filter(
                (p) => (p as string) !== 'environnement'
              ) as PoleId[],
              allowedPages: basePages,
            };
          }
        });
        if (!migrated) {
          try {
            localStorage.setItem('nova_nk_perm_migrated_v1', 'true');
            localStorage.setItem(ROLE_CONFIGS_KEY, JSON.stringify(sanitized));
          } catch {}
        }
        return sanitized;
      }
    } catch {}
    return defaultRoleConfigs;
  });

  const [userAccounts, setUserAccounts] = useState<UserAccount[]>(() => {
    try {
      const saved = localStorage.getItem(USER_ACCOUNTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UserAccount[];
        return parsed.filter((u) => (u.role as string) !== 'environnement_inspector');
      }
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

  const updateRoleConfig = (role: UserRole, partial: Partial<RoleConfig>) => {
    setRoleConfigs((prev) => {
      const next = {
        ...prev,
        [role]: {
          ...prev[role],
          ...partial,
        },
      };
      try {
        localStorage.setItem(ROLE_CONFIGS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const resetRoleConfigs = () => {
    setRoleConfigs(defaultRoleConfigs);
    try {
      localStorage.setItem(ROLE_CONFIGS_KEY, JSON.stringify(defaultRoleConfigs));
    } catch {}
  };

  const addUserAccount = (user: Omit<UserAccount, 'id'> & { id?: string }) => {
    const newUser: UserAccount = {
      ...user,
      id: user.id || `usr-${Date.now()}`,
    };
    setUserAccounts((prev) => {
      const next = [newUser, ...prev];
      try {
        localStorage.setItem(USER_ACCOUNTS_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const updateUserAccount = (id: string, partial: Partial<UserAccount>) => {
    setUserAccounts((prev) => {
      const next = prev.map((u) => (u.id === id ? { ...u, ...partial } : u));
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

      // Save to connectedAppsEvents state & localStorage
      setConnectedAppsEvents((prev) => {
        const next = [event, ...prev.filter((e) => e.id !== event.id)].slice(0, 40);
        try {
          localStorage.setItem('nova_connected_apps_events', JSON.stringify(next));
        } catch {}
        return next;
      });

      setStore((prev) => {
        const updatedDashboard = {
          ...prev.dashboard,
          lastEvent: event.type,
          lastSource: event.source,
          lastUpdatedAt: event.createdAt,
          syncStatus: 'bridge-online',
        };

        let updatedAlerts = [...(prev.alerts || [])];
        let updatedSanitaryReports = [...(prev.sanitaryReports || [])];

        // Specific handling depending on origin app & event type
        if (
          event.app === 'ONEC-Sanitaire' ||
          event.source?.includes('Sanitaire') ||
          event.type.startsWith('sanitary_') ||
          event.type === 'epidemic_alert' ||
          event.type === 'cs_report'
        ) {
          const newAlert: AlertItem = {
            id: event.id,
            title: event.payload?.title || `Alerte Sanitaire • ${event.type}`,
            date: new Date(event.createdAt).toLocaleDateString('fr-FR'),
            type: 'danger',
            commune: event.payload?.commune || 'Bukavu',
            lieu: event.payload?.quartier || 'Zone de surveillance',
            desc: event.payload?.description || event.payload?.motif || 'Investigation ou alerte clinique transmise par le personnel de santé',
            status: 'Nouveau',
          };
          updatedAlerts = [newAlert, ...updatedAlerts.filter((a) => a.id !== event.id)].slice(0, 15);

          if (event.payload?.commune) {
            updatedSanitaryReports = [
              {
                id: event.id,
                date: new Date(event.createdAt).toLocaleDateString('fr-FR'),
                commune: event.payload.commune,
                quartier: event.payload.quartier || 'Centre',
                maladie: event.payload.maladie || 'Cas Suspect / Alerte Épidémique',
                casConfirmes: Number(event.payload.casConfirmes) || 1,
                sourceEau: event.payload.sourceEau || 'Réseau local',
                statut: 'En cours',
              },
              ...updatedSanitaryReports,
            ];
          }
        } else if (
          event.app === 'EcoCollect Mobile' ||
          event.source?.includes('Collect') ||
          event.type === 'bon_collecte_valide' ||
          event.type === 'pesee_enregistree'
        ) {
          const addedWeight = Number(event.payload?.poidsTonnes) || (Number(event.payload?.poidsKg) ? Number(event.payload.poidsKg) / 1000 : 1.8);
          updatedDashboard.tonnageJour = +(updatedDashboard.tonnageJour + addedWeight).toFixed(1);
          updatedDashboard.tonnageSemaine = +(updatedDashboard.tonnageSemaine + addedWeight).toFixed(1);
          updatedDashboard.tonnageMois = +(updatedDashboard.tonnageMois + addedWeight).toFixed(1);

          const newAlert: AlertItem = {
            id: event.id,
            title: `EcoCollect • ${event.payload?.titre || 'Collecte Validée'} (+${addedWeight} T)`,
            date: new Date(event.createdAt).toLocaleDateString('fr-FR'),
            type: 'success',
            commune: event.payload?.commune || 'Bukavu',
            lieu: event.payload?.quartier || 'Zone active',
            desc: event.payload?.description || `Benne enregistrée à ${event.payload?.commune || 'Bukavu'} (${event.payload?.quartier || 'Zone active'})`,
            status: 'Validé',
          };
          updatedAlerts = [newAlert, ...updatedAlerts.filter((a) => a.id !== event.id)].slice(0, 15);
        } else if (
          event.app === 'EcoTri' ||
          event.source?.includes('EcoTri') ||
          event.type.startsWith('tri_') ||
          event.type === 'production_briquettes' ||
          event.type === 'ramassage_urgent' ||
          event.type === 'non_passage_signale' ||
          event.type === 'passage_collecte_confirme' ||
          event.type === 'signalement_public' ||
          event.type === 'commande_produits_verts' ||
          event.type === 'profil_actualise' ||
          event.type === 'system_test'
        ) {
          const addedTriKg = Number(event.payload?.poidsKg) || (event.type === 'tri_pesee' ? 120 : 0);
          if (addedTriKg > 0) {
            updatedDashboard.tauxTri = Math.min(65, +(updatedDashboard.tauxTri + 0.1).toFixed(1));
          }

          let alertType: 'warning' | 'danger' | 'info' | 'success' = 'info';
          let alertStatus = 'Nouveau';

          if (event.type === 'ramassage_urgent' || event.payload?.priority === 'URGENT') {
            alertType = 'danger';
            alertStatus = 'Urgent';
          } else if (event.type === 'non_passage_signale' || event.payload?.priority === 'HAUTE') {
            alertType = 'warning';
            alertStatus = 'Réclamation';
          } else if (event.type === 'passage_collecte_confirme') {
            alertType = 'success';
            alertStatus = 'Certifié';
          } else if (event.type === 'signalement_public') {
            alertType = 'warning';
            alertStatus = 'Signalement';
          } else if (event.type === 'commande_produits_verts') {
            alertType = 'success';
            alertStatus = 'Commande';
          }

          const alertTitle = event.payload?.title || (
            event.type === 'ramassage_urgent' ? 'Demande Urgente de Ramassage • EcoTri' :
            event.type === 'non_passage_signale' ? 'Réclamation Non-Passage Benne • EcoTri' :
            event.type === 'passage_collecte_confirme' ? 'Passage Benne Certifié • EcoTri' :
            event.type === 'signalement_public' ? 'Signalement Déchets Voie Publique • EcoTri' :
            event.type === 'commande_produits_verts' ? 'Commande Produits Écologiques • EcoTri' :
            event.type === 'profil_actualise' ? 'Actualisation Fiche Ménage • EcoTri' :
            `EcoTri Citoyen • ${event.payload?.typeRecyclage || 'Action Citoyenne'}`
          );

          const alertDesc = event.payload?.description || event.payload?.desc || 'Signalement ou action citoyenne transmise depuis l’application EcoTri Bukavu.';

          const newAlert: AlertItem = {
            id: event.id,
            title: alertTitle,
            date: new Date(event.createdAt).toLocaleDateString('fr-FR'),
            time: new Date(event.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
            type: alertType,
            commune: event.payload?.commune || 'Bukavu',
            lieu: event.payload?.quartier || event.payload?.address || 'Zone citoyenne',
            desc: alertDesc,
            status: alertStatus,
          };
          updatedAlerts = [newAlert, ...updatedAlerts.filter((a) => a.id !== event.id)].slice(0, 20);
        } else if (
          event.type === 'user_registered' ||
          event.type === 'signalement' ||
          event.type === 'mission' ||
          event.type === 'alert'
        ) {
          const alertText = event.payload?.description || event.payload?.title || 'Nouvelle activité reçue';
          const newAlert: AlertItem = {
            id: event.id,
            title: event.payload?.title || event.type,
            date: new Date(event.createdAt).toLocaleDateString('fr-FR'),
            type: event.payload?.priority === 'URGENT' || event.payload?.priority === 'HAUTE' ? 'danger' : 'info',
            commune: event.payload?.commune || 'Bukavu',
            desc: alertText,
            status: 'Nouveau',
          };
          updatedAlerts = [newAlert, ...updatedAlerts.filter((a) => a.id !== event.id)].slice(0, 15);
        }

        return {
          ...prev,
          dashboard: updatedDashboard,
          alerts: updatedAlerts,
          sanitaryReports: updatedSanitaryReports,
        };
      });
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


  // === Nyumba Kumi (10 Ménages), Réseaux Professionnels, Demandes, Interventions & Pesées ===
  const [nyumbaKumiUnits, setNyumbaKumiUnits] = useState<NyumbaKumiUnit[]>(() => {
    try {
      const saved = localStorage.getItem('nova_nk_units_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialNyumbaKumiUnits;
  });

  const [professionalNetworks, setProfessionalNetworks] = useState<ProfessionalNetwork[]>(() => {
    try {
      const saved = localStorage.getItem('nova_nk_networks_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialProfessionalNetworks;
  });

  const [nyumbaKumiRequests, setNyumbaKumiRequests] = useState<NyumbaKumiRequest[]>(() => {
    try {
      const saved = localStorage.getItem('nova_nk_requests_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialNyumbaKumiRequests;
  });

  const [nyumbaKumiInterventions, setNyumbaKumiInterventions] = useState<NyumbaKumiIntervention[]>(() => {
    try {
      const saved = localStorage.getItem('nova_nk_interventions_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialNyumbaKumiInterventions;
  });

  const [weighingComparisons, setWeighingComparisons] = useState<WeighingComparisonRecord[]>(() => {
    try {
      const saved = localStorage.getItem('nova_nk_weighings_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialWeighingComparisons;
  });

  useEffect(() => {
    try {
      localStorage.setItem('nova_nk_units_v1', JSON.stringify(nyumbaKumiUnits));
    } catch {}
  }, [nyumbaKumiUnits]);

  useEffect(() => {
    try {
      localStorage.setItem('nova_nk_networks_v1', JSON.stringify(professionalNetworks));
    } catch {}
  }, [professionalNetworks]);

  useEffect(() => {
    try {
      localStorage.setItem('nova_nk_requests_v1', JSON.stringify(nyumbaKumiRequests));
    } catch {}
  }, [nyumbaKumiRequests]);

  useEffect(() => {
    try {
      localStorage.setItem('nova_nk_interventions_v1', JSON.stringify(nyumbaKumiInterventions));
    } catch {}
  }, [nyumbaKumiInterventions]);

  useEffect(() => {
    try {
      localStorage.setItem('nova_nk_weighings_v1', JSON.stringify(weighingComparisons));
    } catch {}
  }, [weighingComparisons]);

  const addNyumbaKumiUnit = (
    unit: Omit<NyumbaKumiUnit, 'id' | 'code' | 'tauxEnlevementPct'> & { code?: string }
  ): NyumbaKumiUnit => {
    const communeCode = unit.commune === 'Ibanda' ? 'IBD' : unit.commune === 'Kadutu' ? 'KDT' : 'BGR';
    const qCode = unit.quartier.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase() || 'QRT';
    const newCode = unit.code || `NK-${communeCode}-${qCode}-${String(nyumbaKumiUnits.length + 1).padStart(2, '0')}`;
    const cap = Math.max(1, unit.capacitePeseeMenagesKgSemaine);
    const tauxEnlevementPct = Math.min(100, Math.round((unit.peseeEntrepriseKgSemaine / cap) * 100));
    const newUnit: NyumbaKumiUnit = {
      ...unit,
      id: `nk-${Date.now()}`,
      code: newCode,
      tauxEnlevementPct,
    };

    setNyumbaKumiUnits((prev) => [newUnit, ...prev]);

    setProfessionalNetworks((prev) =>
      prev.map((net) =>
        net.id === unit.reseauProfessionnelId
          ? { ...net, membresAffilies: net.membresAffilies + 1 }
          : net
      )
    );

    const diff = newUnit.capacitePeseeMenagesKgSemaine - newUnit.peseeEntrepriseKgSemaine;
    const initialWeighing: WeighingComparisonRecord = {
      id: `pes-${Date.now()}`,
      nyumbaKumiId: newUnit.id,
      nyumbaKumiNom: newUnit.chefNom,
      commune: newUnit.commune,
      quartier: newUnit.quartier,
      avenue: newUnit.avenue,
      periode: 'Semaine en cours (S-49)',
      capaciteMenagesKg: newUnit.capacitePeseeMenagesKgSemaine,
      peseeMenagesKg: newUnit.peseeMenagesDeclareeKgSemaine,
      entrepriseNom: newUnit.entrepriseAssignee,
      peseeEntrepriseKg: newUnit.peseeEntrepriseKgSemaine,
      bordereauRef: `BORD-${new Date().getFullYear()}-${Math.floor(1100 + Math.random() * 8800)}`,
      date: new Date().toISOString().split('T')[0],
      statut: diff > 60 ? 'Déficit collecte' : diff < 0 ? 'Surplus constaté' : 'Conforme',
    };
    setWeighingComparisons((prev) => [initialWeighing, ...prev]);

    return newUnit;
  };

  const updateNyumbaKumiUnit = (id: string, partial: Partial<NyumbaKumiUnit>) => {
    setNyumbaKumiUnits((prev) =>
      prev.map((nk) => {
        if (nk.id !== id) return nk;
        const merged = { ...nk, ...partial };
        const cap = Math.max(1, merged.capacitePeseeMenagesKgSemaine);
        merged.tauxEnlevementPct =
          partial.tauxEnlevementPct ?? Math.min(100, Math.round((merged.peseeEntrepriseKgSemaine / cap) * 100));
        return merged;
      })
    );
  };

  const addProfessionalNetwork = (
    network: Omit<ProfessionalNetwork, 'id' | 'code'> & { code?: string }
  ): ProfessionalNetwork => {
    const newNet: ProfessionalNetwork = {
      ...network,
      id: `res-${Date.now()}`,
      code: network.code || `RES-NK-${String(professionalNetworks.length + 1).padStart(2, '0')}`,
    };
    setProfessionalNetworks((prev) => [newNet, ...prev]);
    return newNet;
  };

  const addNyumbaKumiRequest = (
    request: Omit<NyumbaKumiRequest, 'id' | 'code'>
  ): NyumbaKumiRequest => {
    const newReq: NyumbaKumiRequest = {
      ...request,
      id: `req-nk-${Date.now()}`,
      code: `DEM-NK-${new Date().getFullYear()}-${String(nyumbaKumiRequests.length + 1).padStart(2, '0')}`,
    };
    setNyumbaKumiRequests((prev) => [newReq, ...prev]);

    setStore((prev) => ({
      ...prev,
      alerts: [
        {
          id: newReq.id,
          title: `Demande Nyumba Kumi (${newReq.code})`,
          desc: `${newReq.titre} — ${newReq.nyumbaKumiNom} (${newReq.commune}, ${newReq.quartier})`,
          commune: newReq.commune,
          lieu: `${newReq.quartier} • ${newReq.avenue}`,
          date: newReq.dateCreation,
          time: 'À l’instant',
          type: newReq.priorite === 'Critique' ? 'danger' : 'warning',
          status: newReq.statut,
        },
        ...(prev.alerts || []),
      ],
    }));

    return newReq;
  };

  const updateNyumbaKumiRequestStatus = (id: string, statut: NyumbaKumiRequest['statut']) => {
    setNyumbaKumiRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, statut } : req))
    );
  };

  const addNyumbaKumiIntervention = (
    intervention: Omit<NyumbaKumiIntervention, 'id' | 'code'>
  ): NyumbaKumiIntervention => {
    const newInt: NyumbaKumiIntervention = {
      ...intervention,
      id: `int-nk-${Date.now()}`,
      code: `INT-NK-${new Date().getFullYear()}-${String(nyumbaKumiInterventions.length + 1).padStart(2, '0')}`,
    };
    setNyumbaKumiInterventions((prev) => [newInt, ...prev]);
    return newInt;
  };

  const updateNyumbaKumiInterventionStatus = (id: string, statut: NyumbaKumiIntervention['statut']) => {
    setNyumbaKumiInterventions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, statut } : item))
    );
  };

  const addWeighingComparison = (
    record: Omit<WeighingComparisonRecord, 'id' | 'statut'>
  ): WeighingComparisonRecord => {
    const diff = record.capaciteMenagesKg - record.peseeEntrepriseKg;
    const statut: WeighingComparisonRecord['statut'] =
      diff > 60 ? 'Déficit collecte' : diff < 0 ? 'Surplus constaté' : 'Conforme';
    const newRecord: WeighingComparisonRecord = {
      ...record,
      id: `pes-${Date.now()}`,
      statut,
    };

    setWeighingComparisons((prev) => [newRecord, ...prev]);

    setNyumbaKumiUnits((prev) =>
      prev.map((nk) => {
        if (nk.id !== record.nyumbaKumiId) return nk;
        const cap = Math.max(1, record.capaciteMenagesKg);
        return {
          ...nk,
          capacitePeseeMenagesKgSemaine: record.capaciteMenagesKg,
          peseeMenagesDeclareeKgSemaine: record.peseeMenagesKg,
          peseeEntrepriseKgSemaine: record.peseeEntrepriseKg,
          tauxEnlevementPct: Math.min(100, Math.round((record.peseeEntrepriseKg / cap) * 100)),
          statut: statut === 'Déficit collecte' ? 'Vigilance' : 'Actif',
        };
      })
    );

    if (statut === 'Déficit collecte') {
      setStore((prev) => ({
        ...prev,
        alerts: [
          {
            id: `alert-pes-${Date.now()}`,
            title: `Déficit de pesée Nyumba Kumi (${record.avenue})`,
            desc: `Capacité ménages ${record.capaciteMenagesKg} kg vs pesée ${record.entrepriseNom} ${record.peseeEntrepriseKg} kg (-${diff} kg).`,
            commune: record.commune,
            lieu: `${record.quartier} • ${record.avenue}`,
            date: record.date,
            time: 'À l’instant',
            type: 'warning',
            status: 'À traiter',
          },
          ...(prev.alerts || []),
        ],
      }));
    }

    return newRecord;
  };

  const resetNyumbaKumiData = () => {
    setNyumbaKumiUnits(initialNyumbaKumiUnits);
    setProfessionalNetworks(initialProfessionalNetworks);
    setNyumbaKumiRequests(initialNyumbaKumiRequests);
    setNyumbaKumiInterventions(initialNyumbaKumiInterventions);
    setWeighingComparisons(initialWeighingComparisons);
    try {
      localStorage.removeItem('nova_nk_units_v1');
      localStorage.removeItem('nova_nk_networks_v1');
      localStorage.removeItem('nova_nk_requests_v1');
      localStorage.removeItem('nova_nk_interventions_v1');
      localStorage.removeItem('nova_nk_weighings_v1');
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
        updateRoleConfig,
        resetRoleConfigs,
        userAccounts,
        addUserAccount,
        updateUserAccount,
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
        connectedAppsEvents,
        triggerConnectedAppSimulation,
        nyumbaKumiUnits,
        addNyumbaKumiUnit,
        updateNyumbaKumiUnit,
        professionalNetworks,
        addProfessionalNetwork,
        nyumbaKumiRequests,
        addNyumbaKumiRequest,
        updateNyumbaKumiRequestStatus,
        nyumbaKumiInterventions,
        addNyumbaKumiIntervention,
        updateNyumbaKumiInterventionStatus,
        weighingComparisons,
        addWeighingComparison,
        resetNyumbaKumiData,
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
