import { useState } from 'react';
import {
  X,
  Truck,
  UserCheck,
  CheckCircle2,
} from 'lucide-react';
import { EquipeAffectation } from '../../types';

interface EquipesModalProps {
  isOpen: boolean;
  onClose: () => void;
  equipes: EquipeAffectation[];
  onUpdateEquipeZone: (id: string, newZone: string) => void;
}

export function EquipesModal({
  isOpen,
  onClose,
  equipes,
  onUpdateEquipeZone,
}: EquipesModalProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [zoneInput, setZoneInput] = useState('');

  if (!isOpen) return null;

  const handleStartEdit = (eq: EquipeAffectation) => {
    setEditingId(eq.id);
    setZoneInput(eq.zoneAffectee);
  };

  const handleSaveEdit = (id: string) => {
    if (zoneInput.trim()) {
      onUpdateEquipeZone(id, zoneInput.trim());
    }
    setEditingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 select-none">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-purple-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Affectation des 5 Équipes
              </h2>
              <p className="text-xs text-slate-500">
                Mission → Zone → Équipe → Agents → Véhicules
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
          {equipes.map((eq) => (
            <div
              key={eq.id}
              className="p-4 rounded-2xl bg-white border border-gray-200 shadow-xs space-y-2.5 hover:border-purple-300 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  {eq.nom}
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    eq.statut === 'En tournée'
                      ? 'bg-emerald-100 text-emerald-800'
                      : eq.statut === 'Au dépôt'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {eq.statut}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-50 p-2 rounded-xl">
                  <span className="text-gray-400 block text-[10px] uppercase">
                    Véhicule Assigné :
                  </span>
                  <span className="font-bold text-slate-800">{eq.vehicule}</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-xl">
                  <span className="text-gray-400 block text-[10px] uppercase">
                    Chauffeur Titulaire :
                  </span>
                  <span className="font-bold text-slate-800">{eq.chauffeur}</span>
                </div>
              </div>

              {/* Éboueurs roster */}
              <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded-xl">
                <span className="text-gray-400 block text-[10px] uppercase mb-1">
                  Éboueurs / Trieurs de bord :
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {eq.eboueurs.map((name, i) => (
                    <span
                      key={i}
                      className="bg-white px-2 py-0.5 rounded-md border border-gray-200 font-medium text-slate-700"
                    >
                      👤 {name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Zone modification */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                {editingId === eq.id ? (
                  <div className="w-full flex items-center gap-2">
                    <input
                      type="text"
                      value={zoneInput}
                      onChange={(e) => setZoneInput(e.target.value)}
                      className="flex-1 text-xs p-1.5 rounded-lg border border-purple-300 bg-purple-50/50"
                    />
                    <button
                      onClick={() => handleSaveEdit(eq.id)}
                      className="bg-purple-600 text-white px-2.5 py-1.5 rounded-lg font-bold"
                    >
                      Sauvegarder
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <span className="text-gray-400 block text-[10px]">
                        Zone d'intervention :
                      </span>
                      <span className="font-bold text-purple-900">
                        📍 {eq.zoneAffectee}
                      </span>
                    </div>
                    <button
                      onClick={() => handleStartEdit(eq)}
                      className="text-purple-700 hover:text-purple-900 font-bold underline cursor-pointer"
                    >
                      Modifier zone
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Flotte 100% opérationnelle ce matin</span>
          </div>
          <span className="font-mono text-gray-500">Bukavu Nord</span>
        </div>
      </div>
    </div>
  );
}
