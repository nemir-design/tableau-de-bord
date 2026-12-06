import { ArrowRight } from 'lucide-react';
import { EcoLogo } from './EcoLogo';

interface SplashScreenProps {
  onContinue?: () => void;
  onFinish?: () => void;
  onSkip?: () => void;
}

export function SplashScreen({ onContinue, onFinish, onSkip }: SplashScreenProps) {
  const handleProceed = () => {
    if (onFinish) onFinish();
    else if (onContinue) onContinue();
  };
  return (
    <div className="flex flex-col items-center justify-between min-h-screen w-full max-w-md mx-auto px-6 py-12 select-none bg-slate-50 border-x border-slate-200 shadow-sm">
      {/* Spacer */}
      <div className="h-6" />

      {/* Center Content */}
      <div className="flex flex-col items-center text-center w-full">
        {/* Logo in Clean Minimalist Framed White Card */}
        <div className="w-48 h-48 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-center mb-8">
          <EcoLogo size="hero" showText={true} />
        </div>

        {/* Brand Title */}
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight uppercase mb-3">
          EcoCollect Pro
        </h1>

        {/* Subtitle */}
        <p className="text-slate-500 text-sm leading-relaxed max-w-[280px]">
          Gestion intelligente et suivi en temps réel des collectes de déchets.
        </p>
      </div>

      {/* Bottom Action Button */}
      <div className="w-full pt-8 space-y-3">
        <button
          id="splash-continue-btn"
          onClick={handleProceed}
          className="w-full bg-green-600 hover:bg-green-700 active:scale-[0.99] text-white font-bold py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 shadow-sm transition-colors text-base cursor-pointer"
        >
          <span>Continuer</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>

        {onSkip && (
          <button
            type="button"
            onClick={onSkip}
            className="w-full py-2 text-xs font-semibold text-slate-400 hover:text-slate-700 transition-colors uppercase tracking-wider cursor-pointer"
          >
            Accès rapide démo
          </button>
        )}
      </div>
    </div>
  );
}
