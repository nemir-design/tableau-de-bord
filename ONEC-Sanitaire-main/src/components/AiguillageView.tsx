import React from 'react';
import { Users, Stethoscope, Building2, ShieldAlert, ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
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
      id: 'superviseur_zone' as UserRole,
      title: 'Superviseur de Zone (BCZS / DPS)',
      desc: 'Supervision et coordination des Relais Communautaires (RECO), diffusion des directives sanitaires et gestion de la riposte en Zone de Santé.',
      icon: ShieldAlert,
      color: 'bg-red-100 text-red-900 border-red-300',
      tag: 'Supervision & Directives Zone',
    },
    {
      id: 'relais_communautaire' as UserRole,
      title: 'Relais Communautaire (RECO)',
      desc: 'Agent de première ligne pour la surveillance épidémiologique communautaire, le recensement des foyers et les alertes d’hygiène.',
      icon: Users,
      color: 'bg-red-50 text-red-700 border-red-200',
      tag: 'Sentinelle de Quartier / RECO',
    },
    {
      id: 'centre_sante' as UserRole,
      title: 'Centre Sanitaire / CS',
      desc: 'Structure médicale de premier échelon pour les consultations, la détection des cas de maladies et la gestion des déchets biomédicaux.',
      icon: Stethoscope,
      color: 'bg-red-50 text-red-800 border-red-200',
      tag: 'Soins Primaires & Triage',
    },
    {
      id: 'hopital' as UserRole,
      title: 'Hôpital (HGR / Clinique)',
      desc: 'Hôpital Général de Référence ou clinique spécialisée pour l’hospitalisation, les urgences sanitaires et la coordination de riposte.',
      icon: Building2,
      color: 'bg-slate-50 text-slate-800 border-slate-200',
      tag: 'Établissement Hospitalier',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] py-8 px-4 flex flex-col font-sans text-slate-900">
      {/* Top Header Navigation */}
      <div className="max-w-md mx-auto w-full flex items-center justify-between mb-8">
        <button
          id="btn-back-onboarding"
          onClick={onBack}
          className="p-2 hover:bg-white rounded-full transition-colors text-slate-600 flex items-center text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          <span>Retour</span>
        </button>
        <span className="text-xs font-bold text-slate-600 font-mono bg-white px-2 py-1 rounded-md border border-neutral-200/60 shadow-3xs">Étape 1 sur 3</span>
      </div>

      {/* Main Container */}
      <div className="max-w-md mx-auto w-full flex-1 flex flex-col justify-center">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-slate-950 tracking-tight font-sans">
            Sélectionnez votre structure
          </h2>
          <p className="text-slate-600 text-sm mt-2 max-w-xs mx-auto">
            Indiquez si vous êtes un Relais Communautaire, un Centre Sanitaire ou un Hôpital pour configurer vos outils de surveillance.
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
                    ? 'border-red-500 bg-red-50/40 shadow-md shadow-red-100/50'
                    : 'border-slate-200 bg-white hover:border-red-300 hover:shadow-xs'
                }`}
              >
                {/* Accent background highlight */}
                {isSelected && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-red-50 rounded-bl-full -z-10" />
                )}

                {/* Left Profile Icon */}
                <div className={`p-3 rounded-xl border ${option.color} group-hover:scale-105 transition-transform shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 pr-6">
                  <span className="text-[10px] font-bold text-red-600 tracking-wider uppercase font-mono">
                    {option.tag}
                  </span>
                  <h3 className="font-black text-slate-900 text-base leading-tight mt-0.5 font-sans">
                    {option.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {option.desc}
                  </p>
                </div>

                {/* Selection indicator bubble */}
                <div className="absolute top-4 right-4">
                  {isSelected ? (
                    <CheckCircle className="w-5 h-5 text-red-600 fill-red-100" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-250 group-hover:border-red-300" />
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
              ? 'bg-red-600 hover:bg-red-700 text-white shadow-md cursor-pointer active:scale-98'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          <span>Continuer l'inscription</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
