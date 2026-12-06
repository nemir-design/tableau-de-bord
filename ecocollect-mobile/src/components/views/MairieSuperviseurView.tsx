import React, { useState } from 'react';
import {
  Building2,
  Send,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  PhoneCall,
  Calendar,
  Clock,
  MapPin,
  Camera,
  ShieldCheck,
  Plus,
  RefreshCw,
  FileCheck,
  Users
} from 'lucide-react';
import {
  DemandeMairie,
  SignalementDifficulte,
  PrioriteDemande,
  TypeDemande
} from '../../types';

interface MairieSuperviseurViewProps {
  demandes: DemandeMairie[];
  signalements: SignalementDifficulte[];
  onAddDemandeMairie: (demande: DemandeMairie) => void;
  onValiderRapportMairie: (demandeId: string, commentaire: string) => void;
  onDemanderReinterventionMairie: (demandeId: string, motif: string) => void;
  onDeciderSignalementMairie: (
    signalementId: string,
    decision: 'reprogrammee' | 'cloturee' | 'menage_contacte',
    commentaire: string
  ) => void;
}

export function MairieSuperviseurView({
  demandes,
  signalements,
  onAddDemandeMairie,
  onValiderRapportMairie,
  onDemanderReinterventionMairie,
  onDeciderSignalementMairie,
}: MairieSuperviseurViewProps) {
  const [activeTab, setActiveTab] = useState<'rapports' | 'difficultes' | 'emettre' | 'suivi'>('rapports');

  // Form emission directive
  const [nouvelleTitre, setNouvelleTitre] = useState('Dépôt sauvage — Carrefour Major Vangu');
  const [nouvelleDesc, setNouvelleDesc] = useState('Plainte reçue d’habitants : amoncellement de sacs d’ordures bloquant le passage piéton.');
  const [nouvellePriorite, setNouvellePriorite] = useState<PrioriteDemande>('urgent');
  const [nouvelleType, setNouvelleType] = useState<TypeDemande>('depot_sauvage');
  const [nouvelleLocalisation, setNouvelleLocalisation] = useState('Avenue Patrice Lumumba, Ibanda');
  const [nouvelleEcheance, setNouvelleEcheance] = useState("Aujourd'hui (avant 17h00)");

  // Rapports reçus en attente de validation
  const rapportsRecus = demandes.filter(
    (d) => d.statut === 'terminee' || d.statut === 'validee_mairie'
  );

  // Difficultés remontées par l'entreprise
  const difficultesEnAttente = signalements.filter((s) => s.statutMairie === 'en_attente');

  const handleCreateDirective = () => {
    if (!nouvelleTitre.trim()) return;

    const newId = `#${Math.floor(2500 + Math.random() * 500)}`;
    const nouvelle: DemandeMairie = {
      id: newId,
      titre: nouvelleTitre,
      descriptionCitoyen: nouvelleDesc,
      type: nouvelleType,
      priorite: nouvellePriorite,
      localisation: nouvelleLocalisation,
      coordonneesGPS: '-2.5100, 28.8600',
      echeance: nouvelleEcheance,
      dateReception: "11/09/2026 • 11h30",
      emetteur: 'Direction de la Salubrité Publique — Mairie de Bukavu',
      photoCitoyen: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80',
      entrepriseAssignee: 'ABC Collecte & Assainissement',
      statut: 'en_attente',
    };

    onAddDemandeMairie(nouvelle);
    alert(`Directive ${newId} émise avec succès vers ABC Collecte !`);
    setActiveTab('suivi');
  };

  return (
    <div className="space-y-4 pb-12">
      {/* Mairie Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-4 rounded-2xl shadow-sm border border-blue-900/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-blue-600/30 border border-blue-400/40 rounded-xl text-blue-300">
              <Building2 className="w-5 h-5" />
            </span>
            <div>
              <span className="text-[11px] font-bold text-blue-300 uppercase tracking-wider block">
                Régulation & Salubrité Municipale
              </span>
              <h1 className="text-base font-bold text-white leading-tight">
                Portail Mairie / NOVA
              </h1>
            </div>
          </div>
          <span className="px-2.5 py-1 bg-white/10 text-slate-200 text-xs font-semibold rounded-lg">
            Ville de Bukavu
          </span>
        </div>
        <p className="text-xs text-slate-300 mt-2">
          Contrôle des prestataires délégataires, validation des preuves photographiques et arbitrage des blocages terrain.
        </p>
      </div>

      {/* Sub-nav tabs for Mairie */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs scrollbar-none">
        <button
          onClick={() => setActiveTab('rapports')}
          className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-colors shrink-0 flex items-center gap-1.5 ${
            activeTab === 'rapports'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          <span>Rapports & Preuves ({rapportsRecus.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('difficultes')}
          className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-colors shrink-0 flex items-center gap-1.5 ${
            activeTab === 'difficultes'
              ? 'bg-amber-600 text-white'
              : 'bg-white text-amber-800 border border-amber-200 hover:bg-amber-50'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Difficultés signalées ({signalements.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('emettre')}
          className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-colors shrink-0 flex items-center gap-1.5 ${
            activeTab === 'emettre'
              ? 'bg-emerald-600 text-white'
              : 'bg-white text-emerald-800 border border-emerald-200 hover:bg-emerald-50'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>Émettre une directive</span>
        </button>

        <button
          onClick={() => setActiveTab('suivi')}
          className={`px-3 py-1.5 rounded-xl font-bold cursor-pointer transition-colors shrink-0 flex items-center gap-1.5 ${
            activeTab === 'suivi'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <span>Toutes les missions ({demandes.length})</span>
        </button>
      </div>

      {/* TAB 1: RAPPORTS REÇUS À VALIDER PAR LA MAIRIE */}
      {activeTab === 'rapports' && (
        <div className="space-y-3">
          <div className="text-xs text-slate-600 px-1 font-medium">
            Examinez les photos avant/après et les commentaires d'intervention pour valider la réalisation.
          </div>

          {rapportsRecus.length === 0 ? (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center text-xs text-slate-400">
              Aucun rapport d'intervention n'a encore été transmis par l'entreprise.
            </div>
          ) : (
            rapportsRecus.map((m) => {
              const isValide = m.statut === 'validee_mairie';

              return (
                <div
                  key={m.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-blue-900 bg-blue-100 px-2 py-0.5 rounded">
                          {m.id}
                        </span>
                        <span className="text-xs font-bold text-slate-700">
                          Entreprise : {m.entrepriseAssignee}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 mt-1">{m.titre}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{m.localisation}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded block">
                        GPS : Confirmé ✅
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5 block">
                        {m.heurePrevue || '14h42'}
                      </span>
                    </div>
                  </div>

                  {/* Preuves photos */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 block mb-1">
                        Photo Avant
                      </span>
                      <img
                        src={
                          m.photoAvant ||
                          'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80'
                        }
                        alt="Photo Avant"
                        className="w-full h-28 rounded-xl object-cover border border-slate-200"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-500 block mb-1">
                        Photo Après
                      </span>
                      <img
                        src={
                          m.photoApres ||
                          'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80'
                        }
                        alt="Photo Après"
                        className="w-full h-28 rounded-xl object-cover border border-slate-200"
                      />
                    </div>
                  </div>

                  {/* Commentaire agent */}
                  <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-xs text-slate-700">
                    <span className="font-semibold text-slate-900 block mb-0.5">
                      Compte-rendu de l'entreprise :
                    </span>
                    « {m.commentaireRapport || 'Déchets entièrement évacués.'} »
                    {m.poidsEstimeKg && (
                      <span className="text-slate-500 block text-[11px] mt-1">
                        Poids estimé : <strong>{m.poidsEstimeKg} kg</strong>
                      </span>
                    )}
                  </div>

                  {/* Validation Actions */}
                  {isValide ? (
                    <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 flex items-center justify-between">
                      <span className="font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        Mission validée par la Mairie
                      </span>
                      <span className="text-[11px] text-emerald-700">{m.dateValidationMairie}</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-100">
                      <button
                        onClick={() =>
                          onValiderRapportMairie(
                            m.id,
                            'Preuves photos conformes aux exigences municipales. Rapport validé.'
                          )
                        }
                        className="py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>[VALIDER]</span>
                      </button>

                      <button
                        onClick={() =>
                          onDemanderReinterventionMairie(
                            m.id,
                            'Zone encore encombrée sur les abords du caniveau. Nouvelle passe demandée.'
                          )
                        }
                        className="py-2 px-3 bg-slate-100 hover:bg-orange-50 hover:text-orange-900 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-orange-600" />
                        <span>[DEMANDER RÉ-INTERVENTION]</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* TAB 2: DIFFICULTÉS TERRAIN SIGNALÉES À ARBITRER */}
      {activeTab === 'difficultes' && (
        <div className="space-y-3">
          <div className="text-xs text-slate-600 px-1 font-medium">
            L'entreprise a rencontré un obstacle. La Mairie décide quoi faire : Reprogrammer, Clôturer ou Contacter le ménage.
          </div>

          <div className="space-y-3">
            {signalements.map((sig) => (
              <div
                key={sig.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                        {sig.id}
                      </span>
                      <span className="text-xs font-bold text-slate-900">
                        {sig.typeLabel}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mt-1">
                      {sig.menageRef || sig.missionTitre}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{sig.localisation}</p>
                  </div>

                  <span className="text-xs font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                    Passage à {sig.heurePassage}
                  </span>
                </div>

                <div className="bg-amber-50/50 p-2.5 rounded-xl border border-amber-200/70 text-xs text-amber-950">
                  <span className="font-semibold text-amber-900 block mb-0.5">
                    Rapport de blocage par {sig.entreprise} :
                  </span>
                  « {sig.description} »
                </div>

                {/* Status or Decision Buttons */}
                {sig.statutMairie !== 'en_attente' ? (
                  <div className="p-2.5 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-950 space-y-0.5">
                    <span className="font-bold block">
                      Arbitrage Mairie enregistré ({sig.statutMairie}) :
                    </span>
                    <p className="italic text-[11px]">« {sig.decisionCommentaire} »</p>
                  </div>
                ) : (
                  <div className="pt-2 border-t border-slate-100 space-y-1.5">
                    <span className="text-[11px] font-bold text-slate-700 block">
                      Décision d'arbitrage Mairie :
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        onClick={() =>
                          onDeciderSignalementMairie(
                            sig.id,
                            'reprogrammee',
                            'Passage reprogrammé à la prochaine tournée sectorielle.'
                          )
                        }
                        className="py-2 px-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <Calendar className="w-3 h-3" />
                        <span>[Reprogrammer]</span>
                      </button>

                      <button
                        onClick={() =>
                          onDeciderSignalementMairie(
                            sig.id,
                            'menage_contacte',
                            'Ménage contacté par téléphone par la régulation municipale.'
                          )
                        }
                        className="py-2 px-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <PhoneCall className="w-3 h-3" />
                        <span>[Contacter]</span>
                      </button>

                      <button
                        onClick={() =>
                          onDeciderSignalementMairie(
                            sig.id,
                            'cloturee',
                            'Incident clôturé sans suites.'
                          )
                        }
                        className="py-2 px-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <CheckCircle2 className="w-3 h-3 text-slate-600" />
                        <span>[Clôturer]</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ÉMETTRE UNE NOUVELLE DIRECTIVE OU PLAINTE */}
      {activeTab === 'emettre' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3.5 text-xs">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <Send className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-sm text-slate-900">
              Transmettre une plainte ou directive à ABC Collecte
            </h3>
          </div>

          <label className="block">
            <span className="font-bold text-slate-700 block mb-1">
              Intitulé de la mission / plainte :
            </span>
            <input
              type="text"
              value={nouvelleTitre}
              onChange={(e) => setNouvelleTitre(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 font-medium"
              placeholder="Ex: Dépôt sauvage Carrefour X..."
            />
          </label>

          <div className="grid grid-cols-2 gap-2">
            <label className="block">
              <span className="font-bold text-slate-700 block mb-1">Priorité :</span>
              <select
                value={nouvellePriorite}
                onChange={(e) => setNouvellePriorite(e.target.value as PrioriteDemande)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 font-medium bg-white"
              >
                <option value="urgent">🔴 Urgent (Aujourd'hui)</option>
                <option value="prioritaire">🟠 Prioritaire (Demain)</option>
                <option value="normal">🔵 Normal (Sous 5 jours)</option>
              </select>
            </label>

            <label className="block">
              <span className="font-bold text-slate-700 block mb-1">Échéance imposée :</span>
              <input
                type="text"
                value={nouvelleEcheance}
                onChange={(e) => setNouvelleEcheance(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 font-medium"
                placeholder="Ex: Aujourd'hui avant 17h"
              />
            </label>
          </div>

          <label className="block">
            <span className="font-bold text-slate-700 block mb-1">Localisation précise :</span>
            <input
              type="text"
              value={nouvelleLocalisation}
              onChange={(e) => setNouvelleLocalisation(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 font-medium"
              placeholder="Ex: Avenue Patrice Lumumba, Ibanda"
            />
          </label>

          <label className="block">
            <span className="font-bold text-slate-700 block mb-1">
              Description de la plainte citoyenne ou directive :
            </span>
            <textarea
              rows={3}
              value={nouvelleDesc}
              onChange={(e) => setNouvelleDesc(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-slate-900 font-medium"
              placeholder="Détails du problème signalé..."
            />
          </label>

          <button
            onClick={handleCreateDirective}
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-xs flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.99]"
          >
            <Send className="w-4 h-4" />
            <span>ENVOYER LA DEMANDE À L'ENTREPRISE</span>
          </button>
        </div>
      )}

      {/* TAB 4: SUIVI GLOBAL DES MISSIONS */}
      {activeTab === 'suivi' && (
        <div className="space-y-2">
          {demandes.map((d) => (
            <div
              key={d.id}
              className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[11px] font-mono">
                  <span className="font-bold text-slate-900">{d.id}</span>
                  <span>•</span>
                  <span
                    className={`font-bold ${
                      d.priorite === 'urgent'
                        ? 'text-red-600'
                        : d.priorite === 'prioritaire'
                        ? 'text-orange-600'
                        : 'text-blue-600'
                    }`}
                  >
                    {d.priorite.toUpperCase()}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 truncate mt-0.5">{d.titre}</h4>
                <p className="text-[11px] text-slate-500 truncate">{d.localisation}</p>
              </div>

              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                  d.statut === 'en_attente'
                    ? 'bg-amber-100 text-amber-900'
                    : d.statut === 'acceptee'
                    ? 'bg-emerald-100 text-emerald-900'
                    : d.statut === 'refusee'
                    ? 'bg-red-100 text-red-900'
                    : d.statut === 'en_cours'
                    ? 'bg-purple-100 text-purple-900'
                    : 'bg-blue-100 text-blue-900'
                }`}
              >
                {d.statut === 'en_attente'
                  ? 'Envoyée à l’entreprise'
                  : d.statut === 'acceptee'
                  ? 'Acceptée (pass. ' + (d.heurePrevue || '') + ')'
                  : d.statut === 'refusee'
                  ? 'Refusée (' + (d.motifRefus || '') + ')'
                  : d.statut === 'en_cours'
                  ? 'En cours terrain'
                  : d.statut === 'validee_mairie'
                  ? 'Validée ✅'
                  : 'Rapport reçu'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
