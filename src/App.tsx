import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { AuthProvider } from './context/AuthContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { OverviewView } from './views/OverviewView';
import { DispatchCenterView } from './views/DispatchCenterView';
import { CommunesView } from './views/CommunesView';
import { EntreprisesView } from './views/EntreprisesView';
import { StatistiquesView } from './views/StatistiquesView';
import { AiInsightsView } from './views/AiInsightsView';
import { SanitaryView } from './views/SanitaryView';
import { SettingsView } from './views/SettingsView';
import { PatchDataView } from './views/PatchDataView';
import { DecisionSupportView } from './views/DecisionSupportView';
import { CityRegistryView } from './views/CityRegistryView';
import { NyumbaKumiView } from './views/NyumbaKumiView';
import { UserProfileModal } from './components/UserProfileModal';
import { Lock, ArrowLeft, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { EASE_OUT_EXPO } from './components/MotionPrimitives';

const DashboardContent: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    isPageAllowed,
    activeRole,
    roleConfigs,
    setActiveRole,
    isProfileModalOpen,
    setIsProfileModalOpen,
  } = useStore();

  const currentRoleConfig = roleConfigs[activeRole] || roleConfigs['super_admin'];

  const renderActiveView = () => {
    // Permission guard for the active role
    if (!isPageAllowed(currentPage)) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center justify-center mb-5">
            <Lock className="w-8 h-8" />
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-200 dark:border-amber-800 mb-3">
            Accès Restreint • Profil {currentRoleConfig.label}
          </span>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white max-w-md">
            Ce module n’est pas accessible avec votre profil actuel
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mt-2 mb-6">
            Votre profil actif (<strong className="text-slate-700 dark:text-slate-300">{currentRoleConfig.label}</strong>) est configuré pour accéder uniquement aux modules autorisés. Vous pouvez ajuster les autorisations dans les Paramètres ou basculer en mode Super Administrateur.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setCurrentPage(currentRoleConfig.allowedPages[0] || 'dispatch')}
              className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour à mon module principal</span>
            </button>

            <button
              onClick={() => setActiveRole('super_admin')}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Passer en Super Administrateur (Tout voir)</span>
            </button>
          </div>
        </div>
      );
    }

    switch (currentPage) {
      case 'overview':
        return <OverviewView />;
      case 'dispatch':
        return <DispatchCenterView />;
      case 'decision-support':
        return <DecisionSupportView />;
      case 'communes':
        return <CommunesView />;
      case 'entreprises':
        return <EntreprisesView />;
      case 'city-registry':
        return <CityRegistryView />;
      case 'nyumba-kumi':
        return <NyumbaKumiView />;
      case 'statistiques':
        return <StatistiquesView />;
      case 'ai-insights':
        return <AiInsightsView />;
      case 'sanitary':
        return <SanitaryView />;
      case 'settings':
        return <SettingsView />;
      case 'patch-data':
        return <PatchDataView />;
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-[#0b0f17] text-slate-900 dark:text-slate-100 antialiased font-sans overflow-hidden transition-colors duration-200">
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Persistent Navigation Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Dynamic Context Header */}
          <Header />

          {/* Scrollable Viewport */}
          <main className="flex-1 overflow-y-auto p-6 sm:p-8 bg-slate-50 dark:bg-[#0b0f17]">
            <div className="max-w-7xl mx-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                >
                  {renderActiveView()}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>

      {/* Global Profile Editor Modal */}
      <UserProfileModal isOpen={isProfileModalOpen} onClose={() => setIsProfileModalOpen(false)} />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <AuthProvider>
          <DashboardContent />
        </AuthProvider>
      </StoreProvider>
    </MotionConfig>
  );
}
