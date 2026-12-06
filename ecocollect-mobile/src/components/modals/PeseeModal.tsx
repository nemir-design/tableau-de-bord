import { useState } from 'react';
import type React from 'react';
import {
  X,
  Scale,
  Plus,
  TrendingUp,
} from 'lucide-react';
import { PeseeRecord } from '../../types';

interface PeseeModalProps {
  isOpen: boolean;
  onClose: () => void;
  pesees: PeseeRecord[];
  onAddPesee: (record: PeseeRecord) => void;
}

export function PeseeModal({
  isOpen,
  onClose,
  pesees,
  onAddPesee,
}: PeseeModalProps) {
  const [showForm, setShowForm] = useState(false);
  const [categorie, setCategorie] =
    useState<PeseeRecord['categorie']>('Plastique PET');
  const [tareKg, setTareKg] = useState(3610);
  const [poidsBrutKg, setPoidsBrutKg] = useState(3890);
  const [destination, setDestination] = useState(
    'Centre de Recyclage & Broyage'
  );

  if (!isOpen) return null;

  const poidsNetKg = Math.max(0, poidsBrutKg - tareKg);

  const totalCeMatin = pesees.reduce((sum, p) => sum + p.poidsNetKg, 0);

  const handleSavePesee = (e: React.FormEvent) => {
    e.preventDefault();
    const newPesee: PeseeRecord = {
      id: `PES-2026-${Math.floor(100 + Math.random() * 900)}`,
      date: '2026-09-04',
      heure: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      camionId: 'CAM-04',
      depot: 'Dépôt Nord • Bukavu',
      categorie,
      poidsBrutKg,
      tareKg,
      poidsNetKg,
      agentNom: 'Alain M. (Équipe A)',
      destination,
    };

    onAddPesee(newPesee);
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
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#f8faf9]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#00874e] flex items-center justify-center font-bold">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Pesée Pont-Bascule & Flux de Tri
              </h2>
              <p className="text-xs text-slate-500">
                Traçabilité des volumes collectés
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

        {/* Morning Total Highlight Banner */}
        <div className="p-4 bg-emerald-600 text-white flex items-center justify-between">
          <div>
            <span className="text-xs text-emerald-100 uppercase tracking-wider font-semibold">
              Volume pesé ce matin (CAM-04)
            </span>
            <div className="text-3xl font-black tracking-tight font-outfit mt-0.5">
              {totalCeMatin}{' '}
              <span className="text-lg font-bold text-emerald-200">kg</span>
            </div>
          </div>
          <div className="text-right text-xs text-emerald-100 bg-emerald-700/60 px-3 py-2 rounded-xl">
            <div className="flex items-center gap-1 font-bold text-white">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-300" />
              <span>Pont-Bascule OK</span>
            </div>
            <span>Dépôt Nord Bukavu</span>
          </div>
        </div>

        {/* Breakdown by flux */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 border-b border-gray-100 text-center text-xs">
          <div className="p-2 bg-white rounded-xl border border-gray-200">
            <span className="text-gray-400 block text-[10px]">Plastiques</span>
            <span className="font-bold text-emerald-700 text-sm">230 kg</span>
          </div>
          <div className="p-2 bg-white rounded-xl border border-gray-200">
            <span className="text-gray-400 block text-[10px]">Biodéchets</span>
            <span className="font-bold text-emerald-700 text-sm">374 kg</span>
          </div>
          <div className="p-2 bg-white rounded-xl border border-gray-200">
            <span className="text-gray-400 block text-[10px]">Taux de Tri</span>
            <span className="font-bold text-blue-700 text-sm">92% conforme</span>
          </div>
        </div>

        {/* Weighing tickets history */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Tickets de pesée enregistrés
          </h3>

          {pesees.map((p) => (
            <div
              key={p.id}
              className="p-3.5 rounded-2xl bg-white border border-gray-200/90 shadow-xs hover:border-emerald-300 transition-all space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  {p.id}
                </span>
                <span className="text-xs font-semibold text-gray-500">
                  {p.heure}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-slate-900">
                    {p.categorie}
                  </h4>
                  <p className="text-xs text-gray-500">{p.destination}</p>
                </div>
                <div className="text-right">
                  <span className="text-lg font-black text-emerald-700 font-mono">
                    +{p.poidsNetKg} kg
                  </span>
                  <span className="block text-[10px] text-gray-400">
                    Brut: {p.poidsBrutKg} | Tare: {p.tareKg}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 pt-1.5 border-t border-gray-100 flex justify-between">
                <span>Agent : {p.agentNom}</span>
                <span className="font-semibold text-emerald-600">✓ Validé</span>
              </div>
            </div>
          ))}
        </div>

        {/* New Weighing Form */}
        {showForm ? (
          <form
            onSubmit={handleSavePesee}
            className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5 animate-in slide-in-from-bottom-2"
          >
            <h4 className="text-xs font-bold uppercase text-slate-800">
              Enregistrer une nouvelle pesée
            </h4>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">
                  Catégorie Déchet :
                </label>
                <select
                  value={categorie}
                  onChange={(e) =>
                    setCategorie(e.target.value as PeseeRecord['categorie'])
                  }
                  className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Plastique PET">Plastique PET</option>
                  <option value="Plastique PEHD">Plastique PEHD</option>
                  <option value="Biologique / Compost">Biologique / Compost</option>
                  <option value="Carton & Papier">Carton & Papier</option>
                  <option value="Verre">Verre</option>
                  <option value="Tout-venant">Tout-venant</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">
                  Destination :
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="Ligne de Broyage & Recyclage">
                    Ligne de Broyage
                  </option>
                  <option value="Plateforme Compostage Nord">
                    Compostage Nord
                  </option>
                  <option value="Centre ONEC Valorisation">
                    Centre ONEC
                  </option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] text-gray-500 block">
                  Poids Brut (kg)
                </label>
                <input
                  type="number"
                  value={poidsBrutKg}
                  onChange={(e) => setPoidsBrutKg(Number(e.target.value))}
                  className="w-full text-xs font-mono font-bold p-1.5 rounded border border-gray-300 bg-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-gray-500 block">
                  Tare Camion (kg)
                </label>
                <input
                  type="number"
                  value={tareKg}
                  onChange={(e) => setTareKg(Number(e.target.value))}
                  className="w-full text-xs font-mono p-1.5 rounded border border-gray-300 bg-white"
                />
              </div>
              <div className="bg-emerald-100 p-1 rounded border border-emerald-300 text-center">
                <label className="text-[10px] text-emerald-800 font-bold block">
                  Poids Net
                </label>
                <span className="text-sm font-black text-emerald-900 font-mono">
                  {poidsNetKg} kg
                </span>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg text-xs"
              >
                Valider Ticket Pesée
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-3 bg-gray-200 text-gray-700 font-bold py-2 rounded-lg text-xs"
              >
                Annuler
              </button>
            </div>
          </form>
        ) : (
          <div className="p-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500 font-semibold">
              Pont-bascule Dépôt Nord
            </span>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nouvelle Pesée</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
