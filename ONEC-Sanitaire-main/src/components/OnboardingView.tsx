import React from 'react';
import EcoTriLogo from './EcoTriLogo';
import { ArrowRight, Users, Github } from 'lucide-react';
import { motion } from 'motion/react';

interface OnboardingViewProps {
  onStart: () => void;
  onGitHubLogin?: () => void;
}

export default function OnboardingView({ onStart, onGitHubLogin }: OnboardingViewProps) {
  return (
    <div className="min-h-screen bg-linear-to-b from-red-50/60 via-white to-white flex flex-col items-center justify-between p-6 md:p-10 font-sans text-slate-900">
      {/* Spacer or top decor */}
      <div className="w-full flex justify-end">
        <span className="text-xs font-bold px-3 py-1 bg-red-50 text-red-700 rounded-full border border-red-200 uppercase tracking-wider">
          Bukavu Propre
        </span>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-md w-full text-center my-8">
        {/* Animated logo wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-8"
        >
          <EcoTriLogo size="lg" />
        </motion.div>

        {/* Text Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="space-y-4"
        >
          <h2 className="text-3xl font-black tracking-tight text-slate-950 font-sans leading-tight">
            Bienvenue sur <span className="text-red-600">EcoTri</span> Bukavu
          </h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-sm mx-auto">
            Rejoignez la communauté engagée pour un avenir plus propre pour la ville de Bukavu. Triez, signalez et transformez votre quartier ensemble.
          </p>
        </motion.div>

        {/* Active community badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-8 inline-flex items-center bg-white py-2 px-4 rounded-full shadow-xs border border-red-100 space-x-3 text-slate-900 text-xs font-semibold"
        >
          <div className="flex -space-x-2">
            <img
              src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=120&h=120"
              alt="Citoyenne Bukavu"
              className="w-7 h-7 rounded-full border-2 border-white object-cover"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120&h=120"
              alt="Citoyen Bukavu"
              className="w-7 h-7 rounded-full border-2 border-white object-cover"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&q=80&w=120&h=120"
              alt="Citoyenne Bukavu active"
              className="w-7 h-7 rounded-full border-2 border-white object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="w-7 h-7 rounded-full bg-red-600 border-2 border-white flex items-center justify-center text-[9px] text-white font-black">
              +2k
            </span>
          </div>
          <span className="text-slate-600">Citoyens actifs à Bukavu</span>
        </motion.div>
      </div>

      {/* Footer Button & Terms */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.7 }}
        className="w-full max-w-md space-y-5"
      >
        <div className="space-y-3">
          <button
            id="btn-commencer"
            onClick={onStart}
            className="w-full bg-red-600 hover:bg-red-700 active:scale-98 text-white py-4 px-6 rounded-3xl font-bold flex items-center justify-center space-x-2 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <span className="text-base">Commencer l'inscription</span>
            <ArrowRight className="w-5 h-5 text-white" />
          </button>

          {onGitHubLogin && (
            <>
              <div className="flex items-center py-2">
                <div className="flex-1 border-t border-neutral-200"></div>
                <span className="px-3 text-[10px] text-neutral-400 uppercase font-mono tracking-wider">ou</span>
                <div className="flex-1 border-t border-neutral-200"></div>
              </div>

              <button
                id="btn-github-login"
                onClick={onGitHubLogin}
                className="w-full bg-slate-900 hover:bg-slate-950 active:scale-98 text-white py-3.5 px-6 rounded-3xl font-bold flex items-center justify-center space-x-3 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer border border-slate-800"
              >
                <Github className="w-5 h-5 text-white" />
                <span className="text-sm">Continuer avec GitHub</span>
              </button>
            </>
          )}
        </div>

        <p className="text-xs text-center text-slate-500">
          En continuant, vous acceptez nos{' '}
          <span className="text-red-600 hover:underline cursor-pointer font-bold">
            Conditions d'utilisation
          </span>
        </p>
      </motion.div>
    </div>
  );
}
