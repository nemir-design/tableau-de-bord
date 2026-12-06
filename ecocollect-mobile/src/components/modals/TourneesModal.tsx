import { useState } from 'react';
import {
  X,
  MapPin,
  Truck,
  CheckCircle2,
  Navigation,
  Check,
  RotateCw,
} from 'lucide-react';

interface TourneesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface EtapeTournee {
  id: string;
  secteur: string;
  menagesPresents: number;
  statut: 'Terminé' | 'En cours' | 'À venir';
  horaire: string;
  volumeEstimeKg: number;
  observations: string;
}

export function TourneesModal({ isOpen, onClose }: TourneesModalProps) {
  const [etapes, setEtapes] = useState<EtapeTournee[]>([
    {
      id: 'ET-1',
      secteur: 'Kadutu • Avenue de la Paix',
      menagesPresents: 18,
      statut: 'Terminé',
      horaire: '07:00 - 07:45',
      volumeEstimeKg: 140,
      observations: 'Tous les bacs sortis à l’heure.',
    },
    {
      id: 'ET-2',
      secteur: 'Kadutu • Rue Kahuzi-Biega & Carrefour',
      menagesPresents: 22,
      statut: 'En cours',
      horaire: '07:45 - 08:45',
      volumeEstimeKg: 190,
      observations: 'Ruelle étroite, marche arrière nécessaire.',
    },
    {
      id: 'ET-3',
      secteur: 'Kadutu • Place du Marché & Nyamugo',
      menagesPresents: 25,
      statut: 'À venir',
      horaire: '09:00 - 10:15',
      volumeEstimeKg: 280,
      observations: 'Commerces & points de tri prioritaires.',
    },
    {
      id: 'ET-4',
      secteur: 'Ibanda • Boulevard Lumumba & Résidences',
      menagesPresents: 20,
      statut: 'À venir',
      horaire: '10:30 - 12:00',
      volumeEstimeKg: 220,
      observations: 'Bacs à roulettes 240L et cartons.',
    },
  ]);

  if (!isOpen) return null;

  const totalMenages = etapes.reduce((acc, e) => acc + e.menagesPresents, 0);
  const termines = etapes.filter((e) => e.statut === 'Terminé');
  const menagesCollectes = termines.reduce(
    (acc, e) => acc + e.menagesPresents,
    0
  );
  const pourcentage = Math.round((menagesCollectes / totalMenages) * 100);

  const toggleEtape = (id: string) => {
    setEtapes((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          const next =
            e.statut === 'Terminé'
              ? 'À venir'
              : e.statut === 'À venir'
              ? 'En cours'
              : 'Terminé';
          return { ...e, statut: next };
        }
        return e;
      })
    );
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
              <Navigation className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Circuit & Tournée du Jour
              </h2>
              <p className="text-xs text-slate-500">
                CAM-04 (Kadutu / Ibanda) • 85 ménages prévus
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

        {/* Progress Gauge */}
        <div className="p-4 bg-emerald-50/70 border-b border-emerald-100">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span>Progression de la tournée</span>
            <span className="text-[#00874e] font-mono text-sm">
              {menagesCollectes} / {totalMenages} ménages ({pourcentage}%)
            </span>
          </div>
          <div className="w-full h-3 bg-emerald-200/60 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#00874e] to-[#00c853] transition-all duration-500 rounded-full"
              style={{ width: `${pourcentage}%` }}
            />
          </div>
        </div>

        {/* Interactive Stylized Map View */}
        <div className="p-4 bg-[#0e1e33] text-white relative overflow-hidden shrink-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              GPS Circuit Actif • Bukavu Kadutu
            </span>
            <span className="text-[11px] text-slate-300 font-mono bg-slate-800/80 px-2 py-0.5 rounded">
              CAM-04 : -2.5012, 28.8510
            </span>
          </div>

          {/* Stylized Vector Route representation */}
          <div className="h-32 w-full bg-slate-900/90 rounded-2xl p-3 border border-slate-700/60 relative flex flex-col justify-between">
            {/* Grid overlay lines */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px]" />

            {/* SVG Itinerary line */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 30 90 Q 90 20, 160 60 T 260 40 T 360 70"
                fill="none"
                stroke="#10b981"
                strokeWidth="3"
                strokeDasharray="6 4"
                className="animate-pulse"
              />
            </svg>

            {/* Waypoints along route */}
            <div className="flex items-center justify-between relative z-10 pt-2 px-2">
              <div className="flex flex-col items-center">
                <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-900 font-bold text-xs flex items-center justify-center shadow-md">
                  ✓
                </span>
                <span className="text-[10px] text-emerald-300 mt-1 font-semibold">
                  Dépôt Nord
                </span>
              </div>

              <div className="flex flex-col items-center">
                <span className="w-7 h-7 rounded-full bg-emerald-400 text-slate-900 font-black text-xs flex items-center justify-center shadow-lg border-2 border-white animate-bounce">
                  <Truck className="w-4 h-4" />
                </span>
                <span className="text-[10px] text-white mt-1 font-bold">
                  Secteur 2 (En cours)
                </span>
              </div>

              <div className="flex flex-col items-center">
                <span className="w-6 h-6 rounded-full bg-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center border border-slate-500">
                  3
                </span>
                <span className="text-[10px] text-slate-400 mt-1">Marché</span>
              </div>

              <div className="flex flex-col items-center">
                <span className="w-6 h-6 rounded-full bg-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center border border-slate-500">
                  4
                </span>
                <span className="text-[10px] text-slate-400 mt-1">Lumumba</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 relative z-10 pt-2 border-t border-slate-800">
              <span>Vitesse moy: 14 km/h</span>
              <span>Prochain arrêt: Marché de Kadutu</span>
              <span className="text-emerald-400 font-bold">Retour estimé: 13:15</span>
            </div>
          </div>
        </div>

        {/* Etapes List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
            Points de passage séquentiels
          </h3>

          {etapes.map((et, idx) => (
            <div
              key={et.id}
              onClick={() => toggleEtape(et.id)}
              className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                et.statut === 'Terminé'
                  ? 'bg-emerald-50/50 border-emerald-200'
                  : et.statut === 'En cours'
                  ? 'bg-blue-50/70 border-blue-300 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-emerald-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                      et.statut === 'Terminé'
                        ? 'bg-emerald-600 text-white'
                        : et.statut === 'En cours'
                        ? 'bg-blue-600 text-white animate-pulse'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {et.statut === 'Terminé' ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div>
                    <h4 className="font-bold text-sm text-slate-900">
                      {et.secteur}
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {et.observations}
                    </p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-600">
                      <span>🕒 {et.horaire}</span>
                      <span>🏠 {et.menagesPresents} ménages</span>
                      <span className="font-semibold text-emerald-700">
                        ⚖️ ~{et.volumeEstimeKg} kg
                      </span>
                    </div>
                  </div>
                </div>

                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    et.statut === 'Terminé'
                      ? 'bg-emerald-100 text-emerald-800'
                      : et.statut === 'En cours'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {et.statut}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Cliquez sur une étape pour changer son statut.
          </span>
          <button
            onClick={() => {
              setEtapes((prev) =>
                prev.map((e) => ({ ...e, statut: 'Terminé' }))
              );
            }}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-900 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl cursor-pointer"
          >
            Tout Valider
          </button>
        </div>
      </div>
    </div>
  );
}
