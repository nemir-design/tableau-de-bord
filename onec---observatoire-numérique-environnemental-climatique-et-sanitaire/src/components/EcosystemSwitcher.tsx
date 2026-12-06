import React, { useState, useEffect } from 'react';
import { Layers, Building2, Truck, Recycle, Stethoscope, ChevronRight, Sparkles, ExternalLink, ShieldCheck, ArrowLeft, RefreshCw } from 'lucide-react';
import { App as WasteOpsApp } from '../../../ecocollect-mobile/src/App';
import EcoTriApp from '../../../Ecotri-communautaire-main(1)/Ecotri-communautaire-main/src/App';
import OnecSanitaireApp from '../../../ONEC-Sanitaire-main/src/App';

export type AppId = 'nova' | 'wasteops' | 'ecotri' | 'sanitaire';

interface AppInfo {
  id: AppId;
  name: string;
  shortName: string;
  tagline: string;
  targetUser: string;
  color: string;
  activeBg: string;
  badge: string;
  icon: React.ReactNode;
}

export const APPS: AppInfo[] = [
  {
    id: 'nova',
    name: 'NOVA Observatoire Central',
    shortName: 'NOVA Observatoire',
    tagline: 'Mairie de Bukavu • Registre Officiel de la Ville • Dispatch & Décision',
    targetUser: 'Mairie, Bourgmestres & Décideurs',
    color: 'emerald',
    activeBg: 'bg-emerald-600 text-white shadow-emerald-500/20',
    badge: 'Mairie & SIG',
    icon: <Building2 className="w-4 h-4" />
  },
  {
    id: 'wasteops',
    name: 'ONEC WasteOps (EcoCollect)',
    shortName: 'WasteOps Collecte',
    tagline: 'Application Mobile Opérationnelle • Collecteurs, Camions & Superviseurs',
    targetUser: 'Équipes de Terrain & Entreprises',
    color: 'blue',
    activeBg: 'bg-blue-600 text-white shadow-blue-500/20',
    badge: 'Terrain / Mobile',
    icon: <Truck className="w-4 h-4" />
  },
  {
    id: 'ecotri',
    name: 'EcoTri Communautaire',
    shortName: 'EcoTri Citoyen',
    tagline: 'Portail Citoyen & Ménages • Recensement, Tri Sélectif, Valorisation Briquettes',
    targetUser: 'Ménages, Commerces & Citoyens',
    color: 'teal',
    activeBg: 'bg-teal-600 text-white shadow-teal-500/20',
    badge: 'Citoyens & Tri',
    icon: <Recycle className="w-4 h-4" />
  },
  {
    id: 'sanitaire',
    name: 'ONEC Sanitaire (ECSS)',
    shortName: 'ONEC Sanitaire',
    tagline: 'Veille Épidémiologique & Salubrité • Caniveaux, Choléra & Lac Kivu',
    targetUser: 'Relais Communautaires & Santé',
    color: 'rose',
    activeBg: 'bg-rose-600 text-white shadow-rose-500/20',
    badge: 'Santé Publique',
    icon: <Stethoscope className="w-4 h-4" />
  }
];

interface EcosystemSwitcherProps {
  currentApp: AppId;
  onSelectApp: (app: AppId) => void;
}

export const EcosystemSwitcherBar: React.FC<EcosystemSwitcherProps> = ({ currentApp, onSelectApp }) => {
  const activeAppInfo = APPS.find(a => a.id === currentApp) || APPS[0];

  return (
    <div className="bg-slate-900 border-b border-slate-800 text-white shrink-0 z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        {/* Brand & Ecosystem Label */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-slate-800 text-emerald-400 font-semibold tracking-wide border border-slate-700">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>Écosystème Bukavu</span>
          </div>
          <span className="hidden md:inline text-slate-400 text-[11px]">
            4 applications interconnectées en temps réel
          </span>
        </div>

        {/* 4 App Buttons */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 overflow-x-auto max-w-full">
          {APPS.map((app) => {
            const isActive = currentApp === app.id;
            return (
              <button
                key={app.id}
                onClick={() => onSelectApp(app.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md font-medium transition-all text-xs whitespace-nowrap ${
                  isActive
                    ? `${app.activeBg} font-bold shadow-sm`
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
                title={app.tagline}
              >
                {app.icon}
                <span>{app.shortName}</span>
                {isActive && (
                  <span className="ml-1 text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full font-mono">
                    Actif
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live sync indicator */}
        <div className="hidden lg:flex items-center gap-2 text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Bus Inter-Apps Connecté</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export const AppSubContainer: React.FC<{
  appId: AppId;
  onReturnToNova: () => void;
  children: React.ReactNode;
}> = ({ appId, onReturnToNova, children }) => {
  const info = APPS.find(a => a.id === appId) || APPS[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950">
      {/* Return & Sub-app Header banner */}
      <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between border-b border-slate-800 shadow-sm sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={onReturnToNova}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retour Observatoire NOVA</span>
          </button>
          <div className="h-4 w-[1px] bg-slate-700 hidden sm:block"></div>
          <div className="hidden sm:flex items-center gap-2 text-xs">
            <span className="font-bold text-slate-200">{info.name}</span>
            <span className="text-slate-400">• {info.tagline}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-mono text-[11px]">
            {info.targetUser}
          </span>
        </div>
      </div>

      {/* Main app embed */}
      <div className="flex-1 w-full relative">
        {children}
      </div>
    </div>
  );
};

export { WasteOpsApp, EcoTriApp, OnecSanitaireApp };
