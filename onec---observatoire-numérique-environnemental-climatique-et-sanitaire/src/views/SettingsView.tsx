import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Save,
  RotateCcw,
  Sliders,
  MapPin,
  DollarSign,
  Users,
  Truck,
  Bell,
  CheckCircle2,
  Database,
  Copy,
  ExternalLink,
  Shield,
  User,
} from 'lucide-react';
import { UsersPermissionsTab } from '../components/UsersPermissionsTab';
import { UserProfileTab } from '../components/UserProfileTab';

export const SettingsView: React.FC = () => {
  const { store, updateSettings, resetStore, firebaseConnected } = useStore();
  const [activeTab, setActiveTab] = useState<'profile' | 'users' | 'firebase' | 'system' | 'zones' | 'pricing' | 'logistics' | 'integrations'>('profile');
  const [formData, setFormData] = useState(store.settings);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleChange = (field: keyof typeof formData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    updateSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('Voulez-vous restaurer tous les paramètres aux valeurs d’usine ?')) {
      resetStore();
      setFormData(store.settings);
    }
  };

  return (
    <div className="space-y-6 pb-12 transition-colors duration-200">
      {/* Top action bar */}
      <div className="flex flex-wrap justify-between items-center gap-4 bg-white dark:bg-[#1e2027] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">Centre de Configuration & Permissions du Système</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">ONEC - Observatoire Numérique Environnemental, Climatique et Sanitaire de Bukavu</p>
        </div>

        <div className="flex items-center gap-3">
          {savedSuccess && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Modifications enregistrées !</span>
            </div>
          )}
          <button
            onClick={handleReset}
            className="px-3.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Réinitialiser</span>
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition shadow-xs flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Enregistrer</span>
          </button>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800 text-xs font-bold">
        {[
          { id: 'profile', label: '👤 Mon Profil', icon: <User className="w-3.5 h-3.5" /> },
          { id: 'users', label: '👥 Permissions & Rôles (RBAC)', icon: <Shield className="w-3.5 h-3.5" /> },
          { id: 'firebase', label: '🔥 Connexion Firebase (2 Apps)', icon: <Database className="w-3.5 h-3.5" /> },
          { id: 'system', label: '🏭 Système & IA', icon: <Sliders className="w-3.5 h-3.5" /> },
          { id: 'zones', label: '🗺️ Zones & Territoires', icon: <MapPin className="w-3.5 h-3.5" /> },
          { id: 'pricing', label: '💰 Tarification & Redevances', icon: <DollarSign className="w-3.5 h-3.5" /> },
          { id: 'logistics', label: '🚛 Logistique & Véhicules', icon: <Truck className="w-3.5 h-3.5" /> },
          { id: 'integrations', label: '🔔 Notifications & Canaux', icon: <Bell className="w-3.5 h-3.5" /> },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as any)}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 whitespace-nowrap transition border ${
              activeTab === t.id
                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                : 'bg-white dark:bg-[#1e2027] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Tab: Mon Profil */}
      {activeTab === 'profile' && <UserProfileTab />}

      {/* Tab: Users & Permissions (RBAC) */}
      {activeTab === 'users' && <UsersPermissionsTab />}

      {/* Tab: Firebase & Multi-App */}
      {activeTab === 'firebase' && (
        <div className="space-y-6">
          {/* Status Card */}
          <div className="bg-white dark:bg-[#1e2027] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Projet Cloud Firestore Connecté</h4>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-[10px] font-bold border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                      Temps Réel Actif
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    ID Projet : <code className="text-blue-600 dark:text-blue-400 font-mono font-bold">observatoire-de-surveillance</code>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyToClipboard('observatoire-de-surveillance', 'pid')}
                  className="flex items-center gap-1 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-semibold transition"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedKey === 'pid' ? 'Copié !' : 'Copier l’ID'}</span>
                </button>
              </div>
            </div>

            {/* Step-by-step instructions for the 2nd app */}
            <div className="space-y-4">
              <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                Comment configurer votre deuxième application pour alimenter ce tableau de bord :
              </h5>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                    1
                  </div>
                  <h6 className="text-xs font-bold text-slate-900 dark:text-white">Ouvrez votre 2ème app</h6>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    Dans votre projet AI Studio pour l'application terrain/collecte, installez le package <code className="text-blue-600 dark:text-blue-400 font-mono">firebase</code>.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                    2
                  </div>
                  <h6 className="text-xs font-bold text-slate-900 dark:text-white">Collez la même config</h6>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    Utilisez exactement la même configuration Firebase fournie ci-dessous pour vous lier à la même base de données.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                    3
                  </div>
                  <h6 className="text-xs font-bold text-slate-900 dark:text-white">Écrivez dans les collections</h6>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                    Ajoutez vos signalements dans la collection <code className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">dispatch_tickets</code> ou <code className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">alertes_salubrite</code>.
                  </p>
                </div>
              </div>

              {/* Code snippet to copy */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Code d'envoi à insérer dans votre 2ème application :</span>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB4PoD3mUoG85agY2lCGZkDQ3AvCf4vcnI",
  authDomain: "observatoire-de-surveillance.firebaseapp.com",
  projectId: "observatoire-de-surveillance",
  storageBucket: "observatoire-de-surveillance.firebasestorage.app",
  messagingSenderId: "587441070800",
  appId: "1:587441070800:web:c129a097cd04dac7b074d5"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Exemple pour envoyer un signalement au tableau de bord :
export async function envoyerSignalement(signalement) {
  return await addDoc(collection(db, "dispatch_tickets"), {
    ...signalement,
    status: "nouveau",
    createdAt: serverTimestamp()
  });
}`,
                        'code'
                      )
                    }
                    className="flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded-lg transition"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedKey === 'code' ? 'Code Copié !' : 'Copier l’exemple de code'}</span>
                  </button>
                </div>

                <div className="bg-slate-900 text-slate-200 p-4 rounded-xl text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
                  <p className="text-slate-400">// Exemple : envoyer une plainte/signalement depuis votre 2ème application vers ce tableau de bord :</p>
                  <p className="text-emerald-400">await addDoc(collection(db, "dispatch_tickets"), &#123;</p>
                  <p className="pl-4">code: "TKT-2026-" + Math.floor(100 + Math.random() * 900),</p>
                  <p className="pl-4">commune: "Ibanda", // ou "Kadutu", "Bagira"</p>
                  <p className="pl-4">quartier: "Panzi",</p>
                  <p className="pl-4">incidentType: "Dépôt d’immondices sauvage",</p>
                  <p className="pl-4">severity: "eleve", // "critique", "moyen", "faible"</p>
                  <p className="pl-4">status: "nouveau",</p>
                  <p className="pl-4">description: "Amoncellement de déchets bloquant le caniveau",</p>
                  <p className="pl-4">reportedAt: "À l'instant",</p>
                  <p className="text-emerald-400">&#125;);</p>
                </div>
              </div>

              {/* Troubleshooting */}
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 space-y-2 text-xs text-amber-900 dark:text-amber-300">
                <div className="flex items-center gap-2 font-bold">
                  <span>⚠️ Pourquoi vos signalements de l'autre app ne s'affichent pas encore ?</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-amber-800 dark:text-amber-400 leading-relaxed">
                  <li>
                    <strong>Nom exact de collection :</strong> Votre 2ème application doit écrire précisément dans <code className="bg-amber-100 dark:bg-amber-900 px-1 py-0.5 rounded font-mono font-bold">dispatch_tickets</code>.
                  </li>
                  <li>
                    <strong>Règles de sécurité Firestore (Permissions) :</strong> Dans la console Firebase, vérifiez que l'accès en écriture/lecture est autorisé pour tester :
                    <div className="bg-slate-900 text-amber-300 p-2.5 rounded-lg mt-1 font-mono text-[10px]">
                      rules_version = '2';<br/>
                      service cloud.firestore &#123;<br/>
                      &nbsp;&nbsp;match /databases/&#123;database&#125;/documents &#123;<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;match /&#123;document=**&#125; &#123;<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;allow read, write: if true;<br/>
                      &nbsp;&nbsp;&nbsp;&nbsp;&#125;<br/>
                      &nbsp;&nbsp;&#125;<br/>
                      &#125;
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: System & IA */}
      {activeTab === 'system' && (
        <div className="space-y-6">
          {/* Thresholds */}
          <div className="bg-white dark:bg-[#1e2027] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">⚡ Seuils d'Alerte</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Remplissage Critique (%)</label>
                <input
                  type="number"
                  value={formData.criticalThreshold}
                  onChange={(e) => handleChange('criticalThreshold', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Remplissage Warning (%)</label>
                <input
                  type="number"
                  value={formData.warningThreshold}
                  onChange={(e) => handleChange('warningThreshold', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Délai avant Escalade (heures)</label>
                <input
                  type="number"
                  value={formData.criticalDelay}
                  onChange={(e) => handleChange('criticalDelay', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Température Critique (°C)</label>
                <input
                  type="number"
                  value={formData.tempThreshold}
                  onChange={(e) => handleChange('tempThreshold', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
            </div>
          </div>

          {/* AI Settings */}
          <div className="bg-white dark:bg-[#1e2027] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">🤖 Moteur d'Apprentissage IA</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Sensibilité des Prévisions</label>
                <select
                  value={formData.aiSensitivity}
                  onChange={(e) => handleChange('aiSensitivity', e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                >
                  <option value="low">Basse (Conservatrice)</option>
                  <option value="medium">Moyenne (Équilibrée)</option>
                  <option value="high">Haute (Détection précoce)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Jours de Marché à Anticiper</label>
                <input
                  type="number"
                  value={formData.marketDays}
                  onChange={(e) => handleChange('marketDays', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Période d'Apprentissage (jours)</label>
                <input
                  type="number"
                  value={formData.learningPeriod}
                  onChange={(e) => handleChange('learningPeriod', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Intervalle Recalcul (min)</label>
                <input
                  type="number"
                  value={formData.recalcInterval}
                  onChange={(e) => handleChange('recalcInterval', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Pricing */}
      {activeTab === 'pricing' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-[#1e2027] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Ménage Standard</h4>
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded font-bold">Actif</span>
              </div>
              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">3 000 <span className="text-xs text-slate-400">FC / mois</span></div>
              <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <li>✓ Collecte 3x par semaine</li>
                <li>✓ Prise en charge des signalements</li>
                <li>✓ Rachat d'Eco-Points</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-[#1e2027] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Commerce & Boutique</h4>
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded font-bold">Actif</span>
              </div>
              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">7 500 <span className="text-xs text-slate-400">FC / mois</span></div>
              <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <li>✓ Collecte quotidienne</li>
                <li>✓ Enlèvement des cartons</li>
                <li>✓ Support prioritaire</li>
              </ul>
            </div>

            <div className="bg-white dark:bg-[#1e2027] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Industrie & Hôtellerie</h4>
                <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded font-bold">Actif</span>
              </div>
              <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">25 000 <span className="text-xs text-slate-400">FC / mois</span></div>
              <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <li>✓ Collecte sur mesure</li>
                <li>✓ Traitement déchets spéciaux</li>
                <li>✓ Conseiller dédié Mairie</li>
              </ul>
            </div>
          </div>

          {/* EcoPoints Settings */}
          <div className="bg-white dark:bg-[#1e2027] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">🌿 Taux de Conversion Eco-Points</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Taux (1 kg plastique = X points)</label>
                <input
                  type="number"
                  value={formData.ecoPointRate}
                  onChange={(e) => handleChange('ecoPointRate', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Valeur Échange (1 Point en FC)</label>
                <input
                  type="number"
                  value={formData.ecoPointValue}
                  onChange={(e) => handleChange('ecoPointValue', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-slate-700 dark:text-slate-300 block">Points de Collecte Agréés</label>
                <input
                  type="number"
                  value={formData.ecoPointLocations}
                  onChange={(e) => handleChange('ecoPointLocations', Number(e.target.value))}
                  className="w-full p-2.5 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-xl font-bold"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Zones, Logistics & Integrations */}
      {(activeTab === 'zones' || activeTab === 'logistics' || activeTab === 'integrations') && (
        <div className="bg-white dark:bg-[#1e2027] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
            {activeTab === 'zones' && '🗺️ Découpage Territorial & Points Noirs'}
            {activeTab === 'logistics' && '🚛 Paramètres de Flotte & Maintenance'}
            {activeTab === 'integrations' && '🔔 Canaux d’Alerte & Services Tiers'}
          </h4>

          {activeTab === 'integrations' && (
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 rounded-xl">
                <div>
                  <strong className="block text-slate-800 dark:text-white font-bold">Alertes SMS aux Brigadiers</strong>
                  <span className="text-slate-500 dark:text-slate-400">Notification instantanée lors d'un débordement signalé</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.notifications.sms}
                  onChange={(e) =>
                    handleChange('notifications', { ...formData.notifications, sms: e.target.checked })
                  }
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </div>
              <div className="flex justify-between items-center p-3 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 rounded-xl">
                <div>
                  <strong className="block text-slate-800 dark:text-white font-bold">Rapports Hebdomadaires par Email</strong>
                  <span className="text-slate-500 dark:text-slate-400">Synthèse consolidée envoyée au Bourgmestre</span>
                </div>
                <input
                  type="checkbox"
                  checked={formData.notifications.email}
                  onChange={(e) =>
                    handleChange('notifications', { ...formData.notifications, email: e.target.checked })
                  }
                  className="w-4 h-4 text-emerald-600 rounded"
                />
              </div>
            </div>
          )}

          {activeTab === 'zones' && (
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Le découpage urbain couvre les 3 communes historiques de Bukavu (Ibanda, Kadutu, Bagira). Les points noirs historiques (Marché Central, Rond-Point Mwanga, Gare Routière) font l'objet d'une surveillance automatisée par les caméras citoyennes.
            </p>
          )}

          {activeTab === 'logistics' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 rounded-xl">
                <span className="text-slate-400 font-semibold block">Capacité Moyenne</span>
                <strong className="text-sm font-bold text-slate-800 dark:text-white mt-0.5 block">8 m³</strong>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 rounded-xl">
                <span className="text-slate-400 font-semibold block">Flotte Municipale</span>
                <strong className="text-sm font-bold text-slate-800 dark:text-white mt-0.5 block">24 Véhicules</strong>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 rounded-xl">
                <span className="text-slate-400 font-semibold block">Intervalle Révision</span>
                <strong className="text-sm font-bold text-slate-800 dark:text-white mt-0.5 block">5 000 km</strong>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-[#151821] border border-slate-200 dark:border-slate-800 rounded-xl">
                <span className="text-slate-400 font-semibold block">Âge Moyen Camions</span>
                <strong className="text-sm font-bold text-slate-800 dark:text-white mt-0.5 block">4.2 ans</strong>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
