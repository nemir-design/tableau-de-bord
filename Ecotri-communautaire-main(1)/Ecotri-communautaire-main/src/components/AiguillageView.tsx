import React from 'react';
import { Home, Store, Building, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { UserRole } from '../types';
import { motion } from 'motion/react';

interface AiguillageViewProps {
  selectedRole: UserRole | null;
  onSelectRole: (role: UserRole) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function AiguillageView({
  selectedRole,
  onSelectRole,
  onNext,
  onBack,
}: AiguillageViewProps) {
  const options = [
    {
      id: 'menage' as UserRole,
      title: 'Créer un compte ménage',
      desc: "Rejoignez la communauté EcoTri et commencez à valoriser vos déchets dès aujourd'hui au sein de votre foyer.",
      icon: Home,
      color: 'bg-eco-light text-eco-dark border-eco-green/25',
      tag: 'Citoyen / Foyer',
    },
    {
      id: 'commerce' as UserRole,
      title: 'Inscrivez votre commerce',
      desc: 'Inscrivez votre commerce pour rejoindre la communauté éco-responsable, valoriser vos actions RSE et attirer des clients engagés.',
      icon: Store,
      color: 'bg-amber-50 text-amber-700 border-amber-100',
      tag: 'Boutique / Resto',
    },
    {
      id: 'organisation' as UserRole,
      title: 'Inscrivez votre organisation',
      desc: 'Inscrivez votre entreprise, école ou administration pour coordonner le tri collectif et organiser des collectes à grand volume.',
      icon: Building,
      color: 'bg-blue-50 text-blue-700 border-blue-100',
      tag: 'Entreprise / Institution',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f3f4f6] py-8 px-4 flex flex-col font-sans text-text-main">
      {/* Top Header Navigation */}
      <div className="max-w-md mx-auto w-full flex items-center justify-between mb-8">
        <button
          id="btn-back-onboarding"
          onClick={onBack}
          className="p-2 hover:bg-white rounded-full transition-colors text-text-muted flex items-center text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          <span>Retour</span>
        </button>
        <span className="text-xs font-bold text-text-muted font-mono bg-white px-2 py-1 rounded-md border border-neutral-200/50">Étape 1 sur 3</span>
      </div>

      {/* Main Container */}
      <div className="max-w-md mx-auto w-full flex-1 flex flex-col justify-center">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-eco-dark tracking-tight">
            Qui êtes-vous ?
          </h2>
          <p className="text-text-muted text-sm mt-2 max-w-xs mx-auto">
            Sélectionnez votre profil d'éco-citoyen pour accéder au formulaire adapté à votre activité.
          </p>
        </div>

        {/* Roles options cards */}
        <div className="space-y-4">
          {options.map((option, idx) => {
            const Icon = option.icon;
            const isSelected = selectedRole === option.id;

            return (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, duration: 0.4 }}
                onClick={() => onSelectRole(option.id)}
                className={`group cursor-pointer p-5 rounded-2xl border-2 transition-all relative overflow-hidden flex items-start space-x-4 ${
                  isSelected
                    ? 'border-eco-green bg-eco-light/30 shadow-md shadow-eco-light'
                    : 'border-neutral-250 bg-white hover:border-eco-green/40 hover:shadow-xs'
                }`}
              >
                {/* Accent background highlight */}
                {isSelected && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-eco-light rounded-bl-full -z-10" />
                )}

                {/* Left Profile Icon */}
                <div className={`p-3 rounded-xl border ${option.color} group-hover:scale-105 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pr-6">
                  <span className="text-[10px] font-bold text-text-muted tracking-wider uppercase">
                    {option.tag}
                  </span>
                  <h3 className="font-bold text-text-main text-base leading-tight mt-0.5">
                    {option.title}
                  </h3>
                  <p className="text-xs text-text-muted mt-1 leading-relaxed">
                    {option.desc}
                  </p>
                </div>

                {/* Selection indicator bubble */}
                <div className="absolute top-4 right-4">
                  {isSelected ? (
                    <CheckCircle className="w-5 h-5 text-eco-green fill-eco-light/30" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-neutral-200 group-hover:border-eco-green/30" />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Button space */}
      <div className="max-w-md mx-auto w-full mt-10">
        <button
          id="btn-next-form"
          disabled={!selectedRole}
          onClick={onNext}
          className={`w-full py-4 px-6 rounded-3xl font-bold flex items-center justify-center space-x-2 transition-all duration-300 ${
            selectedRole
              ? 'bg-eco-dark hover:bg-eco-green text-white shadow-md cursor-pointer active:scale-98'
              : 'bg-neutral-200 text-neutral-450 cursor-not-allowed'
          }`}
        >
          <span>Continuer l'inscription</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
