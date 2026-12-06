import React, { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  NyumbaKumiUnit,
  NyumbaKumiRequest,
  NyumbaKumiIntervention,
  NyumbaKumiHouseholdSlot,
  ProfessionalNetwork,
  WeighingComparisonRecord,
} from '../types';
import {
  Users,
  MapPin,
  Network,
  FileText,
  Wrench,
  Scale,
  Plus,
  Search,
  Phone,
  Building2,
  CheckCircle2,
  Clock,
  AlertTriangle,
  X,
  Eye,
  Save,
  RotateCcw,
  Home,
} from 'lucide-react';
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

type ActiveTab = 'profiles' | 'territorial' | 'networks' | 'requests' | 'interventions' | 'weighings';
type CommuneName = 'Ibanda' | 'Kadutu' | 'Bagira';

const COMMUNES: CommuneName[] = ['Ibanda', 'Kadutu', 'Bagira'];

const ENTERPRISE_BY_COMMUNE: Record<CommuneName, string> = {
  Ibanda: 'EcoPro Bukavu SARL',
  Kadutu: 'Sani-Ville Kivu SARL',
  Bagira: 'Kivu Environnement & Régie',
};

const ALL_ENTERPRISES = [
  'EcoPro Bukavu SARL',
  'Sani-Ville Kivu SARL',
  'Kivu Environnement & Régie',
];

const buildDefaultHouseholdSlots = (
  avenue: string,
  totalCapKg: number
): NyumbaKumiHouseholdSlot[] => {
  const avg = Math.max(10, Math.round(totalCapKg / 10));
  const prefix = avenue.replace(/[^A-Za-z]/g, '').slice(0, 4).toUpperCase() || 'PARC';
  return Array.from({ length: 10 }, (_, idx) => ({
    parcelle: `${prefix}-${String(idx + 1).padStart(2, '0')}`,
    chefMenage: `Ménage Parcelle ${idx + 1}`,
    membres: 5 + (idx % 4),
    capaciteKgSemaine: avg + ((idx % 3) - 1) * 2,
    triActif: idx < 6,
  }));
};

