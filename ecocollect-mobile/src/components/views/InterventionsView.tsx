import React, { useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Calendar,
  Hourglass,
  AlertTriangle,
  Truck,
  CheckCircle2,
  FileText,
  PlusCircle,
  BadgeCheck,
  MapPin,
  Camera,
  Upload,
  X,
  FileCheck,
  Eye,
  CheckCircle,
  Users,
  Check,
  Clock,
  Sparkles,
  QrCode,
  FileSpreadsheet,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { DemandeMairie, MotifRefus, TypeDifficulte, SignalementDifficulte } from '../../types';

interface InterventionsViewProps {
  demandes: DemandeMairie[];
  onStartIntervention: (demandeId: string) => void;
  onSubmitRapport: (
    demandeId: string,
    photoAvant: string,
    photoApres: string,
    commentaire: string,
    poidsEstimeKg?: number,
    statutValidation?: 'succes' | 'avec_difficulte' | 'bloquee',
    typeDifficulte?: TypeDifficulte,
    difficulteDetails?: string
  ) => void;
  onOpenSignalementPourMission?: (demande: DemandeMairie) => void;
  onAccepterDemande?: (
    demandeId: string,
    datePrevue: string,
    heurePrevue: string,
    equipe: string,
    vehicule: string,
    note?: string
  ) => void;
  onRefuserDemande?: (demandeId: string, motif: MotifRefus, justification: string) => void;
  onCreateMission?: (newMission: DemandeMairie) => void;
  onAddSignalement?: (signalement: SignalementDifficulte) => void;
  onBack?: () => void;
}

type FilterTab = 'toutes' | 'missions_mairie' | 'interventions';

export function InterventionsView({
  demandes,
  onStartIntervention,
  onSubmitRapport,
  onOpenSignalementPourMission,
  onAccepterDemande,
  onRefuserDemande,
  onCreateMission,
  onAddSignalement,
  onBack,
}: InterventionsViewProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('toutes');
  const [allReadNotification, setAllReadNotification] = useState(false);

  // Modals state
  const [selectedBordereau, setSelectedBordereau] = useState<{
    id: string;
    titre: string;
    camion: string;
    equipe: string;
    poids: string;
    statut: string;
    date: string;
    lieu: string;
  } | null>(null);

  const [selectedOM, setSelectedOM] = useState<{
    id: string;
    titre: string;
    mandat: string;
    date: string;
    instructions: string;
    bacs: string;
    zone: string;
  } | null>(null);

  const [reportingMission, setReportingMission] = useState<{
    id: string;
    titre: string;
    camion: string;
  } | null>(null);

  const [assigningMission, setAssigningMission] = useState<{
    id: string;
    titre: string;
  } | null>(null);

  const [refusingMission, setRefusingMission] = useState<{
    id: string;
    titre: string;
  } | null>(null);

  const [acceptingMission, setAcceptingMission] = useState<{
    id: string;
    titre: string;
  } | null>(null);

  const [isHorsCircuitModalOpen, setIsHorsCircuitModalOpen] = useState(false);
  const [isCreateMissionModalOpen, setIsCreateMissionModalOpen] = useState(false);

  // Form states for reporting
  const [photoAvant, setPhotoAvant] = useState(
    'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80'
  );
  const [photoApres, setPhotoApres] = useState(
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80'
  );
  const [commentaireRapport, setCommentaireRapport] = useState(
    'Évacuation effectuée selon les consignes ONEC. Site nettoyé et sécurisé.'
  );
  const [poidsKg, setPoidsKg] = useState('3200');

  // Difficulté & validation fin de mission
  const [statutValidationReport, setStatutValidationReport] = useState<
    'succes' | 'avec_difficulte' | 'bloquee'
  >('succes');
  const [motifDifficulteReport, setMotifDifficulteReport] = useState<TypeDifficulte>('acces_impossible');
  const [precisionDifficulteReport, setPrecisionDifficulteReport] = useState('');
  const [creerAlerteMairie, setCreerAlerteMairie] = useState(true);

  // Form states for assignment
  const [assignedCamion, setAssignedCamion] = useState('CAM-02 (Benne 8T)');
  const [assignedEquipe, setAssignedEquipe] = useState('Équipe B (Kashosi & Bahati)');

  // Form states for refusal
  const [motifRefus, setMotifRefus] = useState<MotifRefus>('vehicule_indisponible');
  const [justificationRefus, setJustificationRefus] = useState(
    'Camion Benne 8T actuellement en rotation pour le secteur Kadutu Nord.'
  );

  // Form states for acceptance with customizable date
  const [acceptDate, setAcceptDate] = useState("Aujourd'hui (16 sept. 2026)");
  const [acceptHeure, setAcceptHeure] = useState('11h00');
  const [acceptVehicule, setAcceptVehicule] = useState('Benne #05 (8T)');
  const [acceptEquipe, setAcceptEquipe] = useState('Équipe A (Justin & David)');

  // Form states for creating new mission
  const [newMissionTitre, setNewMissionTitre] = useState('');
  const [newMissionType, setNewMissionType] = useState('depot_sauvage');
  const [newMissionPriorite, setNewMissionPriorite] = useState<'urgent' | 'prioritaire' | 'normal'>('prioritaire');
  const [newMissionLieu, setNewMissionLieu] = useState('');
  const [newMissionDate, setNewMissionDate] = useState("Aujourd'hui (16 sept. 2026)");
  const [newMissionHeure, setNewMissionHeure] = useState('14h30');
  const [newMissionCamion, setNewMissionCamion] = useState('Benne #05 (8T)');
  const [newMissionEquipe, setNewMissionEquipe] = useState('Équipe A (Justin & David)');
  const [newMissionPoids, setNewMissionPoids] = useState('2500');
  const [newMissionInstructions, setNewMissionInstructions] = useState('Intervention rapide requise par la cellule d\'assainissement.');

  // Form states for hors-circuit
  const [hcTitre, setHcTitre] = useState('');
  const [hcLieu, setHcLieu] = useState('');
  const [hcPoids, setHcPoids] = useState('1500');

  // Local state for dynamically handled cards from design
  const [kadutuAccepted, setKadutuAccepted] = useState(false);
  const [kadutuAcceptedDate, setKadutuAcceptedDate] = useState('');
  const [kadutuRefused, setKadutuRefused] = useState(false);
  const [cliniquesFinished, setCliniquesFinished] = useState(false);
  const [cliniquesReportResult, setCliniquesReportResult] = useState<{
    statut: 'succes' | 'avec_difficulte' | 'bloquee';
    typeDifficulte?: TypeDifficulte;
    difficulteDetails?: string;
  } | null>(null);
  const [lumumbaAssigned, setLumumbaAssigned] = useState(false);
  const [assignedDetails, setAssignedDetails] = useState('');
  const [declaredMissions, setDeclaredMissions] = useState<
    Array<{
      id: string;
      titre: string;
      lieu: string;
      poids: string;
      camion: string;
      heure: string;
      statut?: string;
      priorite?: string;
    }>
  >([]);

  const handleMarkAllRead = () => {
    setAllReadNotification(true);
    setTimeout(() => setAllReadNotification(false), 3000);
  };

  const handleConfirmReport = () => {
    if (!reportingMission) return;
    const isDifficulty = statutValidationReport !== 'succes';

    // Si difficulté et alerte demandée, création d'un signalement à la Mairie
    if (isDifficulty && creerAlerteMairie && onAddSignalement) {
      const diffLabels: Record<string, string> = {
        acces_impossible: 'Accès bloqué / Rue impraticable',
        menage_absent: 'Ménage ou responsable absent',
        refus_collecte: 'Refus de collecte / Conflit riverains',
        danger: 'Menace sécuritaire / Zone dangereuse',
        panne_materiel: 'Panne mécanique véhicule / Casse matériel',
        dechets_dangereux: 'Déchets toxiques ou biomédicaux non conformes',
        quantite_inhabituelle: 'Volume excessif / Camion saturé',
        intemperies: 'Intempéries extrêmes / Inondations',
        autre: 'Autre difficulté opérationnelle',
      };

      onAddSignalement({
        id: `SIG-2026-${Math.floor(100 + Math.random() * 900)}`,
        demandeId: reportingMission.id,
        missionTitre: reportingMission.titre,
        type: motifDifficulteReport,
        typeLabel: diffLabels[motifDifficulteReport] || 'Difficulté opérationnelle',
        heurePassage: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date().toLocaleDateString('fr-FR'),
        localisation: reportingMission.titre,
        gps: '-2.5085, 28.8590',
        description: precisionDifficulteReport || commentaireRapport || 'Difficulté constatée sur le terrain empêchant la validation complète.',
        entreprise: 'ABC Collect Sarl',
        equipe: 'Équipe A / B',
        agentNom: 'Jean Dupont (Superviseur)',
        statutMairie: 'en_attente',
      });
    }

    if (reportingMission.id === 'MIS-CLINIQUES') {
      setCliniquesFinished(true);
      setCliniquesReportResult({
        statut: statutValidationReport,
        typeDifficulte: motifDifficulteReport,
        difficulteDetails: precisionDifficulteReport,
      });
    } else {
      onSubmitRapport(
        reportingMission.id,
        photoAvant,
        photoApres,
        commentaireRapport,
        parseFloat(poidsKg) || 0,
        statutValidationReport,
        statutValidationReport !== 'succes' ? motifDifficulteReport : undefined,
        statutValidationReport !== 'succes' ? precisionDifficulteReport : undefined
      );
    }
    setReportingMission(null);
  };

  const handleConfirmAssignment = () => {
    if (assigningMission) {
      setLumumbaAssigned(true);
      setAssignedDetails(`${assignedCamion} • ${assignedEquipe}`);
    }
    setAssigningMission(null);
  };

  const handleConfirmRefusal = () => {
    if (refusingMission) {
      if (refusingMission.id === '#OM-2024-884') {
        setKadutuRefused(true);
      } else if (onRefuserDemande) {
        onRefuserDemande(refusingMission.id, motifRefus, justificationRefus);
      }
    }
    setRefusingMission(null);
  };

  const handleConfirmAcceptance = () => {
    if (acceptingMission) {
      if (acceptingMission.id === '#OM-2024-884') {
        setKadutuAccepted(true);
        setKadutuAcceptedDate(acceptDate);
      } else if (onAccepterDemande) {
        onAccepterDemande(
          acceptingMission.id,
          acceptDate,
          acceptHeure,
          acceptEquipe,
          acceptVehicule,
          `Acceptée pour le ${acceptDate} à ${acceptHeure}`
        );
      }
    }
    setAcceptingMission(null);
  };

  const handleConfirmHorsCircuit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hcTitre.trim() || !hcLieu.trim()) return;
    const newMission = {
      id: `#HC-2026-${Math.floor(100 + Math.random() * 900)}`,
      titre: hcTitre,
      lieu: hcLieu,
      poids: `${hcPoids} kg`,
      camion: 'CAM-04 (Polybenne)',
      heure: 'À l\'instant',
    };
    setDeclaredMissions([newMission, ...declaredMissions]);
    setHcTitre('');
    setHcLieu('');
    setIsHorsCircuitModalOpen(false);
  };

  const handleCreateMissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMissionTitre.trim() || !newMissionLieu.trim()) return;

    const missionId = `#MIS-2026-${Math.floor(200 + Math.random() * 800)}`;
    const newDemande: DemandeMairie = {
      id: missionId,
      titre: newMissionTitre,
      descriptionCitoyen: newMissionInstructions,
      type: (newMissionType as any) || 'depot_sauvage',
      priorite: newMissionPriorite,
      localisation: newMissionLieu,
      echeance: newMissionDate,
      dateReception: `${new Date().toLocaleDateString('fr-FR')} • ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      emetteur: 'Entreprise ABC Collect (Création directe)',
      entrepriseAssignee: 'ABC Collect Sarl',
      statut: 'acceptee',
      datePrevue: newMissionDate,
      heurePrevue: newMissionHeure,
      vehiculeAssigne: newMissionCamion,
      equipeAssignee: newMissionEquipe,
      poidsEstimeKg: parseFloat(newMissionPoids) || 2000,
    };

    if (onCreateMission) {
      onCreateMission(newDemande);
    } else {
      setDeclaredMissions((prev) => [
        {
          id: missionId,
          titre: newMissionTitre,
          lieu: newMissionLieu,
          poids: `${newMissionPoids} kg`,
          camion: newMissionCamion,
          heure: `${newMissionDate} • ${newMissionHeure}`,
          statut: 'Planifiée',
          priorite: newMissionPriorite,
        },
        ...prev,
      ]);
    }

    // Reset and close
    setNewMissionTitre('');
    setNewMissionLieu('');
    setIsCreateMissionModalOpen(false);
  };

  return (
    <div className="space-y-3.5 pb-12 select-none">
      {/* 1. Dedicated Header Bar with Back Button */}
      <div className="flex items-center justify-between pt-0.5">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-50 active:scale-95 flex items-center justify-center text-slate-800 shadow-2xs transition-all cursor-pointer shrink-0"
          title="Retour à l'accueil"
          aria-label="Retour à l'accueil"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-[11px] font-extrabold tracking-wider uppercase shadow-2xs">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          <span>Portail Opérationnel • ONEC</span>
        </div>
      </div>

      {/* Notification Toast if user clicked "Tout marquer lu" */}
      {allReadNotification && (
        <div className="bg-emerald-800 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-2 shadow-md animate-fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <span>Toutes les notifications et directives ont été marquées comme lues.</span>
        </div>
      )}

      {/* 2. Top 3 KPI Stat Cards matching screenshot Html → Body(10).png */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {/* Card 1: Missions Mairie */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
          <span className="text-[11px] sm:text-xs font-bold text-slate-800 leading-tight">
            Missions Mairie
          </span>
          <div className="my-1">
            <span className="text-2xl sm:text-3xl font-black text-emerald-800 tracking-tight leading-none">
              6
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-[10px] sm:text-[11px] font-medium">Attribuées</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 stroke-[2.2]" />
          </div>
        </div>

        {/* Card 2: En cours */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
          <span className="text-[11px] sm:text-xs font-bold text-slate-800 leading-tight">
            En cours
          </span>
          <div className="my-1">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
              {cliniquesFinished ? '2' : '3'}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-[10px] sm:text-[11px] font-medium">Sur le terrain</span>
            <Calendar className="w-3.5 h-3.5 text-emerald-600 stroke-[2.2]" />
          </div>
        </div>

        {/* Card 3: En attente */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
          <span className="text-[11px] sm:text-xs font-bold text-slate-800 leading-tight">
            En attente
          </span>
          <div className="my-1">
            <span className="text-2xl sm:text-3xl font-black text-rose-600 tracking-tight leading-none">
              {kadutuAccepted || cliniquesFinished ? '3' : '2'}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-[10px] sm:text-[11px] font-medium">Validation</span>
            <Hourglass className="w-3.5 h-3.5 text-rose-600 stroke-[2.2]" />
          </div>
        </div>
      </div>

      {/* 3. Section Title Row: Missions & Interventions + Tout marquer lu */}
      {/* 3. Section Title Row: Missions & Interventions + Create Mission + Tout marquer lu */}
      <div className="flex items-center justify-between pt-1 gap-2">
        <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
          Missions &amp; Interventions
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsCreateMissionModalOpen(true)}
            className="px-3 py-1.5 bg-[#064e3b] hover:bg-emerald-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5 text-emerald-300 stroke-[2.5]" />
            <span>+ Créer Mission</span>
          </button>
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 active:scale-95 transition-all flex items-center gap-1 cursor-pointer p-1"
            title="Tout marquer lu"
          >
            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            <span className="hidden sm:inline">Tout marquer lu</span>
          </button>
        </div>
      </div>

      {/* 4. Filter Pills: Toutes 14, Missions Mairie 6, Interventions 5 */}
      <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
        <button
          type="button"
          onClick={() => setActiveFilter('toutes')}
          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeFilter === 'toutes'
              ? 'bg-white border border-slate-300 text-slate-900 shadow-2xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span>Toutes</span>
          <span
            className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full ${
              activeFilter === 'toutes'
                ? 'bg-blue-100 text-blue-900'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            14
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveFilter('missions_mairie')}
          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeFilter === 'missions_mairie'
              ? 'bg-white border border-slate-300 text-slate-900 shadow-2xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span>Missions Mairie</span>
          <span
            className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full ${
              activeFilter === 'missions_mairie'
                ? 'bg-blue-100 text-blue-900'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            6
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveFilter('interventions')}
          className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
            activeFilter === 'interventions'
              ? 'bg-white border border-slate-300 text-slate-900 shadow-2xs'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <span>Interventions</span>
          <span
            className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full ${
              activeFilter === 'interventions'
                ? 'bg-blue-100 text-blue-900'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            5
          </span>
        </button>
      </div>

      {/* 5. Dynamically declared Hors-Circuit interventions */}
      {declaredMissions.map((dm) => (
        <div
          key={dm.id}
          className="bg-emerald-50/40 rounded-2xl border border-emerald-300 p-4 shadow-xs space-y-2 animate-fade-in"
        >
          <div className="flex items-center justify-between">
            <span className="bg-emerald-100 text-emerald-800 font-black text-[10px] uppercase px-2 py-0.5 rounded-md">
              HORS-CIRCUIT DÉCLARÉ
            </span>
            <span className="text-xs text-slate-500 font-medium">{dm.heure}</span>
          </div>
          <h3 className="text-base font-black text-slate-900">{dm.titre}</h3>
          <p className="text-xs text-slate-600 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>{dm.lieu}</span>
          </p>
          <div className="flex items-center gap-2 pt-1 text-xs text-slate-700 font-medium">
            <span className="bg-white px-2 py-0.5 rounded border border-slate-200">
              {dm.camion}
            </span>
            <span className="bg-white px-2 py-0.5 rounded border border-slate-200 font-bold text-emerald-800">
              {dm.poids}
            </span>
          </div>
        </div>
      ))}

      {/* 6. CARDS LIST - Matching exact screenshot Html → Body(10).png */}
      <div className="space-y-3.5">
        {/* CARD 1: URGENCE MAIRIE - Réquisition Sanitaire Marché Kadutu */}
        {(activeFilter === 'toutes' || activeFilter === 'missions_mairie') && !kadutuRefused && (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs transition-all hover:shadow-sm">
            <div className="flex items-start gap-3">
              {/* Red Circle Alert Icon */}
              <div className="w-11 h-11 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 stroke-[2.2]" />
              </div>

              {/* Main Content */}
              <div className="min-w-0 flex-1">
                {/* Header Row */}
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <span className="bg-rose-50 text-rose-700 font-black text-[10px] uppercase px-2 py-0.5 rounded-md border border-rose-200/80 tracking-wider">
                      URGENCE MAIRIE
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-700">
                      #OM-2024-884
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500 font-medium">Il y a 18 min</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0 animate-pulse" />
                  </div>
                </div>

                {/* Title and Subtitle */}
                <h3 className="text-base font-black text-slate-900 mt-1 leading-snug">
                  Réquisition Sanitaire : Marché Kadutu
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Secrétariat Général de la Ville • Mandat Bukavu
                </p>

                {/* Inner Callout Box */}
                <div className="bg-slate-50 rounded-xl border border-slate-200/80 p-3 mt-3">
                  <p className="text-xs text-slate-700 font-medium leading-relaxed">
                    Évacuation prioritaire suite à débordement après orage. Benne 8T requise pour zone
                    dépôt central.
                  </p>
                </div>

                {/* Status or Buttons */}
                {kadutuAccepted ? (
                  <div className="mt-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Mission acceptée • Prévue le {kadutuAcceptedDate || "Aujourd'hui"} à {acceptHeure} ({acceptVehicule})
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5 mt-3 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setRefusingMission({
                          id: '#OM-2024-884',
                          titre: 'Réquisition Sanitaire : Marché Kadutu',
                        })
                      }
                      className="flex-1 py-2.5 px-4 bg-white hover:bg-slate-50 active:scale-[0.98] border border-slate-300 text-slate-800 font-bold text-xs rounded-xl shadow-2xs transition-all cursor-pointer text-center"
                    >
                      Refuser
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAcceptingMission({
                          id: '#OM-2024-884',
                          titre: 'Réquisition Sanitaire : Marché Kadutu',
                        })
                      }
                      className="flex-1 py-2.5 px-4 bg-[#064e3b] hover:bg-emerald-800 active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer text-center"
                    >
                      Accepter
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* CARD 2: EN MISSION - Collecte Spécifique : Cliniques Universitaires */}
        {(activeFilter === 'toutes' || activeFilter === 'interventions') && (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs transition-all hover:shadow-sm">
            <div className="flex items-start gap-3">
              {/* Blue/Indigo Circle Truck Icon */}
              <div className="w-11 h-11 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5 stroke-[2.2]" />
              </div>

              {/* Main Content */}
              <div className="min-w-0 flex-1">
                {/* Header Row */}
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-100 text-emerald-800 font-black text-[10px] uppercase px-2 py-0.5 rounded-md tracking-wider">
                      {cliniquesFinished ? 'CLÔTURÉE' : 'EN MISSION'}
                    </span>
                    <span className="text-xs font-semibold text-slate-700">Camion #02</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-700">Départ 07h45</span>
                </div>

                {/* Title and Subtitle */}
                <h3 className="text-base font-black text-slate-900 mt-1 leading-snug">
                  Collecte Spécifique : Cliniques Universitaires
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Axe Av. des Martyrs • Équipe B engagée
                </p>

                {/* Progress Bar Section */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold text-slate-700">Chargement &amp; pesée</span>
                    <span className="font-bold text-emerald-700">
                      {cliniquesFinished ? '100% terminé' : '70% effectué'}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        cliniquesReportResult?.statut === 'bloquee'
                          ? 'bg-rose-500'
                          : cliniquesReportResult?.statut === 'avec_difficulte'
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      } rounded-full transition-all duration-500 ${
                        cliniquesFinished ? 'w-full' : 'w-[70%]'
                      }`}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2.5 mt-3.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedBordereau({
                        id: 'BKV-2024-4019',
                        titre: 'Cliniques Universitaires',
                        camion: 'CAM-02 (Polybenne)',
                        equipe: 'Équipe B (Justin & Bahati)',
                        poids: '2 840 kg',
                        statut: 'En cours de transport',
                        date: "Aujourd'hui 07h45",
                        lieu: 'Avenue des Martyrs, Kadutu',
                      })
                    }
                    className="flex-1 py-2.5 px-3 bg-white hover:bg-slate-50 active:scale-[0.98] border border-slate-300 text-slate-800 font-bold text-xs rounded-xl shadow-2xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-slate-600" />
                    <span>Bordereau</span>
                  </button>

                  {cliniquesFinished ? (
                    cliniquesReportResult?.statut === 'bloquee' ? (
                      <div className="flex-1 py-2 px-3 bg-rose-50 border border-rose-200 text-rose-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                        <span>Non Validée (Difficulté Mairie)</span>
                      </div>
                    ) : cliniquesReportResult?.statut === 'avec_difficulte' ? (
                      <div className="flex-1 py-2 px-3 bg-amber-50 border border-amber-200 text-amber-900 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>Validée avec Réserve</span>
                      </div>
                    ) : (
                      <div className="flex-1 py-2.5 px-3 bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Transmis Mairie ✓</span>
                      </div>
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setReportingMission({
                          id: 'MIS-CLINIQUES',
                          titre: 'Collecte Spécifique : Cliniques Universitaires',
                          camion: 'Camion #02',
                        })
                      }
                      className="flex-1 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Valider Fin</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CARD 3: PLANIFIÉ - Curetage d'axe & Bacs Avenue Lumumba */}
        {(activeFilter === 'toutes' || activeFilter === 'missions_mairie') && (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs transition-all hover:shadow-sm">
            <div className="flex items-start gap-3">
              {/* Gray/Neutral Circle Calendar Icon */}
              <div className="w-11 h-11 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 stroke-[2.2]" />
              </div>

              {/* Main Content */}
              <div className="min-w-0 flex-1">
                {/* Header Row */}
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-100 text-slate-700 font-black text-[10px] uppercase px-2 py-0.5 rounded-md tracking-wider">
                      PLANIFIÉ
                    </span>
                    <span className="text-xs text-slate-600 font-medium">ONEC Salubrité</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-700">Aujourd'hui 14h00</span>
                </div>

                {/* Title and Subtitle */}
                <h3 className="text-base font-black text-slate-900 mt-1 leading-snug">
                  Curetage d'axe &amp; Bacs Avenue Lumumba
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  30 bacs municipaux • Commune d'Ibanda
                </p>

                {lumumbaAssigned && (
                  <div className="mt-2.5 p-2 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                    <span>Affectation : {assignedDetails || 'CAM-02 • Équipe B'}</span>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center gap-2.5 mt-3 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedOM({
                        id: '#OM-IBD-2024-112',
                        titre: 'Curetage d\'axe & Bacs Avenue Lumumba',
                        mandat: 'Service Voirie & Assainissement Ibanda',
                        date: "Aujourd'hui 14h00 - 17h00",
                        instructions:
                          'Collecter et désinfecter les 30 bacs municipaux situés entre le Rond-Point ISP et la Place Mulamba.',
                        bacs: '30 bacs polyéthylène 240L',
                        zone: 'Avenue Patrice Emery Lumumba, Ibanda',
                      })
                    }
                    className="flex-1 py-2.5 px-4 bg-white hover:bg-slate-50 active:scale-[0.98] border border-slate-300 text-slate-800 font-bold text-xs rounded-xl shadow-2xs transition-all cursor-pointer text-center"
                  >
                    Consulter O.M.
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setAssigningMission({
                        id: 'OM-LUMUMBA',
                        titre: 'Curetage d\'axe & Bacs Avenue Lumumba',
                      })
                    }
                    className="flex-1 py-2.5 px-4 bg-slate-800 hover:bg-slate-900 active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer text-center"
                  >
                    Assigner Équipe
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CARD 4: CERTIFIÉ CONFORME - Dépôt sauvage Pont Ruzizi 1 */}
        {(activeFilter === 'toutes' || activeFilter === 'interventions') && (
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs transition-all hover:shadow-sm">
            <div className="flex items-start gap-3">
              {/* Mint Circle Checkmark Icon */}
              <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 stroke-[2.8]" />
              </div>

              {/* Main Content */}
              <div className="min-w-0 flex-1">
                {/* Header Row */}
                <div className="flex items-center justify-between gap-1 flex-wrap">
                  <span className="bg-indigo-50 text-indigo-700 font-black text-[10px] uppercase px-2 py-0.5 rounded-md tracking-wider">
                    CERTIFIÉ CONFORME
                  </span>
                  <span className="text-xs font-medium text-slate-500">Hier 16:30</span>
                </div>

                {/* Title and Subtitle */}
                <h3 className="text-base font-black text-slate-900 mt-1 leading-snug">
                  Dépôt sauvage Pont Ruzizi 1
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Validé Mairie Bukavu • Pesée finale 4.1 Tonnes
                </p>

                {/* Status Footer Note */}
                <div className="flex items-center gap-1.5 mt-3 pt-0.5 text-emerald-800 text-xs font-bold">
                  <BadgeCheck className="w-4 h-4 text-emerald-600 stroke-[2.2] shrink-0" />
                  <span>Bordereau #BKV-992 clôturé et archivé</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Demandes from Global State */}
        {demandes
          .filter((d) => {
            if (activeFilter === 'missions_mairie') return d.statut === 'en_attente';
            if (activeFilter === 'interventions') return d.statut === 'en_cours' || d.statut === 'terminee';
            return true;
          })
          .map((demande) => (
            <div
              key={demande.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs transition-all hover:shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1 flex-wrap">
                    <span className="font-mono text-xs font-bold text-slate-700">{demande.id}</span>
                    <span className="text-xs text-slate-500">{demande.dateReception}</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900 mt-1 leading-snug">
                    {demande.titre}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {demande.localisation}
                  </p>
                  {demande.statut === 'en_attente' && (
                    <div className="flex items-center gap-2.5 mt-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setRefusingMission({
                            id: demande.id,
                            titre: demande.titre,
                          })
                        }
                        className="flex-1 py-2 px-3 bg-white border border-slate-300 text-slate-800 font-bold text-xs rounded-xl hover:bg-slate-50 cursor-pointer"
                      >
                        Refuser
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setAcceptingMission({
                            id: demande.id,
                            titre: demande.titre,
                          })
                        }
                        className="flex-1 py-2 px-3 bg-[#064e3b] text-white font-bold text-xs rounded-xl hover:bg-emerald-800 cursor-pointer"
                      >
                        Accepter
                      </button>
                    </div>
                  )}
                  {demande.statut === 'acceptee' && (
                    <div className="mt-3 flex items-center justify-between gap-2 flex-wrap pt-1">
                      <div className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Prévue le {demande.datePrevue || "Aujourd'hui"} à {demande.heurePrevue || '14h00'}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onStartIntervention(demande.id)}
                        className="py-1.5 px-3 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
                      >
                        Démarrer intervention
                      </button>
                    </div>
                  )}
                  {demande.statut === 'en_cours' && (
                    <div className="flex items-center gap-2.5 mt-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          setReportingMission({
                            id: demande.id,
                            titre: demande.titre,
                            camion: demande.vehiculeAssigne || 'CAM-04',
                          })
                        }
                        className="flex-1 py-2 px-3 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Valider Fin de Mission</span>
                      </button>
                    </div>
                  )}
                  {demande.statut === 'terminee' && (
                    <div className="mt-3 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>
                        {demande.statutValidation === 'avec_difficulte'
                          ? `Validée avec Réserve (${demande.typeDifficulte || 'difficulté signalée'})`
                          : `Mission validée • ${demande.poidsEstimeKg || 2500} kg collectés ✓`}
                      </span>
                    </div>
                  )}
                  {demande.statut === 'reintervention' && (
                    <div className="mt-3 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-800 flex flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>Non validée • Difficulté : {demande.difficulteRencontree || demande.typeDifficulte || 'Obstacle terrain'}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onStartIntervention(demande.id)}
                        className="py-1 px-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] rounded-lg self-start cursor-pointer"
                      >
                        Reprogrammer passage
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* 7. Bottom Action Button: + Déclarer Nouvelle Intervention Hors-Circuit */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => setIsHorsCircuitModalOpen(true)}
          className="w-full bg-[#064e3b] hover:bg-emerald-800 active:scale-[0.99] text-white p-4 rounded-2xl flex items-center justify-center gap-2.5 font-bold text-sm sm:text-base shadow-md cursor-pointer transition-all"
        >
          <PlusCircle className="w-5 h-5 text-emerald-300 stroke-[2.2] shrink-0" />
          <span>+ Déclarer Nouvelle Intervention Hors-Circuit</span>
        </button>
      </div>

      {/* ============================================================ */}
      {/* MODAL 1: BORDEREAU DE COLLECTE & DÉCHARGE                    */}
      {/* ============================================================ */}
      {selectedBordereau && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-4 border border-slate-200 animate-scale-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-black text-slate-900">
                  Bordereau de Collecte &amp; Décharge
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBordereau(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 space-y-2 text-xs">
              <div className="flex justify-between font-mono font-bold text-slate-800 pb-1 border-b border-slate-200">
                <span>RÉF : {selectedBordereau.id}</span>
                <span className="text-emerald-700">HOMOLOGUÉ ONEC / VILLE</span>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-slate-600">
                <div>
                  <span className="font-semibold text-slate-800">Mission :</span> {selectedBordereau.titre}
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Date :</span> {selectedBordereau.date}
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Véhicule :</span> {selectedBordereau.camion}
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Équipe :</span> {selectedBordereau.equipe}
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Pesée brute :</span>{' '}
                  <span className="font-bold text-emerald-700">{selectedBordereau.poids}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-800">Lieu :</span> {selectedBordereau.lieu}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-2xl border border-emerald-200">
              <QrCode className="w-12 h-12 text-emerald-900 shrink-0" />
              <div className="text-[11px] text-emerald-900 leading-snug">
                <p className="font-black">Cachet Numérique de Traçabilité</p>
                <p className="text-emerald-700">
                  Bordereau signé par M. Baraka Justin (Superviseur terrain Briquette du Kivu) et validé par
                  la Mairie de Bukavu.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedBordereau(null)}
              className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs"
            >
              Fermer l'aperçu
            </button>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 2: VALIDER FIN D'INTERVENTION & RAPPORT               */}
      {/* ============================================================ */}
      {reportingMission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-4 border border-slate-200 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-black text-slate-900">
                  Valider Fin de Mission terrain
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReportingMission(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-200 text-xs text-emerald-900">
              <p className="font-black">{reportingMission.titre}</p>
              <p className="text-emerald-700">Véhicule assigné : {reportingMission.camion}</p>
            </div>

            {/* Statut de validation de la mission */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-900 block">
                Statut de validation de la mission terrain
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setStatutValidationReport('succes')}
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    statutValidationReport === 'succes'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/20 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-black">Validée</span>
                    <CheckCircle2
                      className={`w-4 h-4 ${
                        statutValidationReport === 'succes' ? 'text-emerald-600' : 'text-slate-400'
                      }`}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 leading-tight">100% évacué</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStatutValidationReport('avec_difficulte')}
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    statutValidationReport === 'avec_difficulte'
                      ? 'bg-amber-50 border-amber-500 text-amber-950 ring-2 ring-amber-500/20 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-black">Avec réserve</span>
                    <AlertTriangle
                      className={`w-4 h-4 ${
                        statutValidationReport === 'avec_difficulte'
                          ? 'text-amber-600'
                          : 'text-slate-400'
                      }`}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 leading-tight">Difficulté gérée</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStatutValidationReport('bloquee')}
                  className={`p-2.5 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    statutValidationReport === 'bloquee'
                      ? 'bg-rose-50 border-rose-500 text-rose-950 ring-2 ring-rose-500/20 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-black">Non Validée</span>
                    <XCircle
                      className={`w-4 h-4 ${
                        statutValidationReport === 'bloquee' ? 'text-rose-600' : 'text-slate-400'
                      }`}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 leading-tight">Mission bloquée</span>
                </button>
              </div>
            </div>

            {/* Difficulté rencontrée : liste déroulante et précisions */}
            {statutValidationReport !== 'succes' && (
              <div className="p-3 bg-amber-50/80 rounded-2xl border border-amber-200 space-y-2.5 animate-fade-in">
                <div>
                  <label className="text-xs font-bold text-amber-950 block mb-1">
                    Motif de la difficulté (Liste déroulante) *
                  </label>
                  <select
                    value={motifDifficulteReport}
                    onChange={(e) => setMotifDifficulteReport(e.target.value as TypeDifficulte)}
                    className="w-full p-2.5 border border-amber-300 rounded-xl bg-white font-bold text-xs text-slate-900"
                  >
                    <option value="acces_impossible">🚧 Accès impossible / Voie bloquée / Ravin / Boue</option>
                    <option value="menage_absent">🚪 Ménage ou responsable absent / Portail verrouillé</option>
                    <option value="refus_collecte">🛑 Refus de collecte par riverains / Conflit</option>
                    <option value="danger">⚠️ Danger sécuritaire / Zone instable / Éboulement</option>
                    <option value="panne_materiel">🔧 Panne mécanique camion / Rupture matériel</option>
                    <option value="dechets_dangereux">☣️ Déchets toxiques ou hospitaliers non autorisés</option>
                    <option value="quantite_inhabituelle">📦 Volume excessif / Camion plein saturé</option>
                    <option value="intemperies">🌧️ Intempéries torrentielles / Inondations</option>
                    <option value="autre">📝 Autre difficulté opérationnelle</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-amber-950 block mb-1">
                    Précision sur la difficulté pour la Mairie
                  </label>
                  <textarea
                    rows={2}
                    value={precisionDifficulteReport}
                    onChange={(e) => setPrecisionDifficulteReport(e.target.value)}
                    placeholder="Ex : Éboulement de terrain bloquant la route vers le dépôt, pelleteuse requise..."
                    className="w-full px-3 py-2 text-xs border border-amber-300 rounded-xl bg-white text-slate-900"
                  />
                </div>

                <label className="flex items-center gap-2 cursor-pointer pt-0.5">
                  <input
                    type="checkbox"
                    checked={creerAlerteMairie}
                    onChange={(e) => setCreerAlerteMairie(e.target.checked)}
                    className="w-4 h-4 text-amber-700 rounded border-amber-300 focus:ring-amber-500"
                  />
                  <span className="text-[11px] font-bold text-amber-900">
                    Transmettre un signalement d'arbitrage immédiat à la Mairie
                  </span>
                </label>
              </div>
            )}

            {/* Photos Avant / Après */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                Preuves photographiques obligatoires (Avant / Après)
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-xl overflow-hidden border border-slate-200 relative group">
                  <img
                    src={photoAvant}
                    alt="Avant"
                    className="w-full h-24 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-1 left-1 bg-black/70 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                    Avant intervention
                  </span>
                </div>
                <div className="rounded-xl overflow-hidden border border-slate-200 relative group">
                  <img
                    src={photoApres}
                    alt="Après"
                    className="w-full h-24 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute bottom-1 left-1 bg-emerald-800/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                    Après évacuation ✓
                  </span>
                </div>
              </div>
            </div>

            {/* Poids mesuré */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                Poids estimé / mesuré en pont-bascule (kg)
              </label>
              <input
                type="number"
                value={poidsKg}
                onChange={(e) => setPoidsKg(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl font-bold text-slate-900"
              />
            </div>

            {/* Commentaire de réalisation */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                Compte-rendu de clôture pour la Mairie
              </label>
              <textarea
                rows={2}
                value={commentaireRapport}
                onChange={(e) => setCommentaireRapport(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl text-slate-900"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReportingMission(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleConfirmReport}
                className={`flex-1 py-2.5 text-white font-bold rounded-xl text-xs shadow-xs cursor-pointer transition-all ${
                  statutValidationReport === 'bloquee'
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : statutValidationReport === 'avec_difficulte'
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-emerald-700 hover:bg-emerald-800'
                }`}
              >
                {statutValidationReport === 'bloquee'
                  ? 'Notifier Non-Validation (Bloquée)'
                  : statutValidationReport === 'avec_difficulte'
                  ? 'Valider avec Réserve'
                  : 'Confirmer & Transmettre'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 3: CONSULTER ORDRE DE MISSION (O.M.)                   */}
      {/* ============================================================ */}
      {selectedOM && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-4 border border-slate-200 animate-scale-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-slate-800" />
                <h3 className="text-base font-black text-slate-900">
                  Ordre de Mission Officiel (O.M.)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOM(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between font-mono font-bold text-slate-800 border-b border-slate-200 pb-1.5">
                <span>RÉF : {selectedOM.id}</span>
                <span className="text-indigo-700">MANDAT MAIRIE</span>
              </div>
              <p className="font-bold text-slate-900 text-sm">{selectedOM.titre}</p>
              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">Émetteur :</span> {selectedOM.mandat}
              </p>
              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">Fenêtre horaire :</span> {selectedOM.date}
              </p>
              <p className="text-slate-600">
                <span className="font-semibold text-slate-800">Volume ciblé :</span> {selectedOM.bacs}
              </p>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 leading-relaxed mt-2">
                <p className="font-bold text-slate-800 mb-0.5">Directives de salubrité :</p>
                {selectedOM.instructions}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedOM(null)}
              className="w-full py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 4: ASSIGNER ÉQUIPE & VÉHICULE                          */}
      {/* ============================================================ */}
      {assigningMission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl space-y-4 border border-slate-200 animate-scale-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-slate-800" />
                <h3 className="text-base font-black text-slate-900">Affecter Équipe &amp; Véhicule</h3>
              </div>
              <button
                type="button"
                onClick={() => setAssigningMission(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 font-medium">{assigningMission.titre}</p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Véhicule mobilisé</label>
                <select
                  value={assignedCamion}
                  onChange={(e) => setAssignedCamion(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-900"
                >
                  <option value="CAM-02 (Benne 8T)">CAM-02 (Benne 8T • Marchés &amp; Collecte)</option>
                  <option value="CAM-04 (Polybenne)">CAM-04 (Polybenne • Bacs lourds)</option>
                  <option value="Benne #05 (8T)">Benne #05 (8T • Déchets mixtes)</option>
                  <option value="Tricycle #01 (1T)">Tricycle #01 (1T • Rues étroites)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Équipe de ramassage</label>
                <select
                  value={assignedEquipe}
                  onChange={(e) => setAssignedEquipe(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-900"
                >
                  <option value="Équipe B (Kashosi &amp; Bahati)">Équipe B (Kashosi &amp; Bahati)</option>
                  <option value="Équipe A (Justin &amp; David)">Équipe A (Justin &amp; David)</option>
                  <option value="Équipe C (Intervention Spéciale)">Équipe C (Intervention Spéciale)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAssigningMission(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleConfirmAssignment}
                className="flex-1 py-2.5 bg-slate-900 hover:bg-black text-white font-bold rounded-xl text-xs"
              >
                Valider l'affectation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 5: REFUSER MISSION (MOTIF OBLIGATOIRE)                 */}
      {/* ============================================================ */}
      {refusingMission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl space-y-4 border border-slate-200 animate-scale-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                <h3 className="text-base font-black text-slate-900">Motif de refus obligatoire</h3>
              </div>
              <button
                type="button"
                onClick={() => setRefusingMission(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600">{refusingMission.titre}</p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Motif réglementaire</label>
                <select
                  value={motifRefus}
                  onChange={(e) => setMotifRefus(e.target.value as MotifRefus)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-900"
                >
                  <option value="vehicule_indisponible">Véhicule indisponible / En maintenance</option>
                  <option value="equipe_indisponible">Équipe indisponible / En rotation saturée</option>
                  <option value="zone_inaccessible">Zone inaccessible (Boue / Éboulement)</option>
                  <option value="probleme_technique">Problème technique / Panne pont-bascule</option>
                  <option value="autre">Autre motif opérationnel justifié</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Justification pour la Mairie</label>
                <textarea
                  rows={2}
                  value={justificationRefus}
                  onChange={(e) => setJustificationRefus(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-slate-900"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRefusingMission(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleConfirmRefusal}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs shadow-xs"
              >
                Confirmer le refus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 6: ACCEPTER MISSION                                    */}
      {/* ============================================================ */}
      {acceptingMission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl space-y-4 border border-slate-200 animate-scale-in">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-black text-slate-900">Programmer l'intervention</h3>
              </div>
              <button
                type="button"
                onClick={() => setAcceptingMission(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 font-semibold">{acceptingMission.titre}</p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Date d'intervention prévue *</label>
                <div className="grid grid-cols-3 gap-1.5 mb-1.5">
                  <button
                    type="button"
                    onClick={() => setAcceptDate("Aujourd'hui (16 sept. 2026)")}
                    className={`py-1.5 px-2 text-[11px] font-bold rounded-lg border text-center transition-all cursor-pointer ${
                      acceptDate.includes("Aujourd'hui")
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-800 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Aujourd'hui
                  </button>
                  <button
                    type="button"
                    onClick={() => setAcceptDate("Demain (17 sept. 2026)")}
                    className={`py-1.5 px-2 text-[11px] font-bold rounded-lg border text-center transition-all cursor-pointer ${
                      acceptDate.includes("Demain")
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-800 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Demain
                  </button>
                  <button
                    type="button"
                    onClick={() => setAcceptDate("Vendredi (18 sept. 2026)")}
                    className={`py-1.5 px-2 text-[11px] font-bold rounded-lg border text-center transition-all cursor-pointer ${
                      acceptDate.includes("Vendredi")
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-800 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Vendredi
                  </button>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={acceptDate}
                    onChange={(e) => setAcceptDate(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl font-bold text-slate-900 pr-9"
                    placeholder="Ex : 17/09/2026 ou Aujourd'hui"
                  />
                  <Calendar className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Heure de passage estimée</label>
                <input
                  type="text"
                  value={acceptHeure}
                  onChange={(e) => setAcceptHeure(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl font-bold text-slate-900"
                  placeholder="Ex : 11h00"
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Véhicule</label>
                <select
                  value={acceptVehicule}
                  onChange={(e) => setAcceptVehicule(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-900"
                >
                  <option value="Benne #05 (8T)">Benne #05 (8T • Évacuation rapide)</option>
                  <option value="CAM-02 (Polybenne)">CAM-02 (Polybenne 12T)</option>
                  <option value="CAM-04">CAM-04 (Bacs municipaux)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Équipe</label>
                <select
                  value={acceptEquipe}
                  onChange={(e) => setAcceptEquipe(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-900"
                >
                  <option value="Équipe A (Justin &amp; David)">Équipe A (Justin &amp; David)</option>
                  <option value="Équipe B (Kashosi &amp; Bahati)">Équipe B (Kashosi &amp; Bahati)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setAcceptingMission(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleConfirmAcceptance}
                className="flex-1 py-2.5 bg-[#064e3b] hover:bg-emerald-800 text-white font-bold rounded-xl text-xs shadow-xs"
              >
                Confirmer l'acceptation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 7: DÉCLARER NOUVELLE INTERVENTION HORS-CIRCUIT         */}
      {/* ============================================================ */}
      {isHorsCircuitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs">
          <form
            onSubmit={handleConfirmHorsCircuit}
            className="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl space-y-4 border border-slate-200 animate-scale-in"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-emerald-800" />
                <h3 className="text-base font-black text-slate-900">
                  Nouvelle Intervention Hors-Circuit
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsHorsCircuitModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Déclarez un ramassage non programmé découvert sur le terrain pour traçabilité et
              pesée officielle.
            </p>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Désignation de l'intervention</label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Dépôt sauvage découvert Marché Beach Muhanzi"
                  value={hcTitre}
                  onChange={(e) => setHcTitre(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Localisation précise</label>
                <input
                  type="text"
                  required
                  placeholder="Ex : Avenue de la Paix, Kadutu"
                  value={hcLieu}
                  onChange={(e) => setHcLieu(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Tonnage estimé (kg)</label>
                <input
                  type="number"
                  value={hcPoids}
                  onChange={(e) => setHcPoids(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-slate-900 font-medium"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsHorsCircuitModalOpen(false)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 bg-[#064e3b] hover:bg-emerald-800 text-white font-bold rounded-xl text-xs shadow-xs cursor-pointer"
              >
                Enregistrer sur place
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 8: CRÉER UNE NOUVELLE MISSION D'INTERVENTION           */}
      {/* ============================================================ */}
      {isCreateMissionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-4 border border-slate-200 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-black text-slate-900">
                  Créer une Nouvelle Mission
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateMissionModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateMissionSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-800 block mb-1">Titre de la mission *</label>
                <input
                  type="text"
                  required
                  value={newMissionTitre}
                  onChange={(e) => setNewMissionTitre(e.target.value)}
                  placeholder="Ex : Évacuation Dépôt Sauvage - Place de l'Indépendance"
                  className="w-full p-2.5 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Type d'intervention</label>
                  <select
                    value={newMissionType}
                    onChange={(e) => setNewMissionType(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-900"
                  >
                    <option value="depot_sauvage">Dépôt sauvage urgent</option>
                    <option value="collecte_speciale">Collecte spécifique</option>
                    <option value="curage">Curage caniveau / Axe</option>
                    <option value="point_propre">Vidange bacs municipaux</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-800 block mb-1">Priorité</label>
                  <select
                    value={newMissionPriorite}
                    onChange={(e) => setNewMissionPriorite(e.target.value as any)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-bold text-slate-900"
                  >
                    <option value="urgent">🔴 Urgence Immédiate</option>
                    <option value="prioritaire">🟡 Prioritaire</option>
                    <option value="normal">🟢 Normale</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Localisation précise / Axe *</label>
                <input
                  type="text"
                  required
                  value={newMissionLieu}
                  onChange={(e) => setNewMissionLieu(e.target.value)}
                  placeholder="Ex : Place de l'Indépendance, Marché Central, Kadutu"
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-slate-900 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Date d'intervention</label>
                  <input
                    type="text"
                    value={newMissionDate}
                    onChange={(e) => setNewMissionDate(e.target.value)}
                    placeholder="Aujourd'hui / 17-09-2026"
                    className="w-full p-2.5 border border-slate-300 rounded-xl font-bold text-slate-900"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-800 block mb-1">Heure prévue</label>
                  <input
                    type="text"
                    value={newMissionHeure}
                    onChange={(e) => setNewMissionHeure(e.target.value)}
                    placeholder="14h30"
                    className="w-full p-2.5 border border-slate-300 rounded-xl font-bold text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">Véhicule assigné</label>
                  <select
                    value={newMissionCamion}
                    onChange={(e) => setNewMissionCamion(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-900"
                  >
                    <option value="Benne #05 (8T)">Benne #05 (8T)</option>
                    <option value="CAM-02 (Polybenne 12T)">CAM-02 (Polybenne 12T)</option>
                    <option value="CAM-04 (Bacs municipaux)">CAM-04 (Bacs)</option>
                    <option value="Tricycle #01 (1T)">Tricycle #01 (1T)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-800 block mb-1">Équipe assignée</label>
                  <select
                    value={newMissionEquipe}
                    onChange={(e) => setNewMissionEquipe(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl bg-white font-medium text-slate-900"
                  >
                    <option value="Équipe A (Justin & David)">Équipe A (Justin &amp; David)</option>
                    <option value="Équipe B (Kashosi & Bahati)">Équipe B (Kashosi &amp; Bahati)</option>
                    <option value="Équipe Spéciale Intervention">Équipe Spéciale</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Tonnage estimé (kg)</label>
                <input
                  type="number"
                  value={newMissionPoids}
                  onChange={(e) => setNewMissionPoids(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-slate-900 font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-800 block mb-1">Instructions / Consignes terrain</label>
                <textarea
                  rows={2}
                  value={newMissionInstructions}
                  onChange={(e) => setNewMissionInstructions(e.target.value)}
                  placeholder="Instructions spécifiques pour les opérateurs..."
                  className="w-full p-2.5 border border-slate-300 rounded-xl text-slate-900 font-medium"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateMissionModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#064e3b] hover:bg-emerald-800 text-white font-bold rounded-xl text-xs shadow-xs cursor-pointer"
                >
                  Créer et Programmer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
