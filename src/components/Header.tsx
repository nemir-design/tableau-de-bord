import React, { useState, useRef, useEffect } from 'react';
import {
  RotateCcw,
  ShieldCheck,
  Bell,
  Search,
  X,
  ArrowRight,
  Radio,
  MapPin,
  Building2,
  BarChart3,
  AlertTriangle,
  Database,
  KeyRound,
  LogIn,
  User,
  Edit3,
  Settings as SettingsIcon,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { NavigationPage } from '../types';
import { AuthModal } from './AuthModal';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface SearchItem {
  id: string;
  label: string;
  sublabel: string;
  page: NavigationPage;
  icon: React.ReactNode;
  badge: string;
}

export const Header: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    resetStore,
    firebaseConnected,
    currentUserProfile,
    setIsProfileModalOpen,
    roleConfigs,
    activeRole,
  } = useStore();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const searchDirectory: SearchItem[] = [
    {
      id: 'dispatch',
      label: 'Centre de Dispatching & Directives',
      sublabel: 'Triage IA des plaintes, affectation aux entreprises et contrôle des preuves photos',
      page: 'dispatch',
      icon: <Radio className="w-4 h-4 text-blue-600" />,
      badge: 'Opérations',
    },
    {
      id: 'nyumba-kumi',
      label: 'Nyumba Kumi (Chefs de 10 Ménages)',
      sublabel: 'Profils par avenue/quartier/commune, réseaux pro, demandes, interventions & pesées',
      page: 'nyumba-kumi',
      icon: <User className="w-4 h-4 text-indigo-600" />,
      badge: 'Territoire',
    },
    {
      id: 'ibanda',
      label: 'Commune d’Ibanda (Conforme 91%)',
      sublabel: 'Quartiers Ndiozi, Ndendere, Panzi • Opérateur EcoPro Bukavu',
      page: 'communes',
      icon: <MapPin className="w-4 h-4 text-emerald-600" />,
      badge: 'Territoire',
    },
    {
      id: 'kadutu',
      label: 'Commune de Kadutu (Vigilance 78%)',
      sublabel: 'Cimpunda, Mosala, Nkafu • Marché Central & déficit de bennes • Sani-Ville',
      page: 'communes',
      icon: <MapPin className="w-4 h-4 text-amber-600" />,
      badge: 'Prioritaire',
    },
    {
      id: 'bagira',
      label: 'Commune de Bagira (84%)',
      sublabel: 'Lumumba, Nyakavogo, Kasha • Kivu Environnement & Régie',
      page: 'communes',
      icon: <MapPin className="w-4 h-4 text-blue-600" />,
      badge: 'Territoire',
    },
    {
      id: 'ecopro',
      label: 'EcoPro Bukavu SARL',
      sublabel: 'Concessionnaire d’Ibanda • 5 camions-bennes 8T • Contrat municipal',
      page: 'entreprises',
      icon: <Building2 className="w-4 h-4 text-emerald-600" />,
      badge: 'Entreprise',
    },
    {
      id: 'saniville',
      label: 'Sani-Ville Kivu SARL',
      sublabel: 'Concessionnaire de Kadutu • 6 bennes (2 renforts requis)',
      page: 'entreprises',
      icon: <Building2 className="w-4 h-4 text-amber-600" />,
      badge: 'Entreprise',
    },
    {
      id: 'kivuenvironnement',
      label: 'Kivu Environnement',
      sublabel: 'Concessionnaire de Bagira • Flotte 3 camions-bennes',
      page: 'entreprises',
      icon: <Building2 className="w-4 h-4 text-blue-600" />,
      badge: 'Entreprise',
    },
    {
      id: 'stats-tonnage',
      label: 'Statistiques & Tonnage Mensuel (1 122 T)',
      sublabel: 'Analyse des 86.3% de couverture du gisement urbain et projections 2026',
      page: 'statistiques',
      icon: <BarChart3 className="w-4 h-4 text-purple-600" />,
      badge: 'Analytique',
    },
    {
      id: 'decision',
      label: 'Aide à la Décision Municipale',
      sublabel: 'Recommandations stratégiques et arbitrages pour le Maire et les Bourgmestres',
      page: 'decision-support',
      icon: <ShieldCheck className="w-4 h-4 text-indigo-600" />,
      badge: 'Gouvernance',
    },
  ];

  const filteredResults = searchQuery.trim() === ''
    ? searchDirectory.slice(0, 5)
    : searchDirectory.filter(
        item =>
          item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.sublabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.badge.toLowerCase().includes(searchQuery.toLowerCase())
      );

  // Close search and profile dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(e.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const titles: Record<NavigationPage, { title: string; subtitle: string }> = {
    overview: {
      title: 'NOVA Dashboard Décisionnel',
      subtitle: 'Déchets & Assainissement • Santé Publique • Gouvernance & Données (Bukavu)',
    },
    dispatch: {
      title: 'Centre de Dispatching & Directives aux Entreprises',
      subtitle: 'Triage IA des plaintes citoyennes, arbitrage des affectations, émission des directives et contrôle des preuves',
    },
    'decision-support': {
      title: 'Aide à la Décision & Plans d’Action Stratégiques',
      subtitle: 'Rapports d’orientation, matrice d’arbitrage et recommandations d’aménagement',
    },
    communes: {
      title: 'Gestion des Communes & Ménages',
      subtitle: 'Ibanda, Kadutu, Bagira — Quartiers, ménages abonnés, prestataires & points noirs',
    },
    entreprises: {
      title: 'Gestion des Entreprises & Flotte',
      subtitle: 'Suivi des prestataires, contrats municipaux, zones d’action et logistique des bennes',
    },
    'city-registry': {
      title: 'Registre de la Ville & Recensement Urbain',
      subtitle: 'Recensement exhaustif et géolocalisé des ménages, parcelles et entreprises assujetties à Bukavu',
    },
    'nyumba-kumi': {
      title: 'Nyumba Kumi (Chefs de 10 Ménages) & Réseaux Pro',
      subtitle: 'Profils, dénombrement par avenue/quartier/commune/ville, demandes, interventions et pesées ménages vs entreprises',
    },
    statistiques: {
      title: 'Statistiques & Indicateurs Territoriaux',
      subtitle: 'Analyse détaillée des tonnages, efficience des circuits et indicateurs territoriaux',
    },
    'ai-insights': {
      title: 'Intelligence Artificielle & Prospective',
      subtitle: 'Analyses prédictives, détection des anomalies et aide à la décision opérationnelle',
    },
    sanitary: {
      title: 'Surveillance Sanitaire & Épidémiologique',
      subtitle: 'Corrélation entre dépôts sauvages, eaux stagnantes, relais communautaires et foyers infectieux',
    },
    settings: {
      title: 'Paramètres du Système & Firebase',
      subtitle: 'Synchronisation Cloud, clés SDK, seuils IA et rôles des administrateurs',
    },
    'patch-data': {
      title: 'Registre Opérationnel & Pesées',
      subtitle: 'Bordereaux de pesée, fiches d’intervention de terrain et traçabilité des déchets',
    },
  };

  const currentInfo = titles[currentPage] || {
    title: 'NOVA Dashboard Décisionnel',
    subtitle: 'Observatoire Numérique de Gestion des Déchets et de la Santé',
  };

  const handleReset = () => {
    if (window.confirm('Voulez-vous réinitialiser toutes les données aux valeurs par défaut ?')) {
      resetStore();
    }
  };

  return (
    <header className="h-16 bg-white dark:bg-[#151821] border-b border-slate-200 dark:border-slate-800 px-6 sm:px-8 flex items-center justify-between gap-4 sticky top-0 z-20 shrink-0 transition-colors duration-200">
      <div className="shrink-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
          >
            <h2 className="text-xl font-bold text-slate-800 dark:text-white tracking-tight leading-none">{currentInfo.title}</h2>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">{currentInfo.subtitle}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Global Interactive Search Bar */}
      <div ref={searchContainerRef} className="relative flex-1 max-w-md mx-4 hidden md:block">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            onFocus={() => setIsSearchOpen(true)}
            placeholder="Rechercher une commune, un quartier, une entreprise, un tonnage..."
            className="w-full pl-9 pr-8 py-2 bg-slate-100 dark:bg-[#1e222d] hover:bg-slate-100/80 dark:hover:bg-[#252a38] focus:bg-white dark:focus:bg-[#1e222d] text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl border border-transparent focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-950 outline-none transition"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setIsSearchOpen(false);
              }}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dropdown Results */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
              className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden z-50"
            >
              <div className="px-3.5 py-2 bg-slate-50 dark:bg-[#252833] border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-semibold">
                <span>{searchQuery ? 'Résultats correspondants' : 'Suggestions rapides'}</span>
                <span className="text-[10px] text-slate-400">Cliquez pour accéder</span>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {filteredResults.length > 0 ? (
                  filteredResults.map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentPage(item.page);
                        setIsSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full text-left p-3 hover:bg-slate-50 dark:hover:bg-[#282c37] transition flex items-start gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition">
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-500 truncate transition">
                            {item.label}
                          </span>
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shrink-0">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">{item.sublabel}</p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 group-hover:text-blue-500 group-hover:translate-x-0.5 shrink-0 self-center transition" />
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-xs text-slate-500 dark:text-slate-400">
                    Aucun résultat trouvé pour "{searchQuery}".
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-3">
        {/* Firebase Live Synchronizer indicator */}
        <div
          title="Connecté à Cloud Firestore : observatoire-de-surveillance"
          className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <Database className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
          <span>Firebase Actif</span>
        </div>

        {/* Notification Bell with alert dot */}
        <div
          onClick={() => setCurrentPage('overview')}
          title="Centre d'alertes"
          className="relative text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer p-1.5 transition"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 border-2 border-white dark:border-[#151821] rounded-full"></span>
        </div>

        {/* Quick Reset */}
        <button
          onClick={handleReset}
          title="Réinitialiser les données de démonstration"
          className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {/* User Profile Trigger with dynamic initials & quick menu */}
        <div ref={profileMenuRef} className="relative">
          <div
            onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-800 cursor-pointer hover:opacity-95 transition group select-none"
            title="Mon Profil & Session"
          >
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center justify-end gap-1">
                <span>{currentUserProfile.name}</span>
                <ShieldCheck className={`w-3.5 h-3.5 ${user ? 'text-emerald-500' : 'text-blue-500'}`} />
              </p>
              <div className="flex items-center justify-end gap-1.5 mt-0.5">
                <span className={`px-1.5 py-0.2 rounded font-bold text-[9px] uppercase tracking-wider border ${
                  roleConfigs[currentUserProfile.role]?.badgeColor || 'bg-blue-100 text-blue-800 border-blue-200'
                }`}>
                  {roleConfigs[currentUserProfile.role]?.label.split('(')[0] || 'Super Admin'}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium truncate max-w-[120px]">
                  {currentUserProfile.department.split('-')[0]}
                </span>
                <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
              </div>
            </div>

            <div className="w-9 h-9 bg-slate-200 dark:bg-slate-700 rounded-xl border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden shrink-0 relative">
              <div className={`w-full h-full bg-gradient-to-tr ${currentUserProfile.avatarColor || 'from-blue-600 to-indigo-700'} flex items-center justify-center text-white font-bold text-xs tracking-wider`}>
                {currentUserProfile.name
                  ? currentUserProfile.name
                      .split(' ')
                      .map(n => n[0])
                      .filter(Boolean)
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()
                  : 'GK'}
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-white dark:border-slate-800 rounded-full"></span>
            </div>
          </div>

          {/* Profile Dropdown Menu */}
          <AnimatePresence>
            {isProfileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
                className="absolute top-full right-0 mt-2 w-72 bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden z-50"
              >
                {/* Profile Card Header */}
                <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151821]/80">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${currentUserProfile.avatarColor || 'from-blue-600 to-indigo-700'} flex items-center justify-center text-white font-bold text-sm shadow-xs`}>
                      {currentUserProfile.name
                        ? currentUserProfile.name
                            .split(' ')
                            .map(n => n[0])
                            .filter(Boolean)
                            .slice(0, 2)
                            .join('')
                            .toUpperCase()
                        : 'GK'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {currentUserProfile.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {currentUserProfile.email}
                      </p>
                      <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                        {roleConfigs[currentUserProfile.role]?.label.split('(')[0] || 'Super Admin'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Menu Actions */}
                <div className="p-2 space-y-1">
                  <button
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      setIsProfileModalOpen(true);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:text-blue-600 dark:hover:text-blue-400 transition"
                  >
                    <Edit3 className="w-4 h-4 text-blue-500" />
                    <span>Modifier mon profil</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      setCurrentPage('settings');
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <SettingsIcon className="w-4 h-4 text-slate-400" />
                    <span>Paramètres & Permissions</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsProfileMenuOpen(false);
                      setIsAuthModalOpen(true);
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <KeyRound className="w-4 h-4 text-amber-500" />
                    <span>Session Firebase Auth</span>
                  </button>

                  {user && (
                    <button
                      onClick={async () => {
                        setIsProfileMenuOpen(false);
                        await logout();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition border-t border-slate-100 dark:border-slate-800 pt-2 mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Se déconnecter</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Firebase Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </header>
  );
};
