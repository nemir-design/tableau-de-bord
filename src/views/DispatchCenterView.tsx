import React, { useState, useMemo } from 'react';
import {
  Radio,
  Brain,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Building2,
  FileText,
  Send,
  Camera,
  Search,
  Filter,
  Eye,
  Check,
  X,
  Sparkles,
  MapPin,
  Phone,
  Truck,
  ShieldCheck,
  ArrowRight,
  RefreshCw,
  Zap,
  ChevronDown,
  Info,
} from 'lucide-react';
import { initialDispatchTickets } from '../data/initialDispatchTickets';
import { DispatchTicket, DispatchTicketStatus } from '../types';
import { useStore } from '../context/StoreContext';
import {
  subscribeToDispatchTickets,
  saveDispatchTicketToFirestore,
  pushDirectiveToFirestore,
} from '../firebase/firestoreService';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnimatedModal,
  AnimatedNumber,
  EASE_OUT_EXPO,
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export const DispatchCenterView: React.FC = () => {
  const { addAlert } = useStore();
  const [tickets, setTickets] = useState<DispatchTicket[]>(initialDispatchTickets);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedCommune, setSelectedCommune] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Synchronisation en temps réel avec Cloud Firestore (réception des plaintes de la 2ème app)
  React.useEffect(() => {
    const unsubscribe = subscribeToDispatchTickets((remoteTickets) => {
      if (remoteTickets && remoteTickets.length > 0) {
        setTickets(remoteTickets);
      }
    });
    return () => unsubscribe();
  }, []);

  // Ticket being edited / assigned
  const [editingTicketId, setEditingTicketId] = useState<string | null>(null);
  const [assignedCompanyChoice, setAssignedCompanyChoice] = useState<string>('');
  const [customDirectiveText, setCustomDirectiveText] = useState<string>('');
  const [customDeadline, setCustomDeadline] = useState<string>('4 heures');

  // AI Triage in progress animation
  const [isAiTriaging, setIsAiTriaging] = useState<boolean>(false);
  const [isAuditingProofId, setIsAuditingProofId] = useState<string | null>(null);

  // Photo viewer modal
  const [viewingPhoto, setViewingPhoto] = useState<{ url: string; title: string } | null>(null);

  // General Directive Modal
  const [isDirectiveModalOpen, setIsDirectiveModalOpen] = useState<boolean>(false);
  const [targetCompany, setTargetCompany] = useState<string>('Toutes');
  const [directiveSubject, setDirectiveSubject] = useState<string>('');
  const [directivePriority, setDirectivePriority] = useState<'Critique' | 'Haute' | 'Normale'>('Haute');
  const [directiveContent, setDirectiveContent] = useState<string>('');
  const [generalDirectivesLog, setGeneralDirectivesLog] = useState<
    { id: string; ref: string; company: string; subject: string; date: string; priority: string }[]
  >([
    {
      id: 'dir-1',
      ref: 'DIR-GEN-2026-012',
      company: 'Sani-Ville Kivu',
      subject: 'Mobilisation bennes supplémentaires - Marché Kadutu',
      date: 'Aujourd’hui 06:30',
      priority: 'Critique',
    },
    {
      id: 'dir-2',
      ref: 'DIR-GEN-2026-011',
      company: 'EcoPro Bukavu SARL',
      subject: 'Curage préventif des grilles d’égout Axe Ruzizi',
      date: 'Hier 15:20',
      priority: 'Haute',
    },
  ]);

  const [notification, setNotification] = useState<{ type: 'success' | 'info'; message: string } | null>(null);

  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification(null);
    }, 6000);
  };

  // Launch AI Auto Triage for all unassigned tickets
  const handleRunGlobalAiTriage = () => {
    setIsAiTriaging(true);
    setTimeout(() => {
      setTickets((prev) =>
        prev.map((t) => {
          if (t.status === 'nouveau') {
            return {
              ...t,
              status: 'en_attente',
            };
          }
          return t;
        })
      );
      setIsAiTriaging(false);
      showNotification('L’IA a analysé et préparé les recommandations d’affectation pour toutes les plaintes.');
    }, 1200);
  };

  // Human Dispatch: Confirm Directive & Assign Company
  const handleConfirmAssignment = (ticketId: string) => {
    const ticket = tickets.find((t) => t.id === ticketId);
    if (!ticket) return;

    const companyToAssign = assignedCompanyChoice || ticket.aiTriage?.recommendedCompany || 'EcoPro Bukavu SARL';
    const directive = customDirectiveText || ticket.aiTriage?.suggestedDirective || 'Intervention rapide et dégagement total de la zone.';
    const refCode = `DIR-BK-2026-${Math.floor(100 + Math.random() * 900)}`;
    const timeStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    const updatedTicket: DispatchTicket = {
      ...ticket,
      status: 'affecte',
      assignedCompany: companyToAssign,
      officialDirective: directive,
      deadline: `Délai impératif : ${customDeadline}`,
      assignedBy: 'Superviseur de Dispatch ONEC',
      assignedAt: `Aujourd’hui à ${timeStr}`,
      directiveRefCode: refCode,
    };

    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? updatedTicket : t))
    );

    // Synchronisation Firestore pour l'application terrain / concessionnaires
    saveDispatchTicketToFirestore(updatedTicket);

    addAlert({
      id: `alert-dispatch-${Date.now()}`,
      title: `Directive émise [${refCode}] à ${companyToAssign}`,
      detail: `Affectation pour ${ticket.incidentType} (${ticket.commune} - ${ticket.quartier}) : ${directive}`,
      commune: ticket.commune,
      type: 'warning',
      timestamp: 'À l’instant',
    });

    setEditingTicketId(null);
    setAssignedCompanyChoice('');
    setCustomDirectiveText('');
    showNotification(`Directive officielle [${refCode}] transmise à ${companyToAssign} avec accusé de réception.`);
  };

  // Advance ticket to in-progress
  const handleMarkInProgress = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: 'en_cours' } : t))
    );
    showNotification('Le statut du ticket est passé à "En cours d’intervention sur le terrain".');
  };

  // Simulate Contractor submitting completion proof photo
  const handleSimulateSubmitProof = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === ticketId) {
          return {
            ...t,
            status: 'preuve_soumise',
            afterPhoto: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=600',
          };
        }
        return t;
      })
    );
    showNotification('Preuve de fin d’intervention reçue de l’entreprise. Prête pour contrôle IA.');
  };

  // AI Proof Verification / Audit
  const handleRunAiProofAudit = (ticketId: string) => {
    setIsAuditingProofId(ticketId);
    setTimeout(() => {
      const score = Math.floor(94 + Math.random() * 5); // 94% - 98%
      const timeStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

      setTickets((prev) =>
        prev.map((t) => {
          if (t.id === ticketId) {
            return {
              ...t,
              proofAudit: {
                auditedAt: `Aujourd’hui à ${timeStr}`,
                cleanlinessScore: score,
                aiVerdict: 'Conforme',
                notes: 'Analyse vision IA confirmée : Dépôt entièrement résorbé, zéro sac résiduel, libre circulation rétablie sur l’accotement.',
                residualWasteDetected: false,
              },
            };
          }
          return t;
        })
      );
      setIsAuditingProofId(null);
      showNotification(`Contrôle IA validé : Score de conformité de ${score}% — Site assaini.`);
    }, 1500);
  };

  // Final Human Validation & Closure
  const handleFinalValidateAndClose = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status: 'valide' } : t))
    );
    showNotification('Ticket formellement validé et clôturé. Rapport archivé au registre municipal.');
  };

  // Reject proof and request re-cleaning
  const handleRejectProof = (ticketId: string) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id === ticketId) {
          return {
            ...t,
            status: 'en_cours',
            officialDirective: `${t.officialDirective} [REJET DE CONFORMITÉ : Repassage immédiat exigé par le superviseur].`,
          };
        }
        return t;
      })
    );
    showNotification('Preuve non validée. Ordre de repassage renvoyé à l’entreprise.', 'info');
  };

  // Submit Broadcast General Directive
  const handleSendGeneralDirective = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directiveSubject || !directiveContent) return;

    const ref = `DIR-GEN-2026-${Math.floor(100 + Math.random() * 900)}`;
    const timeStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

    setGeneralDirectivesLog((prev) => [
      {
        id: `dir-${Date.now()}`,
        ref,
        company: targetCompany,
        subject: directiveSubject,
        date: `Aujourd’hui ${timeStr}`,
        priority: directivePriority,
      },
      ...prev,
    ]);

    addAlert({
      id: `dir-broadcast-${Date.now()}`,
      title: `Directive Générale transmise à ${targetCompany}`,
      detail: `[${ref}] ${directiveSubject} : ${directiveContent}`,
      commune: 'Bukavu Métropole',
      type: directivePriority === 'Critique' ? 'danger' : 'warning',
      timestamp: 'À l’instant',
    });

    // Pousser la directive sur Firestore pour notification aux entreprises
    pushDirectiveToFirestore({
      ref,
      company: targetCompany,
      subject: directiveSubject,
      priority: directivePriority,
      date: `Aujourd’hui ${timeStr}`,
      content: directiveContent,
    });

    setIsDirectiveModalOpen(false);
    setDirectiveSubject('');
    setDirectiveContent('');
    showNotification(`Directive générale [${ref}] formellement notifiée à ${targetCompany}.`);
  };

  // Filtered tickets
  const filteredTickets = useMemo(() => {
    return tickets.filter((t) => {
      const matchStatus = selectedStatus === 'all' || t.status === selectedStatus;
      const matchCommune = selectedCommune === 'all' || t.commune === selectedCommune;
      const matchSearch =
        searchQuery === '' ||
        t.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.quartier.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.locationDetails.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.incidentType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.assignedCompany && t.assignedCompany.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchStatus && matchCommune && matchSearch;
    });
  }, [tickets, selectedStatus, selectedCommune, searchQuery]);

  // Statistics counters
  const counts = useMemo(() => {
    return {
      total: tickets.length,
      nouveau: tickets.filter((t) => t.status === 'nouveau').length,
      en_attente: tickets.filter((t) => t.status === 'en_attente').length,
      affecte: tickets.filter((t) => t.status === 'affecte').length,
      en_cours: tickets.filter((t) => t.status === 'en_cours').length,
      preuve_soumise: tickets.filter((t) => t.status === 'preuve_soumise').length,
      valide: tickets.filter((t) => t.status === 'valide').length,
    };
  }, [tickets]);

  const getStatusBadge = (status: DispatchTicketStatus) => {
    switch (status) {
      case 'nouveau':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200 inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            Nouveau / À trier IA
          </span>
        );
      case 'en_attente':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 inline-flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-amber-500" />
            En attente de décision
          </span>
        );
      case 'affecte':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200 inline-flex items-center gap-1.5">
            <Send className="w-3 h-3 text-blue-500" />
            Directive émise
          </span>
        );
      case 'en_cours':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-sky-50 text-sky-700 border border-sky-200 inline-flex items-center gap-1.5">
            <Truck className="w-3 h-3 text-sky-500" />
            En cours d’intervention
          </span>
        );
      case 'preuve_soumise':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 inline-flex items-center gap-1.5">
            <Camera className="w-3 h-3 text-indigo-500" />
            Preuve soumise • Contrôle IA
          </span>
        );
      case 'valide':
        return (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-3 h-3 text-emerald-500" />
            Clôturé & Validé
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 pb-14 text-slate-800">
      {/* ================= BANNIÈRE DE NOTIFICATION FLOTTANTE ================= */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="fixed bottom-5 right-5 z-50 max-w-md bg-slate-900 text-white p-4 rounded-2xl shadow-xl border border-slate-700 flex items-start gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-xs space-y-1">
              <div className="font-bold text-slate-100">Action Confirmée</div>
              <p className="text-slate-300 leading-relaxed">{notification.message}</p>
            </div>
            <button
              onClick={() => setNotification(null)}
              className="text-slate-400 hover:text-white ml-auto"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= EN-TÊTE CENTRE DE DISPATCH & COMMANDEMENT ================= */}
      <RevealBlock>
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="bg-slate-900 nova-sheen text-white px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-bold tracking-wider text-slate-200 uppercase text-[11px]">
                Centre Métropolitain de Dispatching & Directives Opérationnelles
              </span>
            </div>
            <div className="flex items-center gap-3 text-slate-400 text-[11px]">
              <span>Coordination ONEC • Ville de Bukavu</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">Triage IA & Contrôle de Preuves Actifs</span>
            </div>
          </div>

          <div className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1 max-w-3xl">
              <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
                <span>Centre de Dispatch, Répartition & Directives aux Entreprises</span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200 tabular-nums">
                  {tickets.length} Plaintes traitées
                </span>
              </h1>
              <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
                Réceptionnez les plaintes citoyennes et signalements des quartiers. L'intelligence artificielle analyse les photos, 
                évalue les volumes et suggère l'affectation optimale aux concessionnaires titulaires. Vous gardez la décision finale 
                pour ordonner la mission, contrôler les preuves d'évacuation par audit IA et valider la clôture.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleRunGlobalAiTriage}
                disabled={isAiTriaging}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-xs transition disabled:opacity-50"
              >
                <Brain className={`w-4 h-4 ${isAiTriaging ? 'animate-spin' : ''}`} />
                <span>{isAiTriaging ? 'Triage IA en cours...' : 'Trier & Répartir avec l’IA'}</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setIsDirectiveModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-xs transition"
              >
                <Send className="w-3.5 h-3.5 text-amber-400" />
                <span>Directive Générale</span>
              </motion.button>
            </div>
          </div>
        </div>
      </RevealBlock>

      {/* ================= BARRE DE STATUT & COMPTEURS OPÉRATIONNELS ================= */}
      <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3" staggerChildren={0.05}>
        <StaggerItem
          hoverLift
          onClick={() => setSelectedStatus('all')}
          className={`p-4 rounded-xl border transition cursor-pointer ${
            selectedStatus === 'all'
              ? 'bg-blue-50/80 border-blue-300 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Total Plaintes</span>
          <div className="text-2xl font-black text-slate-900 mt-1">
            <AnimatedNumber value={counts.total} />
          </div>
          <span className="text-[11px] text-slate-400">Tous périmètres</span>
        </StaggerItem>

        <StaggerItem
          hoverLift
          onClick={() => setSelectedStatus('nouveau')}
          className={`p-4 rounded-xl border transition cursor-pointer ${
            selectedStatus === 'nouveau'
              ? 'bg-purple-50/80 border-purple-300 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wider block">À Trier (IA)</span>
          <div className="text-2xl font-black text-purple-700 mt-1">
            <AnimatedNumber value={counts.nouveau} />
          </div>
          <span className="text-[11px] text-purple-500">Nouveaux arrivants</span>
        </StaggerItem>

        <StaggerItem
          hoverLift
          onClick={() => setSelectedStatus('en_attente')}
          className={`p-4 rounded-xl border transition cursor-pointer ${
            selectedStatus === 'en_attente'
              ? 'bg-amber-50/80 border-amber-300 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">À Décider</span>
          <div className="text-2xl font-black text-amber-700 mt-1">
            <AnimatedNumber value={counts.en_attente} />
          </div>
          <span className="text-[11px] text-amber-500">Affectation requise</span>
        </StaggerItem>

        <StaggerItem
          hoverLift
          onClick={() => setSelectedStatus('affecte')}
          className={`p-4 rounded-xl border transition cursor-pointer ${
            selectedStatus === 'affecte'
              ? 'bg-blue-50/80 border-blue-300 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">Directives Émises</span>
          <div className="text-2xl font-black text-blue-700 mt-1">
            <AnimatedNumber value={counts.affecte} />
          </div>
          <span className="text-[11px] text-blue-500">Transmis entreprise</span>
        </StaggerItem>

        <StaggerItem
          hoverLift
          onClick={() => setSelectedStatus('preuve_soumise')}
          className={`p-4 rounded-xl border transition cursor-pointer ${
            selectedStatus === 'preuve_soumise'
              ? 'bg-indigo-50/80 border-indigo-300 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">Preuves à Contrôler</span>
          <div className="text-2xl font-black text-indigo-700 mt-1">
            <AnimatedNumber value={counts.preuve_soumise} />
          </div>
          <span className="text-[11px] text-indigo-500">Audit vision IA</span>
        </StaggerItem>

        <StaggerItem
          hoverLift
          onClick={() => setSelectedStatus('valide')}
          className={`p-4 rounded-xl border transition cursor-pointer ${
            selectedStatus === 'valide'
              ? 'bg-emerald-50/80 border-emerald-300 shadow-xs'
              : 'bg-white border-slate-200/90 hover:border-slate-300'
          }`}
        >
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">Clôturés</span>
          <div className="text-2xl font-black text-emerald-700 mt-1">
            <AnimatedNumber value={counts.valide} />
          </div>
          <span className="text-[11px] text-emerald-500">Sites propres certifiés</span>
        </StaggerItem>
      </StaggerContainer>

      {/* ================= REGISTRE DES DIRECTIVES GÉNÉRALES RÉCENTES ================= */}
      <RevealBlock delay={0.12}>
        <div className="bg-slate-900 nova-sheen text-white p-5 rounded-2xl shadow-xs border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-200">
                Directives & Ordres Généraux Transmis aux Concessionnaires
              </h2>
            </div>
            <span className="text-[11px] text-slate-400">Canal officiel ONEC</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <AnimatePresence initial={false}>
              {generalDirectivesLog.map((dir) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  key={dir.id}
                  className="bg-slate-800/80 border border-slate-700/80 p-3.5 rounded-xl flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-700 text-slate-200">
                        {dir.ref}
                      </span>
                      <span className="font-bold text-amber-400 truncate">{dir.company}</span>
                      <span className="text-[9px] uppercase px-1.5 py-0.2 rounded font-black bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {dir.priority}
                      </span>
                    </div>
                    <div className="font-medium text-slate-100 truncate">{dir.subject}</div>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">{dir.date}</span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </RevealBlock>

      {/* ================= FILTRES ET RECHERCHE ================= */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher plainte, quartier, type de déchet..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-hidden focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <div className="flex items-center gap-1 text-xs text-slate-500 mr-1">
            <Filter className="w-3.5 h-3.5" />
            <span>Commune :</span>
          </div>
          {(['all', 'Ibanda', 'Kadutu', 'Bagira'] as const).map((commune) => (
            <button
              key={commune}
              onClick={() => setSelectedCommune(commune)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                selectedCommune === commune
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {commune === 'all' ? 'Toutes les Communes' : commune}
            </button>
          ))}
        </div>
      </div>

      {/* ================= LISTE DES TICKETS / PLAINTES EN COURS ================= */}
      <div className="space-y-4">
        {filteredTickets.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-3">
            <Info className="w-8 h-8 text-slate-400 mx-auto" />
            <div className="text-sm font-bold text-slate-700">Aucune plainte ne correspond aux filtres sélectionnés</div>
            <p className="text-xs text-slate-500">Essayez de réinitialiser la commune ou le statut de recherche.</p>
          </div>
        ) : (
          filteredTickets.map((ticket, tIdx) => {
            const isEditingThis = editingTicketId === ticket.id;
            const isAuditingThis = isAuditingProofId === ticket.id;

            return (
              <motion.div
                layout
                key={ticket.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(tIdx * 0.05, 0.25), ease: EASE_OUT_EXPO }}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden hover:border-slate-300 hover:shadow-md transition space-y-0"
              >
                {/* En-tête du ticket */}
                <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-black px-2.5 py-1 rounded bg-slate-900 text-white">
                      {ticket.code}
                    </span>
                    <span className="text-xs font-bold text-slate-900">{ticket.incidentType}</span>
                    <span className="text-[11px] text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <strong>{ticket.commune}</strong> • {ticket.quartier}
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                        ticket.urgency === 'Critique'
                          ? 'bg-rose-100 text-rose-800 border border-rose-300'
                          : ticket.urgency === 'Haute'
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      Urgence {ticket.urgency}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {getStatusBadge(ticket.status)}
                    <span className="text-[11px] text-slate-400 ml-1">{ticket.createdAt}</span>
                  </div>
                </div>

                {/* Contenu principal du ticket */}
                <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                  {/* Colonne gauche : Description, Localisation et Preuve Initiale */}
                  <div className="lg:col-span-4 space-y-3">
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Localisation précise
                      </div>
                      <p className="text-xs font-semibold text-slate-900">{ticket.locationDetails}</p>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Description de la plainte
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">{ticket.description}</p>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                      <span className="text-slate-500">Volume estimé :</span>
                      <strong className="text-slate-900">{ticket.estimatedVolume}</strong>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Source :</span>
                      <span className="text-slate-700 font-medium truncate max-w-[180px]">{ticket.source}</span>
                    </div>

                    {/* Preuve Photo Avant */}
                    <div className="space-y-1 pt-2">
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                        <span>Photo Avant (Signalement)</span>
                        <span className="text-[10px] text-blue-600 font-normal cursor-pointer hover:underline" onClick={() => setViewingPhoto({ url: ticket.beforePhoto, title: `${ticket.code} — Photo Avant` })}>
                          Agrandir
                        </span>
                      </div>
                      <div
                        onClick={() => setViewingPhoto({ url: ticket.beforePhoto, title: `${ticket.code} — Photo Avant` })}
                        className="relative h-28 rounded-xl overflow-hidden border border-slate-200 cursor-pointer group"
                      >
                        <img
                          src={ticket.beforePhoto}
                          alt="Avant intervention"
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                        <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs font-bold gap-1">
                          <Eye className="w-3.5 h-3.5" />
                          <span>Voir la photo</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Colonne centrale : Moteur IA de Triage & Recommandation */}
                  <div className="lg:col-span-4 space-y-3 bg-blue-50/40 p-4 rounded-xl border border-blue-100 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5 text-blue-900 font-bold text-xs">
                          <Brain className="w-4 h-4 text-blue-600" />
                          <span>Triage & Recommandation IA</span>
                        </div>
                        {ticket.aiTriage && (
                          <span className="text-[10px] font-black px-2 py-0.5 rounded bg-blue-100 text-blue-800 border border-blue-200">
                            Confiance {ticket.aiTriage.confidence}%
                          </span>
                        )}
                      </div>

                      {ticket.aiTriage ? (
                        <div className="space-y-2 text-xs">
                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">
                              Entreprise suggérée
                            </span>
                            <strong className="text-slate-900 font-black text-sm">
                              {ticket.aiTriage.recommendedCompany}
                            </strong>
                          </div>

                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">
                              Justification sectorielle
                            </span>
                            <p className="text-slate-600 text-[11px] leading-relaxed">
                              {ticket.aiTriage.reasoning}
                            </p>
                          </div>

                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">
                              Moyens & Flotte recommandés
                            </span>
                            <span className="text-slate-800 font-semibold text-[11px] flex items-center gap-1.5">
                              <Truck className="w-3 h-3 text-slate-500" />
                              {ticket.aiTriage.requiredFleet}
                            </span>
                          </div>

                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">
                              Directive préconisée
                            </span>
                            <p className="text-slate-700 bg-white p-2 rounded-lg border border-blue-200 text-[11px] italic">
                              "{ticket.aiTriage.suggestedDirective}"
                            </p>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-6 text-xs text-slate-500 space-y-2">
                          <p>Cette plainte est en attente d’analyse par le moteur IA.</p>
                          <button
                            onClick={handleRunGlobalAiTriage}
                            className="px-3 py-1.5 rounded-lg bg-blue-600 text-white font-bold text-xs hover:bg-blue-700"
                          >
                            Analyser avec l'IA
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="pt-2 border-t border-blue-200/60 text-[10px] text-blue-800 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>Basé sur sectorisation légale et charge des bennes en temps réel</span>
                    </div>
                  </div>

                  {/* Colonne droite : Décision Humaine, Affectation & Contrôle des Preuves */}
                  <div className="lg:col-span-4 space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-xs font-black text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          <span>Décision, Directives & Preuves</span>
                        </div>
                      </div>

                      {/* ÉTAT 1 : À affecter / En attente de décision humaine */}
                      {(ticket.status === 'nouveau' || ticket.status === 'en_attente') && (
                        <div className="space-y-2.5">
                          {isEditingThis ? (
                            <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                              <div>
                                <label className="text-[10px] font-bold text-slate-600 uppercase block mb-1">
                                  Choisir l'Entreprise à affecter
                                </label>
                                <select
                                  value={assignedCompanyChoice || ticket.aiTriage?.recommendedCompany || 'EcoPro Bukavu SARL'}
                                  onChange={(e) => setAssignedCompanyChoice(e.target.value)}
                                  className="w-full p-2 rounded-lg border border-slate-300 font-bold text-slate-900 bg-white"
                                >
                                  <option value="EcoPro Bukavu SARL">EcoPro Bukavu SARL (Titulaire Ibanda)</option>
                                  <option value="Sani-Ville Kivu">Sani-Ville Kivu (Titulaire Kadutu)</option>
                                  <option value="Kivu Environnement & Régie">Kivu Environnement & Régie (Titulaire Bagira)</option>
                                  <option value="Régie Municipale d’Appui">Régie Municipale d’Appui ONEC (Renfort direct)</option>
                                </select>
                              </div>

                              <div>
                                <label className="text-[10px] font-bold text-slate-600 uppercase block mb-1">
                                  Instructions officielles (Directive)
                                </label>
                                <textarea
                                  rows={2}
                                  value={customDirectiveText || ticket.aiTriage?.suggestedDirective || ''}
                                  onChange={(e) => setCustomDirectiveText(e.target.value)}
                                  placeholder="Saisissez les instructions pour le chef de parc..."
                                  className="w-full p-2 rounded-lg border border-slate-300 text-xs text-slate-800 bg-white"
                                />
                              </div>

                              <div>
                                <label className="text-[10px] font-bold text-slate-600 uppercase block mb-1">
                                  Délai d'exécution impératif
                                </label>
                                <select
                                  value={customDeadline}
                                  onChange={(e) => setCustomDeadline(e.target.value)}
                                  className="w-full p-2 rounded-lg border border-slate-300 text-xs font-semibold bg-white"
                                >
                                  <option value="2 heures">Immédiat (Sous 2 heures)</option>
                                  <option value="4 heures">Prioritaire (Sous 4 heures)</option>
                                  <option value="8 heures">Journée (Sous 8 heures)</option>
                                  <option value="24 heures">Planifié (Sous 24 heures)</option>
                                </select>
                              </div>

                              <div className="flex items-center gap-2 pt-1">
                                <button
                                  onClick={() => handleConfirmAssignment(ticket.id)}
                                  className="flex-1 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs transition"
                                >
                                  <Send className="w-3.5 h-3.5" />
                                  <span>Émettre la Directive</span>
                                </button>
                                <button
                                  onClick={() => setEditingTicketId(null)}
                                  className="py-2 px-3 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs"
                                >
                                  Annuler
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              <p className="text-xs text-slate-600 leading-relaxed">
                                L’IA propose d’affecter ce dossier à <strong>{ticket.aiTriage?.recommendedCompany}</strong>. 
                                Vous pouvez valider cette recommandation en un clic ou ajuster les directives.
                              </p>
                              <button
                                onClick={() => {
                                  setEditingTicketId(ticket.id);
                                  setAssignedCompanyChoice(ticket.aiTriage?.recommendedCompany || 'EcoPro Bukavu SARL');
                                  setCustomDirectiveText(ticket.aiTriage?.suggestedDirective || '');
                                }}
                                className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition"
                              >
                                <Check className="w-4 h-4 text-emerald-400" />
                                <span>Décider & Émettre l'Ordre de Mission</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {/* ÉTAT 2 : Directive déjà émise ou En cours */}
                      {(ticket.status === 'affecte' || ticket.status === 'en_cours') && (
                        <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                              {ticket.directiveRefCode}
                            </span>
                            <span className="text-[10px] text-slate-400">{ticket.assignedAt}</span>
                          </div>

                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">
                              Entreprise missionnée
                            </span>
                            <strong className="text-slate-900 text-sm">{ticket.assignedCompany}</strong>
                          </div>

                          <div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">
                              Directive officielle transmise
                            </span>
                            <p className="text-slate-700 italic bg-white p-2 rounded border border-slate-200 text-[11px]">
                              "{ticket.officialDirective}"
                            </p>
                          </div>

                          <div className="text-[11px] font-bold text-rose-700">{ticket.deadline}</div>

                          {/* Boutons d'action pour le workflow */}
                          <div className="pt-2 flex flex-col gap-1.5">
                            {ticket.status === 'affecte' && (
                              <button
                                onClick={() => handleMarkInProgress(ticket.id)}
                                className="w-full py-2 px-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition"
                              >
                                <Truck className="w-3.5 h-3.5" />
                                <span>Marquer comme "Équipe déployée sur site"</span>
                              </button>
                            )}

                            <button
                              onClick={() => handleSimulateSubmitProof(ticket.id)}
                              className="w-full py-2 px-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                            >
                              <Camera className="w-3.5 h-3.5 text-indigo-600" />
                              <span>Réceptionner la Preuve Photo de l'Entreprise</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* ÉTAT 3 : Preuve soumise • Contrôle IA & Validation finale */}
                      {(ticket.status === 'preuve_soumise' || ticket.status === 'valide') && (
                        <div className="space-y-2 bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-200 text-xs">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-emerald-900">Preuve d'intervention fournie</span>
                            <span className="text-[10px] text-slate-500">{ticket.assignedCompany}</span>
                          </div>

                          {/* Photo Après intervention */}
                          {ticket.afterPhoto && (
                            <div className="space-y-1">
                              <div className="text-[10px] font-bold text-slate-500 uppercase flex items-center justify-between">
                                <span>Photo Après (Site assaini)</span>
                                <span
                                  className="text-[10px] text-blue-600 font-normal cursor-pointer hover:underline"
                                  onClick={() => setViewingPhoto({ url: ticket.afterPhoto!, title: `${ticket.code} — Photo Après Intervention` })}
                                >
                                  Agrandir
                                </span>
                              </div>
                              <div
                                onClick={() => setViewingPhoto({ url: ticket.afterPhoto!, title: `${ticket.code} — Photo Après Intervention` })}
                                className="relative h-24 rounded-lg overflow-hidden border border-emerald-300 cursor-pointer group"
                              >
                                <img
                                  src={ticket.afterPhoto}
                                  alt="Après intervention"
                                  className="w-full h-full object-cover group-hover:scale-105 transition"
                                />
                                <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs font-bold gap-1">
                                  <Eye className="w-3.5 h-3.5" />
                                  <span>Voir le résultat</span>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Audit IA de la preuve */}
                          {ticket.proofAudit ? (
                            <div className="bg-white p-2.5 rounded-lg border border-emerald-200 space-y-1.5">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1 text-emerald-700 font-black">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Score IA : {ticket.proofAudit.cleanlinessScore}%</span>
                                </div>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                                  {ticket.proofAudit.aiVerdict}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-600 leading-tight">
                                {ticket.proofAudit.notes}
                              </p>
                              <div className="text-[9px] text-slate-400 pt-0.5">
                                Contrôlé le {ticket.proofAudit.auditedAt}
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleRunAiProofAudit(ticket.id)}
                              disabled={isAuditingThis}
                              className="w-full py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition disabled:opacity-50"
                            >
                              <Brain className={`w-4 h-4 ${isAuditingThis ? 'animate-spin' : ''}`} />
                              <span>{isAuditingThis ? 'Audit Vision IA en cours...' : 'Lancer le Contrôle IA de la Preuve'}</span>
                            </button>
                          )}

                          {/* Décision de clôture finale */}
                          {ticket.status === 'preuve_soumise' && (
                            <div className="pt-2 flex items-center gap-2">
                              <button
                                onClick={() => handleFinalValidateAndClose(ticket.id)}
                                className="flex-1 py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1 shadow-xs transition"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Valider & Clôturer le Ticket</span>
                              </button>
                              <button
                                onClick={() => handleRejectProof(ticket.id)}
                                className="py-2 px-2.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs"
                                title="Rejeter et exiger un repassage"
                              >
                                Rejeter
                              </button>
                            </div>
                          )}

                          {ticket.status === 'valide' && (
                            <div className="p-2 bg-emerald-100/80 rounded-lg text-emerald-900 text-center font-bold text-xs flex items-center justify-center gap-1.5">
                              <Check className="w-4 h-4 text-emerald-700" />
                              <span>Mission terminée avec succès et certifiée</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* ================= MODAL D'ÉMISSION D'UNE DIRECTIVE GÉNÉRALE ================= */}
      <AnimatedModal isOpen={isDirectiveModalOpen} onClose={() => setIsDirectiveModalOpen(false)} maxWidthClass="max-w-lg">
        <div className="bg-white rounded-2xl w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <Send className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">
                    Émettre une Directive Opérationnelle Générale
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Ordre officiel transmis aux concessionnaires d'assainissement de la Ville de Bukavu
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsDirectiveModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendGeneralDirective} className="space-y-3 text-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Entreprise concessionnaire destinataire
                </label>
                <select
                  value={targetCompany}
                  onChange={(e) => setTargetCompany(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold text-slate-900"
                >
                  <option value="Toutes les Entreprises">Toutes les Entreprises (Ordre Général Métropolitain)</option>
                  <option value="EcoPro Bukavu SARL">EcoPro Bukavu SARL (Commune d'Ibanda)</option>
                  <option value="Sani-Ville Kivu">Sani-Ville Kivu (Commune de Kadutu)</option>
                  <option value="Kivu Environnement & Régie">Kivu Environnement & Régie (Commune de Bagira)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Niveau de Priorité</label>
                  <select
                    value={directivePriority}
                    onChange={(e) => setDirectivePriority(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-semibold text-slate-900"
                  >
                    <option value="Critique">Critique (Intervention sous 2h)</option>
                    <option value="Haute">Haute (Intervention sous 4h)</option>
                    <option value="Normale">Normale (Rotation 24h)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-700 block mb-1">Référence d'Ordre</label>
                  <input
                    type="text"
                    disabled
                    value="Généré automatiquement"
                    className="w-full p-2.5 rounded-xl bg-slate-100 text-slate-500 font-mono text-[11px]"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Objet de la directive
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Mobilisation de bennes de réserve pour le Grand Marché..."
                  value={directiveSubject}
                  onChange={(e) => setDirectiveSubject(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-900 focus:outline-hidden focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-700 block mb-1">
                  Instructions détaillées & obligations opérationnelles
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Décrivez les dispositions à prendre, les quotas de bennes à déployer et les horaires d'intervention..."
                  value={directiveContent}
                  onChange={(e) => setDirectiveContent(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-slate-900 focus:outline-hidden focus:border-blue-500"
                />
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Cet ordre est consigné au journal officiel de la salubrité urbaine de Bukavu et a valeur d'instruction formelle.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsDirectiveModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold flex items-center gap-1.5 shadow-xs"
                >
                  <Send className="w-3.5 h-3.5 text-amber-400" />
                  <span>Transmettre la Directive</span>
                </button>
              </div>
            </form>
        </div>
      </AnimatedModal>

      {/* ================= MODAL DE VISUALISATION DES PREUVES PHOTOS ================= */}
      <AnimatedModal isOpen={!!viewingPhoto} onClose={() => setViewingPhoto(null)} maxWidthClass="max-w-2xl">
        {viewingPhoto && (
          <div className="bg-white rounded-2xl w-full p-4 shadow-2xl border border-slate-200 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-bold text-xs text-slate-900">{viewingPhoto.title}</span>
              <button
                onClick={() => setViewingPhoto(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden rounded-xl bg-slate-100">
              <img
                src={viewingPhoto.url}
                alt={viewingPhoto.title}
                className="w-full h-auto object-contain max-h-[68vh] mx-auto"
              />
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setViewingPhoto(null)}
                className="px-4 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold"
              >
                Fermer
              </button>
            </div>
          </div>
        )}
      </AnimatedModal>
    </div>
  );
};
