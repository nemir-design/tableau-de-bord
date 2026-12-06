import React, { useState } from 'react';
import {
  Users,
  Truck,
  Clock,
  MapPin,
  Send,
  Plus,
  Edit2,
  CheckCircle2,
  UserCheck,
  Smartphone,
  Shield,
  AlertCircle
} from 'lucide-react';
import { AffectationItem } from '../../types';

interface AffectationEquipesViewProps {
  affectations: AffectationItem[];
  onUpdateAffectation?: (updated: AffectationItem) => void;
  onAddAffectation?: (newAff: AffectationItem) => void;
}

export function AffectationEquipesView({
  affectations,
  onUpdateAffectation,
  onAddAffectation,
}: AffectationEquipesViewProps) {
  const [items, setItems] = useState<AffectationItem[]>(affectations);
  const [pushStatus, setPushStatus] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // New assignment form state
  const [newMissionCode, setNewMissionCode] = useState('MIS-0253');
  const [newZone, setNewZone] = useState('Kadutu — Marché');
  const [newEquipe, setNewEquipe] = useState('Équipe A');
  const [newSuperviseur, setNewSuperviseur] = useState('Jean Dupont');
  const [newAgents, setNewAgents] = useState('Paul K., Eric M., David B.');
  const [newVehicule, setNewVehicule] = useState('CAM-04');
  const [newHoraires, setNewHoraires] = useState('13h00–17h00');

  // Broadcast mission to mobile agents
  const handleBroadcast = (item: AffectationItem) => {
    const count = (item.agentsNoms?.length || item.agentsCount || 0) + 1;
    setPushStatus(`Mission ${item.missionCode} diffusée avec succès aux ${count} agents ! 📲`);
    setTimeout(() => setPushStatus(null), 4000);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const agentsList = newAgents.split(',').map((s) => s.trim());
    const created: AffectationItem = {
      id: `AFF-${Date.now().toString().slice(-4)}`,
      missionCode: newMissionCode,
      zone: newZone,
      equipeNom: newEquipe,
      superviseur: newSuperviseur,
      agentsCount: agentsList.length,
      agentsNoms: agentsList,
      vehicule: newVehicule,
      horaire: newHoraires,
      statut: 'En cours',
      notificationEnvoyee: true
    };

    setItems([created, ...items]);
    if (onAddAffectation) onAddAffectation(created);
    setIsCreating(false);
    setPushStatus(`Nouvelle affectation pour ${created.equipeNom} créée et envoyée !`);
    setTimeout(() => setPushStatus(null), 4000);
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Header card with operational chain */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">👥</span>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">
                Affectation des Équipes
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                Chaîne opérationnelle : Mission → Zone → Équipe → Agents → Véhicule
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCreating(!isCreating)}
            className="px-3 py-1.5 rounded-lg bg-green-700 hover:bg-green-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nouvelle affectation</span>
          </button>
        </div>

        {/* Push notification banner feedback */}
        {pushStatus && (
          <div className="mt-3 p-3 bg-green-50 border border-green-200 text-green-800 rounded-lg text-xs font-bold flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span>{pushStatus}</span>
          </div>
        )}
      </div>

      {/* Creation Form Modal / Card if open */}
      {isCreating && (
        <form
          onSubmit={handleCreateSubmit}
          className="bg-white rounded-xl border-2 border-green-600 p-4 shadow-sm space-y-3"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Nouvelle chaîne d'affectation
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
                Code Mission
              </label>
              <input
                type="text"
                value={newMissionCode}
                onChange={(e) => setNewMissionCode(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Zone / Circuit
              </label>
              <input
                type="text"
                value={newZone}
                onChange={(e) => setNewZone(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Équipe
              </label>
              <input
                type="text"
                value={newEquipe}
                onChange={(e) => setNewEquipe(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Superviseur
              </label>
              <input
                type="text"
                value={newSuperviseur}
                onChange={(e) => setNewSuperviseur(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Véhicule assigné
              </label>
              <select
                value={newVehicule}
                onChange={(e) => setNewVehicule(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
              >
                <option value="CAM-04">CAM-04 (Compacteur Kadutu)</option>
                <option value="CAM-07">CAM-07 (Benne Bagira)</option>
                <option value="CAM-02">CAM-02 (Plateau Ibanda)</option>
                <option value="CAM-01">CAM-01 (Fourgon Nguba)</option>
                <option value="Benne #05">Benne #05 (Grand Marché)</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Créneau Horaires
              </label>
              <input
                type="text"
                value={newHoraires}
                onChange={(e) => setNewHoraires(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase">
              Agents terrain (séparés par virgule)
            </label>
            <input
              type="text"
              value={newAgents}
              onChange={(e) => setNewAgents(e.target.value)}
              className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
              placeholder="ex: Paul K., Eric M., David B."
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-green-700 hover:bg-green-800 text-white rounded-lg text-xs font-bold cursor-pointer"
          >
            Enregistrer et notifier les agents
          </button>
        </form>
      )}

      {/* List of Operational Assignments */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3 hover:shadow-xs transition-shadow"
          >
            {/* Top Mission & Zone identification */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-mono font-bold">
                    Mission #{item.missionCode}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-green-100 text-green-800 text-[10px] font-bold uppercase">
                    {item.statut}
                  </span>
                </div>
                <h3 className="text-xs font-bold text-slate-900 mt-1.5 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>Zone : {item.zone}</span>
                </h3>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 block font-semibold uppercase">
                  Statut
                </span>
                <span className="text-xs font-bold text-green-700">
                  {item.statut}
                </span>
              </div>
            </div>

            {/* Middle Chain Details */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-green-600" />
                  <span className="font-bold text-slate-900">{item.equipeNom}</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200 text-[11px]">
                  <Truck className="w-3.5 h-3.5 text-slate-500" />
                  <span>{item.vehicule}</span>
                </div>
              </div>

              <div className="pt-1.5 border-t border-slate-200/80 grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">
                    Superviseur
                  </span>
                  <span className="font-semibold text-slate-800">
                    {item.superviseur}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block uppercase">
                    Horaires
                  </span>
                  <span className="font-mono text-slate-800 font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {item.horaire}
                  </span>
                </div>
              </div>

              <div className="pt-1.5 border-t border-slate-200/80">
                <span className="text-[10px] text-slate-400 block uppercase mb-1">
                  Agents affectés ({item.agentsNoms?.length || item.agentsCount || 0})
                </span>
                <div className="flex flex-wrap gap-1">
                  {(item.agentsNoms || []).map((ag) => (
                    <span
                      key={ag}
                      className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-medium text-slate-700"
                    >
                      👤 {ag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Push Dispatch Button */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <Smartphone className="w-3 h-3 text-green-600" />
                Synchronisé sur les terminaux agents
              </span>

              <button
                type="button"
                onClick={() => handleBroadcast(item)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer transition-all active:scale-95"
              >
                <Send className="w-3 h-3 text-green-400" />
                <span>Notifier les agents</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
