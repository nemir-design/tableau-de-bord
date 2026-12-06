import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { SplashScreen } from './components/SplashScreen';
import { PinScreen } from './components/PinScreen';
import { ValidationScreen } from './components/ValidationScreen';
import { MobileHeader } from './components/MobileHeader';
import { DrawerMenu } from './components/DrawerMenu';
import { SynchroToast } from './components/SynchroToast';
import { publishDashboardEvent } from './lib/dashboardBridge';

// 6 Modular Enterprise Views
import { AccueilView } from './components/views/AccueilView';
import { DemandesView } from './components/views/DemandesView';
import { OrdreDuJourView } from './components/views/OrdreDuJourView';
import { InterventionsView } from './components/views/InterventionsView';
import { HistoriqueRapportsView } from './components/views/HistoriqueRapportsView';
import { SignalementsView } from './components/views/SignalementsView';
import { EntreprisePubliqueView } from './components/views/EntreprisePubliqueView';

// Mairie Supervision View (Full collaboration loop)
import { MairieSuperviseurView } from './components/views/MairieSuperviseurView';

// Modals
import { ReglagesModal } from './components/modals/ReglagesModal';
import { AssistanceModal } from './components/modals/AssistanceModal';

// Types & Data
import {
  ScreenView,
  UserRole,
  PortalPerspective,
  EnterpriseTab,
  DemandeMairie,
  SignalementDifficulte,
  MotifRefus,
  EntreprisePubliqueInfo,
  TypeDifficulte
} from './types';
import {
  INITIAL_DEMANDES_MAIRIE,
  INITIAL_SIGNALEMENTS,
  INITIAL_ENTREPRISE_PUBLIQUE
} from './data/coordinationData';

