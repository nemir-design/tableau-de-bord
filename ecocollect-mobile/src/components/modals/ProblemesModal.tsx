import { useState } from 'react';
import type React from 'react';
import {
  X,
  AlertTriangle,
  Wrench,
  Truck,
  PhoneCall,
  CheckCircle,
  Plus,
} from 'lucide-react';
import { IncidentTechnique } from '../../types';

interface ProblemesModalProps {
  isOpen: boolean;
  onClose: () => void;
  incidents: IncidentTechnique[];
  onAddIncident: (inc: IncidentTechnique) => void;
  onResolveIncident: (id: string) => void;
}

export function ProblemesModal({
  isOpen,
  onClose,
  incidents,
  onAddIncident,
  onResolveIncident,
}: ProblemesModalProps) {
  const [showForm, setShowForm] = useState(false);
  const [type, setType] = useState<IncidentTechnique['type']>('Crevaison');
  const [gravite, setGravite] = useState<IncidentTechnique['gravite']>('Urgente');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    const newInc: IncidentTechnique = {
      id: `INC-${Date.now().toString().slice(-4)}`,
      vehiculeId: 'CAM-04',
      gravite,
      type,
      description,
      heure: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      statut: 'Signalé',
    };

    onAddIncident(newInc);
    setDescription('');
    setShowForm(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 select-none">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-red-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Problèmes Rencontrés & Urgences
              </h2>
              <p className="text-xs text-slate-500">
                Pannes matérielles, sécurité & accès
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

        {/* Dispatch Hotline Quick Bar */}
        <div className="p-3 bg-red-600 text-white flex items-center justify-between text-xs px-5">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-4 h-4 animate-bounce" />
            <span className="font-bold">Hotline Dépannage Bukavu :</span>
          </div>
          <a
            href="tel:+243970000111"
            className="bg-white text-red-700 font-mono font-bold px-2.5 py-1 rounded-lg hover:bg-red-50"
          >
            +243 970 000 111
          </a>
        </div>

        {/* List of incidents */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {incidents.map((inc) => (
            <div
              key={inc.id}
              className="p-4 rounded-2xl border border-red-200/80 bg-white shadow-xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-slate-500" />
                  {inc.vehiculeId}
                </span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    inc.gravite === 'Urgente'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {inc.gravite}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-red-500" />
                  <span>{inc.type}</span>
                </h4>
                <p className="text-xs text-slate-600 mt-1">{inc.description}</p>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 text-slate-400">
                <span>Signalé à {inc.heure}</span>
                <span className="font-semibold text-red-600">{inc.statut}</span>
              </div>

              {inc.statut !== 'Résolu' && (
                <button
                  onClick={() => onResolveIncident(inc.id)}
                  className="w-full py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1 mt-2 cursor-pointer"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Marquer Incident Résolu</span>
                </button>
              )}
            </div>
          ))}
        </div>

        {/* New Incident Form */}
        {showForm ? (
          <form
            onSubmit={handleSubmit}
            className="p-4 bg-slate-50 border-t border-slate-200 space-y-2 animate-in slide-in-from-bottom-2"
          >
            <h4 className="text-xs font-bold uppercase text-red-700">
              Déclarer un incident immédiat
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value as IncidentTechnique['type'])
                }
                className="text-xs p-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Panne moteur">Panne moteur</option>
                <option value="Crevaison">Crevaison pneu</option>
                <option value="Vérin compacteur">Vérin compacteur</option>
                <option value="Accès ruelle impossible">Accès impossible</option>
                <option value="Problème pesée">Problème pesée</option>
              </select>
              <select
                value={gravite}
                onChange={(e) =>
                  setGravite(e.target.value as IncidentTechnique['gravite'])
                }
                className="text-xs p-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Urgente">Urgente (Bloquant)</option>
                <option value="Moyenne">Moyenne</option>
                <option value="Faible">Faible</option>
              </select>
            </div>
            <textarea
              required
              placeholder="Détails du problème rencontré et position actuelle..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
            />
            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-1.5 rounded-lg text-xs"
              >
                Alerter le Dépôt
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-3 bg-gray-200 text-gray-700 font-bold py-1.5 rounded-lg text-xs"
              >
                Annuler
              </button>
            </div>
          </form>
        ) : (
          <div className="p-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500 font-semibold">
              Camion CAM-04
            </span>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1 text-xs font-bold text-red-700 bg-red-100 hover:bg-red-200 px-3 py-1.5 rounded-xl cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Signaler Incident</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