export const NyumbaKumiView: React.FC = () => {
  const {
    nyumbaKumiUnits = [],
    addNyumbaKumiUnit,
    updateNyumbaKumiUnit,
    professionalNetworks = [],
    addProfessionalNetwork,
    nyumbaKumiRequests = [],
    addNyumbaKumiRequest,
    updateNyumbaKumiRequestStatus,
    nyumbaKumiInterventions = [],
    addNyumbaKumiIntervention,
    updateNyumbaKumiInterventionStatus,
    weighingComparisons = [],
    addWeighingComparison,
    resetNyumbaKumiData,
  } = useStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('profiles');
  const [searchQuery, setSearchQuery] = useState('');
  const [communeFilter, setCommuneFilter] = useState<string>('Toutes');
  const [quartierFilter, setQuartierFilter] = useState<string>('Tous');
  const [avenueFilter, setAvenueFilter] = useState<string>('Toutes');
  const [networkFilter, setNetworkFilter] = useState<string>('Tous');
  const [statusFilter, setStatusFilter] = useState<string>('Tous');
  const [enterpriseFilter, setEnterpriseFilter] = useState<string>('Toutes');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Selected unit for profile & 10-household modal
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const selectedUnit = useMemo(
    () => nyumbaKumiUnits.find((u) => u.id === selectedUnitId) || null,
    [nyumbaKumiUnits, selectedUnitId]
  );

  // Editable draft state inside unit detail modal
  const [editTelephone, setEditTelephone] = useState('');
  const [editStatut, setEditStatut] = useState<NyumbaKumiUnit['statut']>('Actif');
  const [editNetworkId, setEditNetworkId] = useState('');
  const [editEnterprise, setEditEnterprise] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editMenages, setEditMenages] = useState<NyumbaKumiHouseholdSlot[]>([]);

  // Modals visibility
  const [showAddUnitModal, setShowAddUnitModal] = useState(false);
  const [showAddNetworkModal, setShowAddNetworkModal] = useState(false);
  const [showAddRequestModal, setShowAddRequestModal] = useState(false);
  const [showAddInterventionModal, setShowAddInterventionModal] = useState(false);
  const [showAddWeighingModal, setShowAddWeighingModal] = useState(false);

  // Form states: Add Nyumba Kumi
  const [newChefNom, setNewChefNom] = useState('');
  const [newTelephone, setNewTelephone] = useState('+243 ');
  const [newEmail, setNewEmail] = useState('');
  const [newCommune, setNewCommune] = useState<CommuneName>('Ibanda');
  const [newQuartier, setNewQuartier] = useState('Nyalukemba');
  const [newAvenue, setNewAvenue] = useState('');
  const [newNetworkId, setNewNetworkId] = useState(professionalNetworks[0]?.id || 'res-01');
  const [newEnterprise, setNewEnterprise] = useState('EcoPro Bukavu SARL');
  const [newCapKg, setNewCapKg] = useState(260);
  const [newDeclKg, setNewDeclKg] = useState(250);
  const [newEntKg, setNewEntKg] = useState(235);
  const [newNotes, setNewNotes] = useState('');

  // Form states: Add Network
  const [netNom, setNetNom] = useState('');
  const [netCat, setNetCat] = useState<ProfessionalNetwork['categorie']>('Réseau Chefs Nyumba Kumi');
  const [netCommune, setNetCommune] = useState<ProfessionalNetwork['commune']>('Ville de Bukavu');
  const [netCoord, setNetCoord] = useState('');
  const [netTel, setNetTel] = useState('+243 ');
  const [netEnterprise, setNetEnterprise] = useState('EcoPro Bukavu SARL');
  const [netDesc, setNetDesc] = useState('');

  // Form states: Add Request
  const [reqUnitId, setReqUnitId] = useState(nyumbaKumiUnits[0]?.id || '');
  const [reqCat, setReqCat] = useState<NyumbaKumiRequest['categorie']>('Dotation bacs / sacs');
  const [reqTitre, setReqTitre] = useState('');
  const [reqDesc, setReqDesc] = useState('');
  const [reqPriorite, setReqPriorite] = useState<NyumbaKumiRequest['priorite']>('Haute');

  // Form states: Add Intervention
  const [intUnitId, setIntUnitId] = useState(nyumbaKumiUnits[0]?.id || '');
  const [intType, setIntType] = useState<NyumbaKumiIntervention['type']>('Pré-collecte & Pesée 10 ménages');
  const [intTitre, setIntTitre] = useState('');
  const [intParticipants, setIntParticipants] = useState(10);
  const [intVolumeKg, setIntVolumeKg] = useState(220);
  const [intDate, setIntDate] = useState(new Date().toISOString().split('T')[0]);
  const [intObs, setIntObs] = useState('');

  // Form states: Add Weighing
  const [pesUnitId, setPesUnitId] = useState(nyumbaKumiUnits[0]?.id || '');
  const [pesPeriode, setPesPeriode] = useState('Semaine en cours (S-49)');
  const [pesCapKg, setPesCapKg] = useState(280);
  const [pesMenagesKg, setPesMenagesKg] = useState(265);
  const [pesEntKg, setPesEntKg] = useState(245);
  const [pesBordereau, setPesBordereau] = useState('BORD-2026-1099');
  const [pesDate, setPesDate] = useState(new Date().toISOString().split('T')[0]);

  const notify = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 4000);
  };

  const openUnitDetail = (unit: NyumbaKumiUnit) => {
    setSelectedUnitId(unit.id);
    setEditTelephone(unit.telephone);
    setEditStatut(unit.statut);
    setEditNetworkId(unit.reseauProfessionnelId);
    setEditEnterprise(unit.entrepriseAssignee);
    setEditNotes(unit.notes || '');
    setEditMenages(unit.menagesList.map((m) => ({ ...m })));
  };

  // Global aggregated KPIs for Ville de Bukavu
  const citySummary = useMemo(() => {
    const totalUnits = nyumbaKumiUnits.length;
    const totalHouseholds = nyumbaKumiUnits.reduce((acc, u) => acc + (u.nombreMenages || 10), 0);
    const uniqueQuartiers = new Set(nyumbaKumiUnits.map((u) => `${u.commune}::${u.quartier}`)).size;
    const uniqueAvenues = new Set(nyumbaKumiUnits.map((u) => `${u.commune}::${u.quartier}::${u.avenue}`)).size;
    const totalCapaciteKg = nyumbaKumiUnits.reduce((acc, u) => acc + u.capacitePeseeMenagesKgSemaine, 0);
    const totalDeclareMenagesKg = nyumbaKumiUnits.reduce((acc, u) => acc + u.peseeMenagesDeclareeKgSemaine, 0);
    const totalPeseeEntrepriseKg = nyumbaKumiUnits.reduce((acc, u) => acc + u.peseeEntrepriseKgSemaine, 0);
    const tauxEnlevementVille =
      totalCapaciteKg > 0 ? Math.round((totalPeseeEntrepriseKg / totalCapaciteKg) * 100) : 0;
    const pendingRequests = nyumbaKumiRequests.filter((r) => r.statut !== 'Traitée').length;
    const totalInterventionKg = nyumbaKumiInterventions.reduce((acc, i) => acc + i.volumeEvacueKg, 0);
    return {
      totalUnits,
      totalHouseholds,
      uniqueQuartiers,
      uniqueAvenues,
      totalCapaciteKg,
      totalDeclareMenagesKg,
      totalPeseeEntrepriseKg,
      tauxEnlevementVille,
      pendingRequests,
      totalInterventionKg,
    };
  }, [nyumbaKumiUnits, nyumbaKumiRequests, nyumbaKumiInterventions]);

  // Dynamic territorial lists for filters
  const availableQuartiers = useMemo(() => {
    const filtered =
      communeFilter === 'Toutes'
        ? nyumbaKumiUnits
        : nyumbaKumiUnits.filter((u) => u.commune === communeFilter);
    return Array.from(new Set(filtered.map((u) => u.quartier))).sort();
  }, [nyumbaKumiUnits, communeFilter]);

  const availableAvenues = useMemo(() => {
    const filtered = nyumbaKumiUnits.filter((u) => {
      if (communeFilter !== 'Toutes' && u.commune !== communeFilter) return false;
      if (quartierFilter !== 'Tous' && u.quartier !== quartierFilter) return false;
      return true;
    });
    return Array.from(new Set(filtered.map((u) => u.avenue))).sort();
  }, [nyumbaKumiUnits, communeFilter, quartierFilter]);

  // Filtered units for Tab 1
  const filteredUnits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return nyumbaKumiUnits.filter((u) => {
      if (communeFilter !== 'Toutes' && u.commune !== communeFilter) return false;
      if (quartierFilter !== 'Tous' && u.quartier !== quartierFilter) return false;
      if (avenueFilter !== 'Toutes' && u.avenue !== avenueFilter) return false;
      if (networkFilter !== 'Tous' && u.reseauProfessionnelId !== networkFilter) return false;
      if (statusFilter !== 'Tous' && u.statut !== statusFilter) return false;
      if (q) {
        const hay = `${u.chefNom} ${u.code} ${u.telephone} ${u.commune} ${u.quartier} ${u.avenue} ${u.entrepriseAssignee} ${u.reseauProfessionnelNom}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [nyumbaKumiUnits, communeFilter, quartierFilter, avenueFilter, networkFilter, statusFilter, searchQuery]);

  // Territorial Aggregations (Tab 2): Par Commune, Par Quartier, Par Avenue
  const territorialStats = useMemo(() => {
    const byCommune = COMMUNES.map((commune) => {
      const units = nyumbaKumiUnits.filter((u) => u.commune === commune);
      const quartiersCount = new Set(units.map((u) => u.quartier)).size;
      const avenuesCount = new Set(units.map((u) => `${u.quartier}::${u.avenue}`)).size;
      const households = units.reduce((a, u) => a + u.nombreMenages, 0);
      const capKg = units.reduce((a, u) => a + u.capacitePeseeMenagesKgSemaine, 0);
      const entKg = units.reduce((a, u) => a + u.peseeEntrepriseKgSemaine, 0);
      const taux = capKg > 0 ? Math.round((entKg / capKg) * 100) : 0;
      return { commune, unitsCount: units.length, quartiersCount, avenuesCount, households, capKg, entKg, taux };
    });

    const filteredForBreakdowns =
      communeFilter === 'Toutes'
        ? nyumbaKumiUnits
        : nyumbaKumiUnits.filter((u) => u.commune === communeFilter);

    const quartierMap = new Map<
      string,
      {
        quartier: string;
        commune: CommuneName;
        avenues: Set<string>;
        unitsCount: number;
        households: number;
        capKg: number;
        entKg: number;
      }
    >();

    const avenueMap = new Map<
      string,
      {
        avenue: string;
        quartier: string;
        commune: CommuneName;
        unitsCount: number;
        households: number;
        capKg: number;
        entKg: number;
      }
    >();

    filteredForBreakdowns.forEach((u) => {
      const qKey = `${u.commune}::${u.quartier}`;
      const qCur = quartierMap.get(qKey) || {
        quartier: u.quartier,
        commune: u.commune,
        avenues: new Set<string>(),
        unitsCount: 0,
        households: 0,
        capKg: 0,
        entKg: 0,
      };
      qCur.avenues.add(u.avenue);
      qCur.unitsCount += 1;
      qCur.households += u.nombreMenages;
      qCur.capKg += u.capacitePeseeMenagesKgSemaine;
      qCur.entKg += u.peseeEntrepriseKgSemaine;
      quartierMap.set(qKey, qCur);

      const aKey = `${u.commune}::${u.quartier}::${u.avenue}`;
      const aCur = avenueMap.get(aKey) || {
        avenue: u.avenue,
        quartier: u.quartier,
        commune: u.commune,
        unitsCount: 0,
        households: 0,
        capKg: 0,
        entKg: 0,
      };
      aCur.unitsCount += 1;
      aCur.households += u.nombreMenages;
      aCur.capKg += u.capacitePeseeMenagesKgSemaine;
      aCur.entKg += u.peseeEntrepriseKgSemaine;
      avenueMap.set(aKey, aCur);
    });

    const byQuartier = Array.from(quartierMap.values()).map((q) => ({
      ...q,
      avenuesCount: q.avenues.size,
      taux: q.capKg > 0 ? Math.round((q.entKg / q.capKg) * 100) : 0,
    }));

    const byAvenue = Array.from(avenueMap.values()).map((a) => ({
      ...a,
      ecartKg: a.capKg - a.entKg,
      taux: a.capKg > 0 ? Math.round((a.entKg / a.capKg) * 100) : 0,
    }));

    return { byCommune, byQuartier, byAvenue };
  }, [nyumbaKumiUnits, communeFilter]);

  // Enterprise Weighing Summary (Tab 6)
  const enterpriseWeighingSummary = useMemo(() => {
    return ALL_ENTERPRISES.map((entrepriseNom) => {
      const units = nyumbaKumiUnits.filter((u) => u.entrepriseAssignee === entrepriseNom);
      const capKg = units.reduce((acc, u) => acc + u.capacitePeseeMenagesKgSemaine, 0);
      const declareKg = units.reduce((acc, u) => acc + u.peseeMenagesDeclareeKgSemaine, 0);
      const entKg = units.reduce((acc, u) => acc + u.peseeEntrepriseKgSemaine, 0);
      const ecartKg = capKg - entKg;
      const taux = capKg > 0 ? Math.round((entKg / capKg) * 100) : 0;
      return {
        entrepriseNom,
        unitsCount: units.length,
        menagesCount: units.reduce((acc, u) => acc + u.nombreMenages, 0),
        capKg,
        declareKg,
        entKg,
        ecartKg,
        taux,
      };
    });
  }, [nyumbaKumiUnits]);

  const filteredRequests = useMemo(() => {
    return nyumbaKumiRequests.filter((r) => {
      if (communeFilter !== 'Toutes' && r.commune !== communeFilter) return false;
      if (statusFilter !== 'Tous' && r.statut !== statusFilter) return false;
      return true;
    });
  }, [nyumbaKumiRequests, communeFilter, statusFilter]);

  const filteredInterventions = useMemo(() => {
    return nyumbaKumiInterventions.filter((i) => {
      if (communeFilter !== 'Toutes' && i.commune !== communeFilter) return false;
      if (statusFilter !== 'Tous' && i.statut !== statusFilter) return false;
      return true;
    });
  }, [nyumbaKumiInterventions, communeFilter, statusFilter]);

  const filteredWeighings = useMemo(() => {
    return weighingComparisons.filter((w) => {
      if (communeFilter !== 'Toutes' && w.commune !== communeFilter) return false;
      if (enterpriseFilter !== 'Toutes' && w.entrepriseNom !== enterpriseFilter) return false;
      if (statusFilter !== 'Tous' && w.statut !== statusFilter) return false;
      return true;
    });
  }, [weighingComparisons, communeFilter, enterpriseFilter, statusFilter]);

  // Handlers
  const handleSaveUnitEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUnit) return;
    const net = professionalNetworks.find((n) => n.id === editNetworkId);
    const updatedCap = editMenages.reduce((acc, m) => acc + (Number(m.capaciteKgSemaine) || 0), 0);
    updateNyumbaKumiUnit(selectedUnit.id, {
      telephone: editTelephone,
      statut: editStatut,
      reseauProfessionnelId: editNetworkId,
      reseauProfessionnelNom: net?.nom || selectedUnit.reseauProfessionnelNom,
      entrepriseAssignee: editEnterprise,
      notes: editNotes,
      menagesList: editMenages,
      capacitePeseeMenagesKgSemaine: updatedCap || selectedUnit.capacitePeseeMenagesKgSemaine,
    });
    notify(`Profil de ${selectedUnit.chefNom} (${selectedUnit.code}) mis à jour.`);
    setSelectedUnitId(null);
  };

  const handleCreateUnit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChefNom.trim() || !newQuartier.trim() || !newAvenue.trim()) return;
    const net = professionalNetworks.find((n) => n.id === newNetworkId);
    const created = addNyumbaKumiUnit({
      chefNom: newChefNom.trim(),
      telephone: newTelephone.trim() || '+243 990 000 000',
      email: newEmail.trim() || undefined,
      commune: newCommune,
      quartier: newQuartier.trim(),
      avenue: newAvenue.trim(),
      nombreMenages: 10,
      menagesList: buildDefaultHouseholdSlots(newAvenue.trim(), Number(newCapKg) || 260),
      reseauProfessionnelId: newNetworkId,
      reseauProfessionnelNom: net?.nom || 'Réseau Nyumba Kumi Bukavu',
      entrepriseAssignee: newEnterprise,
      capacitePeseeMenagesKgSemaine: Number(newCapKg) || 260,
      peseeMenagesDeclareeKgSemaine: Number(newDeclKg) || 250,
      peseeEntrepriseKgSemaine: Number(newEntKg) || 235,
      statut: Number(newCapKg) - Number(newEntKg) > 60 ? 'Vigilance' : 'Actif',
      dateInvestiture: new Date().toISOString().split('T')[0],
      notes: newNotes.trim() || undefined,
    });
    setShowAddUnitModal(false);
    setNewChefNom('');
    setNewAvenue('');
    setNewNotes('');
    notify(`Chef Nyumba Kumi ${created.chefNom} (${created.code}) et ses 10 ménages enregistrés.`);
  };

  const handleCreateNetwork = (e: React.FormEvent) => {
    e.preventDefault();
    if (!netNom.trim() || !netCoord.trim()) return;
    const created = addProfessionalNetwork({
      nom: netNom.trim(),
      categorie: netCat,
      commune: netCommune,
      coordinateur: netCoord.trim(),
      telephone: netTel.trim() || '+243 990 000 000',
      entreprisesPartenaires: [netEnterprise],
      membresAffilies: 10,
      statut: 'Actif',
      description: netDesc.trim() || 'Réseau professionnel de coordination salubrité et suivi des pesées Nyumba Kumi.',
    });
    setShowAddNetworkModal(false);
    setNetNom('');
    setNetCoord('');
    setNetDesc('');
    notify(`Réseau professionnel "${created.nom}" créé (${created.code}).`);
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const unit = nyumbaKumiUnits.find((u) => u.id === reqUnitId) || nyumbaKumiUnits[0];
    if (!unit || !reqTitre.trim()) return;
    const created = addNyumbaKumiRequest({
      nyumbaKumiId: unit.id,
      nyumbaKumiNom: unit.chefNom,
      commune: unit.commune,
      quartier: unit.quartier,
      avenue: unit.avenue,
      categorie: reqCat,
      titre: reqTitre.trim(),
      description: reqDesc.trim() || 'Demande transmise pour les 10 ménages de la cellule.',
      priorite: reqPriorite,
      statut: 'En attente',
      dateCreation: new Date().toISOString().split('T')[0],
    });
    setShowAddRequestModal(false);
    setReqTitre('');
    setReqDesc('');
    notify(`Demande ${created.code} soumise par ${unit.chefNom}.`);
  };

  const handleCreateIntervention = (e: React.FormEvent) => {
    e.preventDefault();
    const unit = nyumbaKumiUnits.find((u) => u.id === intUnitId) || nyumbaKumiUnits[0];
    if (!unit || !intTitre.trim()) return;
    const created = addNyumbaKumiIntervention({
      nyumbaKumiId: unit.id,
      nyumbaKumiNom: unit.chefNom,
      commune: unit.commune,
      quartier: unit.quartier,
      avenue: unit.avenue,
      type: intType,
      titre: intTitre.trim(),
      participants: Number(intParticipants) || 10,
      volumeEvacueKg: Number(intVolumeKg) || 0,
      date: intDate,
      statut: 'Planifiée',
      observations: intObs.trim() || undefined,
    });
    setShowAddInterventionModal(false);
    setIntTitre('');
    setIntObs('');
    notify(`Intervention ${created.code} planifiée pour ${unit.avenue}.`);
  };

  const handleCreateWeighing = (e: React.FormEvent) => {
    e.preventDefault();
    const unit = nyumbaKumiUnits.find((u) => u.id === pesUnitId) || nyumbaKumiUnits[0];
    if (!unit) return;
    const created = addWeighingComparison({
      nyumbaKumiId: unit.id,
      nyumbaKumiNom: unit.chefNom,
      commune: unit.commune,
      quartier: unit.quartier,
      avenue: unit.avenue,
      periode: pesPeriode.trim() || 'Semaine en cours',
      capaciteMenagesKg: Number(pesCapKg) || unit.capacitePeseeMenagesKgSemaine,
      peseeMenagesKg: Number(pesMenagesKg) || 0,
      entrepriseNom: unit.entrepriseAssignee,
      peseeEntrepriseKg: Number(pesEntKg) || 0,
      bordereauRef: pesBordereau.trim() || `BORD-${Date.now()}`,
      date: pesDate,
    });
    setShowAddWeighingModal(false);
    notify(
      `Pesée enregistrée (${created.bordereauRef}) : ${created.capaciteMenagesKg} kg ménages vs ${created.peseeEntrepriseKg} kg ${created.entrepriseNom}.`
    );
  };

  const resetFiltersForTab = () => {
    setSearchQuery('');
    setCommuneFilter('Toutes');
    setQuartierFilter('Tous');
    setAvenueFilter('Toutes');
    setNetworkFilter('Tous');
    setStatusFilter('Tous');
    setEnterpriseFilter('Toutes');
  };

  return (
    <div className="space-y-6 pb-14 text-slate-800 dark:text-slate-100">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-3 rounded-xl border border-slate-700 dark:border-slate-300 shadow-lg text-xs font-semibold flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= CITY-WIDE SUMMARY HEADER (VILLE DE BUKAVU) ================= */}
      <RevealBlock className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <span>Pôle Déchets & Assainissement</span>
              <span aria-hidden="true">·</span>
              <span>Ville de Bukavu (Ibanda, Kadutu, Bagira)</span>
              <span aria-hidden="true">·</span>
              <span>Cellules de 10 ménages</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              Réseau Territorial des Nyumba Kumi (10 Ménages)
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Profils des chefs de 10 ménages, dénombrement par avenue, quartier, commune et ville, réseaux professionnels, demandes, interventions et rapprochement entre capacité de pesée des ménages et pesées des entreprises.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setShowAddUnitModal(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Nouveau Nyumba Kumi</span>
            </button>
            <button
              onClick={() => {
                if (window.confirm('Réinitialiser les données Nyumba Kumi aux valeurs initiales ?')) {
                  resetNyumbaKumiData();
                  notify('Données Nyumba Kumi réinitialisées.');
                }
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold transition whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Réinitialiser</span>
            </button>
          </div>
        </div>

        {/* 4 Key Metrics Strip (Ville de Bukavu) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Nyumba Kumi & Ménages (Ville)
            </span>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">
                <AnimatedNumber value={citySummary.totalUnits} />
              </span>
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                unités · <AnimatedNumber value={citySummary.totalHouseholds} /> ménages
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              3 communes · {citySummary.uniqueQuartiers} quartiers · {citySummary.uniqueAvenues} avenues
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Réseaux Professionnels
            </span>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">
                <AnimatedNumber value={professionalNetworks.length} />
              </span>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                réseaux actifs
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {nyumbaKumiRequests.length} demandes ({citySummary.pendingRequests} en suivi)
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Capacité Pesée Ménages / Sem.
            </span>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold text-slate-900 dark:text-white">
                <AnimatedNumber value={citySummary.totalCapaciteKg} suffix=" kg" />
              </span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                ({citySummary.totalDeclareMenagesKg.toLocaleString('fr-FR')} kg déclarés)
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Production cumulée des {citySummary.totalHouseholds} ménages
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Pesées Entreprises / Sem.
            </span>
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                <AnimatedNumber value={citySummary.totalPeseeEntrepriseKg} suffix=" kg" />
              </span>
              <span
                className={`text-xs font-semibold ${
                  citySummary.tauxEnlevementVille >= 85
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                <AnimatedNumber value={citySummary.tauxEnlevementVille} suffix="% enlevés" />
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Écart non capté : {(citySummary.totalCapaciteKg - citySummary.totalPeseeEntrepriseKg).toLocaleString('fr-FR')} kg/sem
            </p>
          </div>
        </div>
      </RevealBlock>

      {/* ================= NAVIGATION TABS ================= */}
      <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 dark:bg-[#151821] rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
        {(
          [
            { id: 'profiles', label: `Profils (${nyumbaKumiUnits.length})`, icon: <Users className="w-4 h-4" /> },
            { id: 'territorial', label: 'Avenue / Quartier / Commune', icon: <MapPin className="w-4 h-4" /> },
            { id: 'networks', label: `Réseaux Pro (${professionalNetworks.length})`, icon: <Network className="w-4 h-4" /> },
            { id: 'requests', label: `Demandes (${nyumbaKumiRequests.length})`, icon: <FileText className="w-4 h-4" /> },
            { id: 'interventions', label: `Interventions (${nyumbaKumiInterventions.length})`, icon: <Wrench className="w-4 h-4" /> },
            { id: 'weighings', label: 'Pesées Ménages vs Entreprises', icon: <Scale className="w-4 h-4" /> },
          ] as { id: ActiveTab; label: string; icon: React.ReactNode }[]
        ).map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setStatusFilter('Tous');
              }}
              className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition flex items-center gap-2 whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="nk-active-tab"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="absolute inset-0 bg-white dark:bg-[#1e2027] rounded-lg shadow-xs"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {tab.icon}
                <span>{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
      {/* ================= TAB 1 : PROFILS NYUMBA KUMI (10 MÉNAGES) ================= */}
      {activeTab === 'profiles' && (
        <motion.div
          key="profiles"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
          className="space-y-4"
        >
          {/* Filters Toolbar */}
          <div className="bg-white dark:bg-[#1e2027] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div className="lg:col-span-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher chef, code, téléphone, avenue..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <select
              value={communeFilter}
              onChange={(e) => {
                setCommuneFilter(e.target.value);
                setQuartierFilter('Tous');
                setAvenueFilter('Toutes');
              }}
              className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
            >
              <option value="Toutes">Toutes les communes</option>
              {COMMUNES.map((c) => (
                <option key={c} value={c}>
                  Commune {c}
                </option>
              ))}
            </select>

            <select
              value={quartierFilter}
              onChange={(e) => {
                setQuartierFilter(e.target.value);
                setAvenueFilter('Toutes');
              }}
              className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
            >
              <option value="Tous">Tous les quartiers ({availableQuartiers.length})</option>
              {availableQuartiers.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>

            <select
              value={avenueFilter}
              onChange={(e) => setAvenueFilter(e.target.value)}
              className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
            >
              <option value="Toutes">Toutes les avenues ({availableAvenues.length})</option>
              {availableAvenues.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>

            <select
              value={networkFilter}
              onChange={(e) => setNetworkFilter(e.target.value)}
              className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
            >
              <option value="Tous">Tous les réseaux pro</option>
              {professionalNetworks.map((net) => (
                <option key={net.id} value={net.id}>
                  {net.code} — {net.nom.slice(0, 26)}...
                </option>
              ))}
            </select>
          </div>

          {filteredUnits.length === 0 ? (
            <div className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
              <Users className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Aucun chef Nyumba Kumi ne correspond à ces filtres.
              </p>
              <button
                onClick={resetFiltersForTab}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredUnits.map((unit) => {
                const diffKg = unit.capacitePeseeMenagesKgSemaine - unit.peseeEntrepriseKgSemaine;
                const statusColor =
                  unit.statut === 'Actif'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : unit.statut === 'Vigilance'
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-blue-600 dark:text-blue-400';

                return (
                  <StaggerItem
                    key={unit.id}
                    hoverLift
                    className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                            <span>{unit.code}</span>
                            <span aria-hidden="true">·</span>
                            <span className={`font-sans font-semibold ${statusColor}`}>{unit.statut}</span>
                          </div>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white truncate mt-0.5">
                            {unit.chefNom}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                            {unit.commune} · {unit.quartier} · {unit.avenue}
                          </p>
                        </div>

                        <div className="text-right shrink-0 tabular-nums">
                          <span className="text-lg font-bold text-slate-900 dark:text-white block leading-none">
                            {unit.nombreMenages}
                          </span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">ménages</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs">
                        <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                          <span className="text-slate-500 dark:text-slate-400">Téléphone</span>
                          <span className="font-mono tabular-nums font-medium">{unit.telephone}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-600 dark:text-slate-300 gap-2">
                          <span className="text-slate-500 dark:text-slate-400 shrink-0">Réseau pro</span>
                          <span className="truncate font-medium text-right">{unit.reseauProfessionnelNom}</span>
                        </div>
                        <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                          <span className="text-slate-500 dark:text-slate-400">Entreprise</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {unit.entrepriseAssignee}
                          </span>
                        </div>
                      </div>

                      {/* Capacité ménages vs Pesée entreprise */}
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                        <div className="flex items-center justify-between text-xs tabular-nums">
                          <span className="text-slate-500 dark:text-slate-400">
                            Capacité 10 ménages : <strong className="text-slate-900 dark:text-white">{unit.capacitePeseeMenagesKgSemaine} kg</strong>
                          </span>
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                            Entreprise : {unit.peseeEntrepriseKgSemaine} kg
                          </span>
                        </div>
                        <AnimatedProgressBar
                          percent={unit.tauxEnlevementPct}
                          barClassName={`h-full rounded-full ${
                            unit.tauxEnlevementPct >= 85 ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                        />
                        <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                          <span>Taux enlèvement : {unit.tauxEnlevementPct}%</span>
                          <span>
                            {diffKg > 0 ? `Écart : -${diffKg} kg/sem` : `Surplus : +${Math.abs(diffKg)} kg/sem`}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => openUnitDetail(unit)}
                      className="w-full py-2 px-4 rounded-xl bg-slate-100 dark:bg-[#151821] hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-800 dark:text-slate-200 text-xs font-semibold transition flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Voir profil & 10 ménages</span>
                    </button>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          )}
        </motion.div>
      )}

      {/* ================= TAB 2 : RÉPARTITION TERRITORIALE (AVENUE / QUARTIER / COMMUNE / VILLE) ================= */}
      {activeTab === 'territorial' && (
        <motion.div
          key="territorial"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
          className="space-y-6"
        >
          <div className="bg-white dark:bg-[#1e2027] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Dénombrement Territorial Complet — Ville de Bukavu
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Synthèse par commune, par quartier et par avenue ({citySummary.totalUnits} Nyumba Kumi · {citySummary.totalHouseholds} ménages)
              </p>
            </div>
            <select
              value={communeFilter}
              onChange={(e) => setCommuneFilter(e.target.value)}
              className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
            >
              <option value="Toutes">Toutes les communes (Ville)</option>
              {COMMUNES.map((c) => (
                <option key={c} value={c}>
                  Filtrer : {c}
                </option>
              ))}
            </select>
          </div>

          {/* 1. Par Commune & Total Ville */}
          <div className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              01. Effectif par Commune et Total Ville de Bukavu
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold">
                    <th className="py-2.5 px-3">Commune</th>
                    <th className="py-2.5 px-3 text-right">Quartiers</th>
                    <th className="py-2.5 px-3 text-right">Avenues</th>
                    <th className="py-2.5 px-3 text-right">Nb Nyumba Kumi</th>
                    <th className="py-2.5 px-3 text-right">Ménages (x10)</th>
                    <th className="py-2.5 px-3 text-right">Capacité Ménages</th>
                    <th className="py-2.5 px-3 text-right">Pesée Entreprise</th>
                    <th className="py-2.5 px-3 text-right">Taux Enlèvement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {territorialStats.byCommune.map((row) => (
                    <tr key={row.commune} className="hover:bg-slate-50 dark:hover:bg-[#151821]">
                      <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">{row.commune}</td>
                      <td className="py-3 px-3 text-right">{row.quartiersCount}</td>
                      <td className="py-3 px-3 text-right">{row.avenuesCount}</td>
                      <td className="py-3 px-3 text-right font-bold text-blue-600 dark:text-blue-400">{row.unitsCount}</td>
                      <td className="py-3 px-3 text-right font-semibold">{row.households}</td>
                      <td className="py-3 px-3 text-right">{row.capKg.toLocaleString('fr-FR')} kg</td>
                      <td className="py-3 px-3 text-right text-emerald-600 dark:text-emerald-400 font-semibold">
                        {row.entKg.toLocaleString('fr-FR')} kg
                      </td>
                      <td className="py-3 px-3 text-right font-bold">
                        <span className={row.taux >= 85 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                          {row.taux}%
                        </span>
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 dark:bg-[#151821] font-bold border-t border-slate-200 dark:border-slate-700">
                    <td className="py-3 px-3 text-slate-900 dark:text-white">Total Ville de Bukavu</td>
                    <td className="py-3 px-3 text-right">{citySummary.uniqueQuartiers}</td>
                    <td className="py-3 px-3 text-right">{citySummary.uniqueAvenues}</td>
                    <td className="py-3 px-3 text-right text-blue-600 dark:text-blue-400">{citySummary.totalUnits}</td>
                    <td className="py-3 px-3 text-right">{citySummary.totalHouseholds}</td>
                    <td className="py-3 px-3 text-right">{citySummary.totalCapaciteKg.toLocaleString('fr-FR')} kg</td>
                    <td className="py-3 px-3 text-right text-emerald-600 dark:text-emerald-400">
                      {citySummary.totalPeseeEntrepriseKg.toLocaleString('fr-FR')} kg
                    </td>
                    <td className="py-3 px-3 text-right">{citySummary.tauxEnlevementVille}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 2. Par Quartier */}
          <div className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              02. Répartition par Quartier ({territorialStats.byQuartier.length} quartiers)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold">
                    <th className="py-2.5 px-3">Quartier</th>
                    <th className="py-2.5 px-3">Commune</th>
                    <th className="py-2.5 px-3 text-right">Avenues</th>
                    <th className="py-2.5 px-3 text-right">Nyumba Kumi</th>
                    <th className="py-2.5 px-3 text-right">Ménages</th>
                    <th className="py-2.5 px-3 text-right">Capacité Ménages</th>
                    <th className="py-2.5 px-3 text-right">Pesée Entreprise</th>
                    <th className="py-2.5 px-3 text-right">Taux</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {territorialStats.byQuartier.map((q) => (
                    <tr key={`${q.commune}-${q.quartier}`} className="hover:bg-slate-50 dark:hover:bg-[#151821]">
                      <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">{q.quartier}</td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{q.commune}</td>
                      <td className="py-2.5 px-3 text-right">{q.avenuesCount}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-blue-600 dark:text-blue-400">{q.unitsCount}</td>
                      <td className="py-2.5 px-3 text-right">{q.households}</td>
                      <td className="py-2.5 px-3 text-right">{q.capKg} kg</td>
                      <td className="py-2.5 px-3 text-right text-emerald-600 dark:text-emerald-400 font-semibold">
                        {q.entKg} kg
                      </td>
                      <td className="py-2.5 px-3 text-right font-semibold">
                        <span className={q.taux >= 85 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                          {q.taux}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3. Par Avenue */}
          <div className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              03. Détail par Avenue ({territorialStats.byAvenue.length} avenues)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold">
                    <th className="py-2.5 px-3">Avenue</th>
                    <th className="py-2.5 px-3">Quartier</th>
                    <th className="py-2.5 px-3">Commune</th>
                    <th className="py-2.5 px-3 text-right">Nyumba Kumi</th>
                    <th className="py-2.5 px-3 text-right">Ménages</th>
                    <th className="py-2.5 px-3 text-right">Capacité Ménages</th>
                    <th className="py-2.5 px-3 text-right">Pesée Entreprise</th>
                    <th className="py-2.5 px-3 text-right">Écart</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {territorialStats.byAvenue.map((av) => (
                    <tr key={`${av.commune}-${av.quartier}-${av.avenue}`} className="hover:bg-slate-50 dark:hover:bg-[#151821]">
                      <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">{av.avenue}</td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{av.quartier}</td>
                      <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300">{av.commune}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-blue-600 dark:text-blue-400">{av.unitsCount}</td>
                      <td className="py-2.5 px-3 text-right">{av.households}</td>
                      <td className="py-2.5 px-3 text-right">{av.capKg} kg</td>
                      <td className="py-2.5 px-3 text-right text-emerald-600 dark:text-emerald-400 font-semibold">
                        {av.entKg} kg
                      </td>
                      <td className="py-2.5 px-3 text-right font-semibold">
                        <span className={av.ecartKg > 60 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-600 dark:text-slate-300'}>
                          {av.ecartKg > 0 ? `-${av.ecartKg} kg` : `+${Math.abs(av.ecartKg)} kg`}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {/* ================= TAB 3 : RÉSEAUX PROFESSIONNELS ================= */}
      {activeTab === 'networks' && (
        <motion.div
          key="networks"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
          className="space-y-4"
        >
          <div className="bg-white dark:bg-[#1e2027] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Réseaux Professionnels & Coordination Salubrité
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Réseaux reliant chefs de 10 ménages, collectifs de tri, relais RECO et opérateurs de collecte.
              </p>
            </div>
            <button
              onClick={() => setShowAddNetworkModal(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Nouveau Réseau Professionnel</span>
            </button>
          </div>

          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {professionalNetworks.map((net) => {
              const linkedUnits = nyumbaKumiUnits.filter((u) => u.reseauProfessionnelId === net.id);
              return (
                <StaggerItem
                  key={net.id}
                  hoverLift
                  className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="font-mono">{net.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{net.categorie}</span>
                        <span aria-hidden="true">·</span>
                        <span>{net.commune}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">{net.nom}</h3>
                    </div>
                    <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 shrink-0">
                      {net.statut}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{net.description}</p>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">Coordinateur</span>
                      <span className="font-semibold text-slate-900 dark:text-white">{net.coordinateur}</span>
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums mt-0.5">
                        {net.telephone}
                      </span>
                    </div>
                    <div className="tabular-nums">
                      <span className="text-slate-500 dark:text-slate-400 block">Membres & Cellules suivies</span>
                      <span className="font-bold text-blue-600 dark:text-blue-400">
                        {net.membresAffilies} affiliés · {linkedUnits.length} cellules détaillées
                      </span>
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {net.entreprisesPartenaires.join(', ')}
                      </span>
                    </div>
                  </div>

                  {linkedUnits.length > 0 && (
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-2">
                        Chefs Nyumba Kumi rattachés ({linkedUnits.length})
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {linkedUnits.map((u) => (
                          <button
                            key={u.id}
                            onClick={() => openUnitDetail(u)}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#151821] hover:bg-blue-50 dark:hover:bg-blue-950/40 text-xs font-medium text-slate-700 dark:text-slate-200 transition"
                          >
                            {u.chefNom} ({u.quartier})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </motion.div>
      )}

      {/* ================= TAB 4 : DEMANDES DES NYUMBA KUMI ================= */}
      {activeTab === 'requests' && (
        <motion.div
          key="requests"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
          className="space-y-4"
        >
          <div className="bg-white dark:bg-[#1e2027] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={communeFilter}
                onChange={(e) => setCommuneFilter(e.target.value)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
              >
                <option value="Toutes">Toutes les communes</option>
                {COMMUNES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
              >
                <option value="Tous">Tous les statuts</option>
                <option value="En attente">En attente</option>
                <option value="Approuvée">Approuvée</option>
                <option value="En cours">En cours</option>
                <option value="Traitée">Traitée</option>
              </select>
            </div>

            <button
              onClick={() => setShowAddRequestModal(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Nouvelle Demande</span>
            </button>
          </div>

          <StaggerContainer className="space-y-3">
            {filteredRequests.map((req) => (
              <StaggerItem
                key={req.id}
                hoverLift
                className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:shadow-md transition"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums">{req.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{req.categorie}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-semibold ${
                        req.priorite === 'Critique'
                          ? 'text-rose-600 dark:text-rose-400'
                          : req.priorite === 'Haute'
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Priorité {req.priorite}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{req.dateCreation}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{req.titre}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{req.description}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                    Demandeur : <strong className="text-slate-800 dark:text-slate-200">{req.nyumbaKumiNom}</strong> — {req.commune} · {req.quartier} · {req.avenue}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      req.statut === 'Traitée'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                        : req.statut === 'En attente'
                        ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300'
                        : 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                    }`}
                  >
                    {req.statut}
                  </span>

                  {req.statut === 'En attente' && (
                    <button
                      onClick={() => {
                        updateNyumbaKumiRequestStatus(req.id, 'Approuvée');
                        notify(`Demande ${req.code} approuvée.`);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition whitespace-nowrap"
                    >
                      Approuver
                    </button>
                  )}
                  {(req.statut === 'En attente' || req.statut === 'Approuvée') && (
                    <button
                      onClick={() => {
                        updateNyumbaKumiRequestStatus(req.id, 'En cours');
                        notify(`Demande ${req.code} passée en cours.`);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#151821] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold transition whitespace-nowrap"
                    >
                      Exécuter
                    </button>
                  )}
                  {req.statut !== 'Traitée' && (
                    <button
                      onClick={() => {
                        updateNyumbaKumiRequestStatus(req.id, 'Traitée');
                        notify(`Demande ${req.code} clôturée.`);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition whitespace-nowrap"
                    >
                      Marquer traitée
                    </button>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </motion.div>
      )}

      {/* ================= TAB 5 : INTERVENTIONS TERRAIN ================= */}
      {activeTab === 'interventions' && (
        <motion.div
          key="interventions"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
          className="space-y-4"
        >
          <div className="bg-white dark:bg-[#1e2027] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={communeFilter}
                onChange={(e) => setCommuneFilter(e.target.value)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
              >
                <option value="Toutes">Toutes les communes</option>
                {COMMUNES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
              >
                <option value="Tous">Tous les statuts</option>
                <option value="Planifiée">Planifiée</option>
                <option value="En cours">En cours</option>
                <option value="Clôturée">Clôturée</option>
              </select>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums ml-2">
                Volume total évacué : <strong className="text-slate-900 dark:text-white">{citySummary.totalInterventionKg.toLocaleString('fr-FR')} kg</strong>
              </span>
            </div>

            <button
              onClick={() => setShowAddInterventionModal(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Nouvelle Intervention</span>
            </button>
          </div>

          <StaggerContainer className="space-y-3">
            {filteredInterventions.map((item) => (
              <StaggerItem
                key={item.id}
                hoverLift
                className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:shadow-md transition"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums">{item.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.date}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.titre}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    <span>
                      Chef : <strong className="text-slate-900 dark:text-white">{item.nyumbaKumiNom}</strong>
                    </span>
                    <span>
                      Zone : {item.commune} · {item.quartier} · {item.avenue}
                    </span>
                    <span>Participants : {item.participants}</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      Volume : {item.volumeEvacueKg} kg
                    </span>
                  </div>
                  {item.observations && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 pt-0.5">{item.observations}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      item.statut === 'Clôturée'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                        : item.statut === 'En cours'
                        ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.statut}
                  </span>

                  {item.statut === 'Planifiée' && (
                    <button
                      onClick={() => {
                        updateNyumbaKumiInterventionStatus(item.id, 'En cours');
                        notify(`Intervention ${item.code} démarrée.`);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition whitespace-nowrap"
                    >
                      Démarrer
                    </button>
                  )}
                  {item.statut !== 'Clôturée' && (
                    <button
                      onClick={() => {
                        updateNyumbaKumiInterventionStatus(item.id, 'Clôturée');
                        notify(`Intervention ${item.code} clôturée.`);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition whitespace-nowrap"
                    >
                      Clôturer
                    </button>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </motion.div>
      )}

      {/* ================= TAB 6 : CAPACITÉ DE PESÉE MÉNAGES VS PESÉES DES ENTREPRISES ================= */}
      {activeTab === 'weighings' && (
        <motion.div
          key="weighings"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
          className="space-y-5"
        >
          {/* Synthèse par Entreprise Concessionnaire */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {enterpriseWeighingSummary.map((ent) => (
              <StaggerItem
                key={ent.entrepriseNom}
                hoverLift
                className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3 hover:shadow-md transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {ent.unitsCount} Nyumba Kumi · {ent.menagesCount} ménages
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                      {ent.entrepriseNom}
                    </h3>
                  </div>
                  <span
                    className={`text-sm font-bold tabular-nums ${
                      ent.taux >= 85
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    <AnimatedNumber value={ent.taux} suffix="%" />
                  </span>
                </div>

                <div className="space-y-1.5 text-xs tabular-nums">
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Capacité pesée ménages</span>
                    <strong className="text-slate-900 dark:text-white">{ent.capKg.toLocaleString('fr-FR')} kg/sem</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Pesée déclarée Nyumba Kumi</span>
                    <span className="font-semibold text-blue-600 dark:text-blue-400">{ent.declareKg.toLocaleString('fr-FR')} kg/sem</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 dark:text-slate-400">Pesée entreprise collectée</span>
                    <strong className="text-emerald-600 dark:text-emerald-400">{ent.entKg.toLocaleString('fr-FR')} kg/sem</strong>
                  </div>
                  <div className="flex justify-between pt-1.5 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500 dark:text-slate-400">Écart hebdomadaire</span>
                    <span className={ent.ecartKg > 150 ? 'font-bold text-amber-600 dark:text-amber-400' : 'font-semibold text-slate-700 dark:text-slate-200'}>
                      {ent.ecartKg > 0 ? `-${ent.ecartKg} kg` : `+${Math.abs(ent.ecartKg)} kg`}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Barre de filtres + Bouton d'enregistrement */}
          <div className="bg-white dark:bg-[#1e2027] p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={communeFilter}
                onChange={(e) => setCommuneFilter(e.target.value)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
              >
                <option value="Toutes">Toutes les communes</option>
                {COMMUNES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={enterpriseFilter}
                onChange={(e) => setEnterpriseFilter(e.target.value)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
              >
                <option value="Toutes">Toutes les entreprises</option>
                {ALL_ENTERPRISES.map((ent) => (
                  <option key={ent} value={ent}>
                    {ent}
                  </option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 outline-none"
              >
                <option value="Tous">Tous les états</option>
                <option value="Conforme">Conforme</option>
                <option value="Déficit collecte">Déficit collecte</option>
                <option value="Surplus constaté">Surplus constaté</option>
              </select>
            </div>

            <button
              onClick={() => {
                const defaultUnit = nyumbaKumiUnits[0];
                if (defaultUnit) {
                  setPesUnitId(defaultUnit.id);
                  setPesCapKg(defaultUnit.capacitePeseeMenagesKgSemaine);
                  setPesMenagesKg(defaultUnit.peseeMenagesDeclareeKgSemaine);
                  setPesEntKg(defaultUnit.peseeEntrepriseKgSemaine);
                }
                setShowAddWeighingModal(true);
              }}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition whitespace-nowrap shrink-0 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Enregistrer une Pesée</span>
            </button>
          </div>

          {/* Tableau comparatif des pesées */}
          <div className="bg-white dark:bg-[#1e2027] rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold">
                    <th className="py-2.5 px-3">Nyumba Kumi & Avenue</th>
                    <th className="py-2.5 px-3">Entreprise & Bordereau</th>
                    <th className="py-2.5 px-3 text-right">Capacité 10 Ménages</th>
                    <th className="py-2.5 px-3 text-right">Déclarée Ménages</th>
                    <th className="py-2.5 px-3 text-right">Pesée Entreprise</th>
                    <th className="py-2.5 px-3 text-right">Écart</th>
                    <th className="py-2.5 px-3 text-right">Verdict</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredWeighings.map((row) => {
                    const diff = row.capaciteMenagesKg - row.peseeEntrepriseKg;
                    const ratio =
                      row.capaciteMenagesKg > 0
                        ? Math.min(100, Math.round((row.peseeEntrepriseKg / row.capaciteMenagesKg) * 100))
                        : 100;
                    return (
                      <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-[#151821]">
                        <td className="py-3 px-3">
                          <strong className="text-slate-900 dark:text-white block">{row.nyumbaKumiNom}</strong>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400">
                            {row.commune} · {row.quartier} · {row.avenue}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className="font-semibold text-slate-800 dark:text-slate-200 block">
                            {row.entrepriseNom}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            {row.bordereauRef} · {row.date}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-bold text-slate-900 dark:text-white">
                          {row.capaciteMenagesKg} kg
                        </td>
                        <td className="py-3 px-3 text-right text-blue-600 dark:text-blue-400 font-semibold">
                          {row.peseeMenagesKg} kg
                        </td>
                        <td className="py-3 px-3 text-right">
                          <div className="font-bold text-emerald-600 dark:text-emerald-400">
                            {row.peseeEntrepriseKg} kg ({ratio}%)
                          </div>
                          <AnimatedProgressBar
                            percent={ratio}
                            className="w-24 ml-auto h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 mt-1 overflow-hidden"
                            barClassName={`h-full rounded-full ${
                              row.statut === 'Déficit collecte' ? 'bg-amber-500' : 'bg-emerald-500'
                            }`}
                          />
                        </td>
                        <td className="py-3 px-3 text-right font-semibold">
                          <span className={diff > 60 ? 'text-amber-600 dark:text-amber-400' : 'text-slate-700 dark:text-slate-300'}>
                            {diff > 0 ? `-${diff} kg` : `+${Math.abs(diff)} kg`}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-semibold">
                          <span
                            className={
                              row.statut === 'Déficit collecte'
                                ? 'text-amber-600 dark:text-amber-400'
                                : row.statut === 'Surplus constaté'
                                ? 'text-blue-600 dark:text-blue-400'
                                : 'text-emerald-600 dark:text-emerald-400'
                            }
                          >
                            {row.statut}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>

      {/* ================= MODAL : PROFIL DÉTAILLÉ & 10 MÉNAGES ================= */}
      <AnimatedModal
        isOpen={Boolean(selectedUnit)}
        onClose={() => setSelectedUnitId(null)}
        maxWidthClass="max-w-4xl"
      >
        {selectedUnit && (
          <div className="bg-white dark:bg-[#1e2027] border border-slate-200 dark:border-slate-800 rounded-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                  <span>{selectedUnit.code}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans">Investiture : {selectedUnit.dateInvestiture}</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                  Profil Nyumba Kumi : {selectedUnit.chefNom}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {selectedUnit.commune} · Quartier {selectedUnit.quartier} · {selectedUnit.avenue} ({selectedUnit.nombreMenages} ménages gérés)
                </p>
              </div>
              <button
                onClick={() => setSelectedUnitId(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveUnitEdit} className="space-y-6">
              {/* Coordonnées & Affiliations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600 dark:text-slate-300 block">Téléphone</label>
                  <input
                    type="text"
                    value={editTelephone}
                    onChange={(e) => setEditTelephone(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600 dark:text-slate-300 block">Statut</label>
                  <select
                    value={editStatut}
                    onChange={(e) => setEditStatut(e.target.value as NyumbaKumiUnit['statut'])}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold outline-none"
                  >
                    <option value="Actif">Actif</option>
                    <option value="Vigilance">Vigilance</option>
                    <option value="En vérification">En vérification</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600 dark:text-slate-300 block">Réseau professionnel</label>
                  <select
                    value={editNetworkId}
                    onChange={(e) => setEditNetworkId(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold outline-none"
                  >
                    {professionalNetworks.map((net) => (
                      <option key={net.id} value={net.id}>
                        {net.nom}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600 dark:text-slate-300 block">Entreprise assignée</label>
                  <select
                    value={editEnterprise}
                    onChange={(e) => setEditEnterprise(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold outline-none"
                  >
                    {ALL_ENTERPRISES.map((ent) => (
                      <option key={ent} value={ent}>
                        {ent}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <label className="font-semibold text-slate-600 dark:text-slate-300 block">Notes de suivi</label>
                <input
                  type="text"
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  placeholder="Observations sur les 10 ménages et la cadence de collecte..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>

              {/* Roster des 10 ménages */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Liste des 10 Ménages Encadrés & Capacité de Pesée
                  </h3>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                    Total capacité : {editMenages.reduce((a, m) => a + (Number(m.capaciteKgSemaine) || 0), 0)} kg/sem
                  </span>
                </div>
                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs tabular-nums">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-[#151821] border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 font-semibold">
                        <th className="py-2 px-3">#</th>
                        <th className="py-2 px-3">Parcelle</th>
                        <th className="py-2 px-3">Chef de ménage</th>
                        <th className="py-2 px-3 text-right">Membres</th>
                        <th className="py-2 px-3 text-right">Capacité (kg/sem)</th>
                        <th className="py-2 px-3 text-center">Tri actif</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {editMenages.map((slot, idx) => (
                        <tr key={idx}>
                          <td className="py-2 px-3 text-slate-400 font-mono">{idx + 1}</td>
                          <td className="py-2 px-3 font-mono text-slate-700 dark:text-slate-300">{slot.parcelle}</td>
                          <td className="py-2 px-3">
                            <input
                              type="text"
                              value={slot.chefMenage}
                              onChange={(e) => {
                                const val = e.target.value;
                                setEditMenages((prev) =>
                                  prev.map((m, i) => (i === idx ? { ...m, chefMenage: val } : m))
                                );
                              }}
                              className="w-full bg-transparent border-b border-transparent focus:border-blue-500 outline-none font-medium text-slate-900 dark:text-white"
                            />
                          </td>
                          <td className="py-2 px-3 text-right">{slot.membres}</td>
                          <td className="py-2 px-3 text-right">
                            <input
                              type="number"
                              min={1}
                              max={200}
                              value={slot.capaciteKgSemaine}
                              onChange={(e) => {
                                const val = Number(e.target.value) || 0;
                                setEditMenages((prev) =>
                                  prev.map((m, i) => (i === idx ? { ...m, capaciteKgSemaine: val } : m))
                                );
                              }}
                              className="w-16 text-right bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 rounded-md px-1.5 py-0.5 font-semibold text-slate-900 dark:text-white"
                            />
                          </td>
                          <td className="py-2 px-3 text-center">
                            <button
                              type="button"
                              onClick={() =>
                                setEditMenages((prev) =>
                                  prev.map((m, i) => (i === idx ? { ...m, triActif: !m.triActif } : m))
                                )
                              }
                              className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                slot.triActif
                                  ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {slot.triActif ? 'Oui' : 'Non'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedUnitId(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Fermer
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-2"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Enregistrer les modifications</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </AnimatedModal>

      {/* ================= MODAL : NOUVEAU NYUMBA KUMI ================= */}
      <AnimatedModal
        isOpen={showAddUnitModal}
        onClose={() => setShowAddUnitModal(false)}
        maxWidthClass="max-w-lg"
      >
        <div className="bg-white dark:bg-[#1e2027] border border-slate-200 dark:border-slate-800 rounded-2xl w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Enregistrer un Chef Nyumba Kumi (10 Ménages)
              </h3>
              <button
                onClick={() => setShowAddUnitModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateUnit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Nom complet du chef</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Mme Solange Bahizire"
                    value={newChefNom}
                    onChange={(e) => setNewChefNom(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Téléphone</label>
                  <input
                    type="text"
                    required
                    value={newTelephone}
                    onChange={(e) => setNewTelephone(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Commune</label>
                  <select
                    value={newCommune}
                    onChange={(e) => {
                      const c = e.target.value as CommuneName;
                      setNewCommune(c);
                      setNewEnterprise(ENTERPRISE_BY_COMMUNE[c]);
                    }}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold outline-none"
                  >
                    {COMMUNES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Quartier</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Nyalukemba"
                    value={newQuartier}
                    onChange={(e) => setNewQuartier(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Avenue</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Avenue Muhumba"
                    value={newAvenue}
                    onChange={(e) => setNewAvenue(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Réseau professionnel</label>
                  <select
                    value={newNetworkId}
                    onChange={(e) => setNewNetworkId(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold outline-none"
                  >
                    {professionalNetworks.map((net) => (
                      <option key={net.id} value={net.id}>
                        {net.nom}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Entreprise assignée</label>
                  <select
                    value={newEnterprise}
                    onChange={(e) => setNewEnterprise(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold outline-none"
                  >
                    {ALL_ENTERPRISES.map((ent) => (
                      <option key={ent} value={ent}>
                        {ent}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 tabular-nums">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Capacité 10 mén. (kg)</label>
                  <input
                    type="number"
                    min={10}
                    value={newCapKg}
                    onChange={(e) => setNewCapKg(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Déclarée mén. (kg)</label>
                  <input
                    type="number"
                    min={0}
                    value={newDeclKg}
                    onChange={(e) => setNewDeclKg(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Pesée entrepr. (kg)</label>
                  <input
                    type="number"
                    min={0}
                    value={newEntKg}
                    onChange={(e) => setNewEntKg(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Email / Notes (optionnel)</label>
                <input
                  type="text"
                  placeholder="Observations terrain..."
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddUnitModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold text-slate-600 dark:text-slate-300"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                >
                  Créer le Nyumba Kumi (10 ménages)
                </button>
              </div>
            </form>
        </div>
      </AnimatedModal>

      {/* ================= MODAL : NOUVEAU RÉSEAU PROFESSIONNEL ================= */}
      <AnimatedModal
        isOpen={showAddNetworkModal}
        onClose={() => setShowAddNetworkModal(false)}
        maxWidthClass="max-w-md"
      >
        <div className="bg-white dark:bg-[#1e2027] border border-slate-200 dark:border-slate-800 rounded-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Nouveau Réseau Professionnel</h3>
              <button onClick={() => setShowAddNetworkModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateNetwork} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Nom du réseau</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Collectif Nyumba Kumi Axe Muhumba"
                  value={netNom}
                  onChange={(e) => setNetNom(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Catégorie</label>
                  <select
                    value={netCat}
                    onChange={(e) => setNetCat(e.target.value as ProfessionalNetwork['categorie'])}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="Réseau Chefs Nyumba Kumi">Réseau Chefs Nyumba Kumi</option>
                    <option value="Collectif Salubrité & Tri">Collectif Salubrité & Tri</option>
                    <option value="Partenariat Concessionnaires">Partenariat Concessionnaires</option>
                    <option value="Comité Hygiène & RECO">Comité Hygiène & RECO</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Périmètre</label>
                  <select
                    value={netCommune}
                    onChange={(e) => setNetCommune(e.target.value as ProfessionalNetwork['commune'])}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="Ville de Bukavu">Ville de Bukavu</option>
                    <option value="Ibanda">Ibanda</option>
                    <option value="Kadutu">Kadutu</option>
                    <option value="Bagira">Bagira</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Coordinateur</label>
                  <input
                    type="text"
                    required
                    value={netCoord}
                    onChange={(e) => setNetCoord(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Téléphone</label>
                  <input
                    type="text"
                    value={netTel}
                    onChange={(e) => setNetTel(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Entreprise partenaire</label>
                <select
                  value={netEnterprise}
                  onChange={(e) => setNetEnterprise(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                >
                  {ALL_ENTERPRISES.map((ent) => (
                    <option key={ent} value={ent}>
                      {ent}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Objet / Description</label>
                <textarea
                  rows={2}
                  value={netDesc}
                  onChange={(e) => setNetDesc(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddNetworkModal(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold">
                  Annuler
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                  Créer le réseau
                </button>
              </div>
            </form>
        </div>
      </AnimatedModal>

      {/* ================= MODAL : NOUVELLE DEMANDE ================= */}
      <AnimatedModal
        isOpen={showAddRequestModal}
        onClose={() => setShowAddRequestModal(false)}
        maxWidthClass="max-w-md"
      >
        <div className="bg-white dark:bg-[#1e2027] border border-slate-200 dark:border-slate-800 rounded-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Nouvelle Demande Nyumba Kumi</h3>
              <button onClick={() => setShowAddRequestModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateRequest} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Cellule Nyumba Kumi</label>
                <select
                  value={reqUnitId}
                  onChange={(e) => setReqUnitId(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                >
                  {nyumbaKumiUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.chefNom} — {u.commune} / {u.avenue}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Catégorie</label>
                  <select
                    value={reqCat}
                    onChange={(e) => setReqCat(e.target.value as NyumbaKumiRequest['categorie'])}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="Dotation bacs / sacs">Dotation bacs / sacs</option>
                    <option value="Passage benne urgent">Passage benne urgent</option>
                    <option value="Matériel Salongo (EPI/outils)">Matériel Salongo (EPI/outils)</option>
                    <option value="Arbitrage retard entreprise">Arbitrage retard entreprise</option>
                    <option value="Sensibilisation tri">Sensibilisation tri</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Priorité</label>
                  <select
                    value={reqPriorite}
                    onChange={(e) => setReqPriorite(e.target.value as NyumbaKumiRequest['priorite'])}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="Critique">Critique</option>
                    <option value="Haute">Haute</option>
                    <option value="Normale">Normale</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Objet de la demande</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dotation de 10 sacs renforcés pour les parcelles"
                  value={reqTitre}
                  onChange={(e) => setReqTitre(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Détails</label>
                <textarea
                  rows={2}
                  value={reqDesc}
                  onChange={(e) => setReqDesc(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddRequestModal(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold">
                  Annuler
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                  Soumettre la demande
                </button>
              </div>
            </form>
        </div>
      </AnimatedModal>

      {/* ================= MODAL : NOUVELLE INTERVENTION ================= */}
      <AnimatedModal
        isOpen={showAddInterventionModal}
        onClose={() => setShowAddInterventionModal(false)}
        maxWidthClass="max-w-md"
      >
        <div className="bg-white dark:bg-[#1e2027] border border-slate-200 dark:border-slate-800 rounded-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Enregistrer une Intervention Terrain</h3>
              <button onClick={() => setShowAddInterventionModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateIntervention} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Cellule Nyumba Kumi</label>
                <select
                  value={intUnitId}
                  onChange={(e) => setIntUnitId(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                >
                  {nyumbaKumiUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.chefNom} — {u.commune} / {u.avenue}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Type d’intervention</label>
                <select
                  value={intType}
                  onChange={(e) => setIntType(e.target.value as NyumbaKumiIntervention['type'])}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                >
                  <option value="Pré-collecte & Pesée 10 ménages">Pré-collecte & Pesée 10 ménages</option>
                  <option value="Salongo communautaire">Salongo communautaire</option>
                  <option value="Curage caniveau local">Curage caniveau local</option>
                  <option value="Sensibilisation porte-à-porte">Sensibilisation porte-à-porte</option>
                  <option value="Accompagnement benne">Accompagnement benne</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Intitulé de l’action</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Pesée groupée et évacuation des 10 parcelles"
                  value={intTitre}
                  onChange={(e) => setIntTitre(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 tabular-nums">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Participants</label>
                  <input
                    type="number"
                    min={1}
                    value={intParticipants}
                    onChange={(e) => setIntParticipants(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Volume (kg)</label>
                  <input
                    type="number"
                    min={0}
                    value={intVolumeKg}
                    onChange={(e) => setIntVolumeKg(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Date</label>
                  <input
                    type="date"
                    value={intDate}
                    onChange={(e) => setIntDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Observations</label>
                <input
                  type="text"
                  value={intObs}
                  onChange={(e) => setIntObs(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddInterventionModal(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold">
                  Annuler
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                  Enregistrer
                </button>
              </div>
            </form>
        </div>
      </AnimatedModal>

      {/* ================= MODAL : NOUVELLE PESÉE COMPARATIVE ================= */}
      <AnimatedModal
        isOpen={showAddWeighingModal}
        onClose={() => setShowAddWeighingModal(false)}
        maxWidthClass="max-w-md"
      >
        <div className="bg-white dark:bg-[#1e2027] border border-slate-200 dark:border-slate-800 rounded-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Comparer Capacité Ménages vs Pesée Entreprise
              </h3>
              <button onClick={() => setShowAddWeighingModal(false)} className="p-1 text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateWeighing} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Cellule Nyumba Kumi</label>
                <select
                  value={pesUnitId}
                  onChange={(e) => {
                    const u = nyumbaKumiUnits.find((item) => item.id === e.target.value);
                    setPesUnitId(e.target.value);
                    if (u) {
                      setPesCapKg(u.capacitePeseeMenagesKgSemaine);
                      setPesMenagesKg(u.peseeMenagesDeclareeKgSemaine);
                      setPesEntKg(u.peseeEntrepriseKgSemaine);
                    }
                  }}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                >
                  {nyumbaKumiUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.chefNom} — {u.avenue} ({u.entrepriseAssignee})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Période</label>
                  <input
                    type="text"
                    value={pesPeriode}
                    onChange={(e) => setPesPeriode(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Réf. Bordereau</label>
                  <input
                    type="text"
                    value={pesBordereau}
                    onChange={(e) => setPesBordereau(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 tabular-nums">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Capacité mén. (kg)</label>
                  <input
                    type="number"
                    min={1}
                    value={pesCapKg}
                    onChange={(e) => setPesCapKg(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Déclarée mén. (kg)</label>
                  <input
                    type="number"
                    min={0}
                    value={pesMenagesKg}
                    onChange={(e) => setPesMenagesKg(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-700 dark:text-slate-300 block">Pesée entrepr. (kg)</label>
                  <input
                    type="number"
                    min={0}
                    value={pesEntKg}
                    onChange={(e) => setPesEntKg(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Date de pesée</label>
                <input
                  type="date"
                  value={pesDate}
                  onChange={(e) => setPesDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddWeighingModal(false)} className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold">
                  Annuler
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold">
                  Valider la pesée
                </button>
              </div>
            </form>
        </div>
      </AnimatedModal>
    </div>
  );
};
