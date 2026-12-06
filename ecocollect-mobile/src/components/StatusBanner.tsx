import { Radio, Zap, UserCheck, Shield } from 'lucide-react';
import { UserRole } from '../types';

interface StatusBannerProps {
  role: UserRole;
  onCardClick?: () => void;
  onOpenMissionModal?: () => void;
  onOpenPeseeModal?: () => void;
  gpsActive?: boolean;
}

export function StatusBanner({
  role,
  onCardClick,
  onOpenMissionModal,
  onOpenPeseeModal,
  gpsActive = true,
}: StatusBannerProps) {
  const handleClick = () => {
    if (onCardClick) onCardClick();
    else if (onOpenMissionModal) onOpenMissionModal();
  };
  return (
    <div className="select-none">
      <div
        onClick={handleClick}
        className="relative w-full rounded-xl bg-slate-900 text-white p-4 shadow-sm border border-slate-800 cursor-pointer transition-all hover:border-slate-700"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {/* Avatar / Icon in clean rounded-lg */}
            <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700/80 flex items-center justify-center text-green-500 shrink-0">
              {role === 'superviseur' ? (
                <Shield className="w-5 h-5 stroke-[2]" />
              ) : (
                <UserCheck className="w-5 h-5 stroke-[2]" />
              )}
            </div>

            {/* Details */}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-green-600 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  {role === 'superviseur' ? 'Dépôt Nord • Bukavu' : 'Dépôt Nord'}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  Camion #04
                </span>
              </div>

              <h2 className="text-sm font-bold text-white tracking-tight truncate uppercase">
                EcoCollect Kivu Logistics
              </h2>

              <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                <span className="font-mono text-slate-300">EQ-924-CD</span>
                <span>•</span>
                <span>
                  {role === 'superviseur' ? 'Supervision' : 'Équipe A'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: GPS Badge */}
          <div className="shrink-0">
            <div
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded border text-[11px] font-semibold transition-colors ${
                gpsActive
                  ? 'bg-slate-800 text-green-400 border-slate-700'
                  : 'bg-slate-800/60 text-slate-500 border-slate-800'
              }`}
            >
              {role === 'superviseur' ? (
                <>
                  <Zap className="w-3 h-3 text-green-400 fill-green-400" />
                  <span className="tracking-wide">GPS Actif</span>
                </>
              ) : (
                <>
                  <Radio className="w-3 h-3 text-green-400 animate-pulse" />
                  <span className="tracking-wide">GPS OK</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
