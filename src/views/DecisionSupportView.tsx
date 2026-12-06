import React, { useState, useMemo } from 'react';
import {
  FileText,
  Target,
  Lightbulb,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Printer,
  Download,
  Plus,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Building2,
  Calendar,
  Layers,
  ChevronRight,
  ChevronDown,
  Percent,
  Compass,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ActionPlanItem, DecisionReport } from '../types';
import {
  initialActionPlans,
  initialDecisionReports,
  initialStrategicRecommendations,
} from '../data/decisionData';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnimatedModal,
  AnimatedNumber,
  AnimatedProgressBar,
  EASE_OUT_EXPO,
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export const DecisionSupportView: React.FC = () => {
  const { setCurrentPage } = useStore();

  // Active Tab
  const [activeTab, setActiveTab] = useState<'reports' | 'actions' | 'recommendations' | 'simulator'>('reports');

  // Reports state
  const [reports] = useState<DecisionReport[]>(initialDecisionReports);
  const [selectedReportId, setSelectedReportId] = useState<string>(reports[0].id);

  // Action Plans state
  const [actionPlans, setActionPlans] = useState<ActionPlanItem[]>(initialActionPlans);
  const [horizonFilter, setHorizonFilter] = useState<'All' | '24h-72h' | '30-jours' | 'Trimestriel'>('All');
  const [communeFilter, setCommuneFilter] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New action form state
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newCommune, setNewCommune] = useState('Kadutu');
  const [newHorizon, setNewHorizon] = useState<'24h-72h' | '30-jours' | 'Trimestriel'>('24h-72h');
  const [newPriority, setNewPriority] = useState<'Critique' | 'Haute' | 'Moyenne'>('Haute');
  const [newResponsible, setNewResponsible] = useState('Brigade d’Assainissement ONEC');
  const [newBudget, setNewBudget] = useState(1500);
  const [newImpact, setNewImpact] = useState('Réduction des risques de saturation urbaine');

  // Recommendations state
  const [recommendations, setRecommendations] = useState(initialStrategicRecommendations);
  const [adoptedRecs, setAdoptedRecs] = useState<Record<string, boolean>>({});

  // Simulator state
  const [simTrucks, setSimTrucks] = useState<number>(2); // 0 to 6
  const [simBudget, setSimBudget] = useState<number>(5000); // 1000 to 20000
  const [simAgents, setSimAgents] = useState<number>(50); // 20 to 150

  // Notification toast inside view
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const showNotification = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Currently selected report object
  const activeReport = useMemo(() => {
    return reports.find((r) => r.id === selectedReportId) || reports[0];
  }, [reports, selectedReportId]);

  // Filtered action plans
  const filteredActionPlans = useMemo(() => {
    return actionPlans.filter((item) => {
      const matchHorizon = horizonFilter === 'All' || item.horizon === horizonFilter;
      const matchCommune = communeFilter === 'All' || item.commune === communeFilter;
      return matchHorizon && matchCommune;
    });
  }, [actionPlans, horizonFilter, communeFilter]);

  // Action status updater
  const handleUpdateStatus = (id: string, newStatus: ActionPlanItem['status']) => {
    setActionPlans((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const progress =
            newStatus === 'Termine' ? 100 : newStatus === 'Valide' ? 75 : newStatus === 'En_Cours' ? 50 : 20;
          return { ...item, status: newStatus, progress };
        }
        return item;
      })
    );
    showNotification('Statut du plan d’action mis à jour avec succès');
  };

  // Add new action
  const handleCreateAction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newAction: ActionPlanItem = {
      id: `act-${Date.now()}`,
      title: newTitle,
      description: newDescription || 'Action stratégique formulée par l’Administrateur ONEC',
      horizon: newHorizon,
      priority: newPriority,
      commune: newCommune,
      responsible: newResponsible,
      budgetEstime: Number(newBudget),
      budgetFC: Number(newBudget) * 2700,
      status: 'A_Valider',
      progress: 10,
      impactAttendu: newImpact,
      deadline: 'Sous 15 jours',
    };

    setActionPlans([newAction, ...actionPlans]);
    setIsAddModalOpen(false);
    setNewTitle('');
    setNewDescription('');
    showNotification('Nouvelle action ajoutée à la matrice décisionnelle');
  };

  // Adopt recommendation
  const handleAdoptRecommendation = (recId: string) => {
    setAdoptedRecs((prev) => ({ ...prev, [recId]: true }));
    const rec = recommendations.find((r) => r.id === recId);
    if (rec) {
      // automatically generate an action plan
      const generatedAction: ActionPlanItem = {
        id: `act-rec-${Date.now()}`,
        title: rec.title,
        description: rec.recommendation,
        horizon: rec.priority === 'Immédiate' ? '24h-72h' : '30-jours',
        priority: rec.priority === 'Immédiate' ? 'Critique' : 'Haute',
        commune: 'Kadutu',
        responsible: 'Brigade ONEC & Partenaires',
        budgetEstime: 1200,
        budgetFC: 3240000,
        status: 'Valide',
        progress: 25,
        impactAttendu: rec.diagnostic.slice(0, 80) + '...',
        deadline: 'Sous 7 jours',
      };
      setActionPlans((prev) => [generatedAction, ...prev]);
      showNotification(`Recommandation adoptée et injectée dans le plan d’action opérationnel !`);
    }
  };

  // Simulation calculations
  const simResults = useMemo(() => {
    // base calculation
    const floodRiskReduction = Math.min(85, Math.round(simTrucks * 8 + (simBudget / 1000) * 2.2 + simAgents * 0.25));
    const wasteCleared = Math.round(35 + simTrucks * 18 + simAgents * 0.4);
    const householdsProtected = Math.round(180 + simTrucks * 60 + simAgents * 8.5 + (simBudget / 1000) * 20);
    const healthSavingsUSD = Math.round(householdsProtected * 14.5 + simAgents * 25);

    return {
      floodRiskReduction,
      wasteCleared,
      householdsProtected,
      healthSavingsUSD,
    };
  }, [simTrucks, simBudget, simAgents]);

  // Global KPIs for Decision Support
  const totalBudgetEngaged = useMemo(() => {
    return actionPlans.reduce((sum, item) => sum + item.budgetEstime, 0);
  }, [actionPlans]);

  const criticalActionsCount = useMemo(() => {
    return actionPlans.filter((item) => item.priority === 'Critique' && item.status !== 'Termine').length;
  }, [actionPlans]);

  return (
    <div className="space-y-6 pb-12">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="fixed top-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg border border-slate-700 text-xs font-semibold flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Header & Executive Summary Bar */}
      <RevealBlock>
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
              <span className="text-[11px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200/60">
                Module Décisionnel ONEC
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Bukavu • 3 Communes : Ibanda, Kadutu, Bagira
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>Aide à la Décision & Plans d'Action</span>
              <Compass className="w-5 h-5 text-blue-600" />
            </h1>
            <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
              Rapports d’orientation stratégique, arbitrages logistiques, matrice d’actions chiffrées et recommandations
              algorithmiques sous l'autorité de l'administrateur <strong>Glory Kjangu</strong>.
            </p>
          </div>

          {/* Global Key Decision Indicators */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="bg-slate-50 border border-slate-200/70 px-4 py-2.5 rounded-xl text-center">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Indice Décisionnel</span>
              <div className="flex items-center justify-center gap-1 mt-0.5">
                <span className="text-lg font-black text-blue-600">
                  <AnimatedNumber value={74} />
                </span>
                <span className="text-xs text-slate-400 font-semibold">/100</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/70 px-4 py-2.5 rounded-xl text-center">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Actions Critiques</span>
              <div className="flex items-center justify-center gap-1.5 mt-0.5">
                <span className="text-lg font-black text-rose-600">
                  <AnimatedNumber value={criticalActionsCount} />
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 bg-rose-100 text-rose-700 rounded">Urgentes</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200/70 px-4 py-2.5 rounded-xl text-center">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">Budget Engagé</span>
              <div className="mt-0.5 text-lg font-black text-emerald-600">
                <AnimatedNumber value={totalBudgetEngaged} /> <span className="text-xs font-bold text-slate-500">$</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => window.print()}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimer Synthèse</span>
            </motion.button>
          </div>
        </div>
      </RevealBlock>

      {/* 2. Navigation Tabs (Rapports, Plans d'Action, Recommandations, Simulateur) */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        {(
          [
            { id: 'reports', icon: FileText, label: 'Rapports Détaillés & Audits', badge: reports.length },
            { id: 'actions', icon: Target, label: "Plans d'Action Opérationnels", badge: actionPlans.length },
            { id: 'recommendations', icon: Lightbulb, label: 'Recommandations Algorithmiques', badge: recommendations.length },
            { id: 'simulator', icon: Sliders, label: "Simulateur d'Arbitrage", badge: 'Interactif', isAccent: true },
          ] as const
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors shrink-0 z-10 ${
                isActive ? 'text-white' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200/70'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="decision-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-blue-600 rounded-xl shadow-xs -z-10"
                />
              )}
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                  'isAccent' in tab && tab.isAccent
                    ? 'bg-emerald-100 text-emerald-800'
                    : isActive
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* ================= TAB CONTENT WITH ANIMATE PRESENCE ================= */}
      <AnimatePresence mode="wait">
      {activeTab === 'reports' && (
        <motion.div
          key="reports"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column: Report Selection Cards */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between pb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Dossiers Décisionnels
              </span>
              <span className="text-[11px] text-slate-400 font-medium">{reports.length} rapports prêts</span>
            </div>

            {reports.map((report) => {
              const isSelected = report.id === selectedReportId;
              const urgencyColor =
                report.urgencyLevel === 'Critique'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : report.urgencyLevel === 'Élevé'
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200';

              return (
                <div
                  key={report.id}
                  onClick={() => setSelectedReportId(report.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-blue-50/50 border-blue-500 shadow-xs ring-2 ring-blue-500/20'
                      : 'bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${urgencyColor}`}>
                      {report.category} • {report.urgencyLevel}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {report.date}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mt-2 line-clamp-2 leading-snug">
                    {report.title}
                  </h3>

                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                    {report.summary}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-1 text-slate-600 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{report.communes.join(', ')}</span>
                    </div>
                    <span className="text-blue-600 font-bold text-[11px] flex items-center gap-0.5">
                      Consulter <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Interactive Report Viewer */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
            {/* Report Header Bar */}
            <div className="p-6 border-b border-slate-200/80 bg-gradient-to-b from-slate-50 to-white">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-blue-600 text-white">
                    {activeReport.category}
                  </span>
                  <span
                    className={`px-2 py-1 rounded-md text-xs font-bold border ${
                      activeReport.urgencyLevel === 'Critique'
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}
                  >
                    Urgence : {activeReport.urgencyLevel}
                  </span>
                  <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {activeReport.date}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      showNotification(`Rapport "${activeReport.title.slice(0, 30)}..." exporté.`);
                      window.print();
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition"
                  >
                    <Download className="w-3.5 h-3.5 text-slate-500" />
                    <span>Exporter PDF</span>
                  </button>
                </div>
              </div>

              <h2 className="text-xl font-black text-slate-900 mt-3 leading-snug">
                {activeReport.title}
              </h2>

              <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                <span>
                  Auteur : <strong className="text-slate-800">{activeReport.author}</strong> ({activeReport.role})
                </span>
                <span>•</span>
                <span>
                  Territoires : <strong className="text-slate-800">{activeReport.communes.join(', ')}</strong>
                </span>
              </div>
            </div>

            {/* Report Content Body */}
            <div className="p-6 space-y-6">
              {/* Executive Summary */}
              <div className="bg-blue-50/50 border border-blue-200/70 p-4 rounded-xl">
                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-700 block">
                  Synthèse Exécutive pour l'Autorité
                </span>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">{activeReport.summary}</p>
              </div>

              {/* Projected Impact Matrix */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  <span>Matrice d'Impact & Gains Projetés après Arbitrage</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                  {activeReport.impactMetrics.map((metric, idx) => (
                    <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50">
                      <span className="text-[11px] font-semibold text-slate-500 block truncate">
                        {metric.label}
                      </span>
                      <div className="mt-1 flex items-baseline justify-between gap-1">
                        <span className="text-xs text-slate-400 line-through">{metric.before}</span>
                        <ArrowRight className="w-3 h-3 text-slate-400" />
                        <span className="text-sm font-black text-slate-900">{metric.after}</span>
                      </div>
                      <span className="mt-1 inline-block text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                        {metric.gain}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Findings */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Constats Techniques de Terrain (Données ONEC)</span>
                </h3>
                <ul className="mt-2.5 space-y-2">
                  {activeReport.findings.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Recommendations */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-blue-600" />
                  <span>Recommandations d'Arbitrage Immédiates</span>
                </h3>
                <div className="mt-2.5 space-y-2.5">
                  {activeReport.recommendations.map((rec, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl border border-slate-200 bg-white flex items-start gap-3 hover:border-blue-300 transition"
                    >
                      <div className="w-5 h-5 rounded-md bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-xs text-slate-800 leading-relaxed">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Budget & ROI Frame */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">
                    Budget Estimé d’Exécution
                  </span>
                  <p className="text-lg font-black text-slate-900 mt-1">{activeReport.projectedCost}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">Financement : Caisse municipale & Fonds Salubrité</p>
                </div>

                <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50">
                  <span className="text-[10px] uppercase font-bold text-emerald-800 block">
                    Retour sur Investissement Sanitaire & Écologique
                  </span>
                  <p className="text-xs font-semibold text-emerald-900 mt-1 leading-relaxed">
                    {activeReport.expectedRoi}
                  </p>
                </div>
              </div>

              {/* Validation Footer Signature */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-700 flex items-center justify-center text-white font-black text-sm">
                    GK
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900">Glory Kjangu</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <p className="text-[10px] text-slate-500">Administrateur ONEC Bukavu • Validation Officielle</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setActiveTab('actions');
                    showNotification('Passage à la matrice des plans d’action');
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-xs"
                >
                  <span>Appliquer au Plan d'Action</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* ================= TAB 2: PLANS D'ACTION OPÉRATIONNELS CHIFFRÉS ================= */}
      {activeTab === 'actions' && (
        <motion.div
          key="actions"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="space-y-5"
        >
          {/* Controls Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
            {/* Filters */}
            <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                {(['All', '24h-72h', '30-jours', 'Trimestriel'] as const).map((h) => (
                  <button
                    key={h}
                    onClick={() => setHorizonFilter(h)}
                    className={`px-3 py-1.5 rounded-lg transition ${
                      horizonFilter === h ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {h === 'All' ? 'Tous les horizons' : h}
                  </button>
                ))}
              </div>

              <select
                value={communeFilter}
                onChange={(e) => setCommuneFilter(e.target.value)}
                className="bg-slate-100 border-none outline-none text-xs font-semibold text-slate-700 px-3 py-2 rounded-xl"
              >
                <option value="All">Toutes les communes</option>
                <option value="Ibanda">Ibanda</option>
                <option value="Kadutu">Kadutu</option>
                <option value="Bagira">Bagira</option>
              </select>
            </div>

            {/* Add Action Button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition"
            >
              <Plus className="w-4 h-4" />
              <span>Créer une Action Stratégique</span>
            </motion.button>
          </div>

          {/* Action Plans Grid */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" staggerChildren={0.055}>
            {filteredActionPlans.map((action) => {
              const priorityClass =
                action.priority === 'Critique'
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : action.priority === 'Haute'
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200';

              const statusColor =
                action.status === 'Termine'
                  ? 'bg-emerald-100 text-emerald-800'
                  : action.status === 'Valide'
                  ? 'bg-blue-100 text-blue-800'
                  : action.status === 'En_Cours'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-slate-200 text-slate-700';

              return (
                <StaggerItem
                  hoverLift
                  key={action.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:border-slate-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  <div>
                    {/* Top tags */}
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${priorityClass}`}>
                        {action.priority} • {action.horizon}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {action.commune}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 mt-2.5 leading-snug">
                      {action.title}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed line-clamp-3">
                      {action.description}
                    </p>

                    {/* Expected Impact box */}
                    <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600">
                      <strong className="text-slate-800 font-bold block mb-0.5">Impact mesurable :</strong>
                      {action.impactAttendu}
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <div className="flex justify-between text-[11px] text-slate-500">
                      <span>Progression</span>
                      <span className="font-bold text-slate-800 tabular-nums">{action.progress}%</span>
                    </div>
                    <AnimatedProgressBar
                      percent={action.progress}
                      className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
                      barClassName={`h-full rounded-full ${
                        action.progress === 100
                          ? 'bg-emerald-500'
                          : action.progress > 50
                          ? 'bg-blue-600'
                          : 'bg-amber-500'
                      }`}
                    />
                  </div>

                  {/* Responsible & Budget info */}
                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Responsable</span>
                      <span className="font-semibold text-slate-800 truncate block max-w-[150px]">
                        {action.responsible}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">Budget Alloué</span>
                      <span className="font-bold text-slate-900">
                        {action.budgetEstime.toLocaleString('fr-FR')} $
                      </span>
                    </div>
                  </div>

                  {/* Status update buttons */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md ${statusColor}`}>
                      {action.status.replace('_', ' ')}
                    </span>

                    <div className="flex items-center gap-1">
                      {action.status !== 'Termine' && (
                        <button
                          onClick={() => handleUpdateStatus(action.id, 'Termine')}
                          className="px-2 py-1 text-[11px] font-bold rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition"
                        >
                          Clôturer
                        </button>
                      )}
                      {action.status === 'A_Valider' && (
                        <button
                          onClick={() => handleUpdateStatus(action.id, 'Valide')}
                          className="px-2 py-1 text-[11px] font-bold rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 transition"
                        >
                          Valider
                        </button>
                      )}
                      {action.status === 'Valide' && (
                        <button
                          onClick={() => handleUpdateStatus(action.id, 'En_Cours')}
                          className="px-2 py-1 text-[11px] font-bold rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 transition"
                        >
                          Lancer
                        </button>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </motion.div>
      )}

      {/* ================= TAB 3: RECOMMANDATIONS ALGORITHMIQUES ================= */}
      {activeTab === 'recommendations' && (
        <motion.div
          key="recommendations"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="space-y-4"
        >
          <div className="bg-gradient-to-r from-blue-900 to-slate-900 nova-sheen text-white p-6 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400">
                Moteur d'Optimisation ONEC (Algorithmes Prédictifs)
              </span>
              <h2 className="text-lg font-bold mt-1">Recommandations Arbitrées en Temps Réel</h2>
              <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Croisement des flux de pesées des prestataires, données pluviométriques des 7 derniers jours et
                signalements des points de vulnérabilité à Bukavu.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/10 text-center shrink-0">
              <span className="text-[10px] uppercase font-bold text-slate-300 block">Indice de Confiance Moyen</span>
              <span className="text-xl font-black text-emerald-400">
                <AnimatedNumber value={92.4} decimals={1} suffix="%" />
              </span>
            </div>
          </div>

          <StaggerContainer className="space-y-3" staggerChildren={0.07}>
            {recommendations.map((rec) => {
              const isAdopted = adoptedRecs[rec.id];

              return (
                <StaggerItem
                  hoverLift
                  key={rec.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:border-blue-300 transition-all"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[11px] font-bold">
                        {rec.domain}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          rec.priority === 'Immédiate'
                            ? 'bg-rose-100 text-rose-800'
                            : rec.priority === 'Forte'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        Priorité : {rec.priority}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-400 font-medium">Fiabilité algorithmique :</span>
                      <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                        {rec.confidenceScore}%
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mt-2.5">
                    {rec.title}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 pt-3 border-t border-slate-100">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        Diagnostic de terrain
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed">{rec.diagnostic}</p>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 block mb-1">
                        Recommandation ONEC
                      </span>
                      <p className="text-xs text-slate-800 font-medium leading-relaxed">
                        {rec.recommendation}
                      </p>
                    </div>
                  </div>

                  {/* Action step & Adoption */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70 -mx-5 -mb-5 p-4 rounded-b-2xl">
                    <div className="text-xs text-slate-600">
                      <span className="font-bold text-slate-800">Étape opérationnelle : </span>
                      {rec.actionableStep}
                      <span className="ml-2 font-bold text-blue-700">({rec.estimatedBudget})</span>
                    </div>

                    <button
                      onClick={() => handleAdoptRecommendation(rec.id)}
                      disabled={isAdopted}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                        isAdopted
                          ? 'bg-emerald-100 text-emerald-800 cursor-default'
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                      }`}
                    >
                      {isAdopted ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Recommandation Adoptée</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Adopter & Générer l'Action</span>
                        </>
                      )}
                    </button>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </motion.div>
      )}

      {/* ================= TAB 4: SIMULATEUR D'ARBITRAGE DÉCISIONNEL ================= */}
      {activeTab === 'simulator' && (
        <motion.div
          key="simulator"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="space-y-6"
        >
          <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              Simulateur d'Arbitrage Décisionnel & Analyse d'Impact "What-If"
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl leading-relaxed">
              Modélisez instantanément les résultats d'une réallocation de ressources (bennes d'appoint, budget de
              curage d'urgence des collecteurs, effectifs d'agents communautaires) avant d'émettre un arrêté municipal.
            </p>

            {/* Sliders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {/* Slider 1: Redéploiement Bennes */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800">Bennes de Renfort (Kadutu)</span>
                  <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-black">
                    +{simTrucks} camions
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  step="1"
                  value={simTrucks}
                  onChange={(e) => setSimTrucks(Number(e.target.value))}
                  className="w-full mt-3 accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>0 camion</span>
                  <span>3 camions</span>
                  <span>6 camions</span>
                </div>
              </div>

              {/* Slider 2: Budget de Curage */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800">Budget Curage d'Urgence</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-black">
                    {simBudget.toLocaleString('fr-FR')} $
                  </span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="20000"
                  step="1000"
                  value={simBudget}
                  onChange={(e) => setSimBudget(Number(e.target.value))}
                  className="w-full mt-3 accent-emerald-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>1 000 $</span>
                  <span>10 000 $</span>
                  <span>20 000 $</span>
                </div>
              </div>

              {/* Slider 3: Agents Brigade */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800">Brigade Citoyenne Salubrité</span>
                  <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-black">
                    {simAgents} agents
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="150"
                  step="10"
                  value={simAgents}
                  onChange={(e) => setSimAgents(Number(e.target.value))}
                  className="w-full mt-3 accent-purple-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>20 agents</span>
                  <span>80 agents</span>
                  <span>150 agents</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results Outcome Cards */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" staggerChildren={0.06}>
            <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">
                Baisse du Risque de Crue (48h)
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-black text-emerald-600">
                  <AnimatedNumber value={-simResults.floodRiskReduction} suffix="%" durationMs={380} />
                </span>
                <span className="text-xs text-slate-400 font-semibold">sur les 14 collecteurs</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Fluidification de l'évacuation des eaux vers le Lac Kivu sans embâcle.
              </p>
            </StaggerItem>

            <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">
                Déchets Évacués Additionnels
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-black text-blue-600">
                  +<AnimatedNumber value={simResults.wasteCleared} durationMs={380} /> <span className="text-base font-bold">Tonnes</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Décongestion rapide des points noirs du Marché Central et Gare.
              </p>
            </StaggerItem>

            <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">
                Ménages Sécurisés des Inondations
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">
                  <AnimatedNumber value={simResults.householdsProtected} durationMs={380} />
                </span>
                <span className="text-xs font-semibold text-slate-500">familles</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Quartiers Nkafu, Cité Mwanga et littoral préservés de refoulement.
              </p>
            </StaggerItem>

            <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
              <span className="text-[10px] uppercase font-bold text-slate-500 block">
                Économies Sanitaires Évitées
              </span>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-3xl font-black text-emerald-700">
                  <AnimatedNumber value={simResults.healthSavingsUSD} suffix=" $" durationMs={380} />
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Réduction des dépenses de prise en charge du choléra et du paludisme.
              </p>
            </StaggerItem>
          </StaggerContainer>

          {/* Validation of Simulated Scenario */}
          <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-blue-950">
                Souhaitez-vous formaliser ce scénario en arrêté municipal d'urgence ?
              </h4>
              <p className="text-xs text-blue-800 mt-0.5">
                Le système préparera automatiquement l'ordre de réquisition et notifiera les prestataires EcoPro,
                Sani-Ville et la brigade.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                showNotification('Scénario validé ! Ordres de mission transmis aux prestataires.');
                setActiveTab('actions');
              }}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition"
            >
              Émettre l'Ordre de Mission Municipal
            </motion.button>
          </div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* ================= MODAL: CRÉER UNE NOUVELLE ACTION STRATÉGIQUE ================= */}
      <AnimatedModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} maxWidthClass="max-w-lg">
        <div className="bg-white rounded-2xl w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                Nouvelle Action Décisionnelle
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAction} className="space-y-4 mt-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Intitulé de l'action</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ex: Curage mécanique de l'embouchure Wesha..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Description opérationnelle</label>
                <textarea
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Préciser les modalités d'intervention..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Commune</label>
                  <select
                    value={newCommune}
                    onChange={(e) => setNewCommune(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-blue-600"
                  >
                    <option value="Kadutu">Kadutu</option>
                    <option value="Ibanda">Ibanda</option>
                    <option value="Bagira">Bagira</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Horizon d'urgence</label>
                  <select
                    value={newHorizon}
                    onChange={(e) => setNewHorizon(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-blue-600"
                  >
                    <option value="24h-72h">24h - 72h (Urgence)</option>
                    <option value="30-jours">30 Jours (Tactique)</option>
                    <option value="Trimestriel">Trimestriel (Structurel)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Priorité</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-blue-600"
                  >
                    <option value="Critique">Critique</option>
                    <option value="Haute">Haute</option>
                    <option value="Moyenne">Moyenne</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Budget alloué ($ USD)</label>
                  <input
                    type="number"
                    value={newBudget}
                    onChange={(e) => setNewBudget(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Impact mesurable attendu</label>
                <input
                  type="text"
                  value={newImpact}
                  onChange={(e) => setNewImpact(e.target.value)}
                  placeholder="Ex: -40% de débordements des caniveaux..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 outline-none focus:border-blue-600"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xs"
                >
                  Enregistrer l'action
                </button>
              </div>
            </form>
        </div>
      </AnimatedModal>
    </div>
  );
};
