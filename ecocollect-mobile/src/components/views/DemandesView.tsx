import React, { useState } from 'react';
import {
  Inbox,
  AlertTriangle,
  Clock,
  CheckCircle2,
  XCircle,
  MapPin,
  Calendar,
  Filter,
  Users,
  Truck,
  Eye,
  Send,
  MessageSquare,
  Building2,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';
import { DemandeMairie, PrioriteDemande, MotifRefus } from '../../types';

interface DemandesViewProps {
  demandes: DemandeMairie[];
  onAccepterDemande: (
    id: string,
    datePrevue: string,
    heurePrevue: string,
    equipe: string,
    vehicule: string,
    note?: string
  ) => void;
  onRefuserDemande: (
    id: string,
    motif: MotifRefus,
    justification: string
  ) => void;
  onOpenDemandeDetail?: (demande: DemandeMairie) => void;
}

export function DemandesView({
  demandes,
  onAccepterDemande,
  onRefuserDemande,
}: DemandesViewProps) {
  const [filterPriorite, setFilterPriorite] = useState<string>('tous');
  const [selectedDemande, setSelectedDemande] = useState<DemandeMairie | null>(null);

  // Modals for Acceptance & Refusal
  const [isAcceptModalOpen, setIsAcceptModalOpen] = useState(false);
  const [isRefuseModalOpen, setIsRefuseModalOpen] = useState(false);

  // Acceptance form state
  const [datePrevue, setDatePrevue] = useState("Aujourd'hui (11 sept.)");
  const [heurePrevue, setHeurePrevue] = useState('14h00');
  const [equipeAssignee, setEquipeAssignee] = useState('Équipe 02');
  const [vehiculeAssigne, setVehiculeAssigne] = useState('Camion #04 (Benne 5t)');
  const [noteAcceptation, setNoteAcceptation] = useState('Nous acceptons cette intervention.');

  // Refusal form state
  const [motifRefus, setMotifRefus] = useState<MotifRefus>('vehicule_indisponible');
  const [justificationRefus, setJustificationRefus] = useState(
    'Notre camion est actuellement en panne. Nous pouvons intervenir dès demain matin.'
  );

  // Filter list
  const filteredDemandes = demandes.filter((d) => {
    if (filterPriorite === 'en_attente') return d.statut === 'en_attente';
    if (filterPriorite === 'urgent') return d.priorite === 'urgent';
    if (filterPriorite === 'prioritaire') return d.priorite === 'prioritaire';
    if (filterPriorite === 'normal') return d.priorite === 'normal';
    if (filterPriorite === 'traitees') return d.statut !== 'en_attente';
    return true;
  });

  const countEnAttente = demandes.filter((d) => d.statut === 'en_attente').length;
  const countUrgent = demandes.filter(
    (d) => d.statut === 'en_attente' && d.priorite === 'urgent'
  ).length;

  const handleOpenAccept = (demande: DemandeMairie) => {
    setSelectedDemande(demande);
    // Pré-remplir intelligemment
    if (demande.echeance.includes("Aujourd'hui")) {
      setDatePrevue("Aujourd'hui");
      setHeurePrevue('14h00');
    } else if (demande.echeance.includes('Demain')) {
      setDatePrevue('Demain matin');
      setHeurePrevue('08h30');
    } else {
      setDatePrevue('15 septembre');
      setHeurePrevue('10h00');
    }
    setIsAcceptModalOpen(true);
  };

  const handleOpenRefuse = (demande: DemandeMairie) => {
    setSelectedDemande(demande);
    setIsRefuseModalOpen(true);
  };

  const handleConfirmAccept = () => {
    if (!selectedDemande) return;
    onAccepterDemande(
      selectedDemande.id,
      datePrevue,
      heurePrevue,
      equipeAssignee,
      vehiculeAssigne,
      noteAcceptation
    );
    setIsAcceptModalOpen(false);
    setSelectedDemande(null);
  };

  const handleConfirmRefuse = () => {
    if (!selectedDemande) return;
    if (!justificationRefus.trim()) {
      alert('La justification de refus est obligatoire pour informer la Mairie.');
      return;
    }
    onRefuserDemande(selectedDemande.id, motifRefus, justificationRefus);
    setIsRefuseModalOpen(false);
    setSelectedDemande(null);
  };

  return (
    <div className="space-y-4 pb-12">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Inbox className="w-5 h-5 text-emerald-600" />
            Demandes reçues
          </h1>
          <p className="text-xs text-slate-500">
            Directives et plaintes transmises par la Mairie & NOVA
          </p>
        </div>
        {countEnAttente > 0 && (
          <span className="px-2.5 py-1 text-xs font-bold bg-amber-100 text-amber-900 rounded-full border border-amber-200">
            {countEnAttente} à traiter
          </span>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-none">
        <button
          onClick={() => setFilterPriorite('tous')}
          className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-colors shrink-0 ${
            filterPriorite === 'tous'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          Toutes ({demandes.length})
        </button>
        <button
          onClick={() => setFilterPriorite('en_attente')}
          className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-colors shrink-0 flex items-center gap-1.5 ${
            filterPriorite === 'en_attente'
              ? 'bg-emerald-700 text-white'
              : 'bg-white text-emerald-800 border border-emerald-200 hover:bg-emerald-50'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
          À traiter ({countEnAttente})
        </button>
        <button
          onClick={() => setFilterPriorite('urgent')}
          className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-colors shrink-0 flex items-center gap-1.5 ${
            filterPriorite === 'urgent'
              ? 'bg-red-600 text-white'
              : 'bg-white text-red-700 border border-red-200 hover:bg-red-50'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-red-600"></span>
          🔴 Urgent ({countUrgent})
        </button>
        <button
          onClick={() => setFilterPriorite('prioritaire')}
          className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-colors shrink-0 ${
            filterPriorite === 'prioritaire'
              ? 'bg-orange-600 text-white'
              : 'bg-white text-orange-700 border border-orange-200 hover:bg-orange-50'
          }`}
        >
          🟠 Prioritaire
        </button>
        <button
          onClick={() => setFilterPriorite('normal')}
          className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-colors shrink-0 ${
            filterPriorite === 'normal'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-blue-700 border border-blue-200 hover:bg-blue-50'
          }`}
        >
          🔵 Normal
        </button>
      </div>

      {/* List of demands */}
      <div className="space-y-3">
        {filteredDemandes.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-2">
            <Inbox className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-semibold text-slate-700">Aucune demande dans cette vue</p>
            <p className="text-xs text-slate-400">Toutes les demandes de cette catégorie sont traitées.</p>
          </div>
        ) : (
          filteredDemandes.map((demande) => {
            const isUrgent = demande.priorite === 'urgent';
            const isPrioritaire = demande.priorite === 'prioritaire';
            const isEnAttente = demande.statut === 'en_attente';
            const isAcceptee = demande.statut === 'acceptee';
            const isRefusee = demande.statut === 'refusee';
            const isEnCours = demande.statut === 'en_cours';
            const isTerminee = demande.statut === 'terminee' || demande.statut === 'validee_mairie';

            return (
              <div
                key={demande.id}
                className={`bg-white rounded-2xl border transition-all shadow-xs overflow-hidden ${
                  isUrgent
                    ? 'border-red-300 ring-1 ring-red-100'
                    : isPrioritaire
                    ? 'border-orange-200'
                    : 'border-slate-200'
                }`}
              >
                {/* Top header bar of card */}
                <div
                  className={`px-3.5 py-2 text-xs flex items-center justify-between border-b ${
                    isUrgent
                      ? 'bg-red-50 text-red-900 border-red-100'
                      : isPrioritaire
                      ? 'bg-orange-50 text-orange-900 border-orange-100'
                      : 'bg-slate-50 text-slate-700 border-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black">{demande.id}</span>
                    <span className="font-bold flex items-center gap-1">
                      {isUrgent && '🔴 Urgent'}
                      {isPrioritaire && '🟠 Prioritaire'}
                      {demande.priorite === 'normal' && '🔵 Normal'}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>Échéance : <strong>{demande.echeance}</strong></span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-3.5 space-y-2.5">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                      {demande.titre}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>Envoyé par : <strong>{demande.emetteur}</strong></span>
                    </p>
                  </div>

                  <div className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">
                    « {demande.descriptionCitoyen} »
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                    <div className="flex items-center gap-1 text-slate-700 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{demande.localisation}</span>
                    </div>
                  </div>

                  {/* Citizen photo thumbnail if available */}
                  {demande.photoCitoyen && (
                    <div className="flex items-center gap-2 pt-1">
                      <img
                        src={demande.photoCitoyen}
                        alt="Preuve citoyen"
                        className="w-16 h-12 rounded-lg object-cover border border-slate-200 shadow-xs"
                      />
                      <div className="text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-700 block">Photo du citoyen</span>
                        Transmise par le canal citoyen NOVA
                      </div>
                    </div>
                  )}

                  {/* Operational status badges if already responded */}
                  {isAcceptee && (
                    <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-emerald-900">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Mission acceptée par l'entreprise</span>
                      </div>
                      <p className="text-emerald-800 text-[11px]">
                        Passage prévu le <strong>{demande.datePrevue}</strong> à <strong>{demande.heurePrevue}</strong> • Assigné à <strong>{demande.equipeAssignee}</strong>
                      </p>
                    </div>
                  )}

                  {isRefusee && (
                    <div className="bg-red-50 border border-red-200 p-2.5 rounded-xl text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-red-900">
                        <XCircle className="w-4 h-4 text-red-600" />
                        <span>Mission refusée — Mairie notifiée</span>
                      </div>
                      <p className="text-red-800 text-[11px]">
                        Motif : <strong>{demande.motifRefus?.replace('_', ' ')}</strong>
                      </p>
                      <p className="text-red-700 text-[11px] italic">
                        « {demande.justificationRefus} »
                      </p>
                    </div>
                  )}

                  {isEnCours && (
                    <div className="bg-purple-50 border border-purple-200 p-2.5 rounded-xl text-xs flex items-center justify-between">
                      <span className="font-bold text-purple-900 flex items-center gap-1.5">
                        <Truck className="w-4 h-4 text-purple-600 animate-pulse" />
                        Intervention en cours sur le terrain
                      </span>
                      <span className="text-[11px] text-purple-700 font-mono">
                        GPS : Confirmé
                      </span>
                    </div>
                  )}

                  {isTerminee && (
                    <div className="bg-blue-50 border border-blue-200 p-2.5 rounded-xl text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-blue-900 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                          Rapport transmis à la Mairie
                        </span>
                        {demande.statut === 'validee_mairie' ? (
                          <span className="px-2 py-0.5 rounded-md font-bold text-[10px] bg-emerald-600 text-white">
                            Validée par Mairie ✅
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-md font-bold text-[10px] bg-blue-200 text-blue-800">
                            En attente validation
                          </span>
                        )}
                      </div>
                      {demande.commentaireRapport && (
                        <p className="text-blue-800 text-[11px] italic">
                          « {demande.commentaireRapport} »
                        </p>
                      )}
                    </div>
                  )}

                  {/* Actions buttons for En Attente */}
                  {isEnAttente && (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => handleOpenAccept(demande)}
                        className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white rounded-xl text-xs font-bold shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Accepter la mission</span>
                      </button>

                      <button
                        onClick={() => handleOpenRefuse(demande)}
                        className="py-2.5 px-3 bg-slate-100 hover:bg-red-50 hover:text-red-700 text-slate-700 active:scale-[0.98] rounded-xl text-xs font-bold border border-slate-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <XCircle className="w-4 h-4 text-red-500" />
                        <span>Refuser</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* MODAL 1: ACCEPTER LA MISSION */}
      {isAcceptModalOpen && selectedDemande && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 bg-emerald-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-200" />
                <h3 className="font-bold text-sm">Accepter la mission Mairie</h3>
              </div>
              <button
                onClick={() => setIsAcceptModalOpen(false)}
                className="text-emerald-100 hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-3.5 max-h-[80vh] overflow-y-auto">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div className="text-xs font-mono font-bold text-emerald-800">
                  {selectedDemande.id} • {selectedDemande.priorite.toUpperCase()}
                </div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  {selectedDemande.titre}
                </div>
                <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {selectedDemande.localisation}
                </div>
              </div>

              {/* Formulaire de programmation */}
              <div className="space-y-3 text-xs">
                <label className="block">
                  <span className="font-bold text-slate-700 block mb-1">
                    Date prévue de passage :
                  </span>
                  <input
                    type="text"
                    value={datePrevue}
                    onChange={(e) => setDatePrevue(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 font-medium"
                    placeholder="Ex: 11 septembre, Aujourd'hui, Demain..."
                  />
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className="block">
                    <span className="font-bold text-slate-700 block mb-1">
                      Heure prévue :
                    </span>
                    <input
                      type="text"
                      value={heurePrevue}
                      onChange={(e) => setHeurePrevue(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 font-medium"
                      placeholder="Ex: 14h00"
                    />
                  </label>

                  <label className="block">
                    <span className="font-bold text-slate-700 block mb-1">
                      Équipe assignée :
                    </span>
                    <select
                      value={equipeAssignee}
                      onChange={(e) => setEquipeAssignee(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 font-medium bg-white"
                    >
                      <option value="Équipe 01">Équipe 01 (Collecte Urbaine)</option>
                      <option value="Équipe 02">Équipe 02 (Intervention Rapide)</option>
                      <option value="Équipe 03">Équipe 03 (Enclavée & Tri)</option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="font-bold text-slate-700 block mb-1">
                    Véhicule affecté :
                  </span>
                  <select
                    value={vehiculeAssigne}
                    onChange={(e) => setVehiculeAssigne(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 font-medium bg-white"
                  >
                    <option value="Camion #04 (Benne 5t)">Camion #04 (Benne 5t)</option>
                    <option value="Camion #02 (Benne 7t)">Camion #02 (Benne 7t)</option>
                    <option value="Tricycle #01 & Benne #05">Tricycle #01 & Benne #05</option>
                  </select>
                </label>

                <label className="block">
                  <span className="font-bold text-slate-700 block mb-1">
                    Message de confirmation à la Mairie :
                  </span>
                  <textarea
                    rows={2}
                    value={noteAcceptation}
                    onChange={(e) => setNoteAcceptation(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 font-medium"
                    placeholder="Précisions pour la régulation Mairie/NOVA..."
                  />
                </label>

                <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200 text-[11px] text-emerald-900 flex items-start gap-2">
                  <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    La Mairie verra immédiatement : <strong>« 🟢 Mission acceptée — Intervention prévue le {datePrevue} à {heurePrevue} »</strong> et cette mission sera ajoutée à votre Ordre du jour.
                  </span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsAcceptModalOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 cursor-pointer transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleConfirmAccept}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Confirmer & Notifier la Mairie</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: REFUSER LA MISSION AVEC MOTIF OBLIGATOIRE */}
      {isRefuseModalOpen && selectedDemande && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 bg-red-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-200" />
                <h3 className="font-bold text-sm">Refuser la mission Mairie</h3>
              </div>
              <button
                onClick={() => setIsRefuseModalOpen(false)}
                className="text-red-100 hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-3.5 max-h-[80vh] overflow-y-auto">
              <div className="bg-red-50 p-3 rounded-xl border border-red-200 text-xs">
                <span className="font-bold text-red-900 block mb-1">
                  ⚠️ Le refus doit obligatoirement être motivé auprès de la Mairie
                </span>
                <span className="text-red-700">
                  La mairie sera immédiatement notifiée avec votre justification pour réaffecter la mission.
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-bold text-slate-700 block mb-1.5">
                    Motif obligatoire du refus :
                  </span>
                  <div className="space-y-1.5">
                    {[
                      { key: 'vehicule_indisponible', label: 'Véhicule indisponible (panne, révision)' },
                      { key: 'equipe_indisponible', label: 'Équipe indisponible (effectif insuffisant)' },
                      { key: 'zone_inaccessible', label: 'Zone inaccessible (travaux, éboulement, insécurité)' },
                      { key: 'probleme_technique', label: 'Problème technique (station de décharge saturée)' },
                      { key: 'autre', label: 'Autre motif opérationnel' },
                    ].map((opt) => (
                      <label
                        key={opt.key}
                        className={`flex items-center gap-2 p-2.5 rounded-xl border cursor-pointer transition-colors ${
                          motifRefus === opt.key
                            ? 'bg-red-50 border-red-300 text-red-950 font-bold'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="motifRefus"
                          checked={motifRefus === opt.key}
                          onChange={() => setMotifRefus(opt.key as MotifRefus)}
                          className="text-red-600 focus:ring-red-500"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="font-bold text-slate-700 block mb-1">
                    Justification détaillée transmise à la Mairie :
                  </span>
                  <textarea
                    rows={3}
                    value={justificationRefus}
                    onChange={(e) => setJustificationRefus(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 focus:outline-none text-slate-900 font-medium"
                    placeholder="Ex: Notre camion est actuellement en panne. Nous pouvons intervenir dès demain matin à 08h00..."
                  />
                </label>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsRefuseModalOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 cursor-pointer transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleConfirmRefuse}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Transmettre le refus à la Mairie</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
