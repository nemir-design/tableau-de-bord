import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { UserRole, NavigationPage, PoleId } from '../types';
import {
  Shield,
  ShieldCheck,
  Users,
  Plus,
  Trash2,
  Check,
  X,
  Eye,
  Lock,
  Unlock,
  Radio,
  Building2,
  MapPin,
  FolderPlus,
  Waves,
  Wind,
  Trees,
  CloudRain,
  HeartPulse,
  BarChart3,
  Home,
  Compass,
  Brain,
  Settings,
  AlertCircle,
  RotateCcw,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

interface PageItemMeta {
  id: NavigationPage;
  label: string;
  pole: PoleId;
  description: string;
  icon: React.ReactNode;
}

const ALL_PAGES_META: PageItemMeta[] = [
  // Pôle 1 : Déchets & Assainissement
  {
    id: 'dispatch',
    label: 'Centre de Dispatch',
    pole: 'dechets',
    description: 'Triage des signalements, ordres de mission & validation',
    icon: <Radio className="w-4 h-4 text-blue-500" />,
  },
  {
    id: 'entreprises',
    label: 'Gestion des Entreprises',
    pole: 'dechets',
    description: 'Flottes, tonnages et contrats concessionnaires',
    icon: <Building2 className="w-4 h-4 text-blue-500" />,
  },
  {
    id: 'communes',
    label: 'Périmètres Communes',
    pole: 'dechets',
    description: 'Ibanda, Kadutu, Bagira et points noirs',
    icon: <MapPin className="w-4 h-4 text-blue-500" />,
  },
  {
    id: 'patch-data',
    label: 'Saisie Rapide Terrain',
    pole: 'dechets',
    description: 'Encodage direct des bordereaux et constatations',
    icon: <FolderPlus className="w-4 h-4 text-blue-500" />,
  },
  // Pôle 2 : Environnement
  {
    id: 'lake-kivu',
    label: 'Surveillance Lac Kivu',
    pole: 'environnement',
    description: 'Capteurs d’eau, nappe de plastique et bathymétrie',
    icon: <Waves className="w-4 h-4 text-cyan-500" />,
  },
  {
    id: 'environmental',
    label: 'Qualité Air & Caniveaux',
    pole: 'environnement',
    description: 'Capteurs PM2.5, bruit et collecteurs de Bukavu',
    icon: <Wind className="w-4 h-4 text-emerald-500" />,
  },
  {
    id: 'trees',
    label: 'Reboisement & Arbres',
    pole: 'environnement',
    description: 'Cadastre arboré urbain et inventaire des pertes',
    icon: <Trees className="w-4 h-4 text-green-500" />,
  },
  {
    id: 'weather',
    label: 'Météo & Crues Ruzizi',
    pole: 'environnement',
    description: 'Précipitations, risque d’inondation et alertes',
    icon: <CloudRain className="w-4 h-4 text-blue-500" />,
  },
  // Pôle 3 : Santé Publique
  {
    id: 'sanitary',
    label: 'Surveillance Sanitaire',
    pole: 'sante',
    description: 'Réseau RECO, cas épidémiologiques et alertes eau',
    icon: <HeartPulse className="w-4 h-4 text-rose-500" />,
  },
  // Pôle 4 : Gouvernance & Données
  {
    id: 'overview',
    label: "Vue d'ensemble",
    pole: 'gouvernance',
    description: 'Tableau de bord central métrologique de la Mairie',
    icon: <Home className="w-4 h-4 text-amber-500" />,
  },
  {
    id: 'statistiques',
    label: 'Statistiques & Bilan',
    pole: 'gouvernance',
    description: 'Historiques de tonnages, rapports et indicateurs',
    icon: <BarChart3 className="w-4 h-4 text-amber-500" />,
  },
  {
    id: 'decision-support',
    label: 'Aide à la Décision',
    pole: 'gouvernance',
    description: 'Matrices d’arbitrage et plans d’action prioritaires',
    icon: <Compass className="w-4 h-4 text-amber-500" />,
  },
  {
    id: 'ai-insights',
    label: 'IA & Prospective',
    pole: 'gouvernance',
    description: 'Prédictions d’accumulation et modélisation urbaine',
    icon: <Brain className="w-4 h-4 text-indigo-500" />,
  },
  {
    id: 'settings',
    label: 'Paramètres & Permissions',
    pole: 'gouvernance',
    description: 'Configuration technique et matrice de sécurité RBAC',
    icon: <Settings className="w-4 h-4 text-slate-500" />,
  },
];

const POLES_CONFIG: { id: PoleId; label: string; icon: string; color: string }[] = [
  { id: 'dechets', label: '1. Déchets & Assainissement', icon: '🗑️', color: 'border-blue-500 text-blue-500' },
  { id: 'environnement', label: '2. Environnement & Lac Kivu', icon: '🌿', color: 'border-emerald-500 text-emerald-500' },
  { id: 'sante', label: '3. Santé Publique & RECOs', icon: '🩺', color: 'border-rose-500 text-rose-500' },
  { id: 'gouvernance', label: '4. Gouvernance & Métrologie', icon: '📊', color: 'border-amber-500 text-amber-500' },
];

export const UsersPermissionsTab: React.FC = () => {
  const {
    activeRole,
    setActiveRole,
    roleConfigs,
    updateRoleConfig,
    userAccounts,
    addUserAccount,
    updateUserAccount,
    deleteUserAccount,
    resetRoleConfigs,
  } = useStore();

  const [selectedRoleToEdit, setSelectedRoleToEdit] = useState<UserRole>('dechets_operator');
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);

  // New User Form Modal State
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('dechets_operator');
  const [newUserZone, setNewUserZone] = useState('Commune d’Ibanda');

  const notify = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => setNotificationMsg(null), 3500);
  };

  const currentEditedRoleConfig = roleConfigs[selectedRoleToEdit] || roleConfigs['super_admin'];
  const isSuperAdminEditing = selectedRoleToEdit === 'super_admin';

  // Toggle pole for currently edited role
  const handleTogglePole = (pole: PoleId) => {
    if (isSuperAdminEditing) return;
    const currentPoles = currentEditedRoleConfig.allowedPoles || [];
    const exists = currentPoles.includes(pole);
    const newPoles = exists ? currentPoles.filter((p) => p !== pole) : [...currentPoles, pole];

    updateRoleConfig(selectedRoleToEdit, { allowedPoles: newPoles });
    notify(`Pôle "${pole}" ${exists ? 'retiré' : 'accordé'} au rôle ${currentEditedRoleConfig.label}`);
  };

  // Toggle page for currently edited role
  const handleTogglePage = (page: NavigationPage) => {
    if (isSuperAdminEditing) return;
    const currentPages = currentEditedRoleConfig.allowedPages || [];
    const exists = currentPages.includes(page);
    const newPages = exists ? currentPages.filter((p) => p !== page) : [...currentPages, page];

    updateRoleConfig(selectedRoleToEdit, { allowedPages: newPages });
    notify(`Module "${page}" ${exists ? 'restreint' : 'autorisé'} pour ${currentEditedRoleConfig.label}`);
  };

  // Grant all pages to currently edited role
  const handleGrantAll = () => {
    if (isSuperAdminEditing) return;
    const allPages = ALL_PAGES_META.map((p) => p.id);
    const allPoles: PoleId[] = ['dechets', 'environnement', 'sante', 'gouvernance'];
    updateRoleConfig(selectedRoleToEdit, {
      allowedPages: allPages,
      allowedPoles: allPoles,
    });
    notify(`Accès complet (tout voir) accordé au rôle ${currentEditedRoleConfig.label}`);
  };

  // Submit new user
  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    addUserAccount({
      name: newUserName.trim(),
      email: newUserEmail.trim(),
      role: newUserRole,
      zone: newUserZone.trim() || 'Bukavu Urbain',
      status: 'Actif',
      lastActive: 'À l’instant',
    });

    setNewUserName('');
    setNewUserEmail('');
    setShowAddUserModal(false);
    notify(`Compte collaborateur créé avec succès pour ${newUserName} !`);
  };

  return (
    <div className="space-y-6">
      {/* Toast notification */}
      {notificationMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 px-4 py-3 rounded-2xl shadow-xl border border-slate-700 dark:border-slate-300 text-xs font-bold flex items-center gap-2.5 transition-all">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Role Simulation Banner: Which role is currently driving the user's dashboard */}
      <div className="bg-gradient-to-r from-blue-900/10 via-indigo-900/10 to-teal-900/10 dark:from-blue-950/40 dark:via-indigo-950/40 dark:to-teal-950/40 border border-blue-200 dark:border-blue-900/60 p-5 rounded-2xl shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h4 className="text-xs font-black uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Rôle Actif Actuellement Simulé dans le Dashboard</span>
              </h4>
            </div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span>Profil actif :</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-blue-600 text-white text-xs font-bold shadow-xs">
                {roleConfigs[activeRole]?.label || 'Super Administrateur'}
              </span>
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-2xl">
              {activeRole === 'super_admin'
                ? '⭐ Vous êtes en mode Super Administrateur : Vous voyez l’intégralité des 4 Pôles, tous les écrans, les arbitrages d’aide à la décision et la configuration système.'
                : `🔒 Ce profil est restreint aux modules autorisés (${roleConfigs[activeRole]?.allowedPages.length} écrans accessibles sur 14). Le menu latéral s’adapte dynamiquement.`}
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
              Changer de rôle test :
            </label>
            <select
              value={activeRole}
              onChange={(e) => {
                const newR = e.target.value as UserRole;
                setActiveRole(newR);
                notify(`Dashboard basculé sur le profil : ${roleConfigs[newR]?.label}`);
              }}
              className="p-2 rounded-xl bg-white dark:bg-[#1e2027] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-xs font-bold focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {(Object.keys(roleConfigs) as UserRole[]).map((r) => (
                <option key={r} value={r}>
                  {roleConfigs[r].label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Part 1: Role Configuration & Access Rights Matrix */}
      <div className="bg-white dark:bg-[#1e2027] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Matrice des Permissions par Profil (Qui peut voir quoi ?)
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Choisissez un rôle ci-dessous pour personnaliser ses accès aux 4 Pôles et aux 14 modules.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (window.confirm('Rétablir toutes les permissions par défaut d’usine ?')) {
                  resetRoleConfigs();
                  notify('Permissions rétablies aux valeurs d’usine !');
                }
              }}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold transition flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Droits par défaut</span>
            </button>
          </div>
        </div>

        {/* Role Selector Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 text-xs font-bold">
          {(Object.keys(roleConfigs) as UserRole[]).map((roleKey) => {
            const config = roleConfigs[roleKey];
            const isSelected = selectedRoleToEdit === roleKey;
            const isCurrentActive = activeRole === roleKey;

            return (
              <button
                key={roleKey}
                onClick={() => setSelectedRoleToEdit(roleKey)}
                className={`px-3.5 py-2 rounded-xl transition-all flex items-center gap-2 whitespace-nowrap border ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                    : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{config.label.split('(')[0]}</span>
                {isCurrentActive && (
                  <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-xs" title="Rôle actif" />
                )}
              </button>
            );
          })}
        </div>

        {/* Current Role Details & Controls */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  {currentEditedRoleConfig.label}
                </h4>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${currentEditedRoleConfig.badgeColor}`}>
                  {selectedRoleToEdit === 'super_admin' ? 'Accès Universel (Tout voir)' : `${currentEditedRoleConfig.allowedPages.length} modules autorisés`}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {currentEditedRoleConfig.description}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Quick activate button */}
              {activeRole !== selectedRoleToEdit ? (
                <button
                  onClick={() => {
                    setActiveRole(selectedRoleToEdit);
                    notify(`Profil ${currentEditedRoleConfig.label} activé pour la session !`);
                  }}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-xs"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Tester ce rôle en direct</span>
                </button>
              ) : (
                <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 text-xs font-bold rounded-xl flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Profil actuellement actif</span>
                </span>
              )}

              {/* Grant all button */}
              {!isSuperAdminEditing && (
                <button
                  onClick={handleGrantAll}
                  className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold rounded-xl transition flex items-center gap-1.5"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  <span>Tout autoriser (Tout voir)</span>
                </button>
              )}
            </div>
          </div>

          {isSuperAdminEditing ? (
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 text-xs text-blue-900 dark:text-blue-300 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Règle de sécurité Super Administrateur :</span>
              </p>
              <p>
                Ce profil de direction dispose par conception de l’accès absolu à tous les 4 pôles, tous les écrans d’aide à la décision municipale et toutes les configurations système. Ses accès ne peuvent pas être verrouillés afin d’éviter tout blocage administratif.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Grand Pôles access toggles */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-2">
                  1. Autorisations par Pôle Général (Affiche ou masque le bloc dans le menu latéral)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {POLES_CONFIG.map((pole) => {
                    const isAllowed = (currentEditedRoleConfig.allowedPoles || []).includes(pole.id);
                    return (
                      <div
                        key={pole.id}
                        onClick={() => handleTogglePole(pole.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                          isAllowed
                            ? 'bg-white dark:bg-[#1e2027] border-blue-500 dark:border-blue-500 shadow-xs'
                            : 'bg-slate-100/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-60'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{pole.icon}</span>
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            {pole.label}
                          </span>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold transition ${
                            isAllowed
                              ? 'bg-blue-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                          }`}
                        >
                          {isAllowed ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Specific Pages & Modules checkboxes */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-2">
                  2. Autorisations par Écran & Module (14 écrans)
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {ALL_PAGES_META.map((page) => {
                    const isAllowed = (currentEditedRoleConfig.allowedPages || []).includes(page.id);

                    return (
                      <div
                        key={page.id}
                        onClick={() => handleTogglePage(page.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                          isAllowed
                            ? 'bg-white dark:bg-[#1e2027] border-slate-300 dark:border-slate-700 shadow-xs'
                            : 'bg-slate-100/70 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-60'
                        }`}
                      >
                        <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                          {page.icon}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-800 dark:text-slate-200">
                              {page.label}
                            </span>
                            <span
                              className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                isAllowed
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : 'bg-slate-200 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                              }`}
                            >
                              {isAllowed ? 'Autorisé' : 'Verrouillé'}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                            {page.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Part 2: Collaborator Accounts Management (Annuaire & Affectations) */}
      <div className="bg-white dark:bg-[#1e2027] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Comptes Collaborateurs & Assignation des Rôles
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Associez chaque membre de l’équipe municipale ou des concessionnaires au rôle approprié.
            </p>
          </div>

          <button
            onClick={() => setShowAddUserModal(true)}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition flex items-center gap-2 shadow-xs shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter un collaborateur</span>
          </button>
        </div>

        {/* User Accounts List */}
        <div className="space-y-2.5">
          {userAccounts.map((account) => {
            const roleCfg = roleConfigs[account.role] || roleConfigs['super_admin'];
            const isSuperAdmin = account.role === 'super_admin';

            return (
              <div
                key={account.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151821] flex flex-col md:flex-row md:items-center justify-between gap-4 transition hover:border-slate-300 dark:hover:border-slate-700"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-xs">
                    {account.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <strong className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {account.name}
                      </strong>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold">
                        {account.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {account.email} • {account.zone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {/* Interactive role selector */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold hidden lg:inline">
                      Rôle :
                    </span>
                    <select
                      value={account.role}
                      onChange={(e) => {
                        const newR = e.target.value as UserRole;
                        updateUserAccount(account.id, { role: newR });
                        notify(`Rôle de ${account.name} modifié en ${roleConfigs[newR]?.label}`);
                      }}
                      className="p-1.5 text-xs font-bold rounded-lg bg-white dark:bg-[#1e2027] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {(Object.keys(roleConfigs) as UserRole[]).map((r) => (
                        <option key={r} value={r}>
                          {roleConfigs[r].label.split('(')[0]}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Test as this user */}
                  <button
                    onClick={() => {
                      setActiveRole(account.role);
                      notify(`Dashboard activé sous le profil de ${account.name} (${roleCfg.label})`);
                    }}
                    title={`Tester la vue avec le profil de ${account.name}`}
                    className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-lg transition"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  {/* Delete account */}
                  {!isSuperAdmin && (
                    <button
                      onClick={() => {
                        if (window.confirm(`Supprimer le compte de ${account.name} ?`)) {
                          deleteUserAccount(account.id);
                          notify(`Compte de ${account.name} supprimé.`);
                        }
                      }}
                      title="Supprimer ce collaborateur"
                      className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal: Add New Collaborator */}
      {showAddUserModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#1e2027] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                <span>Nouveau Compte Collaborateur</span>
              </h4>
              <button
                onClick={() => setShowAddUserModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">Nom complet</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Paul Mukendi"
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">Adresse Email</label>
                <input
                  type="email"
                  required
                  placeholder="Ex: p.mukendi@ville-bukavu.cd"
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">Rôle assigné</label>
                <select
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold outline-none focus:border-indigo-500"
                >
                  {(Object.keys(roleConfigs) as UserRole[]).map((r) => (
                    <option key={r} value={r}>
                      {roleConfigs[r].label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700 dark:text-slate-300 block">Zone d'affectation</label>
                <input
                  type="text"
                  placeholder="Ex: Commune de Kadutu / Marché Central"
                  value={newUserZone}
                  onChange={(e) => setNewUserZone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddUserModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition shadow-xs"
                >
                  Créer le collaborateur
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
