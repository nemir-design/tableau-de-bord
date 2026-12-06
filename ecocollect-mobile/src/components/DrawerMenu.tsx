import React from 'react';
import {
  ChevronLeft,
  Home,
  User,
  Calendar,
  Inbox,
  Truck,
  FileText,
  AlertTriangle,
  Settings,
  LogOut,
  Building2,
  HelpCircle,
  ShieldCheck,
  Radio,
  Sparkles
} from 'lucide-react';
import { PortalPerspective, EnterpriseTab } from '../types';

interface DrawerMenuProps {
  isOpen: boolean;
  onClose: () => void;
  perspective: PortalPerspective;
  onTogglePerspective: () => void;
  onSelectTab: (tab: any) => void;
  onOpenAssistance?: () => void;
  onLogout?: () => void;
  isOfflineMode?: boolean;
  onToggleOffline?: () => void;
  currentTab?: EnterpriseTab;
}

export function DrawerMenu({
  isOpen,
  onClose,
  perspective,
  onTogglePerspective,
  onSelectTab,
  onOpenAssistance,
  onLogout,
  isOfflineMode = false,
  onToggleOffline,
  currentTab = 'accueil',
}: DrawerMenuProps) {
  if (!isOpen) return null;

  const isEntreprise = perspective === 'entreprise';

  const handleTabClick = (tabId: string) => {
    onSelectTab(tabId);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex select-none">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      {/* Drawer panel with green, blue and white harmonic palette and rounded right edge */}
      <div className="relative w-[82%] max-w-[315px] h-full bg-gradient-to-b from-[#064e3b] via-[#0d3e5e] to-[#08233e] text-white shadow-2xl flex flex-col z-10 animate-in slide-in-from-left duration-300 rounded-r-[2.2rem] overflow-hidden border-r border-white/20">
        {/* Subtle decorative glowing ambient orbs */}
        <div className="absolute top-0 right-0 w-44 h-44 bg-emerald-400/15 rounded-full blur-2xl pointer-events-none -mr-16 -mt-16" />
        <div className="absolute bottom-16 left-0 w-48 h-48 bg-blue-500/15 rounded-full blur-3xl pointer-events-none -ml-20" />

        {/* Top Profile Header */}
        <div className="pt-7 pb-5 px-5 relative flex items-center justify-between border-b border-white/15 bg-white/[0.04]">
          <div className="flex items-center gap-3.5 pr-2">
            {/* Circular avatar with white ring border */}
            <div className="relative shrink-0">
              <img
                src={
                  isEntreprise
                    ? "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80"
                    : "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80"
                }
                alt={isEntreprise ? "Justin Baraka" : "M. Kashosi Deo"}
                className="w-13 h-13 rounded-full border-2 border-white object-cover shadow-lg ring-2 ring-emerald-400/40"
                referrerPolicy="no-referrer"
              />
              <span
                className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-[#064e3b] ${
                  isOfflineMode ? 'bg-amber-400 ring-1 ring-amber-300' : 'bg-emerald-400 ring-1 ring-emerald-300'
                }`}
                title={isOfflineMode ? 'Mode Hors-Ligne' : 'Connecté'}
              />
            </div>

            {/* User credentials */}
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-black text-white tracking-tight truncate leading-tight">
                {isEntreprise ? 'Justin Baraka' : 'Deo Kashosi'}
              </h2>
              <p className="text-xs text-emerald-200/90 truncate font-medium">
                {isEntreprise ? 'justin.b@ecocollect.cd' : 'kashosi.deo@mairie.cd'}
              </p>
              <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-[10px] font-bold text-white tracking-wider backdrop-blur-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                <span>{isEntreprise ? 'ABC Collecte' : 'Inspecteur Mairie'}</span>
              </div>
            </div>
          </div>

          {/* Curved Back / Close Button Tab matching the screenshot */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer shadow-sm shrink-0"
          >
            <ChevronLeft className="w-5 h-5 text-white stroke-[2.5]" />
          </button>
        </div>

        {/* Perspective indicator: Green & Blue Harmony */}
        <div className="px-5 py-2.5 bg-black/20 border-b border-white/10 flex items-center text-xs backdrop-blur-xs">
          <div className="flex items-center gap-1.5 text-emerald-100 text-[11px] font-medium">
            <span className="text-white/70">Rôle :</span>
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              {isEntreprise ? 'Entreprise Agréée' : 'Régulation Mairie'}
            </span>
          </div>
        </div>

        {/* Navigation Menu Items List */}
        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1.5 scrollbar-none">
          {/* Home */}
          <button
            type="button"
            onClick={() => handleTabClick('accueil')}
            className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-[14.5px] transition-all text-left cursor-pointer group ${
              currentTab === 'accueil'
                ? 'bg-white text-emerald-950 font-black shadow-lg shadow-black/10'
                : 'text-white/90 hover:bg-white/10 hover:text-white font-medium'
            }`}
          >
            <Home
              className={`w-5 h-5 group-hover:scale-110 transition-transform shrink-0 ${
                currentTab === 'accueil' ? 'text-emerald-700' : 'text-emerald-300'
              }`}
            />
            <span className="flex-1">Accueil</span>
            {currentTab === 'accueil' && (
              <span className="w-2 h-2 rounded-full bg-emerald-600 shadow-xs" />
            )}
          </button>

          {/* Profile / Entreprise */}
          <button
            type="button"
            onClick={() => handleTabClick('entreprise')}
            className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-[14.5px] transition-all text-left cursor-pointer group ${
              currentTab === 'entreprise'
                ? 'bg-white text-emerald-950 font-black shadow-lg shadow-black/10'
                : 'text-white/90 hover:bg-white/10 hover:text-white font-medium'
            }`}
          >
            <User
              className={`w-5 h-5 group-hover:scale-110 transition-transform shrink-0 ${
                currentTab === 'entreprise' ? 'text-blue-700' : 'text-blue-300'
              }`}
            />
            <span className="flex-1">Mon Profil &amp; Équipe</span>
            {currentTab === 'entreprise' && (
              <span className="w-2 h-2 rounded-full bg-blue-600 shadow-xs" />
            )}
          </button>

          {/* Planning */}
          <button
            type="button"
            onClick={() => handleTabClick('ordre_du_jour')}
            className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-[14.5px] transition-all text-left cursor-pointer group ${
              currentTab === 'ordre_du_jour'
                ? 'bg-white text-emerald-950 font-black shadow-lg shadow-black/10'
                : 'text-white/90 hover:bg-white/10 hover:text-white font-medium'
            }`}
          >
            <Calendar
              className={`w-5 h-5 group-hover:scale-110 transition-transform shrink-0 ${
                currentTab === 'ordre_du_jour' ? 'text-emerald-700' : 'text-emerald-300'
              }`}
            />
            <span className="flex-1">Planning &amp; Tournées</span>
            {currentTab === 'ordre_du_jour' && (
              <span className="w-2 h-2 rounded-full bg-emerald-600 shadow-xs" />
            )}
          </button>

          {/* Interventions */}
          <button
            type="button"
            onClick={() => handleTabClick('interventions')}
            className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-[14.5px] transition-all text-left cursor-pointer group ${
              currentTab === 'interventions'
                ? 'bg-white text-emerald-950 font-black shadow-lg shadow-black/10'
                : 'text-white/90 hover:bg-white/10 hover:text-white font-medium'
            }`}
          >
            <Truck
              className={`w-5 h-5 group-hover:scale-110 transition-transform shrink-0 ${
                currentTab === 'interventions' ? 'text-emerald-700' : 'text-emerald-300'
              }`}
            />
            <span className="flex-1">Interventions Terrain</span>
            {currentTab === 'interventions' && (
              <span className="w-2 h-2 rounded-full bg-emerald-600 shadow-xs" />
            )}
          </button>

          {/* Historique des Rapports */}
          <button
            type="button"
            onClick={() => handleTabClick('historique_rapports')}
            className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-[14.5px] transition-all text-left cursor-pointer group ${
              currentTab === 'historique_rapports'
                ? 'bg-white text-emerald-950 font-black shadow-lg shadow-black/10'
                : 'text-white/90 hover:bg-white/10 hover:text-white font-medium'
            }`}
          >
            <FileText
              className={`w-5 h-5 group-hover:scale-110 transition-transform shrink-0 ${
                currentTab === 'historique_rapports' ? 'text-blue-700' : 'text-blue-300'
              }`}
            />
            <span className="flex-1">Historique des Rapports</span>
            {currentTab === 'historique_rapports' && (
              <span className="w-2 h-2 rounded-full bg-blue-600 shadow-xs" />
            )}
          </button>

          {/* Directives / Demandes Mairie */}
          <button
            type="button"
            onClick={() => handleTabClick('demandes')}
            className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-[14.5px] transition-all text-left cursor-pointer group ${
              currentTab === 'demandes'
                ? 'bg-white text-emerald-950 font-black shadow-lg shadow-black/10'
                : 'text-white/90 hover:bg-white/10 hover:text-white font-medium'
            }`}
          >
            <Inbox
              className={`w-5 h-5 group-hover:scale-110 transition-transform shrink-0 ${
                currentTab === 'demandes' ? 'text-blue-700' : 'text-blue-300'
              }`}
            />
            <span className="flex-1">Directives Mairie</span>
            {currentTab === 'demandes' && (
              <span className="w-2 h-2 rounded-full bg-blue-600 shadow-xs" />
            )}
          </button>

          {/* Signalements / Difficultés */}
          <button
            type="button"
            onClick={() => handleTabClick('signalements')}
            className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-[14.5px] transition-all text-left cursor-pointer group ${
              currentTab === 'signalements'
                ? 'bg-white text-emerald-950 font-black shadow-lg shadow-black/10'
                : 'text-white/90 hover:bg-white/10 hover:text-white font-medium'
            }`}
          >
            <AlertTriangle
              className={`w-5 h-5 group-hover:scale-110 transition-transform shrink-0 ${
                currentTab === 'signalements' ? 'text-amber-600' : 'text-amber-300'
              }`}
            />
            <span className="flex-1">Signalements de Problèmes</span>
            {currentTab === 'signalements' && (
              <span className="w-2 h-2 rounded-full bg-amber-500 shadow-xs" />
            )}
          </button>

          {/* Setting / Assistance */}
          <button
            type="button"
            onClick={() => {
              if (onOpenAssistance) onOpenAssistance();
              onClose();
            }}
            className="w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-[14.5px] font-medium text-white/90 hover:bg-white/10 hover:text-white transition-all text-left cursor-pointer group"
          >
            <Settings className="w-5 h-5 text-emerald-300 group-hover:scale-110 transition-transform shrink-0" />
            <span className="flex-1">Paramètres &amp; Guide</span>
          </button>
        </nav>

        {/* Footer: Log Out */}
        <div className="p-4 border-t border-white/15 bg-black/20">
          {/* Log Out button matching the screenshot */}
          <button
            type="button"
            onClick={() => {
              if (onLogout) onLogout();
              onClose();
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-[14.5px] font-bold text-white hover:bg-white/15 transition-all cursor-pointer group text-left"
          >
            <LogOut className="w-5 h-5 text-emerald-300 group-hover:-translate-x-0.5 transition-transform shrink-0" />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>
    </div>
  );
}
