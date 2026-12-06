import React, { useState } from 'react';
import {
  AlertTriangle,
  MapPin,
  Clock,
  Phone,
  ArrowRight,
  CheckCircle2,
  Plus,
  Zap,
  Check,
  Search,
  Camera,
  ShieldAlert
} from 'lucide-react';
import { PlainteItem, MissionItem } from '../../types';

interface PlaintesViewProps {
  plaintes: PlainteItem[];
  onConvertToMission?: (plainte: PlainteItem) => void;
}

export function PlaintesView({
  plaintes,
  onConvertToMission,
}: PlaintesViewProps) {
  const [items, setItems] = useState<PlainteItem[]>(plaintes);
  const [filterStatut, setFilterStatut] = useState<string>('all');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // New complaint form state
  const [newType, setNewType] = useState('Ménage non collecté');
  const [newDemandeur, setNewDemandeur] = useState('');
  const [newTelephone, setNewTelephone] = useState('');
  const [newLieu, setNewLieu] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newUrgence, setNewUrgence] = useState<'Normale' | 'Haute' | 'Urgente'>('Haute');

  // Convert Complaint to Operational Mission
  const handleTransformToMission = (plainte: PlainteItem) => {
    const missionCode = `MIS-INT-${Date.now().toString().slice(-3)}`;
    setItems((prev) =>
      prev.map((p) =>
        p.id === plainte.id
          ? {
              ...p,
              statut: 'Intervention',
              missionAssociee: missionCode,
            }
          : p
      )
    );

    if (onConvertToMission) {
      onConvertToMission(plainte);
    }

    setFeedback(`Plainte ${plainte.id} transformée en mission d'intervention (${missionCode}) ! 🚨`);
    setTimeout(() => setFeedback(null), 4500);
  };

  // Advance resolution
  const handleResolve = (plainteId: string) => {
    setItems((prev) =>
      prev.map((p) =>
        p.id === plainteId
          ? {
              ...p,
              statut: 'Résolue',
              dateResolution: 'À l’instant',
            }
          : p
      )
    );
    setFeedback(`Plainte clôturée avec confirmation et preuve transmise à ONEC. ✅`);
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPlainte: PlainteItem = {
      id: `PLT-${Date.now().toString().slice(-4)}`,
      numero: `PL-2026-${Date.now().toString().slice(-3)}`,
      type: newType as any,
      titre: newDescription.slice(0, 35) || newType,
      zone: newLieu || 'Kadutu',
      adresse: newLieu || 'Bukavu',
      demandeur: newDemandeur,
      signalePar: newDemandeur || 'Citoyen',
      telephone: newTelephone,
      lieu: newLieu,
      description: newDescription,
      dateHeure: 'Aujourd’hui 10h15',
      dateSignalement: 'Aujourd’hui 10h15',
      urgence: newUrgence,
      statut: 'Nouvelle',
      statutWorkflow: 'Plainte'
    };

    setItems([newPlainte, ...items]);
    setIsCreating(false);
    setFeedback(`Signalement enregistré et transmis au superviseur. 📢`);
    setTimeout(() => setFeedback(null), 4000);

    // Reset
    setNewDemandeur('');
    setNewTelephone('');
    setNewLieu('');
    setNewDescription('');
  };

  const filteredItems = items.filter((p) => {
    if (filterStatut === 'all') return true;
    if (filterStatut === 'nouvelles') return p.statut === 'Nouvelle';
    if (filterStatut === 'en_cours') return p.statut === 'Analyse' || p.statut === 'Affectation' || p.statut === 'Intervention';
    if (filterStatut === 'resolues') return p.statut === 'Résolue';
    return true;
  });

  return (
    <div className="space-y-4 pb-8">
      {/* Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">📢</span>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">
                Plaintes & Signalements Terrain
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                Cycle de traitement : Plainte → Analyse → Affectation → Intervention → Résolution
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCreating(!isCreating)}
            className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nouveau signalement</span>
          </button>
        </div>

        {/* Feedback alert */}
        {feedback && (
          <div className="mt-3 p-3 bg-amber-50 border border-amber-300 text-amber-900 rounded-lg text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-amber-700 flex-shrink-0" />
            <span>{feedback}</span>
          </div>
        )}

        {/* Filters */}
        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
          <button
            type="button"
            onClick={() => setFilterStatut('all')}
            className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors whitespace-nowrap ${
              filterStatut === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Toutes ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatut('nouvelles')}
            className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors whitespace-nowrap ${
              filterStatut === 'nouvelles'
                ? 'bg-amber-600 text-white'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}
          >
            À traiter ({items.filter((i) => i.statut === 'Nouvelle').length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatut('en_cours')}
            className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors whitespace-nowrap ${
              filterStatut === 'en_cours'
                ? 'bg-blue-600 text-white'
                : 'bg-blue-50 text-blue-800 border border-blue-200'
            }`}
          >
            En cours d'intervention ({items.filter((i) => i.statut !== 'Nouvelle' && i.statut !== 'Résolue').length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatut('resolues')}
            className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors whitespace-nowrap ${
              filterStatut === 'resolues'
                ? 'bg-green-700 text-white'
                : 'bg-green-50 text-green-800 border border-green-200'
            }`}
          >
            Résolues ({items.filter((i) => i.statut === 'Résolue').length})
          </button>
        </div>
      </div>

      {/* New Signalement Form */}
      {isCreating && (
        <form
          onSubmit={handleCreateSubmit}
          className="bg-white rounded-xl border-2 border-amber-500 p-4 shadow-sm space-y-3"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Enregistrer une plainte ou anomalie terrain
            </h3>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="text-xs text-slate-400 hover:text-slate-700"
            >
              Annuler
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Type de plainte
              </label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
              >
                <option value="Ménage non collecté">Ménage non collecté</option>
                <option value="Collecte en retard">Collecte en retard</option>
                <option value="Déchets non évacués">Déchets non évacués</option>
                <option value="Dépôt sauvage">Dépôt sauvage</option>
                <option value="Problème avec un agent">Problème avec un agent</option>
                <option value="Véhicule en panne">Véhicule en panne</option>
                <option value="Accès impossible">Accès impossible</option>
                <option value="Autre problème opérationnel">Autre problème opérationnel</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Niveau d'urgence
              </label>
              <select
                value={newUrgence}
                onChange={(e) => setNewUrgence(e.target.value as any)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
              >
                <option value="Normale">Normale</option>
                <option value="Haute">Haute</option>
                <option value="Urgente">Urgente (Immédiat)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Demandeur / Ménage
              </label>
              <input
                type="text"
                value={newDemandeur}
                onChange={(e) => setNewDemandeur(e.target.value)}
                placeholder="ex: Papa Bahati"
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Téléphone
              </label>
              <input
                type="text"
                value={newTelephone}
                onChange={(e) => setNewTelephone(e.target.value)}
                placeholder="+243 970 ..."
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase">
              Localisation précise
            </label>
            <input
              type="text"
              value={newLieu}
              onChange={(e) => setNewLieu(e.target.value)}
              placeholder="ex: Kadutu, Av. Industrielle n°44"
              className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase">
              Description de l'anomalie
            </label>
            <textarea
              rows={2}
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Détails du problème constaté..."
              className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold cursor-pointer"
          >
            Enregistrer la plainte
          </button>
        </form>
      )}

      {/* List of Complaints */}
      <div className="space-y-3">
        {filteredItems.map((p) => {
          const isUrgente = p.urgence === 'Urgente';
          const isResolue = p.statut === 'Résolue';
          const isIntervention = p.statut === 'Intervention';

          return (
            <div
              key={p.id}
              className={`bg-white rounded-xl border p-4 shadow-2xs space-y-3 ${
                isResolue
                  ? 'border-slate-200 opacity-90'
                  : isUrgente
                  ? 'border-red-300 bg-red-50/20'
                  : 'border-amber-200 bg-amber-50/15'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {p.id}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        isResolue
                          ? 'bg-green-100 text-green-800'
                          : isIntervention
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {p.statut}
                    </span>
                    {isUrgente && !isResolue && (
                      <span className="px-1.5 py-0.5 rounded bg-red-600 text-white text-[9px] font-bold uppercase animate-pulse">
                        Urgent
                      </span>
                    )}
                  </div>

                  <h3 className="text-xs font-extrabold text-slate-900 mt-1">
                    {p.type}
                  </h3>
                </div>

                <span className="text-[11px] text-slate-400 font-mono">
                  {p.dateSignalement}
                </span>
              </div>

              {/* Description & Location */}
              <p className="text-xs text-slate-700 leading-relaxed bg-white p-2.5 rounded-lg border border-slate-200/80">
                {p.description}
              </p>

              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{p.lieu}</span>
                </div>
                <div className="flex items-center gap-1.5 justify-end">
                  <span className="text-slate-400">Demandeur :</span>
                  <strong className="text-slate-900">{p.demandeur}</strong>
                </div>
              </div>

              {/* Linked Mission if converted */}
              {p.missionAssociee && (
                <div className="p-2 rounded bg-blue-50 border border-blue-200 text-xs text-blue-900 flex items-center justify-between">
                  <span className="font-semibold flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-blue-600" />
                    Mission d'intervention active : <strong>{p.missionAssociee}</strong>
                  </span>
                  <span className="text-[10px] font-bold uppercase bg-blue-200 text-blue-900 px-1.5 py-0.5 rounded">
                    En cours terrain
                  </span>
                </div>
              )}

              {/* Resolution date if resolved */}
              {isResolue && (
                <div className="p-2 rounded bg-green-50 border border-green-200 text-xs text-green-900 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  <span>Résolue le {p.dateResolution || '04 Septembre 2026'}</span>
                </div>
              )}

              {/* Action Buttons: Transform to Mission or Resolve */}
              {!isResolue && (
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  {!p.missionAssociee ? (
                    <button
                      type="button"
                      onClick={() => handleTransformToMission(p)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>Transformer en mission d'intervention</span>
                    </button>
                  ) : (
                    <span className="text-[11px] text-blue-700 font-semibold">
                      Équipe mobilisée sur site
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleResolve(p.id)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-700 hover:bg-green-800 text-white text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Clôturer / Résolu</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
