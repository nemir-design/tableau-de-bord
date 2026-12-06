import { Menu, HelpCircle, Settings, RefreshCw } from 'lucide-react';
import { UserRole, PortalPerspective } from '../types';

interface MobileHeaderProps {
  role?: UserRole;
  perspective: PortalPerspective;
  onTogglePerspective?: () => void;
  onOpenMenu: () => void;
  onOpenAssistance?: () => void;
  onOpenReglages?: () => void;
  onSync?: () => void;
  isSyncing?: boolean;
  isOffline?: boolean;
}

export function MobileHeader({
  perspective,
  onOpenMenu,
  onOpenAssistance,
  onOpenReglages,
  onSync,
  isSyncing = false,
  isOffline = false,
}: MobileHeaderProps) {
  const isEntreprise = perspective === 'entreprise';

  return (
    <div className="w-full py-2.5 px-3 sm:px-4 bg-white border-b border-slate-200 select-none">
      {/* Top Bar with menu, brand title, and action buttons */}
      <div className="flex items-center justify-between">
        {/* Menu button */}
        <button
          id="menu-drawer-btn"
          type="button"
          onClick={onOpenMenu}
          aria-label="Menu principal"
          className="w-9 h-9 rounded-xl hover:bg-slate-100 active:scale-95 flex items-center justify-center text-slate-700 transition-colors cursor-pointer border border-slate-200/80"
        >
          <Menu className="w-5 h-5 stroke-[2]" />
        </button>

        {/* Center Brand Title */}
        <div className="flex items-center gap-2">
          {isEntreprise ? (
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isOffline ? 'bg-amber-500' : 'bg-emerald-500 animate-pulse'
                }`}
              />
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 tracking-tight">
                EcoCollect Mobile
              </h1>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-black text-xs shadow-xs tracking-tighter bg-blue-800">
                NOVA
              </div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-sm font-extrabold text-slate-900 tracking-tight">
                  Régulation Mairie
                </h1>
                <span className="w-2 h-2 rounded-full bg-blue-600" />
              </div>
            </div>
          )}
          <span className="hidden xs:inline-block px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[9px] rounded font-bold uppercase border border-slate-200">
            Bukavu
          </span>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-1">
          {onSync && (
            <button
              id="header-sync-btn"
              type="button"
              onClick={onSync}
              aria-label="Synchronisation"
              title="Synchroniser avec NOVA"
              className="w-8 h-8 rounded-lg hover:bg-slate-100 active:scale-95 flex items-center justify-center text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer border border-slate-200/80"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-emerald-600' : ''}`} />
            </button>
          )}

          {onOpenReglages && (
            <button
              id="header-reglages-btn"
              type="button"
              onClick={onOpenReglages}
              aria-label="Réglages"
              title="Paramètres"
              className="w-9 h-9 rounded-xl hover:bg-slate-100 active:scale-95 flex items-center justify-center text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer border border-slate-200/80"
            >
              <Settings className="w-4.5 h-4.5 stroke-[2]" />
            </button>
          )}

          {onOpenAssistance && (
            <button
              id="header-assistance-btn"
              type="button"
              onClick={onOpenAssistance}
              aria-label="Assistance"
              title="Aide & Guide du portail"
              className="w-8 h-8 rounded-lg hover:bg-slate-100 active:scale-95 flex items-center justify-center text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer border border-slate-200/80"
            >
              <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
