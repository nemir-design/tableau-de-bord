import { Check, ArrowRight, Truck, ShieldCheck } from 'lucide-react';
import { EcoLogo } from './EcoLogo';
import { UserRole } from '../types';

interface ValidationScreenProps {
  initialRole?: UserRole;
  role?: UserRole;
  pin?: string;
  onContinue: (selectedRole?: UserRole) => void;
}

export function ValidationScreen({
  initialRole,
  role: propRole,
  pin,
  onContinue,
}: ValidationScreenProps) {
  const activeRole = propRole || initialRole || 'collecteur';

  return (
    <div className="flex flex-col min-h-screen w-full max-w-md mx-auto select-none bg-slate-50 border-x border-slate-200 shadow-sm">
      {/* Top App Bar with EcoCollect Logo */}
      <div className="w-full px-6 py-3.5 border-b border-slate-200 bg-white flex items-center">
        <EcoLogo size="sm" showText={true} />
      </div>

      {/* Main Container */}
      <div className="flex-1 px-4 py-8 flex flex-col justify-between">
        <div className="w-full bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col items-center text-center">
          {/* Minimalist Checkmark Circle */}
          <div className="w-20 h-20 rounded-full bg-green-50 border border-green-200 flex items-center justify-center mb-6">
            <Check className="w-10 h-10 text-green-600 stroke-[2.5]" />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-2">
            Code validé
          </h2>

          {/* Subtitle */}
          <p className="text-slate-500 text-sm leading-relaxed max-w-[260px] mb-6">
            Connexion réussie. Accès autorisé à l'interface opérationnelle.
          </p>

          {/* Quick Profile Confirmation Card */}
          <div className="w-full bg-slate-50 rounded-lg p-4 border border-slate-200 text-left mb-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-green-600 text-white flex items-center justify-center shrink-0">
                {activeRole === 'superviseur' ? (
                  <ShieldCheck className="w-5 h-5" />
                ) : (
                  <Truck className="w-5 h-5" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] text-green-700 font-bold uppercase tracking-wider">
                  Profil vérifié {pin ? `(Code: ${pin})` : ''}
                </p>
                <p className="text-xs font-bold text-slate-800 truncate">
                  {activeRole === 'superviseur'
                    ? 'Superviseur Logistique • Dépôt Nord'
                    : 'Équipe Terrain • Camion #04'}
                </p>
              </div>
            </div>
          </div>

          {/* Continuer Button */}
          <button
            id="validation-continue-btn"
            onClick={() => onContinue(activeRole)}
            className="w-full bg-green-600 hover:bg-green-700 active:scale-[0.99] text-white font-bold py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors text-sm uppercase tracking-wider cursor-pointer mb-6"
          >
            <span>Accéder à l'application</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </button>

          {/* Minimalist Progress Indicators */}
          <div className="flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-200" />
            <span className="w-2 h-2 rounded-full bg-green-600" />
            <span className="w-2 h-2 rounded-full bg-green-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
