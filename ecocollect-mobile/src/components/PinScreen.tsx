import { useState, useEffect } from 'react';
import { Delete, KeyRound, Info } from 'lucide-react';
import { EcoLogo } from './EcoLogo';

interface PinScreenProps {
  onValidate?: (role: 'collecteur' | 'superviseur') => void;
  onSuccess?: (pin: string, role: 'collecteur' | 'superviseur') => void;
  onBack?: () => void;
  onSkipToDashboard?: () => void;
}

export function PinScreen({
  onValidate,
  onSuccess,
  onSkipToDashboard,
}: PinScreenProps) {
  const [pin, setPin] = useState<string>('');
  const [showForgotModal, setShowForgotModal] = useState<boolean>(false);
  const [errorAnimation, setErrorAnimation] = useState<boolean>(false);

  // Allow physical keyboard typing
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (/^[0-9]$/.test(e.key)) {
        if (pin.length < 4) {
          setPin((prev) => prev + e.key);
        }
      } else if (e.key === 'Backspace') {
        setPin((prev) => prev.slice(0, -1));
      } else if (e.key === 'Enter') {
        if (pin.length === 4) {
          handleValidate();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pin]);

  const handleKeyPress = (digit: string) => {
    if (pin.length < 4) {
      setPin((prev) => prev + digit);
    }
  };

  const handleBackspace = () => {
    setPin((prev) => prev.slice(0, -1));
  };

  const handleValidate = (customPin?: string) => {
    const code = customPin || pin;
    if (code.length === 4) {
      const detectedRole = (code === '5678' || code === '9999') ? 'superviseur' : 'collecteur';
      if (onSuccess) {
        onSuccess(code, detectedRole);
      } else if (onValidate) {
        onValidate(detectedRole);
      }
    } else {
      setErrorAnimation(true);
      setTimeout(() => setErrorAnimation(false), 500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-screen w-full max-w-md mx-auto px-6 py-10 select-none bg-slate-50 border-x border-slate-200 shadow-sm">
      {/* Top Header with small logo */}
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 bg-white rounded-lg border border-slate-200 flex items-center justify-center mb-4 shadow-xs">
          <EcoLogo size="sm" showText={false} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight text-center">
          Code d'accès opérateur
        </h2>
        <p className="text-xs text-slate-400 font-medium mt-1">
          Identifiez-vous pour accéder au terminal
        </p>
      </div>

      {/* 4-Digit Boxes */}
      <div
        className={`flex items-center justify-center gap-3 my-6 ${
          errorAnimation ? 'animate-bounce' : ''
        }`}
      >
        {[0, 1, 2, 3].map((index) => {
          const isFilled = index < pin.length;
          return (
            <div
              key={index}
              className={`w-12 h-14 rounded-lg border flex items-center justify-center text-xl font-bold transition-all duration-150 ${
                isFilled
                  ? 'border-green-600 bg-white text-green-700 shadow-xs ring-2 ring-green-600/10'
                  : 'border-slate-200 bg-white text-slate-400 shadow-xs'
              }`}
            >
              {isFilled ? '●' : ''}
            </div>
          );
        })}
      </div>

      {/* Keypad */}
      <div className="w-full max-w-[280px]">
        <div className="grid grid-cols-3 gap-y-3.5 gap-x-3.5 place-items-center mb-6">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <button
              key={num}
              type="button"
              id={`keypad-${num}`}
              onClick={() => handleKeyPress(num)}
              className="w-16 h-16 rounded-xl bg-white hover:bg-slate-100 active:scale-95 text-slate-800 text-xl font-bold flex items-center justify-center transition-all cursor-pointer shadow-xs border border-slate-200"
            >
              {num}
            </button>
          ))}

          {/* Empty spacer on left */}
          <div className="w-16 h-16" />

          {/* 0 */}
          <button
            type="button"
            id="keypad-0"
            onClick={() => handleKeyPress('0')}
            className="w-16 h-16 rounded-xl bg-white hover:bg-slate-100 active:scale-95 text-slate-800 text-xl font-bold flex items-center justify-center transition-all cursor-pointer shadow-xs border border-slate-200"
          >
            0
          </button>

          {/* Backspace */}
          <button
            type="button"
            id="keypad-backspace"
            onClick={handleBackspace}
            aria-label="Effacer le chiffre"
            className="w-16 h-16 rounded-xl bg-white hover:bg-slate-100 active:scale-95 text-slate-700 flex items-center justify-center transition-all cursor-pointer shadow-xs border border-slate-200"
          >
            <Delete className="w-5 h-5 stroke-[1.8]" />
          </button>
        </div>

        {/* Validate Button */}
        <button
          type="button"
          id="pin-validate-btn"
          disabled={pin.length !== 4}
          onClick={() => handleValidate()}
          className={`w-full py-3.5 px-6 rounded-lg font-bold text-sm tracking-wide uppercase transition-all shadow-sm cursor-pointer ${
            pin.length === 4
              ? 'bg-green-600 text-white hover:bg-green-700 active:scale-[0.99]'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          Valider
        </button>

        {/* Code Oublié and Skip links */}
        <div className="text-center mt-4 space-y-2">
          <div>
            <button
              type="button"
              onClick={() => setShowForgotModal(true)}
              className="text-slate-600 hover:text-green-700 font-semibold text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <KeyRound className="w-3.5 h-3.5 text-green-600" />
              <span>Code oublié ? (Accès démo)</span>
            </button>
          </div>

          {onSkipToDashboard && (
            <div>
              <button
                type="button"
                onClick={onSkipToDashboard}
                className="text-[11px] text-slate-400 hover:text-slate-600 transition-colors cursor-pointer uppercase tracking-wider"
              >
                Passer au tableau de bord
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Demo Credentials Helper Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xs w-full p-6 shadow-xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center gap-2.5 text-[#006241] font-bold text-lg mb-3">
              <Info className="w-5 h-5 text-[#00a86b]" />
              <span>Codes d'accès démo</span>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Pour vous connecter et tester l'application d'entreprise :
            </p>

            <div className="space-y-2 mb-5">
              <button
                type="button"
                onClick={() => {
                  setPin('1234');
                  setShowForgotModal(false);
                  handleValidate('1234');
                }}
                className="w-full text-left p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#006241]">
                    Équipe Terrain (CAM-04)
                  </span>
                  <span className="font-mono bg-white px-2 py-0.5 rounded text-xs font-bold border border-emerald-300">
                    1234
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Chauffeur & éboueurs • Collecte & Tri
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPin('5678');
                  setShowForgotModal(false);
                  handleValidate('5678');
                }}
                className="w-full text-left p-3 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-blue-900">
                    Superviseur Dépôt
                  </span>
                  <span className="font-mono bg-white px-2 py-0.5 rounded text-xs font-bold border border-blue-300">
                    5678
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Gestion quotidienne, ONEC & affectations
                </p>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 font-semibold text-gray-700 rounded-xl text-sm transition-colors cursor-pointer"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
