import React, { useState, useEffect, useRef } from 'react';
import { Mail, ShieldCheck, RefreshCw, KeyRound, ArrowRight, Sparkles } from 'lucide-react';
import { UserProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import EcoTriLogo from './EcoTriLogo';

interface OtpVerificationViewProps {
  profile: any;
  onVerifySuccess: () => void;
  onBackToReg: () => void;
}

export default function OtpVerificationView({
  profile,
  onVerifySuccess,
  onBackToReg
}: OtpVerificationViewProps) {
  const [inputCode, setInputCode] = useState(['', '', '', '']); // 4-digit OTP code input
  const [errorText, setErrorText] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [isSuccessState, setIsSuccessState] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  
  // 10 minutes count-down (600 seconds)
  const [timeLeft, setTimeLeft] = useState(600);

  // References for focus shifting
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  // Target email/phone determined by role
  const targetContact = profile.phone || profile.email || 'votre numéro de téléphone';

  // Timer run loop
  useEffect(() => {
    if (timeLeft <= 0 || isSuccessState) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, isSuccessState]);

  // Formatter for MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleInputChange = (idx: number, val: string) => {
    // Keep only digits
    const cleaned = val.replace(/[^0-9]/g, '');
    if (!cleaned) return;

    const newInput = [...inputCode];
    newInput[idx] = cleaned.charAt(cleaned.length - 1); // take last character
    setInputCode(newInput);
    setErrorText('');

    // Auto focus next
    if (idx < 3) {
      inputRefs[idx + 1].current?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      const newInput = [...inputCode];
      
      if (!newInput[idx] && idx > 0) {
        // focus previous and clear it
        newInput[idx - 1] = '';
        setInputCode(newInput);
        inputRefs[idx - 1].current?.focus();
      } else {
        newInput[idx] = '';
        setInputCode(newInput);
      }
      setErrorText('');
    }
  };

  const verifySubmittedCode = () => {
    const fullInput = inputCode.join('');
    
    if (fullInput.length < 4) {
      setErrorText('Veuillez entrer les 4 chiffres de votre code de confirmation.');
      return;
    }

    // Accept valid 4 digits
    setIsSuccessState(true);
  };

  const handleResendCode = () => {
    setIsResending(true);
    setErrorText('');
    setInputCode(['', '', '', '']);
    setResendSuccess(false);
    
    setTimeout(() => {
      setTimeLeft(600); // Reset timer
      setIsResending(false);
      setResendSuccess(true);
      setTimeout(() => setResendSuccess(false), 4000);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col items-center justify-center p-4 font-sans text-text-main">
      
      <div className="max-w-md w-full my-6">
        
        <AnimatePresence mode="wait">
          {!isSuccessState ? (
            /* OTP Verification Screen */
            <motion.div
              key="otp-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-neutral-200/50 rounded-3xl p-6 md:p-8 shadow-xs flex flex-col space-y-6 text-left"
            >
              <div className="flex items-center space-x-3">
                <img
                  src="/ecotri_logo.jpg"
                  alt="EcoTri Logo"
                  className="w-12 h-12 rounded-xl object-cover shadow-sm border border-emerald-500/20"
                />
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-eco-dark">Validation du compte</h3>
                  <p className="text-xs text-text-muted font-bold uppercase tracking-wider">Étape 3 sur 3</p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-semibold text-text-main">
                  Saisissez le code de validation reçu par SMS.
                </p>
                <p className="text-xs text-text-muted leading-relaxed">
                  Un code à 4 chiffres a été transmis à <span className="font-bold text-text-main">{targetContact}</span> pour activer définitivement votre profil EcoTri.
                </p>
              </div>

              {/* INPUT CODE GRID */}
              <div className="space-y-3">
                <div className="flex justify-center space-x-4 py-2">
                  {inputCode.map((char, index) => (
                    <input
                      key={index}
                      ref={inputRefs[index]}
                      type="text"
                      maxLength={1}
                      pattern="[0-9]*"
                      inputMode="numeric"
                      value={char}
                      onChange={(e) => handleInputChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-14 h-14 bg-eco-gray border-2 border-neutral-200 focus:border-eco-green focus:bg-white rounded-xl text-center text-xl font-extrabold focus:outline-hidden transition-all"
                    />
                  ))}
                </div>

                {/* Counter and resend prompt */}
                <div className="flex items-center justify-between text-xs px-1">
                  <span className="text-text-muted flex items-center space-x-1.5 font-medium">
                    <span>Valide pendant :</span>
                    <span className="font-mono font-bold text-eco-green bg-eco-light px-1.5 py-0.5 rounded-sm">
                      {formatTime(timeLeft)}
                    </span>
                  </span>

                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={isResending || timeLeft > 540} // Allow resend after 1 min has elapsed
                    className={`font-bold flex items-center space-x-1 ${
                      isResending || timeLeft > 540
                        ? 'text-neutral-300 cursor-not-allowed'
                        : 'text-eco-green hover:text-eco-dark hover:underline cursor-pointer'
                    }`}
                  >
                    {isResending ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <span>Renvoyer le code</span>
                    )}
                  </button>
                </div>

                {resendSuccess && (
                  <p className="text-[11px] text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg text-center font-semibold">
                    ✓ Un nouveau code a été renvoyé avec succès par SMS.
                  </p>
                )}
              </div>

              {/* Input error hud */}
              {errorText && (
                <div className="bg-red-50 text-red-700 p-3 rounded-xl text-xs font-semibold text-center animate-shake border border-red-200/50">
                  ❌ {errorText}
                </div>
              )}

              {/* Action trigger buttons */}
              <div className="pt-2 space-y-3">
                <button
                  id="btn-verify-otp"
                  onClick={verifySubmittedCode}
                  className="w-full bg-eco-dark hover:bg-eco-green active:scale-98 text-white py-4 px-6 rounded-2xl font-black flex items-center justify-center space-x-2 shadow-xs transition-all duration-350 cursor-pointer"
                >
                  <ShieldCheck className="w-5 h-5 text-eco-light animate-pulse" />
                  <span className="text-base">Confirmer l’inscription</span>
                </button>

                <button
                  onClick={onBackToReg}
                  className="w-full text-text-muted hover:text-text-main text-xs py-1 text-center font-bold hover:underline"
                >
                  Modifier mes coordonnées d'inscription
                </button>
              </div>
            </motion.div>
          ) : (
            /* Registration success Card */
            <motion.div
              key="success-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-neutral-200/50 rounded-3xl p-8 shadow-sm flex flex-col items-center text-center space-y-6 animate-fade-in"
            >
              {/* Green Lottie replacement animation circle */}
              <div className="w-20 h-20 bg-eco-light rounded-full flex items-center justify-center relative">
                <span className="absolute inset-0 bg-eco-green rounded-full animate-ping scale-95 opacity-20" />
                <div className="w-14 h-14 bg-eco-dark rounded-full flex items-center justify-center text-white text-3xl font-bold relative z-10 shadow-md">
                  ✔️
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] uppercase font-bold text-eco-green bg-eco-light py-1 px-3 rounded-full border border-eco-green/25 tracking-wider inline-flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 animate-pulse text-yellow-500" />
                  <span>Nouveau Compte Activé</span>
                </span>
                <h3 className="text-2xl font-black text-eco-dark leading-tight">
                  Inscription validée !
                </h3>
                <p className="text-sm text-text-muted leading-relaxed max-w-sm font-medium">
                  Félicitations et bienvenue au sein de la communauté <span className="font-extrabold text-[#1e8a3b]">EcoTri Bukavu</span> ! Votre compte citoyen est désormais pleinement actif. Ensemble, collaborons pour rendre notre ville plus propre, plus agréable et plus durable au quotidien.
                </p>
              </div>

              {/* Action trigger button to dashboard */}
              <button
                id="btn-access-app"
                onClick={onVerifySuccess}
                className="w-full bg-eco-dark hover:bg-eco-green active:scale-98 p-4 rounded-2xl text-white font-black flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transition-all duration-350"
              >
                <span>Accéder à l'application</span>
                <ArrowRight className="w-5 h-5 text-eco-light" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
