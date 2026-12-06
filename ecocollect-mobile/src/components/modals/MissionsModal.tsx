import { useState } from 'react';
import type React from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  AlertCircle,
  MapPin,
  Phone,
  Truck,
  Plus,
} from 'lucide-react';
import { Mission } from '../../types';

interface MissionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  missions: Mission[];
  onUpdateMissionStatus?: (id: string, newStatus: Mission['statut']) => void;
  onToggleStatus?: (id: string) => void;
  onAddMission?: (mission: Mission) => void;
}

export function MissionsModal({
  isOpen,
  onClose,
  missions,
  onUpdateMissionStatus,
  onToggleStatus,
  onAddMission,
}: MissionsModalProps) {
  const [filter, setFilter] = useState<'Toutes' | Mission['statut']>('Toutes');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newClient, setNewClient] = useState('');
  const [newAdresse, setNewAdresse] = useState('');
  const [newType, setNewType] = useState<Mission['typeDechet']>('Ménager');
  const [newVolume, setNewVolume] = useState('2 bacs');

  if (!isOpen) return null;

  const handleUpdateStatus = (id: string, newStatus: Mission['statut']) => {
    if (onUpdateMissionStatus) {
      onUpdateMissionStatus(id, newStatus);
    } else if (onToggleStatus) {
      onToggleStatus(id);
    }
  };

  const filteredMissions =
    filter === 'Toutes'
      ? missions
      : missions.filter((m) => m.statut === filter);

  const handleCreateMission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient.trim()) return;

    const newMis: Mission = {
      id: `MIS-${Date.now().toString().slice(-4)}`,
      code: `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      client: newClient,
      lieu: newAdresse || 'Kadutu / Zone Centre',
      zone: 'Kadutu / Zone Centre',
      typeCollecte: 'Ménager',
      nombreMenages: 1,
      typeDechet: newType,
      volumeEstime: newVolume,
      statut: 'Nouvelle',
      priorite: 'Normale',
      adresse: newAdresse || 'Boulevard Principal',
      heurePrevue: '10:00',
      dateHeure: 'Aujourd’hui 10h00',
      equipe: 'Équipe A',
      vehicule: 'CAM-04',
      quantitePrevueKg: 250,
      preuves: [],
      observations: '',
      contact: '+243 970 000 000',
    };

    onAddMission(newMis);
    setNewClient('');
    setNewAdresse('');
    setShowAddForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 select-none">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#f8faf9]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#00874e] flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Missions & Ordres de Collecte
              </h2>
              <p className="text-xs text-slate-500">
                Camion #04 • Ordres du jour
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center text-gray-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="px-5 pt-3 pb-2 flex gap-1.5 overflow-x-auto border-b border-gray-100 bg-white">
          {(['Toutes', 'En cours', 'Acceptée', 'Nouvelle', 'Terminée'] as const).map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  filter === tab
                    ? 'bg-[#00a86b] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {filteredMissions.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs hover:border-emerald-300 transition-all space-y-2.5"
            >
              {/* Row 1: Code & Status */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {m.code}
                </span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    m.statut === 'Terminée' || m.statut === 'Vérifiée'
                      ? 'bg-emerald-100 text-emerald-800'
                      : m.statut === 'En cours'
                      ? 'bg-blue-100 text-blue-800 animate-pulse'
                      : m.statut === 'Acceptée'
                      ? 'bg-indigo-100 text-indigo-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {m.statut}
                </span>
              </div>

              {/* Client & Waste */}
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{m.client}</h3>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                    ♻️ {m.typeDechet}
                  </span>
                  <span className="text-xs text-slate-500">
                    Vol: {m.volumeEstime}
                  </span>
                  {m.poidsReel && (
                    <span className="text-xs font-bold text-emerald-600">
                      ⚖️ {m.poidsReel} kg
                    </span>
                  )}
                </div>
              </div>

              {/* Location & Time */}
              <div className="text-xs text-slate-500 space-y-1 pt-1 border-t border-slate-100">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{m.adresse}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Prévu à {m.heurePrevue}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{m.contact}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                {m.statut === 'Nouvelle' && (
                  <button
                    onClick={() => handleUpdateStatus(m.id, 'Acceptée')}
                    className="flex-1 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Accepter l'ordre
                  </button>
                )}
                {m.statut === 'Acceptée' && (
                  <button
                    onClick={() => handleUpdateStatus(m.id, 'En cours')}
                    className="flex-1 py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Démarrer la collecte
                  </button>
                )}
                {m.statut === 'En cours' && (
                  <button
                    onClick={() => handleUpdateStatus(m.id, 'Terminée')}
                    className="flex-1 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Valider comme Terminée</span>
                  </button>
                )}
                {m.statut === 'Terminée' && (
                  <div className="flex-1 text-center py-1 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-lg">
                    ✓ Collecté & Pesé
                  </div>
                )}
              </div>
            </div>
          ))}

          {filteredMissions.length === 0 && (
            <div className="text-center py-10 text-gray-400">
              <AlertCircle className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-medium">Aucune mission dans ce statut.</p>
            </div>
          )}
        </div>

        {/* New Mission Form toggle or footer */}
        {showAddForm ? (
          <form
            onSubmit={handleCreateMission}
            className="p-4 bg-slate-50 border-t border-slate-200 space-y-2 animate-in slide-in-from-bottom-2"
          >
            <h4 className="text-xs font-bold uppercase text-slate-600">
              Ajouter une mission urgente
            </h4>
            <input
              type="text"
              placeholder="Nom du client ou établissement..."
              value={newClient}
              onChange={(e) => setNewClient(e.target.value)}
              required
              className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              placeholder="Adresse / Quartier..."
              value={newAdresse}
              onChange={(e) => setNewAdresse(e.target.value)}
              className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newType}
                onChange={(e) =>
                  setNewType(e.target.value as Mission['typeDechet'])
                }
                className="text-xs p-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Ménager">Ménager</option>
                <option value="Organique">Organique</option>
                <option value="Plastique">Plastique</option>
                <option value="Carton & Papier">Carton & Papier</option>
                <option value="Verre">Verre</option>
                <option value="Déchets Dangereux">Déchets Dangereux</option>
              </select>
              <input
                type="text"
                placeholder="Volume estimé..."
                value={newVolume}
                onChange={(e) => setNewVolume(e.target.value)}
                className="text-xs p-2 rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 rounded-lg text-xs"
              >
                Créer l'ordre
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 bg-gray-200 text-gray-700 font-bold py-1.5 rounded-lg text-xs"
              >
                Annuler
              </button>
            </div>
          </form>
        ) : (
          <div className="p-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
            <span className="text-xs font-semibold text-gray-500">
              {missions.length} missions au total
            </span>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nouvel Ordre</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
