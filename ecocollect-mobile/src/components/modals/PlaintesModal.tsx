import { useState } from 'react';
import type React from 'react';
import {
  X,
  Megaphone,
  AlertTriangle,
  MapPin,
  CheckCircle2,
  Plus,
  Camera,
} from 'lucide-react';
import { PlainteSignalement } from '../../types';

interface PlaintesModalProps {
  isOpen: boolean;
  onClose: () => void;
  plaintes: PlainteSignalement[];
  onResolvePlainte: (id: string) => void;
  onAddPlainte: (plainte: PlainteSignalement) => void;
}

export function PlaintesModal({
  isOpen,
  onClose,
  plaintes,
  onResolvePlainte,
  onAddPlainte,
}: PlaintesModalProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [titre, setTitre] = useState('');
  const [type, setType] = useState<PlainteSignalement['type']>('Dépôt sauvage');
  const [zone, setZone] = useState('Kadutu');
  const [localisation, setLocalisation] = useState('');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!titre.trim()) return;

    const newPlainte: PlainteSignalement = {
      id: `PLT-${Date.now().toString().slice(-4)}`,
      titre,
      type,
      zone,
      localisation: localisation || 'Zone Marché',
      description: description || 'Signalement transmis par équipe mobile',
      statut: 'Urgent',
      signalePar: 'Camion #04 (Équipe A)',
      date: 'Aujourd’hui ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    onAddPlainte(newPlainte);
    setTitre('');
    setDescription('');
    setLocalisation('');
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
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#fdf8f8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center font-bold">
              <Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Plaintes & Signalements Terrain
              </h2>
              <p className="text-xs text-slate-500">
                Bacs oubliés, dépôts sauvages, pannes
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center text-gray-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {plaintes.map((p) => (
            <div
              key={p.id}
              className={`p-4 rounded-2xl border transition-all ${
                p.statut === 'Urgent'
                  ? 'bg-red-50/40 border-red-200'
                  : p.statut === 'En cours'
                  ? 'bg-amber-50/40 border-amber-200'
                  : 'bg-gray-50 border-gray-200 opacity-75'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <span className="text-xs font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded uppercase">
                  {p.type}
                </span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    p.statut === 'Urgent'
                      ? 'bg-red-600 text-white'
                      : p.statut === 'En cours'
                      ? 'bg-amber-500 text-white'
                      : 'bg-emerald-600 text-white'
                  }`}
                >
                  {p.statut}
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900">{p.titre}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {p.description}
              </p>

              <div className="flex items-center justify-between text-xs text-slate-500 mt-2 pt-2 border-t border-slate-200/60">
                <div className="flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">
                    {p.zone} • {p.localisation}
                  </span>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-slate-400">
                  {p.date}
                </span>
              </div>

              {p.statut !== 'Résolu' && (
                <div className="flex gap-2 mt-3 pt-2 border-t border-slate-200/60">
                  <button
                    onClick={() => onResolvePlainte(p.id)}
                    className="flex-1 py-1.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Traiter / Résoudre sur site</span>
                  </button>
                </div>
              )}
            </div>
          ))}

          {plaintes.length === 0 && (
            <div className="text-center py-8 text-gray-400 text-xs">
              Aucun incident ou plainte en cours.
            </div>
          )}
        </div>

        {/* Add Form */}
        {showAddForm ? (
          <form
            onSubmit={handleSubmit}
            className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5 animate-in slide-in-from-bottom-2"
          >
            <h4 className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-red-500" />
              <span>Signaler un dépôt sauvage ou anomalie</span>
            </h4>
            <input
              type="text"
              required
              placeholder="Titre du problème (ex: Amas plastique berge)..."
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value as PlainteSignalement['type'])
                }
                className="text-xs p-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Dépôt sauvage">Dépôt sauvage</option>
                <option value="Bac oublié">Bac oublié</option>
                <option value="Bac cassé">Bac cassé</option>
                <option value="Accès bloqué">Accès ruelle bloqué</option>
                <option value="Débordement">Débordement sévère</option>
              </select>
              <select
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="text-xs p-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Kadutu">Kadutu</option>
                <option value="Ibanda">Ibanda</option>
                <option value="Bagira">Bagira</option>
                <option value="Nguba">Nguba</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Localisation précise (Avenue, repère)..."
              value={localisation}
              onChange={(e) => setLocalisation(e.target.value)}
              className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
            />
            <textarea
              placeholder="Description des déchets constatés..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
            />
            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg text-xs"
              >
                Envoyer le Signalement Immédiat
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 bg-gray-200 text-gray-700 font-bold py-2 rounded-lg text-xs"
              >
                Annuler
              </button>
            </div>
          </form>
        ) : (
          <div className="p-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500 font-semibold">
              {plaintes.length} signalements enregistrés
            </span>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1 text-xs font-bold text-red-700 bg-red-100 hover:bg-red-200 px-3 py-1.5 rounded-xl cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nouveau Signalement</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
