import {
  X,
  Building2,
  Award,
  Users,
  Calendar,
  FileCheck,
  Percent,
} from 'lucide-react';

interface EntrepriseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EntrepriseModal({ isOpen, onClose }: EntrepriseModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 select-none">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-emerald-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00a86b] text-white flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Fiche Entreprise & Agrément ONEC
              </h2>
              <p className="text-xs text-slate-500">
                EcoCollect Kivu Logistics S.A.R.L.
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

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {/* Official License Badge */}
          <div className="bg-[#f0faf5] rounded-2xl p-4 border border-emerald-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wide">
                  Agrément Officiel Ville & ONEC
                </span>
                <p className="font-extrabold text-sm text-slate-900">
                  N° ONEC-KIV-2026-089A
                </p>
                <p className="text-gray-500">Valable jusqu'au 31/12/2027</p>
              </div>
            </div>
            <span className="bg-emerald-600 text-white font-bold px-2 py-1 rounded text-[11px]">
              ACTIF
            </span>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-3 bg-slate-50 rounded-2xl border border-gray-200">
              <span className="text-gray-400 block text-[10px]">Ménages Actifs</span>
              <span className="text-lg font-black text-slate-900">1 420</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-2xl border border-gray-200">
              <span className="text-gray-400 block text-[10px]">Personnel</span>
              <span className="text-lg font-black text-emerald-700">42 agents</span>
            </div>
            <div className="p-3 bg-slate-50 rounded-2xl border border-gray-200">
              <span className="text-gray-400 block text-[10px]">Flotte Bennes</span>
              <span className="text-lg font-black text-blue-700">5 camions</span>
            </div>
          </div>

          {/* Zones couvertes */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <span>📍 Périmètre Municipal d'Intervention :</span>
            </h4>
            <div className="grid grid-cols-2 gap-2 text-gray-700">
              <div className="p-2 rounded-xl bg-slate-50 border border-gray-100">
                <span className="font-bold">Commune de Kadutu</span>
                <p className="text-gray-500 text-[11px]">Zones Nord, Marché & Nyamugo</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 border border-gray-100">
                <span className="font-bold">Commune d'Ibanda</span>
                <p className="text-gray-500 text-[11px]">Blvd Lumumba, Maniema, Panzi</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 border border-gray-100">
                <span className="font-bold">Commune de Bagira</span>
                <p className="text-gray-500 text-[11px]">Zone Industrielle & Bwindi</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-50 border border-gray-100">
                <span className="font-bold">Presqu'île de Nguba</span>
                <p className="text-gray-500 text-[11px]">Résidences, Hôtels & Cliniques</p>
              </div>
            </div>
          </div>

          {/* RSE & Tri sélectif stats */}
          <div className="bg-white rounded-2xl p-4 border border-gray-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">
              Performances Environnementales
            </h4>
            <div className="space-y-2">
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Taux de valorisation des plastiques</span>
                  <span className="text-emerald-700 font-bold">88%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[88%]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span>Transformation biodéchets en compost</span>
                  <span className="text-emerald-700 font-bold">94%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 w-[94%]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-gray-500 font-mono">Dépôt Nord • Bukavu RDC</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#00a86b] text-white rounded-xl font-bold cursor-pointer hover:bg-[#00915c]"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
