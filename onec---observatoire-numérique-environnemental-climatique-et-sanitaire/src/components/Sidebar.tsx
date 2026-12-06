import React, { useState, useMemo } from 'react';
import {
  Home,
  CheckSquare,
  Activity,
  Users,
  Bell,
  Settings,
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  Sun,
  Moon,
  LogOut,
  Brain,
  MapPin,
  CloudRain,
  Waves,
  Stethoscope,
  Leaf,
  Trees,
  PlusCircle,
  Sparkles,
  Compass,
  BarChart3,
  Building2,
  Radio,
  Trash2,
  HeartPulse,
  User,
  ClipboardList,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { NavigationPage } from '../types';

export const Sidebar: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    store,
    theme,
    setTheme,
    activeRole,
    roleConfigs,
    isPoleAllowed,
    isPageAllowed,
    currentUserProfile,
    setIsProfileModalOpen,
    cityHouseholds,
    cityBusinesses,
  } = useStore();

  // Collapsed / Expanded state (persisted in localStorage)
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('bukaclean_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('bukaclean_sidebar_collapsed', String(next));
      } catch {}
      return next;
    });
  };

  const isDark = theme === 'dark';
  const currentRoleConfig = roleConfigs[activeRole] || roleConfigs['super_admin'];

  const handleThemeChange = (newTheme: 'dark' | 'light') => {
    setTheme(newTheme);
  };

  // 4 Grands Pôles Officiels de NOVA
  // 1. Déchets & Assainissement
  const poleDechets: { id: NavigationPage; label: string; icon: React.ReactNode; badgeCount?: number }[] = [
    {
      id: 'dispatch',
      label: 'Centre de Dispatch',
      icon: <Radio className="w-4 h-4" />,
      badgeCount: 6,
    },
    {
      id: 'city-registry',
      label: 'Registre de la Ville',
      icon: <ClipboardList className="w-4 h-4" />,
      badgeCount: (cityHouseholds?.length || 0) + (cityBusinesses?.length || 0),
    },
    {
      id: 'entreprises',
      label: 'Gestion des Entreprises',
      icon: <Building2 className="w-4 h-4" />,
    },
    {
      id: 'communes',
      label: 'Gestion des Communes',
      icon: <Users className="w-4 h-4" />,
    },
    {
      id: 'patch-data',
      label: 'Saisie & Pesées',
      icon: <CheckSquare className="w-4 h-4" />,
      badgeCount: 12,
    },
  ];

  // 2. Environnement
  const poleEnvironnement: { id: NavigationPage; label: string; icon: React.ReactNode; color: string }[] = [
    {
      id: 'lake-kivu',
      label: 'Lac Kivu & Eaux',
      color: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
      icon: <Waves className="w-3.5 h-3.5" />,
    },
    {
      id: 'weather',
      label: 'Crues & Érosion',
      color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      icon: <CloudRain className="w-3.5 h-3.5" />,
    },
    {
      id: 'environmental',
      label: 'Bilan & Pollution',
      color: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
      icon: <Leaf className="w-3.5 h-3.5" />,
    },
    {
      id: 'trees',
      label: 'Reboisement',
      color: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      icon: <Trees className="w-3.5 h-3.5" />,
    },
  ];

  // 3. Santé
  const poleSante: { id: NavigationPage; label: string; icon: React.ReactNode; badgeCount?: number }[] = [
    {
      id: 'sanitary',
      label: 'Surveillance Sanitaire',
      icon: <HeartPulse className="w-4 h-4 text-rose-400" />,
      badgeCount: 4,
    },
  ];

  // 4. Gouvernance & Données
  const poleGouvernance: { id: NavigationPage; label: string; icon: React.ReactNode; badgeCount?: number }[] = [
    {
      id: 'overview',
      label: "Vue d'ensemble",
      icon: <Home className="w-4 h-4" />,
    },
    {
      id: 'statistiques',
      label: 'Statistiques & Bilan',
      icon: <BarChart3 className="w-4 h-4" />,
      badgeCount: store.alerts?.length || 14,
    },
    {
      id: 'decision-support',
      label: 'Aide à la Décision',
      icon: <Compass className="w-4 h-4" />,
    },
    {
      id: 'ai-insights',
      label: 'IA & Prospective',
      icon: <Brain className="w-4 h-4" />,
    },
    {
      id: 'settings',
      label: 'Paramètres & Permissions',
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  // Filter navigation items by role permissions
  const filteredDechets = poleDechets.filter((item) => isPageAllowed(item.id));
  const filteredEnvironnement = poleEnvironnement.filter((item) => isPageAllowed(item.id));
  const filteredSante = poleSante.filter((item) => isPageAllowed(item.id));
  const filteredGouvernance = poleGouvernance.filter((item) => isPageAllowed(item.id));

  return (
    <aside
      className={`relative flex flex-col h-screen select-none transition-all duration-300 z-30 shrink-0 border-r ${
        isCollapsed ? 'w-[76px]' : 'w-64'
      } ${
        isDark
          ? 'bg-[#1e2027] text-slate-300 border-slate-800'
          : 'bg-white text-slate-700 border-slate-200'
      }`}
    >
      {/* Blue Toggle Collapse/Expand Floating Button */}
      <button
        onClick={toggleCollapse}
        aria-label={isCollapsed ? 'Développer le menu' : 'Réduire le menu'}
        className="absolute -right-3 top-7 z-50 w-6 h-6 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer focus:outline-none"
      >
        {isCollapsed ? (
          <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
        ) : (
          <ChevronLeft className="w-3.5 h-3.5 stroke-[2.5]" />
        )}
      </button>

      {/* Top Header with macOS Window Traffic Dots & Brand */}
      <div className={`p-4 pb-3 ${isCollapsed ? 'px-3' : 'px-5'}`}>
        {/* Window Traffic Lights */}
        <div className="flex items-center gap-1.5 mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56] inline-block shadow-2xs" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e] inline-block shadow-2xs" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f] inline-block shadow-2xs" />
        </div>

        {/* Brand Icon & Name */}
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-teal-500 flex items-center justify-center text-white shadow-sm shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span
                  className={`font-black text-base tracking-tight block truncate ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  NOVA
                </span>
                <span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[9px] font-black uppercase tracking-wider">
                  Observatoire
                </span>
              </div>
              <p
                title="Observatoire Numérique Déchets, Environnement & Santé de Bukavu"
                className="text-[10px] text-slate-400 font-semibold truncate -mt-0.5"
              >
                Déchets • Environnement • Santé
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Navigation Sections mapped to NOVA 4 Pôles */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-2 space-y-4 scrollbar-thin">
        {/* PÔLE 1 : DÉCHETS & ASSAINISSEMENT */}
        {isPoleAllowed('dechets') && filteredDechets.length > 0 && (
          <div>
            {!isCollapsed && (
              <p className="px-3 text-[10px] font-black text-blue-400 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                <Trash2 className="w-3 h-3" />
                <span>1. Déchets & Assainissement</span>
              </p>
            )}
            <div className="space-y-0.5">
              {filteredDechets.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <div
                    key={item.id}
                    className="relative group"
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    {isActive && (
                      <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-blue-500 rounded-r-full z-20" />
                    )}
                    <button
                      onClick={() => setCurrentPage(item.id)}
                      className={`w-full flex items-center rounded-xl transition-all duration-150 ${
                        isCollapsed
                          ? 'justify-center h-10 w-10 mx-auto'
                          : 'justify-between px-3 py-2 text-xs'
                      } ${
                        isActive
                          ? isDark
                            ? 'bg-[#282a33] text-white font-semibold'
                            : 'bg-slate-100 text-slate-900 font-semibold'
                          : isDark
                          ? 'text-slate-400 hover:text-slate-200 hover:bg-white/5 font-medium'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={isActive ? (isDark ? 'text-white' : 'text-slate-900') : ''}>
                          {item.icon}
                        </span>
                        {!isCollapsed && <span className="text-[12.5px]">{item.label}</span>}
                      </div>

                      {!isCollapsed && item.badgeCount !== undefined && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500 text-white shadow-2xs">
                          {item.badgeCount}
                        </span>
                      )}
                    </button>

                    {isCollapsed && hoveredItem === item.id && (
                      <div className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 z-50 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg flex items-center gap-1.5 pointer-events-none">
                        <span>{item.label}</span>
                        {item.badgeCount !== undefined && (
                          <span className="text-[10px] bg-blue-500 text-white px-1.5 py-0.2 rounded-full font-bold">
                            {item.badgeCount}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PÔLE 2 : ENVIRONNEMENT */}
        {isPoleAllowed('environnement') && filteredEnvironnement.length > 0 && (
          <div>
            {!isCollapsed && (
              <p className="px-3 text-[10px] font-black text-emerald-400 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                <Leaf className="w-3 h-3" />
                <span>2. Environnement</span>
              </p>
            )}
            <div className="space-y-0.5">
              {filteredEnvironnement.map((g) => {
                const isActive = currentPage === g.id;
                return (
                  <div
                    key={g.id}
                    className="relative group"
                    onMouseEnter={() => setHoveredItem(g.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    {isActive && (
                      <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-emerald-500 rounded-r-full z-20" />
                    )}
                    <button
                      onClick={() => setCurrentPage(g.id)}
                      className={`w-full flex items-center rounded-xl transition-all duration-150 ${
                        isCollapsed
                          ? 'justify-center h-10 w-10 mx-auto'
                          : 'justify-between px-3 py-2 text-xs'
                      } ${
                        isActive
                          ? isDark
                            ? 'bg-[#282a33] text-white font-semibold'
                            : 'bg-slate-100 text-slate-900 font-semibold'
                          : isDark
                          ? 'text-slate-400 hover:text-slate-200 hover:bg-white/5 font-medium'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-lg flex items-center justify-center border ${g.color}`}>
                          {g.icon}
                        </span>
                        {!isCollapsed && <span className="text-[12.5px]">{g.label}</span>}
                      </div>

                      {!isCollapsed && (
                        <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-200" />
                      )}
                    </button>

                    {isCollapsed && hoveredItem === g.id && (
                      <div className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 z-50 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg pointer-events-none">
                        {g.label}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PÔLE 3 : SANTÉ */}
        {isPoleAllowed('sante') && filteredSante.length > 0 && (
          <div>
            {!isCollapsed && (
              <p className="px-3 text-[10px] font-black text-rose-400 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                <HeartPulse className="w-3 h-3" />
                <span>3. Santé Publique</span>
              </p>
            )}
            <div className="space-y-0.5">
              {filteredSante.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <div
                    key={item.id}
                    className="relative group"
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    {isActive && (
                      <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-rose-500 rounded-r-full z-20" />
                    )}
                    <button
                      onClick={() => setCurrentPage(item.id)}
                      className={`w-full flex items-center rounded-xl transition-all duration-150 ${
                        isCollapsed
                          ? 'justify-center h-10 w-10 mx-auto'
                          : 'justify-between px-3 py-2 text-xs'
                      } ${
                        isActive
                          ? isDark
                            ? 'bg-[#282a33] text-white font-semibold'
                            : 'bg-slate-100 text-slate-900 font-semibold'
                          : isDark
                          ? 'text-slate-400 hover:text-slate-200 hover:bg-white/5 font-medium'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span>{item.icon}</span>
                        {!isCollapsed && <span className="text-[12.5px]">{item.label}</span>}
                      </div>

                      {!isCollapsed && item.badgeCount !== undefined && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white shadow-2xs">
                          {item.badgeCount}
                        </span>
                      )}
                    </button>

                    {isCollapsed && hoveredItem === item.id && (
                      <div className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 z-50 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg pointer-events-none">
                        {item.label}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PÔLE 4 : GOUVERNANCE & DONNÉES */}
        {isPoleAllowed('gouvernance') && filteredGouvernance.length > 0 && (
          <div>
            {!isCollapsed && (
              <p className="px-3 text-[10px] font-black text-amber-400 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                <BarChart3 className="w-3 h-3" />
                <span>4. Gouvernance & Données</span>
              </p>
            )}
            <div className="space-y-0.5">
              {filteredGouvernance.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <div
                    key={item.id}
                    className="relative group"
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    {isActive && (
                      <span className="absolute -left-3 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-amber-500 rounded-r-full z-20" />
                    )}
                    <button
                      onClick={() => setCurrentPage(item.id)}
                      className={`w-full flex items-center rounded-xl transition-all duration-150 ${
                        isCollapsed
                          ? 'justify-center h-10 w-10 mx-auto'
                          : 'justify-between px-3 py-2 text-xs'
                      } ${
                        isActive
                          ? isDark
                            ? 'bg-[#282a33] text-white font-semibold'
                            : 'bg-slate-100 text-slate-900 font-semibold'
                          : isDark
                          ? 'text-slate-400 hover:text-slate-200 hover:bg-white/5 font-medium'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span>{item.icon}</span>
                        {!isCollapsed && <span className="text-[12.5px]">{item.label}</span>}
                      </div>

                      {!isCollapsed && item.badgeCount !== undefined && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500 text-white shadow-2xs">
                          {item.badgeCount}
                        </span>
                      )}
                    </button>

                    {isCollapsed && hoveredItem === item.id && (
                      <div className="absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 z-50 bg-slate-900 text-white text-xs font-semibold px-2.5 py-1 rounded-lg whitespace-nowrap shadow-lg pointer-events-none">
                        {item.label}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Bottom Footer: Light / Dark Toggle Switch & User Profile */}
      <div
        className={`p-3 border-t space-y-3 shrink-0 ${
          isDark ? 'border-slate-800 bg-[#1e2027]' : 'border-slate-200 bg-white'
        }`}
      >
        {/* Light / Dark Mode Toggle Pill */}
        {isCollapsed ? (
          <button
            onClick={() => handleThemeChange(isDark ? 'light' : 'dark')}
            title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
            className={`w-10 h-10 mx-auto rounded-xl flex items-center justify-center transition-colors ${
              isDark
                ? 'bg-[#282a33] text-amber-300 hover:bg-[#323540]'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        ) : (
          <div
            className={`flex items-center p-1 rounded-xl text-xs font-semibold transition-colors ${
              isDark ? 'bg-[#282a33]' : 'bg-slate-100'
            }`}
          >
            <button
              onClick={() => handleThemeChange('light')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
                !isDark
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Light</span>
            </button>
            <button
              onClick={() => handleThemeChange('dark')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all ${
                isDark
                  ? 'bg-[#1e2027] text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>Dark</span>
            </button>
          </div>
        )}

        {/* User Profile Bar (Dynamic Glory Kjangu / Current Profile) */}
        <div
          className={`flex items-center ${
            isCollapsed ? 'justify-center' : 'justify-between'
          } pt-1`}
        >
          <div
            onClick={() => setIsProfileModalOpen(true)}
            title="Cliquez pour modifier mon profil"
            className="flex items-center gap-2.5 min-w-0 cursor-pointer hover:opacity-90 group transition select-none"
          >
            {/* Rounded square avatar with dynamic gradient and initials */}
            <div
              className={`w-8 h-8 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-gradient-to-tr ${
                currentUserProfile.avatarColor || 'from-emerald-600 to-teal-700'
              } flex items-center justify-center text-white text-xs font-bold shadow-2xs group-hover:scale-105 transition-transform`}
            >
              <span>
                {currentUserProfile.name
                  ? currentUserProfile.name
                      .split(' ')
                      .map((n) => n[0])
                      .filter(Boolean)
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()
                  : 'GK'}
              </span>
            </div>

            {!isCollapsed && (
              <div className="min-w-0">
                <p
                  className={`text-xs font-bold truncate leading-tight group-hover:text-blue-500 transition-colors ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {currentUserProfile.name}
                </p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span
                    title={`Rôle: ${currentRoleConfig.label}`}
                    className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-bold uppercase truncate max-w-[125px] inline-block border border-blue-500/30"
                  >
                    {currentRoleConfig.label.split('(')[0]}
                  </span>
                </div>
              </div>
            )}
          </div>

          {!isCollapsed && (
            <div className="flex items-center gap-0.5">
              <button
                onClick={() => setIsProfileModalOpen(true)}
                title="Modifier mon profil"
                className={`p-1.5 rounded-lg transition-colors ${
                  isDark
                    ? 'text-slate-400 hover:text-white hover:bg-white/5'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <User className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setCurrentPage('settings')}
                title="Gérer les rôles et permissions dans Paramètres"
                className={`p-1.5 rounded-lg transition-colors ${
                  isDark
                    ? 'text-slate-400 hover:text-white hover:bg-white/5'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
