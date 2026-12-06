import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { UnifiedRegistryEntry } from '../types';
import {
  ClipboardList,
  Search,
  Plus,
  Filter,
  Download,
  Printer,
  Home,
  Building2,
  Users,
  MapPin,
  Phone,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Trash2,
  Edit3,
  Eye,
  ShieldCheck,
  FileSpreadsheet,
  X,
  FileText,
  BadgeCheck,
  TrendingUp,
  BarChart3,
  Truck,
  RotateCcw,
  Sparkles,
  Map,
  ArrowRight,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Send,
  Radio,
  Coins,
  Store,
  School,
  Building,
  Check,
  Copy,
} from 'lucide-react';

export const CityRegistryView: React.FC = () => {
  const {
    unifiedRegistry,
    addUnifiedRegistryEntry,
    updateUnifiedRegistryEntry,
    deleteUnifiedRegistryEntry,
    resetUnifiedRegistry,
    setCurrentPage,
  } = useStore();

  // Tab state: 'all' | 'menages' | 'commerces' | 'structures'
  const [activeTab, setActiveTab] = useState<'all' | 'menages' | 'commerces' | 'structures'>('all');

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [communeFilter, setCommuneFilter] = useState<string>('all');
  const [quartierFilter, setQuartierFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [prestataireFilter, setPrestataireFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'matricule' | 'nom'>('recent');

  // Pagination state
  const [currentPage, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isCatchupModalOpen, setIsCatchupModalOpen] = useState(false);
  const [isAddressesModalOpen, setIsAddressesModalOpen] = useState(false);
  const [selectedEntryDetail, setSelectedEntryDetail] = useState<UnifiedRegistryEntry | null>(null);
  const [editingEntry, setEditingEntry] = useState<UnifiedRegistryEntry | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Form state for creating / editing
  const [formData, setFormData] = useState<Omit<UnifiedRegistryEntry, 'id' | 'matriculeId'> & { matriculeId?: string }>({
    matriculeId: '',
    nomEntite: '',
    contactOrRc: '',
    subDetail: '',
    typeCategory: 'menage',
    typeUsagers: 'Ménage (6 pers.)',
    commune: 'Ibanda',
    quartier: 'Nyalukemba',
    avenue: '',
    numeroParcelle: '',
    prestataire: 'BukaClean Sarl',
    prestataireEquipe: 'Équipe Secteur 2',
    frequence: 'Hebdomadaire (2x/sem)',
    dernierPassage: 'Aujourd\'hui 08:30 (Camion 04)',
    statutRedevance: 'actif_mpesa',
    statutRedevanceLabel: 'Actif (M-Pesa)',
    soldeRedevance: 'Solde: 0.00 $',
    conformiteTri: 'conforme',
    conformiteTriLabel: 'Conforme',
    dateRecensement: new Date().toISOString().split('T')[0],
    agentRecenseur: 'Agent Recenseur Mairie #03',
    notes: '',
  });

  // Catchup assignment modal form state
  const [catchupForm, setCatchupForm] = useState({
    provider: 'BukaClean Sarl',
    truckId: 'Camion Benne #06',
    zone: 'Avenue Panzi & Av. du Gouverneur (142 parcelles)',
    date: new Date().toISOString().split('T')[0],
    crewLeader: 'Chef d\'équipe Salumu Jean',
  });

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3500);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filtered entries
  const filteredEntries = useMemo(() => {
    return unifiedRegistry.filter((entry) => {
      // Tab filter
      if (activeTab === 'menages' && entry.typeCategory !== 'menage') return false;
      if (activeTab === 'commerces' && entry.typeCategory !== 'commerce') return false;
      if (activeTab === 'structures' && entry.typeCategory !== 'structure_critique') return false;

      // Commune filter
      if (communeFilter !== 'all' && entry.commune !== communeFilter) return false;

      // Quartier filter
      if (quartierFilter !== 'all' && entry.quartier !== quartierFilter) return false;

      // Status filter
      if (statusFilter !== 'all') {
        if (statusFilter === 'actif' && !entry.statutRedevance.startsWith('actif')) return false;
        if (statusFilter === 'en_retard' && entry.statutRedevance !== 'en_retard') return false;
        if (statusFilter === 'contrat_municipal' && entry.statutRedevance !== 'contrat_municipal') return false;
        if (statusFilter === 'taxe_journaliere' && entry.statutRedevance !== 'taxe_journaliere') return false;
      }

      // Prestataire filter
      if (prestataireFilter !== 'all' && !entry.prestataire.toLowerCase().includes(prestataireFilter.toLowerCase())) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          entry.matriculeId.toLowerCase().includes(q) ||
          entry.nomEntite.toLowerCase().includes(q) ||
          entry.avenue.toLowerCase().includes(q) ||
          entry.quartier.toLowerCase().includes(q) ||
          entry.contactOrRc.toLowerCase().includes(q) ||
          entry.prestataire.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });
  }, [unifiedRegistry, activeTab, communeFilter, quartierFilter, statusFilter, prestataireFilter, searchQuery]);

  // Tab counts
  const tabCounts = useMemo(() => {
    const menages = unifiedRegistry.filter((e) => e.typeCategory === 'menage').length;
    const commerces = unifiedRegistry.filter((e) => e.typeCategory === 'commerce').length;
    const structures = unifiedRegistry.filter((e) => e.typeCategory === 'structure_critique').length;
    return {
      all: 45820 + unifiedRegistry.length - 12, // Baseline simulation anchored to city stats
      menages: 41250 + (menages - 6),
      commerces: 3120 + (commerces - 3),
      structures: 1450 + (structures - 3),
    };
  }, [unifiedRegistry]);

  // Paginated list
  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / itemsPerPage));
  const displayedEntries = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredEntries.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredEntries, currentPage, itemsPerPage]);

  // Reset filters
  const resetFilters = () => {
    setSearchQuery('');
    setCommuneFilter('all');
    setQuartierFilter('all');
    setStatusFilter('all');
    setPrestataireFilter('all');
    setPage(1);
  };

  // Open add modal
  const handleOpenAddModal = (category: 'menage' | 'commerce' | 'structure_critique' = 'menage') => {
    setEditingEntry(null);
    const defaults = {
      menage: {
        typeCategory: 'menage' as const,
        typeUsagers: 'Ménage (6 pers.)',
        frequence: 'Hebdomadaire (2x/sem)',
        prestataire: 'BukaClean Sarl',
        prestataireEquipe: 'Équipe Secteur 2',
        statutRedevance: 'actif_mpesa' as const,
        statutRedevanceLabel: 'Actif (M-Pesa)',
        soldeRedevance: 'Solde: 0.00 $',
      },
      commerce: {
        typeCategory: 'commerce' as const,
        typeUsagers: 'Commerce / Horeca',
        frequence: 'Quotidien (7j/7)',
        prestataire: 'EcoPro Bukavu',
        prestataireEquipe: 'Ligne Matin',
        statutRedevance: 'actif_airtel' as const,
        statutRedevanceLabel: 'Actif (Airtel)',
        soldeRedevance: 'Solde: 0.00 $',
      },
      structure_critique: {
        typeCategory: 'structure_critique' as const,
        typeUsagers: 'Établissement Sensible',
        frequence: 'Collecte Permanente',
        prestataire: 'Ville Propre (Régie)',
        prestataireEquipe: 'Équipe de Nuit & Jour',
        statutRedevance: 'contrat_municipal' as const,
        statutRedevanceLabel: 'Contrat Municipal',
        soldeRedevance: 'Convention Ville',
      },
    }[category];

    setFormData({
      matriculeId: '',
      nomEntite: '',
      contactOrRc: '',
      subDetail: '',
      ...defaults,
      commune: 'Ibanda',
      quartier: 'Nyalukemba',
      avenue: '',
      numeroParcelle: '',
      dernierPassage: 'Aujourd\'hui 09:00 (Benne 01)',
      conformiteTri: 'conforme',
      conformiteTriLabel: 'Conforme',
      dateRecensement: new Date().toISOString().split('T')[0],
      agentRecenseur: 'Inspecteur Mairie Bukavu #04',
      notes: '',
    });
    setIsAddModalOpen(true);
  };

  // Open edit modal
  const handleOpenEditModal = (entry: UnifiedRegistryEntry) => {
    setEditingEntry(entry);
    setFormData({
      matriculeId: entry.matriculeId,
      nomEntite: entry.nomEntite,
      contactOrRc: entry.contactOrRc,
      subDetail: entry.subDetail || '',
      typeCategory: entry.typeCategory,
      typeUsagers: entry.typeUsagers,
      commune: entry.commune,
      quartier: entry.quartier,
      avenue: entry.avenue,
      numeroParcelle: entry.numeroParcelle,
      prestataire: entry.prestataire,
      prestataireEquipe: entry.prestataireEquipe,
      frequence: entry.frequence,
      dernierPassage: entry.dernierPassage,
      statutRedevance: entry.statutRedevance,
      statutRedevanceLabel: entry.statutRedevanceLabel,
      soldeRedevance: entry.soldeRedevance,
      conformiteTri: entry.conformiteTri,
      conformiteTriLabel: entry.conformiteTriLabel,
      dateRecensement: entry.dateRecensement || new Date().toISOString().split('T')[0],
      agentRecenseur: entry.agentRecenseur || 'Agent Mairie',
      notes: entry.notes || '',
    });
    setIsAddModalOpen(true);
  };

  // Submit form
  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nomEntite.trim() || !formData.avenue.trim()) {
      alert('Veuillez renseigner le nom et l\'avenue.');
      return;
    }

    if (editingEntry) {
      updateUnifiedRegistryEntry(editingEntry.id, formData);
      showToast(`Entrée ${editingEntry.matriculeId} mise à jour avec succès !`);
    } else {
      const created = addUnifiedRegistryEntry(formData);
      showToast(`Nouvelle entrée ${created.matriculeId} inscrite au registre municipal !`);
    }

    setIsAddModalOpen(false);
    setEditingEntry(null);
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      'Matricule ID',
      'Nom Entité',
      'Contact / RCCM',
      'Catégorie',
      'Type & Usagers',
      'Commune',
      'Quartier',
      'Avenue',
      'Numéro',
      'Prestataire',
      'Équipe',
      'Fréquence',
      'Dernier Passage',
      'Statut Redevance',
      'Solde',
      'Conformité Tri',
      'Date Recensement',
    ];

    const rows = filteredEntries.map((e) => [
      e.matriculeId,
      `"${e.nomEntite.replace(/"/g, '""')}"`,
      `"${e.contactOrRc.replace(/"/g, '""')}"`,
      e.typeCategory,
      `"${e.typeUsagers.replace(/"/g, '""')}"`,
      e.commune,
      `"${e.quartier.replace(/"/g, '""')}"`,
      `"${e.avenue.replace(/"/g, '""')}"`,
      `"${e.numeroParcelle.replace(/"/g, '""')}"`,
      `"${e.prestataire.replace(/"/g, '""')}"`,
      `"${e.prestataireEquipe.replace(/"/g, '""')}"`,
      `"${e.frequence.replace(/"/g, '""')}"`,
      `"${e.dernierPassage.replace(/"/g, '""')}"`,
      `"${e.statutRedevanceLabel.replace(/"/g, '""')}"`,
      `"${e.soldeRedevance.replace(/"/g, '""')}"`,
      `"${e.conformiteTriLabel.replace(/"/g, '""')}"`,
      e.dateRecensement || '',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Registre_Municipal_Bukavu_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Export CSV téléchargé avec succès.');
  };

  // Trigger print
  const handlePrint = () => {
    setIsPrintModalOpen(true);
  };

  // Confirm catchup dispatch
  const handleDispatchCatchup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCatchupModalOpen(false);
    showToast(`Équipe de rattrapage assignée avec succès (${catchupForm.provider} - ${catchupForm.truckId}) pour les 142 adresses.`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast notification */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-emerald-500 animate-in fade-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
          <span className="font-medium text-sm">{successToast}</span>
        </div>
      )}

      {/* TOP HEADER EXACTLY MATCHING THE USER IMAGE */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Registre Municipal des Ménages et Commerces
            </h1>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
              <BadgeCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              Certifié Année 2025
            </span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-4xl">
            Base de données officielle d'assainissement urbain — Suivi des abonnements, conformité du tri et assignation des prestataires (Ibanda, Kadutu, Bagira).
          </p>
        </div>

        {/* Top Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition shadow-sm"
          >
            <Download className="w-4 h-4 text-slate-500" />
            Export CSV
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition shadow-sm"
          >
            <Printer className="w-4 h-4 text-slate-600 dark:text-slate-300" />
            Imprimer Liste Sanitaire
          </button>

          <button
            onClick={() => handleOpenAddModal('menage')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 font-semibold text-sm transition shadow-sm"
          >
            <Plus className="w-4 h-4 text-slate-950 stroke-[2.5]" />
            Enregistrer un Ménage / Commerce
          </button>
        </div>
      </div>

      {/* HORIZONTAL CATEGORY TABS BAR */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => {
            setActiveTab('all');
            setPage(1);
          }}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-t-lg font-medium text-sm transition whitespace-nowrap ${
            activeTab === 'all'
              ? 'bg-[#134e4a] text-white font-semibold shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
          }`}
        >
          <span>Tous</span>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-bold ${
              activeTab === 'all' ? 'bg-emerald-800 text-emerald-100' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {tabCounts.all.toLocaleString()}
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab('menages');
            setPage(1);
          }}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-t-lg font-medium text-sm transition whitespace-nowrap ${
            activeTab === 'menages'
              ? 'bg-[#134e4a] text-white font-semibold shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Ménages</span>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-bold ${
              activeTab === 'menages' ? 'bg-emerald-800 text-emerald-100' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {tabCounts.menages.toLocaleString()}
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab('commerces');
            setPage(1);
          }}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-t-lg font-medium text-sm transition whitespace-nowrap ${
            activeTab === 'commerces'
              ? 'bg-[#134e4a] text-white font-semibold shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
          }`}
        >
          <Store className="w-4 h-4" />
          <span>Commerces & Horeca</span>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-bold ${
              activeTab === 'commerces' ? 'bg-emerald-800 text-emerald-100' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {tabCounts.commerces.toLocaleString()}
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab('structures');
            setPage(1);
          }}
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-t-lg font-medium text-sm transition whitespace-nowrap ${
            activeTab === 'structures'
              ? 'bg-[#134e4a] text-white font-semibold shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Structures Critiques (Marchés, Hôpitaux, Écoles)</span>
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-bold ${
              activeTab === 'structures' ? 'bg-emerald-800 text-emerald-100' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {tabCounts.structures.toLocaleString()}
          </span>
        </button>
      </div>

      {/* TOP 4 KPI CARDS MATCHING SCREENSHOT */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Ménages Inscrits */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Home className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              +1 124 ce mois
            </span>
          </div>
          <div className="mt-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              MÉNAGES INSCRITS
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">41 250</span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">/ 49 100 estimés</span>
            </div>
          </div>
          <div className="mt-3">
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: '84%' }}></div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1 font-medium">
              Couverture : 84% de la population urbaine
            </p>
          </div>
        </div>

        {/* Card 2: Commerces & Horeca */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Store className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              91% Actifs
            </span>
          </div>
          <div className="mt-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              COMMERCES & HORECA
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">3 120</span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">entités recensées</span>
            </div>
          </div>
          <div className="mt-3">
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '91%' }}></div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1 font-medium">
              2 839 abonnements professionnels souscrits
            </p>
          </div>
        </div>

        {/* Card 3: Recouvrement Redevance */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-lg bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-600 dark:text-teal-400">
              <Coins className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300 font-mono">
              CADECO
            </span>
          </div>
          <div className="mt-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              RECOUVREMENT REDEVANCE
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">88.4%</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">+3.2% vs M-1</span>
            </div>
          </div>
          <div className="mt-3">
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-teal-600 h-1.5 rounded-full" style={{ width: '88.4%' }}></div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1 font-medium">
              Canaux : M-Pesa (52%), Airtel (31%), Orange (17%)
            </p>
          </div>
        </div>

        {/* Card 4: Conformité Sanitaire */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              Inspection Hebdo
            </span>
          </div>
          <div className="mt-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              CONFORMITÉ SANITAIRE
            </span>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">94.2%</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Tri respecté</span>
            </div>
          </div>
          <div className="mt-3">
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-emerald-600 h-1.5 rounded-full" style={{ width: '94.2%' }}></div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 flex items-center gap-1 font-medium">
              Bacs normalisés : Jaune (Recyclable), Vert (Organique)
            </p>
          </div>
        </div>
      </div>

      {/* FILTER BAR EXACTLY MATCHING SCREENSHOT */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
          {/* Search box */}
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="ID (ex: BKV-IBN-0492), Nom, Avenue..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Commune dropdown */}
          <div>
            <select
              value={communeFilter}
              onChange={(e) => {
                setCommuneFilter(e.target.value);
                setQuartierFilter('all');
                setPage(1);
              }}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
            >
              <option value="all">Toutes Communes</option>
              <option value="Ibanda">Ibanda (Centre)</option>
              <option value="Kadutu">Kadutu</option>
              <option value="Bagira">Bagira</option>
            </select>
          </div>

          {/* Quartiers dropdown */}
          <div>
            <select
              value={quartierFilter}
              onChange={(e) => {
                setQuartierFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">Tous Quartiers</option>
              {communeFilter === 'Ibanda' && (
                <>
                  <option value="Nyalukemba">Nyalukemba</option>
                  <option value="Ndendere">Ndendere</option>
                  <option value="Panzi">Panzi</option>
                  <option value="Plateau Médical">Plateau Médical</option>
                </>
              )}
              {communeFilter === 'Kadutu' && (
                <>
                  <option value="Cimpunda">Cimpunda</option>
                  <option value="Kasali">Kasali</option>
                  <option value="Nkafu">Nkafu</option>
                  <option value="Mosala">Mosala</option>
                </>
              )}
              {communeFilter === 'Bagira' && (
                <>
                  <option value="Lumumba">Lumumba</option>
                  <option value="Fariala">Fariala</option>
                  <option value="Kasha">Kasha</option>
                  <option value="Cité Mwanga">Cité Mwanga</option>
                </>
              )}
              {communeFilter === 'all' && (
                <>
                  <option value="Nyalukemba">Nyalukemba (Ibanda)</option>
                  <option value="Ndendere">Ndendere (Ibanda)</option>
                  <option value="Panzi">Panzi (Ibanda)</option>
                  <option value="Cimpunda">Cimpunda (Kadutu)</option>
                  <option value="Kasali">Kasali (Kadutu)</option>
                  <option value="Nkafu">Nkafu (Kadutu)</option>
                  <option value="Lumumba">Lumumba (Bagira)</option>
                  <option value="Fariala">Fariala (Bagira)</option>
                  <option value="Kasha">Kasha (Bagira)</option>
                </>
              )}
            </select>
          </div>

          {/* Statuts dropdown */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">Tous Statuts</option>
              <option value="actif">Actif (Régulier)</option>
              <option value="contrat_municipal">Contrat Municipal</option>
              <option value="taxe_journaliere">Taxe Journalière</option>
              <option value="en_retard">En retard de redevance</option>
            </select>
          </div>
        </div>

        {/* Sub-row: Active filters indicator and sort */}
        <div className="flex flex-wrap items-center justify-between text-xs pt-1 border-t border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400 gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span>Filtres actifs :</span>
            {communeFilter !== 'all' ? (
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                Commune d'{communeFilter}
              </span>
            ) : (
              <span className="italic">Aucune commune restreinte</span>
            )}
            {quartierFilter !== 'all' && (
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                Quartier: {quartierFilter}
              </span>
            )}
            {statusFilter !== 'all' && (
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                Statut: {statusFilter}
              </span>
            )}
            {searchQuery && (
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                "{searchQuery}"
              </span>
            )}
            {(communeFilter !== 'all' || quartierFilter !== 'all' || statusFilter !== 'all' || searchQuery) && (
              <button
                onClick={resetFilters}
                className="text-red-600 hover:text-red-700 dark:text-red-400 font-medium flex items-center gap-1 hover:underline ml-1"
              >
                <X className="w-3.5 h-3.5" />
                Réinitialiser filtres
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              Affichage trié par : Dernière collecte (récent) 🔄
            </span>
          </div>
        </div>
      </div>

      {/* 2-COLUMN LAYOUT EXACTLY MATCHING THE USER IMAGE */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: THE COMPREHENSIVE DATA TABLE (8 cols on xl) */}
        <div className="xl:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden flex flex-col">
          {/* Table Container with horizontal scroll */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300 border-collapse">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3 px-3.5 font-semibold">MATRICULE ID</th>
                  <th className="py-3 px-3.5 font-semibold">NOM / ENTITÉ</th>
                  <th className="py-3 px-3.5 font-semibold">TYPE & USAGERS</th>
                  <th className="py-3 px-3.5 font-semibold">LOCALISATION</th>
                  <th className="py-3 px-3.5 font-semibold">PRESTATAIRE</th>
                  <th className="py-3 px-3.5 font-semibold">FRÉQUENCE</th>
                  <th className="py-3 px-3.5 font-semibold">DERNIER PASSAGE</th>
                  <th className="py-3 px-3.5 font-semibold">STATUT REDEVANCE</th>
                  <th className="py-3 px-3.5 font-semibold">CONFORMITÉ TRI</th>
                  <th className="py-3 px-3.5 font-semibold text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70 font-normal">
                {displayedEntries.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-12 text-center text-slate-400 dark:text-slate-500">
                      <p className="font-medium text-sm">Aucun enregistrement ne correspond à vos filtres.</p>
                      <button
                        onClick={resetFilters}
                        className="mt-2 text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
                      >
                        Réinitialiser tous les filtres
                      </button>
                    </td>
                  </tr>
                ) : (
                  displayedEntries.map((entry) => (
                    <tr
                      key={entry.id}
                      className="hover:bg-slate-50/90 dark:hover:bg-slate-800/40 transition duration-150"
                    >
                      {/* MATRICULE ID */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-slate-900 dark:text-slate-100 tracking-tight">
                            {entry.matriculeId}
                          </span>
                          <button
                            onClick={() => handleCopy(entry.matriculeId)}
                            title="Copier le matricule"
                            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                          >
                            {copiedId === entry.matriculeId ? (
                              <Check className="w-3 h-3 text-emerald-500" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        </div>
                      </td>

                      {/* NOM / ENTITÉ */}
                      <td className="py-3 px-3.5 min-w-[190px]">
                        <div className="font-semibold text-slate-900 dark:text-white leading-snug">
                          {entry.nomEntite}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          {entry.contactOrRc}
                        </div>
                        {entry.subDetail && (
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                            {entry.subDetail}
                          </div>
                        )}
                      </td>

                      {/* TYPE & USAGERS */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium ${
                            entry.typeCategory === 'menage'
                              ? 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300'
                              : entry.typeCategory === 'commerce'
                              ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-300'
                              : 'bg-purple-100 text-purple-900 dark:bg-purple-950/80 dark:text-purple-300'
                          }`}
                        >
                          {entry.typeUsagers}
                        </span>
                      </td>

                      {/* LOCALISATION */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="font-bold text-slate-900 dark:text-slate-100">{entry.commune}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {entry.avenue}, {entry.numeroParcelle}
                        </div>
                      </td>

                      {/* PRESTATAIRE */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">{entry.prestataire}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{entry.prestataireEquipe}</div>
                      </td>

                      {/* FRÉQUENCE */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <span className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                          {entry.frequence}
                        </span>
                      </td>

                      {/* DERNIER PASSAGE */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div className="text-[11px] font-medium text-slate-700 dark:text-slate-300">
                          {entry.dernierPassage}
                        </div>
                      </td>

                      {/* STATUT REDEVANCE */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <div>
                          {entry.statutRedevance === 'en_retard' ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300">
                              {entry.statutRedevanceLabel}
                            </span>
                          ) : entry.statutRedevance === 'contrat_municipal' ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300">
                              {entry.statutRedevanceLabel}
                            </span>
                          ) : entry.statutRedevance === 'taxe_journaliere' ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300">
                              {entry.statutRedevanceLabel}
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300">
                              {entry.statutRedevanceLabel}
                            </span>
                          )}
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                            {entry.soldeRedevance}
                          </div>
                        </div>
                      </td>

                      {/* CONFORMITÉ TRI */}
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                            entry.conformiteTri === 'exemplaire'
                              ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-300'
                              : entry.conformiteTri === 'conforme'
                              ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : entry.conformiteTri === 'attention_surcharge'
                              ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/80 dark:text-amber-300'
                              : entry.conformiteTri === 'relance_sms'
                              ? 'bg-red-100 text-red-900 dark:bg-red-950/80 dark:text-red-300'
                              : 'bg-teal-100 text-teal-900 dark:bg-teal-950/80 dark:text-teal-300'
                          }`}
                        >
                          {entry.conformiteTri === 'conforme' || entry.conformiteTri === 'exemplaire' ? (
                            <Check className="w-3 h-3 text-emerald-600" />
                          ) : entry.conformiteTri === 'attention_surcharge' ? (
                            <AlertTriangle className="w-3 h-3 text-amber-600" />
                          ) : entry.conformiteTri === 'relance_sms' ? (
                            <Send className="w-3 h-3 text-red-600" />
                          ) : (
                            <ShieldCheck className="w-3 h-3 text-teal-600" />
                          )}
                          {entry.conformiteTriLabel}
                        </span>
                      </td>

                      {/* ACTIONS */}
                      <td className="py-3 px-3.5 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-1">
                          {/* View details / certificate */}
                          <button
                            onClick={() => setSelectedEntryDetail(entry)}
                            title="Voir la fiche sanitaire & certificat cadastral"
                            className="p-1.5 rounded-md text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 dark:hover:text-emerald-400 transition"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Quick SMS or assign truck */}
                          <button
                            onClick={() => {
                              showToast(`Notification de collecte envoyée à ${entry.nomEntite} (${entry.contactOrRc})`);
                            }}
                            title="Envoyer rappel SMS de passage"
                            className="p-1.5 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/50 dark:hover:text-blue-400 transition"
                          >
                            <Send className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit */}
                          <button
                            onClick={() => handleOpenEditModal(entry)}
                            title="Modifier cette entrée"
                            className="p-1.5 rounded-md text-slate-500 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/50 dark:hover:text-amber-400 transition"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => {
                              if (window.confirm(`Confirmer la suppression de ${entry.matriculeId} (${entry.nomEntite}) ?`)) {
                                deleteUnifiedRegistryEntry(entry.id);
                                showToast(`Entrée ${entry.matriculeId} retirée du registre.`);
                              }
                            }}
                            title="Supprimer du registre"
                            className="p-1.5 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION FOOTER MATCHING SCREENSHOT */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
            <div>
              Affichage de{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {filteredEntries.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}
              </span>{' '}
              à{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {Math.min(currentPage * itemsPerPage, filteredEntries.length)}
              </span>{' '}
              sur{' '}
              <span className="font-semibold text-slate-900 dark:text-white">
                {filteredEntries.length.toLocaleString()}
              </span>{' '}
              entrées vérifiées
            </div>

            <div className="flex items-center gap-1">
              <button
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700 font-medium transition"
              >
                Précédent
              </button>

              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 rounded text-xs font-semibold transition ${
                    currentPage === p
                      ? 'bg-[#134e4a] text-white'
                      : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  {p}
                </button>
              ))}

              {totalPages > 5 && <span className="px-1 text-slate-400">...</span>}

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700 font-medium transition"
              >
                Suivant
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span>Lignes par page :</span>
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setPage(1);
                }}
                className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-xs"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: THE 4 CARDS EXACTLY MATCHING THE USER IMAGE (4 cols on xl) */}
        <div className="xl:col-span-4 space-y-4">
          {/* Card 1: Ratios par Commune */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <BarChart3 className="w-4 h-4 text-emerald-600" />
                <span>Ratios par Commune</span>
              </div>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                Cible 2025
              </span>
            </div>

            {/* Commune d'Ibanda */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-800 dark:text-slate-200">Commune d'Ibanda</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">92%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-600 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                <span>18 400 ménages connectés</span>
                <span>Obj: 20 000</span>
              </div>
            </div>

            {/* Commune de Kadutu */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-800 dark:text-slate-200">Commune de Kadutu</span>
                <span className="text-amber-600 dark:text-amber-400 font-bold">78%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '78%' }}></div>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                <span>15 210 ménages connectés</span>
                <span>Obj: 19 500</span>
              </div>
            </div>

            {/* Commune de Bagira */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-800 dark:text-slate-200">Commune de Bagira</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">71%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '71%' }}></div>
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                <span>7 640 ménages connectés</span>
                <span>Obj: 10 800</span>
              </div>
            </div>

            {/* Highlight Priority callout box */}
            <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 text-amber-900 dark:text-amber-200 text-xs leading-relaxed">
              <span className="font-bold">⚡ Priorité du jour :</span> Accélérer la campagne d’abonnement au quartier Cimpunda et Ciriri pour atteindre le seuil de viabilité du prestataire Sani-Ville.
            </div>
          </div>

          {/* Card 2: Signalement Nyumba Kumi MATCHING SCREENSHOT */}
          <div className="bg-amber-50/60 dark:bg-amber-950/20 border border-amber-300 dark:border-amber-700/70 rounded-xl p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Signalement Nyumba Kumi</span>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <span className="font-bold text-slate-900 dark:text-white">142 nouveaux ménages</span> non raccordés signalés sur l'Avenue Panzi et Av. du Gouverneur par les chefs de 10 maisons.
            </p>

            <div className="space-y-2 pt-1">
              <button
                onClick={() => setIsCatchupModalOpen(true)}
                className="w-full py-2 px-3 rounded-lg bg-[#134e4a] hover:bg-[#0d3b36] text-white text-xs font-semibold flex items-center justify-center gap-2 transition shadow-sm"
              >
                <Truck className="w-3.5 h-3.5" />
                Attribuer un collecteur de rattrapage
              </button>

              <button
                onClick={() => setIsAddressesModalOpen(true)}
                className="w-full py-2 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition"
              >
                Examiner les 142 adresses
              </button>
            </div>
          </div>

          {/* Card 3: Couverture Sanitaire en direct (Map snapshot widget) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
                <Map className="w-4 h-4 text-emerald-600" />
                <span>Couverture Sanitaire en direct</span>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                LIVE
              </span>
            </div>

            {/* Satellite Map Graphic Simulation */}
            <div className="relative h-28 w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
              {/* Lake and topography background simulation */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-800 to-emerald-950 opacity-90"></div>
              {/* Lake Kivu water contour */}
              <div className="absolute top-0 right-0 w-32 h-20 bg-blue-950/60 rounded-bl-full border-b border-l border-blue-800/40"></div>
              
              {/* Truck markers and animated telemetry */}
              <div className="absolute top-6 left-10 flex items-center gap-1">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-[9px] font-mono text-emerald-300 bg-slate-900/80 px-1 py-0.5 rounded">
                  BKV-04 (Ibanda)
                </span>
              </div>

              <div className="absolute bottom-5 right-8 flex items-center gap-1">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </span>
                <span className="text-[9px] font-mono text-amber-300 bg-slate-900/80 px-1 py-0.5 rounded">
                  ECO-02 (Kadutu)
                </span>
              </div>

              <div className="absolute top-4 right-14 flex items-center gap-1">
                <span className="relative flex h-3 w-3">
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-teal-500"></span>
                </span>
                <span className="text-[9px] font-mono text-teal-300 bg-slate-900/80 px-1 py-0.5 rounded">
                  REG-01 (Marché)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-slate-600 dark:text-slate-400 font-medium">18 camions en circulation</span>
              <button
                onClick={() => setCurrentPage('dispatch')}
                className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline inline-flex items-center gap-1"
              >
                Ouvrir Carte ➔
              </button>
            </div>
          </div>

          {/* Card 4: Support & Régulation Municipale */}
          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm text-xs space-y-2">
            <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>Assistance & Contrôle Cadastral</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400">
              Ligne directe régie d'assainissement : <span className="font-mono font-bold text-slate-900 dark:text-white">+243 81 000 2828</span>
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Direction Provinciale de l'Environnement et Mairie de Bukavu
            </p>
            <button
              onClick={() => showToast('Formulaire de signalement ouvert pour l\'inspecteur de quartier.')}
              className="mt-1 text-emerald-600 dark:text-emerald-400 font-medium hover:underline flex items-center gap-1"
            >
              Signaler une anomalie cadastrale
            </button>
          </div>
        </div>
      </div>

      {/* MODAL 1: ENREGISTRER UN MÉNAGE / COMMERCE / STRUCTURE CRITIQUE */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center font-bold">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-lg">
                    {editingEntry ? 'Modifier l’entrée cadastrale' : 'Enregistrer au Registre Municipal'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Inscription officielle pour l'assainissement urbain et le suivi des redevances
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1.5 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveEntry} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              {/* Type Category Picker */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                  Type d'Entité *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        typeCategory: 'menage',
                        typeUsagers: 'Ménage (6 pers.)',
                      })
                    }
                    className={`p-3 rounded-lg border text-left text-xs transition ${
                      formData.typeCategory === 'menage'
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Home className="w-4 h-4 mb-1 text-emerald-600" />
                    Ménage Résidentiel
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        typeCategory: 'commerce',
                        typeUsagers: 'Commerce / Horeca',
                      })
                    }
                    className={`p-3 rounded-lg border text-left text-xs transition ${
                      formData.typeCategory === 'commerce'
                        ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Store className="w-4 h-4 mb-1 text-amber-600" />
                    Commerce & Horeca
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        typeCategory: 'structure_critique',
                        typeUsagers: 'Établissement Sensible',
                      })
                    }
                    className={`p-3 rounded-lg border text-left text-xs transition ${
                      formData.typeCategory === 'structure_critique'
                        ? 'border-purple-500 bg-purple-50 dark:bg-purple-950/50 text-purple-900 dark:text-purple-200 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Building2 className="w-4 h-4 mb-1 text-purple-600" />
                    Structure Critique
                  </button>
                </div>
              </div>

              {/* Row 1: Nom & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Nom / Raison Sociale *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.nomEntite}
                    onChange={(e) => setFormData({ ...formData, nomEntite: e.target.value })}
                    placeholder={
                      formData.typeCategory === 'menage' ? 'M. Bahati Célestin' : 'Boulangerie de la Paix'
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Téléphone ou RCCM / N° Registre *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contactOrRc}
                    onChange={(e) => setFormData({ ...formData, contactOrRc: e.target.value })}
                    placeholder="+243 997 452 810 ou RC: CD/BKV/..."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  />
                </div>
              </div>

              {/* Row 2: Type & Usagers details & Matricule */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Désignation Type & Usagers
                  </label>
                  <input
                    type="text"
                    value={formData.typeUsagers}
                    onChange={(e) => setFormData({ ...formData, typeUsagers: e.target.value })}
                    placeholder="Ménage (6 pers.), Marché Public, etc."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Précision (ex: effectif élèves, étals)
                  </label>
                  <input
                    type="text"
                    value={formData.subDetail || ''}
                    onChange={(e) => setFormData({ ...formData, subDetail: e.target.value })}
                    placeholder="ex: 1 850 élèves, Grand Marché (>4 000 étals)"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  />
                </div>
              </div>

              {/* Row 3: Localisation */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Commune *</label>
                  <select
                    value={formData.commune}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        commune: e.target.value as 'Ibanda' | 'Kadutu' | 'Bagira',
                        quartier: e.target.value === 'Ibanda' ? 'Nyalukemba' : e.target.value === 'Kadutu' ? 'Cimpunda' : 'Lumumba',
                      })
                    }
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm font-medium"
                  >
                    <option value="Ibanda">Ibanda</option>
                    <option value="Kadutu">Kadutu</option>
                    <option value="Bagira">Bagira</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Quartier *</label>
                  <input
                    type="text"
                    required
                    value={formData.quartier}
                    onChange={(e) => setFormData({ ...formData, quartier: e.target.value })}
                    placeholder="ex: Nyalukemba, Cimpunda..."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">N° Parcelle *</label>
                  <input
                    type="text"
                    required
                    value={formData.numeroParcelle}
                    onChange={(e) => setFormData({ ...formData, numeroParcelle: e.target.value })}
                    placeholder="ex: n°14"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Avenue *</label>
                <input
                  type="text"
                  required
                  value={formData.avenue}
                  onChange={(e) => setFormData({ ...formData, avenue: e.target.value })}
                  placeholder="ex: Av. de la Résidence, Boulevard Lumumba..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                />
              </div>

              {/* Row 4: Prestataire & Fréquence */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Prestataire assigné</label>
                  <select
                    value={formData.prestataire}
                    onChange={(e) => setFormData({ ...formData, prestataire: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  >
                    <option value="BukaClean Sarl">BukaClean Sarl</option>
                    <option value="EcoPro Bukavu">EcoPro Bukavu</option>
                    <option value="Sani-Ville">Sani-Ville</option>
                    <option value="Ville Propre (Régie)">Ville Propre (Régie)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Équipe / Rotation</label>
                  <input
                    type="text"
                    value={formData.prestataireEquipe}
                    onChange={(e) => setFormData({ ...formData, prestataireEquipe: e.target.value })}
                    placeholder="Équipe Secteur 2, Ligne Matin..."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Fréquence de collecte</label>
                  <select
                    value={formData.frequence}
                    onChange={(e) => setFormData({ ...formData, frequence: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  >
                    <option value="Hebdomadaire (2x/sem)">Hebdomadaire (2x/sem)</option>
                    <option value="Quotidien (7j/7)">Quotidien (7j/7)</option>
                    <option value="Bi-hebdomadaire">Bi-hebdomadaire</option>
                    <option value="Collecte Permanente">Collecte Permanente</option>
                    <option value="3x / semaine">3x / semaine</option>
                    <option value="Hebdomadaire">Hebdomadaire (1x/sem)</option>
                  </select>
                </div>
              </div>

              {/* Row 5: Statut Redevance & Tri */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Statut Redevance</label>
                  <select
                    value={formData.statutRedevance}
                    onChange={(e) => {
                      const val = e.target.value as UnifiedRegistryEntry['statutRedevance'];
                      const labels: Record<typeof val, { label: string; solde: string }> = {
                        actif_mpesa: { label: 'Actif (M-Pesa)', solde: 'Solde: 0.00 $' },
                        actif_airtel: { label: 'Actif (Airtel)', solde: 'Solde: 0.00 $' },
                        actif_orange: { label: 'Actif (Orange)', solde: 'Solde: 0.00 $' },
                        contrat_municipal: { label: 'Contrat Municipal', solde: 'Convention Ville' },
                        taxe_journaliere: { label: 'Taxe Journalière', solde: 'Recouvrement 94%' },
                        en_retard: { label: 'En retard (2 mois)', solde: 'Solde: -12.00 $' },
                      };
                      setFormData({
                        ...formData,
                        statutRedevance: val,
                        statutRedevanceLabel: labels[val].label,
                        soldeRedevance: labels[val].solde,
                      });
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  >
                    <option value="actif_mpesa">Actif (M-Pesa)</option>
                    <option value="actif_airtel">Actif (Airtel)</option>
                    <option value="actif_orange">Actif (Orange)</option>
                    <option value="contrat_municipal">Contrat Municipal</option>
                    <option value="taxe_journaliere">Taxe Journalière</option>
                    <option value="en_retard">En retard (Impayé)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Conformité du Tri</label>
                  <select
                    value={formData.conformiteTri}
                    onChange={(e) => {
                      const val = e.target.value as UnifiedRegistryEntry['conformiteTri'];
                      const labels: Record<typeof val, string> = {
                        conforme: 'Conforme',
                        exemplaire: 'Exemplaire',
                        attention_surcharge: 'Attention (Surcharge)',
                        relance_sms: 'Relance SMS envoyée',
                        conforme_special: 'Conforme Spécial',
                      };
                      setFormData({
                        ...formData,
                        conformiteTri: val,
                        conformiteTriLabel: labels[val],
                      });
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  >
                    <option value="conforme">Conforme</option>
                    <option value="exemplaire">Exemplaire</option>
                    <option value="attention_surcharge">Attention (Surcharge)</option>
                    <option value="relance_sms">Relance SMS envoyée</option>
                    <option value="conforme_special">Conforme Spécial</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Notes d'inspection</label>
                <textarea
                  rows={2}
                  value={formData.notes || ''}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Observations sur le tri, bacs normalisés, récurrence des dépôts..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                ></textarea>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow-sm transition"
                >
                  {editingEntry ? 'Sauvegarder les modifications' : 'Confirmer l\'Enregistrement'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: FICHE CADASTRALE & CERTIFICAT SANITAIRE OFFICIEL */}
      {selectedEntryDetail && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95">
            {/* Header */}
            <div className="px-6 py-4 bg-[#134e4a] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-emerald-300" />
                <div>
                  <h3 className="font-bold text-base">Fiche Sanitaire & Cadastrale de Bukavu</h3>
                  <p className="text-xs text-emerald-200">Certificat officiel de conformité environnementale</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedEntryDetail(null)}
                className="text-white/80 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Certificate Body */}
            <div className="p-6 space-y-4 text-xs">
              {/* Top info badge */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                    MATRICULE OFFICIEL
                  </span>
                  <div className="text-base font-mono font-bold text-slate-900 dark:text-white">
                    {selectedEntryDetail.matriculeId}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                    STATUT TRI
                  </span>
                  <div>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {selectedEntryDetail.conformiteTriLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Identification details */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Bénéficiaire / Entité</div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {selectedEntryDetail.nomEntite}
                  </div>
                  <div className="text-slate-500">{selectedEntryDetail.contactOrRc}</div>
                  <div className="text-[11px] text-emerald-600 font-medium">{selectedEntryDetail.typeUsagers}</div>
                </div>

                <div className="p-3 rounded-lg border border-slate-100 dark:border-slate-800 space-y-1">
                  <div className="text-[10px] font-bold text-slate-400 uppercase">Localisation Urbaine</div>
                  <div className="font-bold text-slate-900 dark:text-white">
                    Commune d'{selectedEntryDetail.commune}
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">
                    Quartier {selectedEntryDetail.quartier}
                  </div>
                  <div className="text-slate-500">
                    {selectedEntryDetail.avenue}, {selectedEntryDetail.numeroParcelle}
                  </div>
                </div>
              </div>

              {/* Service & sanitation details */}
              <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-600" />
                  <span>Assignation Opérateur & Circuit</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div>
                    <span className="text-slate-400">Prestataire :</span>{' '}
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedEntryDetail.prestataire}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Équipe :</span>{' '}
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedEntryDetail.prestataireEquipe}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Fréquence :</span>{' '}
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedEntryDetail.frequence}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Dernier Passage :</span>{' '}
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedEntryDetail.dernierPassage}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Redevance :</span>{' '}
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedEntryDetail.statutRedevanceLabel} ({selectedEntryDetail.soldeRedevance})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Date recensement :</span>{' '}
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {selectedEntryDetail.dateRecensement || '12/08/2026'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Observation note */}
              {selectedEntryDetail.notes && (
                <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 italic text-[11px]">
                  « {selectedEntryDetail.notes} »
                </div>
              )}

              {/* QR Code and barcode simulation */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="text-[10px] text-slate-400 space-y-0.5 font-mono">
                  <div>RÉPUBLIQUE DÉMOCRATIQUE DU CONGO</div>
                  <div>PROVINCE DU SUD-KIVU — VILLE DE BUKAVU</div>
                  <div>DIRECTION DE L'ASSAINISSEMENT & OBSERVATOIRE ONEC</div>
                </div>
                <div className="w-12 h-12 border-2 border-slate-800 dark:border-slate-200 p-1 flex items-center justify-center font-mono font-bold text-[8px] text-center">
                  QR CADASTRE
                </div>
              </div>

              {/* Actions */}
              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Imprimer Attestation
                </button>
                <button
                  onClick={() => setSelectedEntryDetail(null)}
                  className="px-4 py-2 rounded-lg bg-[#134e4a] text-white font-semibold"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: ATTRIBUER UN COLLECTEUR DE RATTRAPAGE NYUMBA KUMI */}
      {isCatchupModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
            <div className="px-6 py-4 bg-[#134e4a] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-emerald-300" />
                <h3 className="font-bold text-base">Assigner un Collecteur de Rattrapage</h3>
              </div>
              <button onClick={() => setIsCatchupModalOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleDispatchCatchup} className="p-6 space-y-4 text-xs">
              <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200">
                <span className="font-bold">Signalement en attente :</span> 142 parcelles non collectées sur Avenue Panzi et Avenue du Gouverneur.
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Prestataire Mandaté</label>
                <select
                  value={catchupForm.provider}
                  onChange={(e) => setCatchupForm({ ...catchupForm, provider: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                >
                  <option value="BukaClean Sarl">BukaClean Sarl (Zone Panzi)</option>
                  <option value="EcoPro Bukavu">EcoPro Bukavu</option>
                  <option value="Sani-Ville">Sani-Ville</option>
                  <option value="Ville Propre (Régie)">Ville Propre (Régie Municipale)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Véhicule Assigné</label>
                  <input
                    type="text"
                    value={catchupForm.truckId}
                    onChange={(e) => setCatchupForm({ ...catchupForm, truckId: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700 dark:text-slate-300">Date d'intervention</label>
                  <input
                    type="date"
                    value={catchupForm.date}
                    onChange={(e) => setCatchupForm({ ...catchupForm, date: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300">Responsable d'équipe / Éco-garde</label>
                <input
                  type="text"
                  value={catchupForm.crewLeader}
                  onChange={(e) => setCatchupForm({ ...catchupForm, crewLeader: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg text-sm"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCatchupModalOpen(false)}
                  className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#134e4a] hover:bg-[#0d3b36] text-white font-bold"
                >
                  Confirmer et Déployer la Benne
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: EXAMINER LES 142 ADRESSES NYUMBA KUMI */}
      {isAddressesModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  142 Adresses Nyumba Kumi à Raccorder
                </h3>
              </div>
              <button onClick={() => setIsAddressesModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3 text-xs max-h-[60vh] overflow-y-auto">
              <p className="text-slate-600 dark:text-slate-400">
                Ces parcelles ont été transmises par les chefs des 10 maisons d’Ibanda (Avenue Panzi et Av. du Gouverneur) pour adhésion obligatoire au schéma directeur sanitaire.
              </p>

              <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                {[
                  { rue: 'Avenue Panzi', n: 'Parcelles 12 à 34 (22 ménages)', chef: 'Chef Nyumba Kumi : M. Nabushosi', stat: 'Non souscrit' },
                  { rue: 'Avenue Panzi', n: 'Parcelles 45 à 78 (33 ménages)', chef: 'Chef Nyumba Kumi : Mme Furaha', stat: 'Point noir identifié' },
                  { rue: 'Avenue du Gouverneur', n: 'Parcelles 01 à 25 (25 ménages)', chef: 'Chef Nyumba Kumi : M. Balume', stat: 'Bac collectif demandé' },
                  { rue: 'Avenue du Gouverneur', n: 'Parcelles 28 à 90 (62 ménages)', chef: 'Chef Nyumba Kumi : M. Kasaza', stat: 'Sensibilisation en cours' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">
                        {item.rue} — {item.n}
                      </div>
                      <div className="text-[11px] text-slate-500">{item.chef}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                        {item.stat}
                      </span>
                      <button
                        onClick={() => {
                          showToast(`Parcelles ${item.rue} ajoutées à la tournée d'urgence.`);
                        }}
                        className="px-2.5 py-1 rounded bg-[#134e4a] text-white text-[11px] font-medium hover:bg-[#0d3b36]"
                      >
                        Raccorder
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500">Mise à jour quotidienne via l'application mobile Éco-Garde</span>
              <button
                onClick={() => setIsAddressesModalOpen(false)}
                className="px-4 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-medium text-xs"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: IMPRIMER LISTE SANITAIRE */}
      {isPrintModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-base">Aperçu pour Impression — Registre Sanitaire Municipal</h3>
              </div>
              <button onClick={() => setIsPrintModalOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs max-h-[70vh] overflow-y-auto">
              <div className="text-center pb-4 border-b border-slate-200 dark:border-slate-800 space-y-1">
                <div className="font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200">
                  RÉPUBLIQUE DÉMOCRATIQUE DU CONGO — VILLE DE BUKAVU
                </div>
                <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  BORDEREAU DE CONTRÔLE SANITAIRE ET REDEVANCES URBAINES
                </div>
                <div className="text-[11px] text-slate-500">
                  Édité le {new Date().toLocaleDateString('fr-FR')} — Total Entrées : {filteredEntries.length}
                </div>
              </div>

              <table className="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr className="border-b-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold">
                    <th className="py-2">Matricule</th>
                    <th className="py-2">Nom / Entité</th>
                    <th className="py-2">Commune / Avenue</th>
                    <th className="py-2">Opérateur</th>
                    <th className="py-2">Fréquence</th>
                    <th className="py-2">Redevance</th>
                    <th className="py-2">Tri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filteredEntries.map((e) => (
                    <tr key={e.id}>
                      <td className="py-2 font-mono font-bold">{e.matriculeId}</td>
                      <td className="py-2 font-semibold">{e.nomEntite}</td>
                      <td className="py-2">
                        {e.commune} ({e.avenue})
                      </td>
                      <td className="py-2">{e.prestataire}</td>
                      <td className="py-2">{e.frequence}</td>
                      <td className="py-2">{e.statutRedevanceLabel}</td>
                      <td className="py-2 font-medium">{e.conformiteTriLabel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="pt-6 flex items-center justify-between text-[11px] text-slate-500">
                <div>Visa du Chef de Division Urbaine : _______________</div>
                <div>Cachet Mairie de Bukavu : _______________</div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsPrintModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium"
              >
                Fermer
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                Lancer l'impression
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
