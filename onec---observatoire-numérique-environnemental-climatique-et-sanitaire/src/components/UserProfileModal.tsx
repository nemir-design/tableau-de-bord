import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import {
  X,
  User,
  Mail,
  Phone,
  Building2,
  MapPin,
  Shield,
  Save,
  CheckCircle2,
  Sparkles,
  FileText,
  BadgeCheck,
  Palette,
  Bell,
  Lock,
} from 'lucide-react';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AVATAR_PALETTES = [
  { id: 'blue', label: 'Indigo / Bleu', class: 'from-blue-600 to-indigo-700' },
  { id: 'emerald', label: 'Émeraude / Vert', class: 'from-emerald-600 to-teal-700' },
  { id: 'purple', label: 'Violet / Pourpre', class: 'from-purple-600 to-indigo-800' },
  { id: 'amber', label: 'Ambre / Cuivre', class: 'from-amber-600 to-orange-700' },
  { id: 'rose', label: 'Rubis / Rose', class: 'from-rose-600 to-red-700' },
  { id: 'slate', label: 'Anthracite / Nuit', class: 'from-slate-700 to-slate-900' },
];

export const UserProfileModal: React.FC<UserProfileModalProps> = ({ isOpen, onClose }) => {
  const { currentUserProfile, updateUserProfile, roleConfigs, activeRole, theme } = useStore();
  const { user } = useAuth();

  const [formData, setFormData] = useState(currentUserProfile);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(currentUserProfile);
      setSaveSuccess(false);
    }
  }, [isOpen, currentUserProfile]);

  if (!isOpen) return null;

  const initials = formData.name
    ? formData.name
        .split(' ')
        .map((n) => n[0])
        .filter(Boolean)
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'GK';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile(formData);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-xs transition-opacity duration-200">
      <div
        className="bg-white dark:bg-[#1e2027] w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151821]/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>Modifier mon profil utilisateur</span>
                <BadgeCheck className="w-4 h-4 text-emerald-500" />
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Informations administratives & identité sur l’Observatoire ONEC Bukavu
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-6 flex-1">
          {/* Top Profile Card Preview & Avatar Selector */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-[#151821] dark:to-[#191c25] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-4">
            <div className="relative group">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${formData.avatarColor || 'from-blue-600 to-indigo-700'} flex items-center justify-center text-white font-bold text-xl shadow-md border-2 border-white dark:border-slate-800`}
              >
                <span>{initials}</span>
              </div>
              <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white dark:border-slate-800 rounded-full"></span>
            </div>

            <div className="text-center sm:text-left flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                  {formData.name || 'Nom complet'}
                </h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800">
                  {roleConfigs[formData.role]?.label.split('(')[0] || 'Super Admin'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {formData.title || 'Fonction officielle'} • {formData.department || 'Mairie de Bukavu'}
              </p>
              <div className="flex items-center justify-center sm:justify-start gap-3 mt-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                <span className="flex items-center gap-1 font-mono">
                  <Mail className="w-3 h-3 text-slate-400" />
                  {formData.email}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-emerald-500" />
                  {formData.zone}
                </span>
              </div>
            </div>
          </div>

          {/* Color palette selector for avatar */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-blue-500" />
              <span>Thème de couleur de l'avatar</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {AVATAR_PALETTES.map((p) => {
                const isSelected = formData.avatarColor === p.class;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, avatarColor: p.class })}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full bg-gradient-to-tr ${p.class} shadow-2xs`}></span>
                    <span>{p.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 1: Informations Personnelles */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 pb-1 border-b border-slate-100 dark:border-slate-800">
              <User className="w-3.5 h-3.5 text-blue-500" />
              <span>1. Identité & Coordonnées</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Nom et Prénom <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="ex: Glory Kjangu"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Adresse E-mail professionnelle <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ex: nom@nova.bukavu.cd"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Numéro de Téléphone / WhatsApp
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="tel"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+243 998 123 456"
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Matricule officiel de service
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={formData.matricule || ''}
                    onChange={(e) => setFormData({ ...formData, matricule: e.target.value })}
                    placeholder="BK-ONEC-2026-001"
                    className="w-full pl-9 pr-3 py-2 text-xs font-mono bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Poste & Affectation */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 pb-1 border-b border-slate-100 dark:border-slate-800">
              <Building2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>2. Fonction Institutionnelle & Zone d'Action</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Intitulé du poste / Fonction
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="ex: Directeur des Systèmes d'Information"
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Département / Direction
                </label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="ex: Mairie de Bukavu - Direction Générale"
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Zone territoriale d'affectation
                </label>
                <select
                  value={formData.zone}
                  onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Territoire Urbain de Bukavu (Total)">Territoire Urbain de Bukavu (Total)</option>
                  <option value="Commune d’Ibanda (Ndiozi, Panzi, Ndendere)">Commune d’Ibanda (Ndiozi, Panzi, Ndendere)</option>
                  <option value="Commune de Kadutu (Cimpunda, Mosala, Marché)">Commune de Kadutu (Cimpunda, Mosala, Marché)</option>
                  <option value="Commune de Bagira (Lumumba, Kasha, Nyakavogo)">Commune de Bagira (Lumumba, Kasha, Nyakavogo)</option>
                  <option value="Bassin Lac Kivu & Rivière Ruzizi">Bassin Lac Kivu & Rivière Ruzizi</option>
                  <option value="Zone Péri-urbaine & Reboisement">Zone Péri-urbaine & Reboisement</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Rôle Système (Contrôle d'accès RBAC)
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value as UserRole })}
                  className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="super_admin">Super Administrateur (Tout voir - 4 Pôles)</option>
                  <option value="dechets_operator">Opérateur Salubrité & Déchets (Pôle 1)</option>
                  <option value="environnement_inspector">Inspecteur Environnemental (Pôle 2)</option>
                  <option value="sante_agent">Agent Santé Publique & RECO (Pôle 3)</option>
                  <option value="gouvernance_analyst">Analyste Métrologie & Données (Pôle 4)</option>
                  <option value="entreprise_rep">Prestataire Concessionnaire</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Notes & Bio */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Notes de mission / Biographie de service
            </label>
            <textarea
              rows={3}
              value={formData.bio || ''}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Description des responsabilités ou consignes opérationnelles particulières..."
              className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>

          {/* Notification checkbox */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2.5">
              <Bell className="w-4 h-4 text-amber-500" />
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Alertes & Notifications urgentes</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Recevoir les alertes environnementales et sanitaires critiques</p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.notificationsEnabled ?? true}
                onChange={(e) => setFormData({ ...formData, notificationsEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </form>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#151821]/80">
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {saveSuccess ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Profil mis à jour avec succès !
              </span>
            ) : (
              <span>Les changements sont pris en compte instantanément.</span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-xl transition"
            >
              Annuler
            </button>
            <button
              onClick={handleSubmit}
              className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow-xs flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Enregistrer mon profil</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