export function App() {
  // Screen flow: splash -> pin -> validation -> dashboard
  const [currentScreen, setCurrentScreen] = useState<ScreenView>('splash');
  const [role, setRole] = useState<UserRole>('superviseur');
  const [enteredPin, setEnteredPin] = useState('');

  // Portal Perspective: 'entreprise' (ABC Collecte) OR 'mairie' (Régulation NOVA)
  const [perspective, setPerspective] = useState<PortalPerspective>('entreprise');

  // Active Tab for the 6 enterprise modules
  const [activeTab, setActiveTab] = useState<EnterpriseTab>('accueil');

  // Coordination Data States
  const [demandes, setDemandes] = useState<DemandeMairie[]>(INITIAL_DEMANDES_MAIRIE);
  const [signalements, setSignalements] = useState<SignalementDifficulte[]>(INITIAL_SIGNALEMENTS);
  const [entrepriseInfo] = useState<EntreprisePubliqueInfo>(INITIAL_ENTREPRISE_PUBLIQUE);

  // App UI States
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncComplete, setSyncComplete] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  // Feedback Notification Toast Message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 4000);
  };

  // Skip / PIN success handlers
  const handlePinSuccess = (pin: string, detectedRole: UserRole) => {
    setEnteredPin(pin);
    setRole(detectedRole);
    setCurrentScreen('validation');
  };

  const handleSkipToDashboard = (selectedRole: UserRole = 'superviseur') => {
    setRole(selectedRole);
    setCurrentScreen('dashboard');
  };

  // Synchronisation action
  const handleTriggerSync = () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setSyncComplete(false);

    setTimeout(() => {
      setIsSyncing(false);
      setSyncComplete(true);
      showNotification('Synchronisé avec le serveur de régulation NOVA.');
      setTimeout(() => {
        setSyncComplete(false);
      }, 3000);
    }, 1500);
  };

  // Toggle perspective (Entreprise ↔ Mairie)
  const handleTogglePerspective = () => {
    setPerspective((prev) => {
      const next = prev === 'entreprise' ? 'mairie' : 'entreprise';
      showNotification(
        next === 'entreprise'
          ? 'Basculé sur l’Espace Entreprise (ABC Collecte)'
          : 'Basculé sur le Portail Régulation (Mairie / NOVA)'
      );
      return next;
    });
  };

  // 1. Accepter une demande émise par la Mairie
  const handleAccepterDemande = (
    id: string,
    datePrevue: string,
    heurePrevue: string,
    equipe: string,
    vehicule: string,
    note?: string
  ) => {
    setDemandes((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              statut: 'acceptee',
              datePrevue,
              heurePrevue,
              equipeAssignee: equipe,
              vehiculeAssigne: vehicule,
              noteAcceptation: note || 'Mission acceptée par l’entreprise.',
            }
          : d
      )
    );
    showNotification(
      `Mission ${id} acceptée ! Programmée pour ${datePrevue} à ${heurePrevue} (${equipe}).`
    );
  };

  // 2. Refuser une demande émise par la Mairie avec motif obligatoire
  const handleRefuserDemande = (
    id: string,
    motif: MotifRefus,
    justification: string
  ) => {
    setDemandes((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              statut: 'refusee',
              motifRefus: motif,
              justificationRefus: justification,
              dateRefus: '11/09/2026',
            }
          : d
      )
    );
    showNotification(
      `Mission ${id} refusée. Motif et justification transmis à la Mairie.`
    );
  };

  // 3. Commencer l'intervention sur le terrain
  const handleStartIntervention = (demandeId: string) => {
    setDemandes((prev) =>
      prev.map((d) =>
        d.id === demandeId
          ? {
              ...d,
              statut: 'en_cours',
              dateDebutIntervention: '11/09/2026 10:30',
              gpsConfirme: true,
            }
          : d
      )
    );
    setActiveTab('interventions');
    showNotification(`Intervention démarrée sur place ! GPS confirmé.`);
  };

  // 4. Envoyer le rapport avec preuves photos avant/après (ou avec difficulté)
  const handleSubmitRapport = (
    demandeId: string,
    photoAvant: string,
    photoApres: string,
    commentaire: string,
    poidsEstimeKg?: number,
    statutValidation?: 'succes' | 'avec_difficulte' | 'bloquee',
    typeDifficulte?: TypeDifficulte,
    difficulteDetails?: string
  ) => {
    setDemandes((prev) =>
      prev.map((d) =>
        d.id === demandeId
          ? {
              ...d,
              statut: statutValidation === 'bloquee' ? 'reintervention' : 'terminee',
              photoAvant,
              photoApres,
              commentaireRapport: commentaire,
              poidsEstimeKg,
              dateFinIntervention: '16/09/2026 11:15',
              statutValidation,
              typeDifficulte,
              difficulteRencontree: difficulteDetails,
            }
          : d
      )
    );
    if (statutValidation === 'bloquee' || statutValidation === 'avec_difficulte') {
      showNotification(
        `Mission ${demandeId} enregistrée avec difficulté signalée à la Mairie !`
      );
    } else {
      showNotification(
        `Rapport et photos avant/après envoyés à la Mairie pour validation !`
      );
    }
  };

  // 4b. Créer une nouvelle mission terrain directement par l'entreprise
  const handleCreateMission = (newDemande: DemandeMairie) => {
    setDemandes((prev) => [newDemande, ...prev]);
    showNotification(`Nouvelle mission ${newDemande.id} créée avec succès !`);
  };

  // 5. Mairie valide le rapport
  const handleValiderRapportMairie = (demandeId: string, commentaire: string) => {
    setDemandes((prev) =>
      prev.map((d) =>
        d.id === demandeId
          ? {
              ...d,
              statut: 'validee_mairie',
              decisionMairie: 'validee',
              dateValidationMairie: '11/09/2026 • 11h45',
              commentaireMairie: commentaire,
            }
          : d
      )
    );
    showNotification(`Mission ${demandeId} validée par la Mairie !`);
  };

  // 6. Mairie demande une ré-intervention
  const handleDemanderReinterventionMairie = (demandeId: string, motif: string) => {
    setDemandes((prev) =>
      prev.map((d) =>
        d.id === demandeId
          ? {
              ...d,
              statut: 'reintervention',
              decisionMairie: 'nouvelle_intervention',
              commentaireMairie: motif,
            }
          : d
      )
    );
    showNotification(`Nouvelle intervention demandée pour la mission ${demandeId}.`);
  };

  // 7. Ajouter un signalement de difficulté terrain
  const handleAddSignalement = (newSig: SignalementDifficulte) => {
    setSignalements((prev) => [newSig, ...prev]);
    showNotification(
      `Difficulté "${newSig.typeLabel}" signalée et transmise à la Mairie.`
    );
  };

  // 8. Arbitrage Mairie sur une difficulté
  const handleDeciderSignalementMairie = (
    signalementId: string,
    decision: 'reprogrammee' | 'cloturee' | 'menage_contacte',
    commentaire: string
  ) => {
    setSignalements((prev) =>
      prev.map((s) =>
        s.id === signalementId
          ? {
              ...s,
              statutMairie: decision,
              decisionCommentaire: commentaire,
              decisionDate: '11/09/2026 • 11h50',
            }
          : s
      )
    );
    showNotification(`Arbitrage Mairie enregistré : ${decision.replace('_', ' ')}.`);
  };

  // 9. Mairie émet une nouvelle demande/directive
  const handleAddDemandeMairie = (nouvelle: DemandeMairie) => {
    setDemandes((prev) => [nouvelle, ...prev]);
    showNotification(`Nouvelle directive ${nouvelle.id} transmise à ABC Collecte !`);
  };

  // 1. Splash Screen View
  if (currentScreen === 'splash') {
    return (
      <SplashScreen
        onFinish={() => setCurrentScreen('pin')}
        onSkip={() => handleSkipToDashboard('superviseur')}
      />
    );
  }

  // 2. PIN Entry Screen
  if (currentScreen === 'pin') {
    return (
      <PinScreen
        onSuccess={handlePinSuccess}
        onSkipToDashboard={() => handleSkipToDashboard('superviseur')}
      />
    );
  }

  // 3. Validation Success Screen
  if (currentScreen === 'validation') {
    return (
      <ValidationScreen
        pin={enteredPin}
        role={role}
        onContinue={() => setCurrentScreen('dashboard')}
      />
    );
  }

  const handlePublishActivity = (type: string, payload: Record<string, any>) => {
    publishDashboardEvent('EcoCollect Mobile', type, payload, 'EcoCollect Mobile');
  };

  // 4. Main App Interface
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center text-slate-900 font-sans antialiased">
      {/* Centered Mobile Frame */}
      <div className="w-full max-w-md min-h-screen bg-white shadow-md flex flex-col relative border-x border-slate-200">
        {/* Sync Toast Feedback */}
        <SynchroToast
          isSyncing={isSyncing}
          syncComplete={syncComplete}
          itemCount={demandes.length + signalements.length}
        />

        {/* Custom Toast Banner */}
        {toastMessage && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-xs w-full px-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="bg-slate-900 text-white px-3.5 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center justify-between gap-2 border border-slate-700">
              <span>{toastMessage}</span>
              <button
                onClick={() => setToastMessage(null)}
                className="text-slate-400 hover:text-white font-bold text-sm"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Mobile Header (hidden on Planning, Interventions and Historique screens which have their dedicated native navigation) */}
        {activeTab !== 'ordre_du_jour' && activeTab !== 'interventions' && activeTab !== 'historique_rapports' && (
          <MobileHeader
            perspective={perspective}
            onTogglePerspective={handleTogglePerspective}
            onOpenMenu={() => setIsDrawerOpen(true)}
            onOpenReglages={() => setActiveModal('reglages')}
            onOpenAssistance={() => setActiveModal('assistance')}
            onSync={handleTriggerSync}
            isSyncing={isSyncing}
            isOffline={isOfflineMode}
          />
        )}

        {/* Perspective: ENTREPRISE */}
        {perspective === 'entreprise' ? (
          <>
            {/* Top Return to Home bar when navigating inside a section (except Planning, Interventions and Historique which have their own back buttons) */}
            {activeTab !== 'accueil' && activeTab !== 'ordre_du_jour' && activeTab !== 'interventions' && activeTab !== 'historique_rapports' && (
              <div className="bg-white border-b border-slate-200 px-3.5 py-2 flex items-center justify-between shadow-2xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('accueil')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition-all cursor-pointer shadow-2xs active:scale-95"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Retour à l'accueil</span>
                </button>
                <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider">
                  {activeTab === 'demandes' && 'Directives Mairie'}
                  {activeTab === 'signalements' && 'Plaintes & Signalements'}
                  {activeTab === 'entreprise' && 'Fiche Entreprise'}
                </span>
              </div>
            )}

            {/* Content Area for Enterprise */}
            <main className="flex-1 overflow-y-auto px-3.5 py-3.5 bg-slate-50/50">
              {/* ① 🏠 ACCUEIL */}
              {activeTab === 'accueil' && (
                <AccueilView
                  demandes={demandes}
                  signalements={signalements}
                  onNavigate={(tab) => setActiveTab(tab)}
                  onOpenDemande={(demande) => {
                    setActiveTab('demandes');
                  }}
                  onOpenSignalementModal={() => {
                    setActiveTab('signalements');
                  }}
                />
              )}

              {/* ② 📥 DEMANDES REÇUES DE LA MAIRIE */}
              {activeTab === 'demandes' && (
                <DemandesView
                  demandes={demandes}
                  onAccepterDemande={handleAccepterDemande}
                  onRefuserDemande={handleRefuserDemande}
                />
              )}

              {/* ③ 📅 MON ORDRE DU JOUR / PLANNING QUOTIDIEN */}
              {activeTab === 'ordre_du_jour' && (
                <OrdreDuJourView
                  demandes={demandes}
                  onStartIntervention={handleStartIntervention}
                  onOpenInterventionDetail={(d) => {
                    setActiveTab('interventions');
                  }}
                  onBack={() => setActiveTab('accueil')}
                  onOpenSignalement={() => setActiveTab('signalements')}
                />
              )}

              {/* ④ 🚛 MISSIONS & INTERVENTIONS TERRAIN */}
              {activeTab === 'interventions' && (
                <InterventionsView
                  demandes={demandes}
                  onStartIntervention={handleStartIntervention}
                  onSubmitRapport={handleSubmitRapport}
                  onOpenSignalementPourMission={(m) => {
                    setActiveTab('signalements');
                  }}
                  onAccepterDemande={handleAccepterDemande}
                  onRefuserDemande={handleRefuserDemande}
                  onCreateMission={handleCreateMission}
                  onAddSignalement={handleAddSignalement}
                  onBack={() => setActiveTab('accueil')}
                />
              )}

              {/* 📋 HISTORIQUE DES RAPPORTS D'INTERVENTIONS */}
              {activeTab === 'historique_rapports' && (
                <HistoriqueRapportsView
                  demandes={demandes}
                  onBack={() => setActiveTab('accueil')}
                  onOpenInterventions={() => setActiveTab('interventions')}
                />
              )}

              {/* ⑤ ⚠️ SIGNALEMENTS DE DIFFICULTÉS */}
              {activeTab === 'signalements' && (
                <SignalementsView
                  signalements={signalements}
                  onAddSignalement={handleAddSignalement}
                  missionsEnCours={demandes.filter((d) => d.statut === 'en_cours')}
                />
              )}

              {/* ⑥ 🏢 FICHE ENTREPRISE */}
              {activeTab === 'entreprise' && (
                <EntreprisePubliqueView entrepriseInfo={entrepriseInfo} />
              )}
            </main>
          </>
        ) : (
          /* Perspective: MAIRIE / NOVA (Supervision, Validation, Arbitrage) */
          <main className="flex-1 overflow-y-auto px-3.5 py-3.5 bg-slate-50/50">
            <MairieSuperviseurView
              demandes={demandes}
              signalements={signalements}
              onAddDemandeMairie={handleAddDemandeMairie}
              onValiderRapportMairie={handleValiderRapportMairie}
              onDemanderReinterventionMairie={handleDemanderReinterventionMairie}
              onDeciderSignalementMairie={handleDeciderSignalementMairie}
            />
          </main>
        )}

        {/* Side Drawer Navigation Menu */}
        <DrawerMenu
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          perspective={perspective}
          onTogglePerspective={handleTogglePerspective}
          onSelectTab={(tab) => {
            if (perspective !== 'entreprise') {
              setPerspective('entreprise');
            }
            setActiveTab(tab);
          }}
          onOpenAssistance={() => setActiveModal('assistance')}
          onLogout={() => setCurrentScreen('pin')}
          isOfflineMode={isOfflineMode}
          onToggleOffline={() => setIsOfflineMode(!isOfflineMode)}
          currentTab={activeTab}
        />

        {/* Modals */}
        <ReglagesModal
          isOpen={activeModal === 'reglages'}
          onClose={() => setActiveModal(null)}
          role={role}
          onChangeRole={(newRole) => setRole(newRole)}
          isOfflineMode={isOfflineMode}
          onToggleOffline={() => setIsOfflineMode(!isOfflineMode)}
        />

        <AssistanceModal
          isOpen={activeModal === 'assistance'}
          onClose={() => setActiveModal(null)}
        />
      </div>
    </div>
  );
}

export default App;
