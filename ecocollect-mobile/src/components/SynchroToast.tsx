import { CheckCircle2, RefreshCw } from 'lucide-react';

interface SynchroToastProps {
  isSyncing: boolean;
  syncComplete: boolean;
  itemCount: number;
}

export function SynchroToast({
  isSyncing,
  syncComplete,
  itemCount,
}: SynchroToastProps) {
  if (!isSyncing && !syncComplete) return null;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-sm pointer-events-none select-none">
      <div className="bg-slate-900 text-white p-3.5 rounded-xl shadow-sm border border-slate-800 flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-200">
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
            syncComplete
              ? 'bg-slate-800 text-green-400'
              : 'bg-slate-800 text-blue-400'
          }`}
        >
          {syncComplete ? (
            <CheckCircle2 className="w-4 h-4 text-green-400" />
          ) : (
            <RefreshCw className="w-4 h-4 animate-spin text-green-400" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-white leading-tight">
            {syncComplete
              ? 'Synchronisation terminée'
              : 'Synchronisation cloud en cours...'}
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5 truncate">
            {syncComplete
              ? `${itemCount} enregistrements transmis au Dépôt Nord`
              : 'Transmission des bacs, pesées et GPS...'}
          </p>
        </div>
      </div>
    </div>
  );
}
