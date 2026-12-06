import React, { useState } from 'react';
import {
  AlertTriangle,
  MapPin,
  Clock,
  Camera,
  Send,
  CheckCircle2,
  PhoneCall,
  Calendar,
  Building2,
  Plus,
  HelpCircle,
  FileText
} from 'lucide-react';
import { SignalementDifficulte, TypeDifficulte, DemandeMairie } from '../../types';

interface SignalementsViewProps {
  signalements: SignalementDifficulte[];
  onAddSignalement: (newSignalement: SignalementDifficulte) => void;
  missionsEnCours?: DemandeMairie[];
}

export function SignalementsView({
  signalements,
  onAddSignalement,
  missionsEnCours = [],
}: SignalementsViewProps) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Form State
  const [typeDifficulte, setTypeDifficulte] = useState<TypeDifficulte>('menage_absent');
  const [menageRef, setMenageRef] = useState('Ménage #458');
  const [heurePassage, setHeurePassage] = useState('10h15');
  const [localisation, setLocalisation] = useState('Avenue de la Paix, Kasali, Kadutu');
  const [description, setDescription] = useState(
    "Nous sommes passés à 10h15 mais personne n'était présent et le portail était fermé."
  );
  const [photoPreuve, setPhotoPreuve] = useState(
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80'
  );
  const [selectedMissionId, setSelectedMissionId] = useState<string>('');

  const difficultyTypes: Array<{
    key: TypeDifficulte;
    label: string;
    icon: string;
    desc: string;
  }> = [
    { key: 'menage_absent', label: 'Ménage absent', icon: '🏠', desc: 'Portail fermé, personne pour ouvrir' },
    { key: 'acces_impossible', label: 'Accès impossible', icon: '🚪', desc: 'Éboulement, boue, ruelle trop étroite' },
    { key: 'refus_collecte', label: 'Refus de collecte', icon: '🚫', desc: 'Opposition ou contestation du citoyen' },
    { key: 'adresse_incorrecte', label: 'Adresse incorrecte', icon: '📍', desc: 'Localisation introuvable ou erronée' },
    { key: 'quantite_inhabituelle', label: 'Quantité inhabituelle', icon: '🗑️', desc: 'Débordement massif nécessitant un camion lourd' },
    { key: 'probleme_paiement', label: 'Problème de paiement', icon: '💰', desc: 'Redevance municipale non régularisée' },
    { key: 'danger', label: 'Danger / Sécurité', icon: '⚠️', desc: 'Fil électrique tombé, agression, risque' },
    { key: 'autre', label: 'Autre motif', icon: '🔧', desc: 'Autre incident opérationnel à arbitrer' },
  ];

  const handleCreateSignalement = () => {
    if (!description.trim()) {
      alert('Veuillez renseigner une description du problème pour la Mairie.');
      return;
    }

    const typeItem = difficultyTypes.find((t) => t.key === typeDifficulte);

    const newSig: SignalementDifficulte = {
      id: `SIG-${Date.now().toString().slice(-4)}`,
      demandeId: selectedMissionId || undefined,
      menageRef: menageRef || undefined,
      type: typeDifficulte,
      typeLabel: typeItem?.label || 'Difficulté',
      heurePassage: heurePassage || '10h00',
      date: '11/09/2026',
      localisation: localisation,
      gps: '-2.5020, 28.8530',
      description: description,
      photoPreuve: photoPreuve,
      entreprise: 'ABC Collecte & Assainissement',
      equipe: 'Équipe 02',
      agentNom: 'Alain Murhula (Chef équipe)',
      statutMairie: 'en_attente',
    };

    onAddSignalement(newSig);
    setIsCreateModalOpen(false);
  };

  return (
    <div className="space-y-4 pb-12">
      {/* Top title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Signalements & Difficultés
          </h1>
          <p className="text-xs text-slate-500">
            Remontées des blocages terrain vers la Mairie / NOVA
          </p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="px-3 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-[0.98] transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Signaler</span>
        </button>
      </div>

      {/* Explanatory banner */}
      <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-2xl text-xs text-amber-950 space-y-1">
        <span className="font-bold flex items-center gap-1.5 text-amber-900">
          <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
          Boucle d'arbitrage Mairie ↔ Entreprise
        </span>
        <p className="text-amber-800 text-[11px] leading-relaxed">
          Lorsqu'un camion ou une équipe ne peut pas exécuter la collecte (ménage absent, accès bloqué...), le problème est immédiatement transmis à la Mairie qui décide de <strong>reprogrammer</strong>, <strong>contacter le citoyen</strong> ou <strong>clôturer</strong>.
        </p>
      </div>

      {/* List of difficulties signaled */}
      <div className="space-y-3">
        {signalements.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-xs text-slate-500">
            Aucune difficulté remontée. Cliquez sur "Signaler" pour déclarer un blocage terrain.
          </div>
        ) : (
          signalements.map((sig) => {
            const isEnAttente = sig.statutMairie === 'en_attente';
            const isReprogramme = sig.statutMairie === 'reprogrammee';
            const isCloture = sig.statutMairie === 'cloturee';
            const isContact = sig.statutMairie === 'menage_contacte';

            const typeMeta = difficultyTypes.find((t) => t.key === sig.type);

            return (
              <div
                key={sig.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3 overflow-hidden"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{typeMeta?.icon || '⚠️'}</span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-bold text-xs text-slate-700">{sig.id}</span>
                        <span className="font-bold text-xs text-slate-900">{sig.typeLabel}</span>
                      </div>
                      <p className="text-xs text-slate-500 font-semibold mt-0.5">
                        {sig.menageRef || sig.missionTitre || 'Point de passage'}
                      </p>
                    </div>
                  </div>

                  {/* Decision Badge */}
                  <span
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0 ${
                      isEnAttente
                        ? 'bg-amber-100 text-amber-900 border border-amber-200'
                        : isReprogramme
                        ? 'bg-blue-100 text-blue-900 border border-blue-200'
                        : isContact
                        ? 'bg-purple-100 text-purple-900 border border-purple-200'
                        : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                    }`}
                  >
                    {isEnAttente && '⏳ En attente Mairie'}
                    {isReprogramme && '📅 Reprogrammé par Mairie'}
                    {isContact && '📞 Ménage contacté'}
                    {isCloture && '✅ Clôturé'}
                  </span>
                </div>

                {/* Details line */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-1 text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Passage à <strong>{sig.heurePassage}</strong></span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-600 truncate">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{sig.localisation}</span>
                  </div>
                </div>

                {/* Agent comment */}
                <div className="text-xs text-slate-700 bg-amber-50/40 p-2.5 rounded-xl border border-amber-100/80 italic">
                  « {sig.description} »
                </div>

                {/* Photo Preuve if present */}
                {sig.photoPreuve && (
                  <div className="flex items-center gap-2 pt-1">
                    <img
                      src={sig.photoPreuve}
                      alt="Preuve difficulté"
                      className="w-16 h-12 rounded-lg object-cover border border-slate-200 shadow-xs"
                    />
                    <div className="text-[11px] text-slate-500">
                      <span className="font-semibold text-slate-700 block">Preuve photographique</span>
                      Transmise à la direction d'assainissement Mairie
                    </div>
                  </div>
                )}

                {/* Decision / Instruction from Mairie */}
                {sig.decisionCommentaire && (
                  <div className="bg-blue-50/70 p-2.5 rounded-xl border border-blue-200 text-xs text-blue-950 space-y-1">
                    <span className="font-bold flex items-center gap-1.5 text-blue-900 text-[11px]">
                      <Building2 className="w-3.5 h-3.5 text-blue-600" />
                      Décision & Arbitrage Mairie / NOVA :
                    </span>
                    <p className="text-[11px] italic text-blue-800">
                      « {sig.decisionCommentaire} »
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* MODAL CRÉATION DE SIGNALEMENT */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-4 bg-amber-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-200" />
                <h3 className="font-bold text-sm">Signaler une difficulté terrain</h3>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="text-amber-100 hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-4 space-y-3.5 max-h-[80vh] overflow-y-auto text-xs">
              <div>
                <span className="font-bold text-slate-700 block mb-1.5">
                  Type de difficulté rencontrée :
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {difficultyTypes.map((dt) => (
                    <button
                      key={dt.key}
                      type="button"
                      onClick={() => setTypeDifficulte(dt.key)}
                      className={`p-2 rounded-xl text-left border cursor-pointer transition-all flex items-start gap-2 ${
                        typeDifficulte === dt.key
                          ? 'bg-amber-50 border-amber-400 ring-1 ring-amber-300'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-lg shrink-0">{dt.icon}</span>
                      <div className="min-w-0">
                        <span className="font-bold text-slate-900 block leading-tight">
                          {dt.label}
                        </span>
                        <span className="text-[10px] text-slate-500 leading-none">
                          {dt.desc}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <label className="block">
                  <span className="font-bold text-slate-700 block mb-1">
                    Référence concernée :
                  </span>
                  <input
                    type="text"
                    value={menageRef}
                    onChange={(e) => setMenageRef(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 font-medium"
                    placeholder="Ex: Ménage #458, Point Bwindi..."
                  />
                </label>

                <label className="block">
                  <span className="font-bold text-slate-700 block mb-1">
                    Heure de passage :
                  </span>
                  <input
                    type="text"
                    value={heurePassage}
                    onChange={(e) => setHeurePassage(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 font-medium"
                    placeholder="Ex: 10h15"
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-bold text-slate-700 block mb-1">
                  Localisation / Quartier :
                </span>
                <input
                  type="text"
                  value={localisation}
                  onChange={(e) => setLocalisation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 font-medium"
                  placeholder="Ex: Avenue de la Paix, Kasali"
                />
              </label>

              <label className="block">
                <span className="font-bold text-slate-700 block mb-1">
                  Explication détaillée pour la Mairie :
                </span>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 font-medium"
                  placeholder="Ex: Nous sommes passés à 10h15 mais personne n'était présent..."
                />
              </label>

              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
                <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                  <Camera className="w-4 h-4 text-slate-500" />
                  Photo preuve jointe
                </span>
                <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                  GPS Confirmé
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2">
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 cursor-pointer transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleCreateSignalement}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ENVOYER À LA MAIRIE</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
