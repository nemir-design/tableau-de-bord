import { useState } from 'react';
import {
  X,
  Settings,
  Wifi,
  WifiOff,
  Bell,
  MapPin,
  CheckCircle,
} from 'lucide-react';
import { UserRole } from '../../types';

interface ReglagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: UserRole;
  onChangeRole: (newRole: UserRole) => void;
  isOfflineMode: boolean;
  onToggleOffline: () => void;
}

export function ReglagesModal({
  isOpen,
  onClose,
  role,
  onChangeRole,
  isOfflineMode,
  onToggleOffline,
}: ReglagesModalProps) {
  const [gpsPrecision, setGpsPrecision] = useState('Haute (1 seconde)');
  const [depotSelection, setDepotSelection] = useState(
    'Dépôt Nord (Kadutu - Bukavu)'
  );
  const [sonNotification, setSonNotification] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 select-none">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-slate-200 text-slate-800 flex items-center justify-center font-bold">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Paramètres de l'Application
              </h2>
              <p className="text-xs text-slate-500">
                Configuration terminal & synchronisation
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
          {/* Role Switching */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-gray-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">
              Mode d'affichage opérationnel
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => onChangeRole('collecteur')}
                className={`p-3 rounded-xl font-bold border transition-all text-left cursor-pointer ${
                  role === 'collecteur'
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                    : 'bg-white text-slate-700 border-gray-200 hover:bg-emerald-50'
                }`}
              >
                <div>🚚 Équipe Terrain</div>
                <div className="text-[10px] font-normal opacity-80 mt-0.5">
                  Camion #04 • Collecte & Tri
                </div>
              </button>
              <button
                onClick={() => onChangeRole('superviseur')}
                className={`p-3 rounded-xl font-bold border transition-all text-left cursor-pointer ${
                  role === 'superviseur'
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                    : 'bg-white text-slate-700 border-gray-200 hover:bg-emerald-50'
                }`}
              >
                <div>🛡️ Superviseur Dépôt</div>
                <div className="text-[10px] font-normal opacity-80 mt-0.5">
                  Gestion quotidienne ONEC
                </div>
              </button>
            </div>
          </div>

          {/* Offline Mode Switch */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isOfflineMode ? (
                <WifiOff className="w-5 h-5 text-amber-500" />
              ) : (
                <Wifi className="w-5 h-5 text-emerald-600" />
              )}
              <div>
                <p className="font-bold text-slate-900 text-sm">
                  Mode Hors-Ligne (Offline)
                </p>
                <p className="text-gray-500 text-[11px]">
                  Enregistre les pesées & bacs en mémoire locale
                </p>
              </div>
            </div>
            <button
              onClick={onToggleOffline}
              className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${
                isOfflineMode ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-transform ${
                  isOfflineMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Dépôt Selection */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-2">
            <label className="font-bold text-slate-900 block">
              Dépôt & Centre de Raccordement :
            </label>
            <select
              value={depotSelection}
              onChange={(e) => setDepotSelection(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="Dépôt Nord (Kadutu - Bukavu)">
                Dépôt Nord (Kadutu - Bukavu)
              </option>
              <option value="Dépôt Sud (Ibanda / Ruzizi)">
                Dépôt Sud (Ibanda / Ruzizi)
              </option>
              <option value="Centre de Tri & Compostage Bagira">
                Centre de Tri & Compostage Bagira
              </option>
            </select>
          </div>

          {/* GPS Config */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-2">
            <label className="font-bold text-slate-900 block">
              Précision Balise GPS Véhicule :
            </label>
            <select
              value={gpsPrecision}
              onChange={(e) => setGpsPrecision(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-gray-300 bg-white"
            >
              <option value="Haute (1 seconde)">
                Haute (Temps Réel - 1 seconde)
              </option>
              <option value="Standard (5 secondes)">
                Standard (Économie batterie - 5 secondes)
              </option>
              <option value="Basée sur les arrêts de collecte">
                Basée sur les arrêts bacs
              </option>
            </select>
          </div>

          {/* Notifications audio */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-600" />
              <span className="font-bold text-slate-800">
                Bip sonore à chaque bac scanné
              </span>
            </div>
            <input
              type="checkbox"
              checked={sonNotification}
              onChange={(e) => setSonNotification(e.target.checked)}
              className="w-4 h-4 accent-[#00a86b]"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
          <span className="text-gray-400">EcoCollect Mobile v2.4</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#00a86b] text-white rounded-xl font-bold cursor-pointer hover:bg-[#00915c]"
          >
            Enregistrer & Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
