import React from 'react';
import {
  Home,
  Inbox,
  Calendar,
  Truck,
  AlertTriangle,
  Building2
} from 'lucide-react';
import { EnterpriseTab } from '../types';

interface MainNavBarProps {
  activeTab: EnterpriseTab;
  onSelectTab: (tab: EnterpriseTab) => void;
  badgeDemandes?: number;
  badgeInterventions?: number;
  badgeSignalements?: number;
}

interface TabDef {
  id: EnterpriseTab;
  label: string;
  icon: React.ElementType;
  badge?: number;
}

export function MainNavBar({
  activeTab,
  onSelectTab,
  badgeDemandes = 0,
  badgeInterventions = 0,
  badgeSignalements = 0,
}: MainNavBarProps) {
  const tabs: TabDef[] = [
    { id: 'accueil', label: 'Accueil', icon: Home },
    { id: 'demandes', label: 'Demandes', icon: Inbox, badge: badgeDemandes },
    { id: 'ordre_du_jour', label: 'Ordre du jour', icon: Calendar },
    { id: 'interventions', label: 'Interventions', icon: Truck, badge: badgeInterventions },
    { id: 'signalements', label: 'Signalements', icon: AlertTriangle, badge: badgeSignalements },
    { id: 'entreprise', label: 'Entreprise', icon: Building2 },
  ];

  return (
    <nav className="w-full bg-white border-b border-slate-200 sticky top-0 z-20 shadow-2xs">
      <div className="max-w-xl mx-auto overflow-x-auto no-scrollbar py-1.5 px-2 flex items-center justify-between sm:justify-center gap-1 scroll-smooth">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              id={`nav-tab-${tab.id}`}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all select-none cursor-pointer flex-shrink-0 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
              <span>{tab.label}</span>

              {Boolean(tab.badge && tab.badge > 0) && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-amber-100 text-amber-900'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
