import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldCheck,
  Megaphone,
  Bell,
  CheckCircle2,
  Clock,
  Send,
  MessageSquare,
  Users,
  MapPin,
  Settings,
  ChevronRight,
  AlertTriangle,
  FileText,
  Filter,
  Check,
  ExternalLink,
  Sparkles,
  Layers,
  BarChart3,
  Map as MapIcon,
  LayoutDashboard,
  Droplets,
  Briefcase,
  AlertOctagon,
  PhoneCall,
  UserCheck,
  Search,
  ArrowLeft,
  Share2,
  RefreshCw
} from 'lucide-react';

interface SupervisorConsoleViewProps {
  profile: any;
  lang: 'fr' | 'sw';
  onBack?: () => void;
  onSwitchToReco?: () => void;
  onOpenSettings?: () => void;
}

interface RecoConfirmation {
  id: string;
  initials: string;
  name: string;
  phone: string;
  whatsappPhone: string;
  aire: string;
  zone: string;
  status: 'confirmed' | 'pending';
  confirmedAt?: string;
  submittedForm?: boolean;
}

export const SupervisorConsoleView: React.FC<SupervisorConsoleViewProps> = ({
  profile,
  lang,
  onBack,
  onSwitchToReco,
  onOpenSettings
}) => {
  // Navigation tabs in Supervisor mode
  const [supervisorActiveTab, setSupervisorActiveTab] = useState<'alerts' | 'dashboard' | 'mapping' | 'reports'>('alerts');

  // Broadcast Template State
  const [templateMode, setTemplateMode] = useState<'predefined' | 'custom'>('predefined');
  const [selectedTemplateId, setSelectedTemplateId] = useState<'sanitaire' | 'environnement' | 'mission'>('sanitaire');
  
  // Custom template fields
  const [customTitle, setCustomTitle] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [customUrgency, setCustomUrgency] = useState<'critique' | 'haute' | 'normale'>('critique');

  // Target Health Zone
  const [targetZone, setTargetZone] = useState<string>('Bagira');
  
  // Attach task assignment (toggle)
  const [requireFormSubmission, setRequireFormSubmission] = useState<boolean>(true);

  // Toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // RECOs Confirmations List State
  const [confirmations, setConfirmations] = useState<RecoConfirmation[]>([
    {
      id: 'reco_1',
      initials: 'MK',
      name: 'Musa K.',
      phone: '+243 847 200 119',
      whatsappPhone: '243847200119',
      aire: 'Aire de Santé Nyakavogo',
      zone: 'Bagira',
      status: 'confirmed',
      confirmedAt: 'Il y a 4 min',
      submittedForm: true
    },
    {
      id: 'reco_2',
      initials: 'AJ',
      name: 'Amina J.',
      phone: '+243 998 123 456',
      whatsappPhone: '243998123456',
      aire: 'Aire de Santé Lumumba',
      zone: 'Bagira',
      status: 'confirmed',
      confirmedAt: 'Il y a 12 min',
      submittedForm: true
    },
    {
      id: 'reco_3',
      initials: 'BL',
      name: 'Bintu L.',
      phone: '+243 855 456 789',
      whatsappPhone: '243855456789',
      aire: 'Aire de Santé Cahi',
      zone: 'Bagira',
      status: 'confirmed',
      confirmedAt: 'Il y a 18 min',
      submittedForm: true
    },
    {
      id: 'reco_4',
      initials: 'DO',
      name: 'David O.',
      phone: '+243 971 789 012',
      whatsappPhone: '243971789012',
      aire: 'Aire de Santé Bagira Centre',
      zone: 'Bagira',
      status: 'pending'
    },
    {
      id: 'reco_5',
      initials: 'EK',
      name: 'Eric K.',
      phone: '+243 993 654 321',
      whatsappPhone: '243993654321',
      aire: 'Aire de Santé Kasha',
      zone: 'Bagira',
      status: 'confirmed',
      confirmedAt: 'Il y a 25 min',
      submittedForm: true
    },
    {
      id: 'reco_6',
      initials: 'SZ',
      name: 'Solange Z.',
      phone: '+243 812 345 678',
      whatsappPhone: '243812345678',
      aire: 'Aire de Santé Nyakavogo',
      zone: 'Bagira',
      status: 'pending'
    }
  ]);

  // WhatsApp Dialog / Quick Chat Modal
  const [selectedRecoForWhatsApp, setSelectedRecoForWhatsApp] = useState<RecoConfirmation | null>(null);
  const [whatsappCustomMessage, setWhatsappCustomMessage] = useState<string>('');

  // Total confirmations metrics
  const confirmedCount = 42;
  const totalTargetCount = 50;
  const confirmationPercent = Math.round((confirmedCount / totalTargetCount) * 100);

  // Templates definition matching the requested UI design
  const templates = [
    {
      id: 'sanitaire' as const,
      icon: AlertTriangle,
      title: '▲ Alerte Sanitaire',
      desc: 'Urgent: Signalez immédiatement tout cas suspect. Renforcez la...',
      fullText: 'Urgent: Signalez immédiatement tout cas suspect (fièvre typhoïde, choléra, éruption cutanée). Renforcez la recherche active dans vos avenues et prélevez les fiches d’investigation.',
      theme: 'red',
      bgClass: 'bg-red-50/80 hover:bg-red-50 border-red-300',
      activeBorder: 'border-red-500 ring-2 ring-red-500/20 bg-red-50',
      iconColor: 'text-red-600',
      badge: 'URGENT'
    },
    {
      id: 'environnement' as const,
      icon: Droplets,
      title: 'Urgence Environnementale',
      desc: 'Signalement fuite d’eau usée ou gîte larvaire. Intervention Salongo.',
      fullText: 'Alerte Environnementale : Débordement d’eaux usées et gîte larvaire majeur repéré. Mobilisez les ménages pour le curage et vérifiez l’assainissement des bornes-fontaines.',
      theme: 'blue',
      bgClass: 'bg-sky-50/60 hover:bg-sky-50 border-sky-200',
      activeBorder: 'border-sky-500 ring-2 ring-sky-500/20 bg-sky-50',
      iconColor: 'text-sky-600',
      badge: 'WASH'
    },
    {
      id: 'mission' as const,
      icon: Briefcase,
      title: 'Rappel Mission',
      desc: 'Transmission obligatoire des fiches de surveillance hebdomadaires.',
      fullText: 'Rappel Mission : Tous les Relais de la zone doivent transmettre leurs rapports de visite à domicile et les relevés de potabilité de l’eau avant 17h00.',
      theme: 'green',
      bgClass: 'bg-emerald-50/60 hover:bg-emerald-50 border-emerald-200',
      activeBorder: 'border-emerald-500 ring-2 ring-emerald-500/20 bg-emerald-50',
      iconColor: 'text-emerald-600',
      badge: 'BCZS'
    }
  ];

  // Handle Send Notification Broadcast
  const handleSendBroadcast = () => {
    let msgTitle = '';
    let msgBody = '';
    if (templateMode === 'predefined') {
      const t = templates.find(item => item.id === selectedTemplateId);
      msgTitle = t ? t.title : 'Alerte Sanitaire';
      msgBody = t ? t.fullText : '';
    } else {
      msgTitle = customTitle || 'Directive Personnalisée';
      msgBody = customMessage || 'Directive opérationnelle envoyée par le Superviseur.';
    }

    showToast(
      lang === 'fr' 
        ? `📡 Notification diffusée avec succès à la zone ${targetZone} (${totalTargetCount} Relais) !`
        : `📡 Agizo limetumwa kwa walinzi wote ${totalTargetCount} wa ukanda wa ${targetZone} !`
    );
  };

  // Open Direct WhatsApp Chat with RECO
  const openDirectWhatsApp = (reco: RecoConfirmation, defaultMsgType: 'reminder' | 'acknowledgement' | 'custom' = 'reminder') => {
    let text = '';
    const zoneName = reco.zone || targetZone || 'Bagira';
    
    if (defaultMsgType === 'reminder') {
      text = `Bonjour ${reco.name}, ici la Coordination Santé/Supervision Zone ${zoneName}. Merci de bien vouloir confirmer la réception de la dernière directive sanitaire et de soumettre la fiche d'investigation requise.`;
    } else if (defaultMsgType === 'acknowledgement') {
      text = `Bonjour ${reco.name}, bonne réception de votre confirmation et fiche pour ${reco.aire}. Continuez la surveillance active. Bon travail !`;
    } else {
      text = whatsappCustomMessage || `Bonjour ${reco.name}, message de supervision sanitaire Zone ${zoneName}.`;
    }

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${reco.whatsappPhone}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  // Open Group WhatsApp
  const openGroupWhatsApp = () => {
    const groupText = encodeURIComponent(
      `🚨 [BCZS / DPS SUD-KIVU] - DIRECTIVE DU SUPERVISEUR (${targetZone})\n\nObjet: ${
        templateMode === 'predefined' 
          ? templates.find(t => t.id === selectedTemplateId)?.title 
          : customTitle || 'Alerte Sanitaire'
      }\n\nConsigne : ${
        templateMode === 'predefined' 
          ? templates.find(t => t.id === selectedTemplateId)?.fullText 
          : customMessage
      }\n\n🔗 Veuillez confirmer la réception dans l'application HealthSurveillance.`
    );
    // WhatsApp web / share intent
    const url = `https://api.whatsapp.com/send?text=${groupText}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 shadow-xl relative pb-32 select-none">
      
      {/* TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-950/95 text-white px-5 py-3 rounded-2xl shadow-2xl border border-red-500/40 text-xs font-bold flex items-center space-x-2.5 max-w-[90%]"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP APP BAR / BRAND HEADER */}
      <header className="bg-white border-b border-slate-200/80 px-4 py-3.5 sticky top-0 z-30 flex items-center justify-between shadow-3xs">
        <div className="flex items-center space-x-2.5">
          {/* Red SP Badge */}
          <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-black text-xs shadow-xs tracking-tight">
            SP
          </div>
          <div>
            <h1 className="text-base font-black text-red-700 tracking-tight leading-none">
              HealthSurveillance
            </h1>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mt-0.5">
              Supervision • DPS Sud-Kivu
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-1.5">
          {/* Quick Group WhatsApp Broadcast Button */}
          <button
            onClick={openGroupWhatsApp}
            title="Groupe WhatsApp des Relais"
            className="w-8 h-8 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center transition-all cursor-pointer shadow-3xs"
          >
            <MessageSquare className="w-4 h-4 fill-emerald-600/20" />
          </button>

          {/* Settings / Role toggle */}
          <button
            onClick={onOpenSettings || onBack}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-all cursor-pointer"
            title="Paramètres"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* ROLE SWITCH & PROMOTION BANNER */}
      <div className="px-4 pt-3">
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-red-950 text-white rounded-2xl p-3 shadow-xs border border-red-900/30 flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-lg bg-red-600 flex items-center justify-center text-white shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-[9px] bg-red-500/40 text-red-200 px-1.5 py-0.2 rounded font-bold uppercase tracking-wider">
                  Accréditation Active
                </span>
                <span className="text-[10px] text-slate-300 font-bold">Superviseur de Zone</span>
              </div>
              <p className="text-[10px] text-slate-400">
                {profile.supervisorName || profile.name || 'Dr. Superviseur'} • Zone {targetZone}
              </p>
            </div>
          </div>

          {onSwitchToReco && (
            <button
              onClick={onSwitchToReco}
              className="text-[10px] bg-white/10 hover:bg-white/20 text-white font-bold px-2.5 py-1.5 rounded-lg border border-white/20 transition-all cursor-pointer whitespace-nowrap"
            >
              Mode Relais ↺
            </button>
          )}
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <main className="px-4 py-3 space-y-4 text-left flex-1">
        
        {/* SUPERVISOR SUB-NAVIGATION TABS (Dashboard | Alerts | Mapping | Reports) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-1 flex items-center justify-around shadow-xs">
          {/* Tab 1: Dashboard */}
          <button
            type="button"
            onClick={() => {
              setSupervisorActiveTab('dashboard');
              showToast('📊 Chargement du tableau de bord épidémiologique...');
            }}
            className={`flex-1 flex items-center justify-center space-x-1.5 py-2 px-2 rounded-xl text-xs transition-all cursor-pointer ${
              supervisorActiveTab === 'dashboard'
                ? 'bg-[#991b1b] text-white font-black shadow-xs'
                : 'text-slate-500 hover:text-slate-800 font-bold'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span className="text-[11px] whitespace-nowrap">Dashboard</span>
          </button>

          {/* Tab 2: Alerts */}
          <button
            type="button"
            onClick={() => setSupervisorActiveTab('alerts')}
            className={`flex-1 flex items-center justify-center space-x-1.5 py-2 px-2 rounded-xl text-xs transition-all cursor-pointer ${
              supervisorActiveTab === 'alerts'
                ? 'bg-[#991b1b] text-white font-black shadow-xs'
                : 'text-slate-500 hover:text-slate-800 font-bold'
            }`}
          >
            <Bell className="w-4 h-4 shrink-0" />
            <span className="text-[11px] whitespace-nowrap">Alerts</span>
          </button>

          {/* Tab 3: Mapping */}
          <button
            type="button"
            onClick={() => {
              setSupervisorActiveTab('mapping');
              showToast('🗺️ Cartographie des foyers de surveillance active...');
            }}
            className={`flex-1 flex items-center justify-center space-x-1.5 py-2 px-2 rounded-xl text-xs transition-all cursor-pointer ${
              supervisorActiveTab === 'mapping'
                ? 'bg-[#991b1b] text-white font-black shadow-xs'
                : 'text-slate-500 hover:text-slate-800 font-bold'
            }`}
          >
            <MapIcon className="w-4 h-4 shrink-0" />
            <span className="text-[11px] whitespace-nowrap">Mapping</span>
          </button>

          {/* Tab 4: Reports */}
          <button
            type="button"
            onClick={() => {
              setSupervisorActiveTab('reports');
              showToast('📈 Rapports statistiques hebdomadaires...');
            }}
            className={`flex-1 flex items-center justify-center space-x-1.5 py-2 px-2 rounded-xl text-xs transition-all cursor-pointer ${
              supervisorActiveTab === 'reports'
                ? 'bg-[#991b1b] text-white font-black shadow-xs'
                : 'text-slate-500 hover:text-slate-800 font-bold'
            }`}
          >
            <BarChart3 className="w-4 h-4 shrink-0" />
            <span className="text-[11px] whitespace-nowrap">Reports</span>
          </button>
        </div>
        
        {/* SECTION TITLE */}
        <div className="pt-1">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Notification Center
          </h2>
          <p className="text-xs text-slate-600 mt-0.5 leading-snug">
            Broadcast critical alerts and task assignments to health zones.
          </p>
        </div>

        {/* CARD 1: BROADCAST NOTIFICATION BUILDER (Matching provided design) */}
        <div className="bg-white border border-slate-200 rounded-[20px] p-4.5 shadow-xs space-y-4">
          
          {/* TAB TOGGLE: [Prédéfini] | [Personnalisé] */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center text-xs font-bold border border-slate-200">
            <button
              type="button"
              onClick={() => setTemplateMode('predefined')}
              className={`flex-1 py-1.5 rounded-lg transition-all text-center cursor-pointer ${
                templateMode === 'predefined'
                  ? 'bg-white text-red-700 shadow-3xs font-black border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Prédéfini
            </button>
            <button
              type="button"
              onClick={() => setTemplateMode('custom')}
              className={`flex-1 py-1.5 rounded-lg transition-all text-center cursor-pointer ${
                templateMode === 'custom'
                  ? 'bg-white text-red-700 shadow-3xs font-black border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Personnalisé
            </button>
          </div>

          {/* SELECT TEMPLATE SECTION */}
          {templateMode === 'predefined' ? (
            <div className="space-y-2.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                SELECT TEMPLATE
              </label>

              <div className="space-y-2">
                {/* Template 1: Alerte Sanitaire */}
                <div
                  onClick={() => setSelectedTemplateId('sanitaire')}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative ${
                    selectedTemplateId === 'sanitaire'
                      ? 'border-red-400 bg-red-50/70 ring-2 ring-red-400/20'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <span className="text-red-600 font-black text-sm">▲</span>
                    <h4 className="text-sm font-black text-red-800 tracking-tight">
                      Alerte Sanitaire
                    </h4>
                  </div>
                  <p className="text-[11px] text-red-900/80 mt-1 leading-snug font-medium">
                    Urgent: Signalez immédiatement tout cas suspect. Renforcez la...
                  </p>
                </div>

                {/* Template 2: Urgence Environnementale */}
                <div
                  onClick={() => setSelectedTemplateId('environnement')}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative ${
                    selectedTemplateId === 'environnement'
                      ? 'border-sky-400 bg-sky-50/70 ring-2 ring-sky-400/20'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Droplets className="w-4 h-4 text-sky-600 shrink-0" />
                    <h4 className="text-sm font-black text-slate-900 tracking-tight">
                      Urgence Environnementale
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug font-medium">
                    Signalement fuite d’eau usée ou gîte larvaire. Intervention Salongo.
                  </p>
                </div>

                {/* Template 3: Rappel Mission */}
                <div
                  onClick={() => setSelectedTemplateId('mission')}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative ${
                    selectedTemplateId === 'mission'
                      ? 'border-emerald-400 bg-emerald-50/70 ring-2 ring-emerald-400/20'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Briefcase className="w-4 h-4 text-emerald-600 shrink-0" />
                    <h4 className="text-sm font-black text-slate-900 tracking-tight">
                      Rappel Mission
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug font-medium">
                    Transmission obligatoire des fiches de surveillance hebdomadaires.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                MESSAGE PERSONNALISÉ
              </label>

              <div>
                <input
                  type="text"
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="Titre de la directive (ex: Focus Campagne Vaccinale)"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 focus:outline-red-500"
                />
              </div>

              <div>
                <textarea
                  rows={3}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Instructions spécifiques pour les relais communautaires..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:outline-red-500"
                />
              </div>
            </div>
          )}

          {/* TARGET HEALTH ZONE (AIRE DE SANTÉ) */}
          <div className="space-y-1.5 pt-1">
            <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
              TARGET HEALTH ZONE (AIRE DE SANTÉ)
            </label>
            <div className="relative">
              <select
                value={targetZone}
                onChange={(e) => setTargetZone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-800 appearance-none focus:outline-red-500 cursor-pointer pr-8"
              >
                <option value="Bagira">Bagira (50 Relais Actifs)</option>
                <option value="Ibanda">Ibanda (48 Relais Actifs)</option>
                <option value="Kadutu">Kadutu (52 Relais Actifs)</option>
                <option value="Aire de Santé Nyakavogo">Aire de Santé Nyakavogo (18 Relais)</option>
                <option value="Aire de Santé Lumumba">Aire de Santé Lumumba (16 Relais)</option>
                <option value="Aire de Santé Cahi">Aire de Santé Cahi (14 Relais)</option>
                <option value="Aire de Santé Nyalukemba">Aire de Santé Nyalukemba (15 Relais)</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                ▾
              </div>
            </div>
          </div>

          {/* ATTACH TASK ASSIGNMENT */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                ATTACH TASK ASSIGNMENT
              </span>
              <span className="text-xs font-bold text-slate-800">
                Require Form Submission
              </span>
            </div>

            {/* Switch Toggle */}
            <button
              type="button"
              onClick={() => setRequireFormSubmission(!requireFormSubmission)}
              className={`w-12 h-6.5 rounded-full p-1 transition-colors cursor-pointer flex items-center ${
                requireFormSubmission ? 'bg-red-700' : 'bg-slate-300'
              }`}
            >
              <div
                className={`bg-white w-4.5 h-4.5 rounded-full shadow-sm transform transition-transform ${
                  requireFormSubmission ? 'translate-x-5.5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* ACTION BUTTON: ENVOYER NOTIFICATION */}
          <div className="pt-2 space-y-2">
            <button
              onClick={handleSendBroadcast}
              className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] active:scale-98 text-white font-black text-xs sm:text-sm py-3.5 px-4 rounded-xl shadow-sm flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <span>▷ Envoyer Notification</span>
            </button>

            {/* Quick WhatsApp Share Button */}
            <button
              onClick={openGroupWhatsApp}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Diffuser également sur WhatsApp des Relais</span>
            </button>
          </div>

        </div>

        {/* CARD 2: SUIVI DES CONFIRMATIONS (Matching provided design + Direct WhatsApp Integration) */}
        <div className="bg-white border border-slate-200 rounded-[20px] p-4.5 shadow-xs space-y-4">
          
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-slate-700" />
              <h3 className="text-sm font-black text-slate-900 tracking-tight">
                Suivi des Confirmations
              </h3>
            </div>
            <button
              onClick={() => showToast('Actualisation des statuts de confirmation...')}
              className="text-slate-400 hover:text-slate-600 transition-all p-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Progress Header */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-700 font-bold">
                {targetZone} (Active Broadcast)
              </span>
              <div className="font-black">
                <span className="text-red-700 text-sm">{confirmedCount}</span>
                <span className="text-slate-400 text-xs"> / {totalTargetCount}</span>
              </div>
            </div>

            {/* Progress Bar (Matching Red filled over soft background) */}
            <div className="w-full bg-sky-100/70 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#991b1b] h-full rounded-full transition-all duration-500"
                style={{ width: `${confirmationPercent}%` }}
              />
            </div>

            <div className="text-right">
              <span className="text-[11px] font-bold text-slate-500">
                {confirmationPercent}% Confirmations reçues
              </span>
            </div>
          </div>

          {/* RECENT CONFIRMATIONS LIST */}
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                RECENT CONFIRMATIONS & WHATSAPP
              </label>
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                42 Validés
              </span>
            </div>

            <div className="space-y-2">
              {confirmations.map((reco) => (
                <div
                  key={reco.id}
                  className={`p-2.5 rounded-xl border flex items-center justify-between transition-all ${
                    reco.status === 'confirmed'
                      ? 'bg-sky-50/50 border-sky-200/80 hover:bg-sky-50'
                      : 'bg-red-50/40 border-red-200/80 hover:bg-red-50'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    {/* Initials Badge */}
                    <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 font-black text-xs text-slate-700 flex items-center justify-center shrink-0">
                      {reco.initials}
                    </div>

                    <div className="truncate">
                      <h5 className="text-xs font-bold text-slate-900 truncate">
                        {reco.name}
                      </h5>
                      <span className="text-[10px] text-slate-500 block truncate">
                        {reco.aire}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    {/* Status Icon */}
                    {reco.status === 'confirmed' ? (
                      <div className="flex items-center space-x-1 text-emerald-600 font-bold text-[11px]">
                        <CheckCircle2 className="w-4 h-4 fill-emerald-100" />
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1 text-red-500 font-bold text-[11px]">
                        <Clock className="w-4 h-4" />
                      </div>
                    )}

                    {/* Direct WhatsApp Chat Action */}
                    <button
                      onClick={() => openDirectWhatsApp(reco, reco.status === 'confirmed' ? 'acknowledgement' : 'reminder')}
                      title={`Discuter avec ${reco.name} sur WhatsApp`}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold flex items-center space-x-1 transition-all cursor-pointer ${
                        reco.status === 'confirmed'
                          ? 'bg-emerald-100 hover:bg-emerald-200 text-emerald-800'
                          : 'bg-red-600 hover:bg-red-700 text-white shadow-3xs'
                      }`}
                    >
                      <MessageSquare className="w-3 h-3" />
                      <span>{reco.status === 'confirmed' ? 'WhatsApp' : 'Relancer'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </main>

    </div>
  );
};
