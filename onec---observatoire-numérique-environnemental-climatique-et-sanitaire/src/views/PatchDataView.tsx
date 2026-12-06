import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Save,
  PlusCircle,
  ArrowLeft,
  CheckCircle2,
  FileSpreadsheet,
  AlertTriangle,
  Building2,
  Users,
  Stethoscope,
  Leaf,
  Truck,
} from 'lucide-react';

export const PatchDataView: React.FC = () => {
  const {
    store,
    saveDashboardMetrics,
    addAlert,
    addReport,
    addSanitary,
    addInspection,
    addProviderFollowup,
    addEnterprise,
    addSubscriber,
    setCurrentPage,
  } = useStore();

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  // Section 1: Dashboard metrics
  const [dailyWaste, setDailyWaste] = useState(store.dashboard.tonnageJour);
  const [weeklyWaste, setWeeklyWaste] = useState(store.dashboard.tonnageSemaine);
  const [monthlyWaste, setMonthlyWaste] = useState(store.dashboard.tonnageMois);
  const [yearlyWaste, setYearlyWaste] = useState(store.dashboard.tonnageAn);
  const [markets, setMarkets] = useState(store.dashboard.marches);
  const [merchants, setMerchants] = useState(store.dashboard.commercants);

  const handleSaveIndicators = (e: React.FormEvent) => {
    e.preventDefault();
    saveDashboardMetrics({
      tonnageJour: Number(dailyWaste),
      tonnageSemaine: Number(weeklyWaste),
      tonnageMois: Number(monthlyWaste),
      tonnageAn: Number(yearlyWaste),
      marches: Number(markets),
      commercants: Number(merchants),
    });
    showToast('Indicateurs généraux enregistrés avec succès dans le store !');
  };

  // Section 2: Alert
  const [alertType, setAlertType] = useState('Décharge sauvage');
  const [alertCommune, setAlertCommune] = useState('Ibanda');
  const [alertLieu, setAlertLieu] = useState('');
  const [alertLat, setAlertLat] = useState('-2.505');
  const [alertLng, setAlertLng] = useState('28.86');
  const [alertPhoto, setAlertPhoto] = useState('');
  const [alertDate, setAlertDate] = useState(new Date().toISOString().split('T')[0]);
  const [alertStatus, setAlertStatus] = useState('Ouvert');
  const [alertDesc, setAlertDesc] = useState('');

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    addAlert({
      title: `${alertType} - ${alertLieu || alertCommune}`,
      description: alertDesc || `Signalement ${alertType} enregistré par la brigade.`,
      desc: alertDesc || `Signalement ${alertType} enregistré par la brigade.`,
      type: alertType === 'Décharge sauvage' ? 'danger' : 'warning',
      commune: alertCommune,
      lieu: alertLieu || 'Zone principale',
      date: alertDate,
      time: 'À l’instant',
      status: alertStatus,
      lat: Number(alertLat),
      lng: Number(alertLng),
      photo: alertPhoto,
    });
    setAlertLieu('');
    setAlertDesc('');
    setAlertPhoto('');
    showToast('Alerte opérationnelle ajoutée à la carte et au centre d’alertes !');
  };

  // Section 3: Citizen report
  const [reportDesc, setReportDesc] = useState('');
  const [reportDate, setReportDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAddReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportDesc.trim()) return;
    addReport({ description: reportDesc, date: reportDate });
    setReportDesc('');
    showToast('Signalement citoyen consigné dans le registre.');
  };

  // Section 4: Sanitary
  const [sanitaryCenter, setSanitaryCenter] = useState('');
  const [sanitaryCases, setSanitaryCases] = useState(10);
  const [sanitaryDisease, setSanitaryDisease] = useState('Malaria');
  const [sanitaryDemographics, setSanitaryDemographics] = useState('Enfants 0-5 ans');
  const [sanitaryNeighborhood, setSanitaryNeighborhood] = useState('Panzi');
  const [sanitaryDate, setSanitaryDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAddSanitary = (e: React.FormEvent) => {
    e.preventDefault();
    addSanitary({
      center: sanitaryCenter || 'Centre de Santé Municipal',
      cases: Number(sanitaryCases),
      disease: sanitaryDisease,
      demographics: sanitaryDemographics,
      neighborhood: sanitaryNeighborhood,
      date: sanitaryDate,
    });
    setSanitaryCenter('');
    showToast('Rapport de surveillance sanitaire enregistré !');
  };

  // Section 5: Environmental inspection
  const [canalState, setCanalState] = useState('Critique');
  const [stagnantWater, setStagnantWater] = useState('Oui, localisée');
  const [inspectionWaste, setInspectionWaste] = useState('');
  const [floodRisk, setFloodRisk] = useState('Élevé');
  const [inspectionPhotos, setInspectionPhotos] = useState('');

  const handleAddInspection = (e: React.FormEvent) => {
    e.preventDefault();
    addInspection({
      canalState,
      stagnantWater,
      waste: inspectionWaste || 'Plastiques et déchets ménagers',
      floodRisk,
      photos: inspectionPhotos || 'Constat visuel brigade',
    });
    setInspectionWaste('');
    showToast('Fiche d’inspection environnementale validée !');
  };

  // Section 6: Provider Followup
  const [followProvider, setFollowProvider] = useState('EcoPro Bukavu');
  const [followZone, setFollowZone] = useState('Marché Central');
  const [followCollected, setFollowCollected] = useState('Oui');
  const [followTime, setFollowTime] = useState('08:30');
  const [followNotes, setFollowNotes] = useState('');

  const handleAddFollowup = (e: React.FormEvent) => {
    e.preventDefault();
    addProviderFollowup({
      provider: followProvider,
      zone: followZone,
      collected: followCollected,
      time: followTime,
      notes: followNotes || 'Passage normal',
    });
    setFollowNotes('');
    showToast('Suivi de passage prestataire ajouté !');
  };

  // Section 7: Enterprise
  const [entName, setEntName] = useState('');
  const [entStatus, setEntStatus] = useState<'active' | 'standby' | 'maintenance'>('active');
  const [entZones, setEntZones] = useState('3');
  const [entMenages, setEntMenages] = useState('1200');
  const [entTonJour, setEntTonJour] = useState('8.5');
  const [entTonMois, setEntTonMois] = useState('250');
  const [entAction, setEntAction] = useState('');

  const handleAddEnterprise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entName.trim()) return;
    const key = entName.toLowerCase().replace(/\s+/g, '-');
    addEnterprise(key, {
      name: entName,
      contractId: `#BVK-2026-${Math.floor(100 + Math.random() * 900)}`,
      status: entStatus,
      zones: Array.from({ length: Number(entZones) || 1 }, (_, i) => `Zone ${i + 1}`),
      quartiers: ['Quartier Principal'],
      stats: {
        totalMenages: Number(entMenages) || 500,
        tauxExecution: 85,
        tonnageJour: Number(entTonJour) || 5,
        tonnageSemaine: (Number(entTonJour) || 5) * 7,
        tonnageMois: Number(entTonMois) || 150,
        tonnageAn: (Number(entTonMois) || 150) * 12,
      },
      logistics: { vehicles: 3, equipeTerrain: 15, pointsNonResolus: 0 },
      performance: { tauxExecution: 85, menagesVisites: 425, totalMenages: Number(entMenages) || 500 },
      aiAction: entAction || 'Maintenir les passages réguliers',
      aiPerformance: 'Performance initiale conforme',
      issues: [],
      menages: [],
    });
    setEntName('');
    setEntAction('');
    showToast(`Entreprise ${entName} ajoutée au réseau de salubrité !`);
  };

  // Section 8: Subscriber
  const [subName, setSubName] = useState('');
  const [subType, setSubType] = useState('Ménage');
  const [subAdresse, setSubAdresse] = useState('');
  const [subLoc, setSubLoc] = useState('');
  const [subCommune, setSubCommune] = useState('Ibanda');

  const handleAddSubscriber = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subName.trim()) return;
    addSubscriber({
      nom: subName,
      type: subType,
      adresse: subAdresse || 'Avenue Principale',
      localisation: subLoc || 'Centre',
      commune: subCommune,
      statut: 'active',
    });
    setSubName('');
    setSubAdresse('');
    setSubLoc('');
    showToast(`Nouvel abonné ${subName} enregistré avec succès !`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Toast */}
      {toastMsg && (
        <div className="fixed top-6 right-6 z-50 bg-emerald-700 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-bold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900">Formulaires de Saisie & Nouveau Patch</h2>
          <p className="text-xs text-slate-500 font-medium">
            Ajoutez des relevés manuels qui se répercutent instantanément sur tout le dashboard.
          </p>
        </div>

        <button
          onClick={() => setCurrentPage('overview')}
          className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition flex items-center gap-1.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Retour au Dashboard</span>
        </button>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-2xl font-black text-emerald-700">{store.dashboard.marches}</div>
          <span className="text-xs text-slate-400 font-bold uppercase">Marchés</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-2xl font-black text-emerald-700">{store.dashboard.tonnageJour} T</div>
          <span className="text-xs text-slate-400 font-bold uppercase">Déchets / Jour</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-2xl font-black text-emerald-700">{store.dashboard.tonnageMois} T</div>
          <span className="text-xs text-slate-400 font-bold uppercase">Déchets / Mois</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="text-2xl font-black text-emerald-700">
            {store.dashboard.commercants.toLocaleString('fr-FR')}
          </div>
          <span className="text-xs text-slate-400 font-bold uppercase">Commerçants</span>
        </div>
      </div>

      {/* Form 1: Main indicators */}
      <form onSubmit={handleSaveIndicators} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>1. Mise à Jour des Principaux Indicateurs de Pesée</span>
          </h3>
          <button
            type="submit"
            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition shadow-xs flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Sauvegarder</span>
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Déchets/Jour (T)</label>
            <input
              type="number"
              step="0.1"
              value={dailyWaste}
              onChange={(e) => setDailyWaste(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Déchets/Semaine (T)</label>
            <input
              type="number"
              step="0.1"
              value={weeklyWaste}
              onChange={(e) => setWeeklyWaste(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Déchets/Mois (T)</label>
            <input
              type="number"
              step="0.1"
              value={monthlyWaste}
              onChange={(e) => setMonthlyWaste(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Déchets/An (T)</label>
            <input
              type="number"
              value={yearlyWaste}
              onChange={(e) => setYearlyWaste(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Nombre de Marchés</label>
            <input
              type="number"
              value={markets}
              onChange={(e) => setMarkets(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Commerçants Enrôlés</label>
            <input
              type="number"
              value={merchants}
              onChange={(e) => setMerchants(Number(e.target.value))}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
            />
          </div>
        </div>
      </form>

      {/* Form 2: Operational Alert */}
      <form onSubmit={handleAddAlert} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-2">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>2. Enregistrer une Alerte Opérationnelle ou Décharge Sauvage</span>
          </h3>
          <button
            type="submit"
            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl transition shadow-xs flex items-center gap-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Ajouter l'Alerte</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Type d'Alerte</label>
            <select
              value={alertType}
              onChange={(e) => setAlertType(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
            >
              <option value="Décharge sauvage">Décharge sauvage</option>
              <option value="Non passage signalé">Non passage signalé</option>
              <option value="Non collecte">Non collecte</option>
              <option value="Collecte terminée">Collecte terminée</option>
              <option value="Décharge enlevée">Décharge enlevée</option>
            </select>
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Commune Associée</label>
            <select
              value={alertCommune}
              onChange={(e) => setAlertCommune(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
            >
              <option value="Ibanda">Ibanda</option>
              <option value="Kadutu">Kadutu</option>
              <option value="Bagira">Bagira</option>
            </select>
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Lieu Précis / Repère</label>
            <input
              type="text"
              placeholder="Ex: Rue du Marché Central, Pont Ruzizi..."
              value={alertLieu}
              onChange={(e) => setAlertLieu(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Latitude GPS</label>
            <input
              type="text"
              value={alertLat}
              onChange={(e) => setAlertLat(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Longitude GPS</label>
            <input
              type="text"
              value={alertLng}
              onChange={(e) => setAlertLng(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-mono"
            />
          </div>
          <div>
            <label className="font-semibold text-slate-600 block mb-1">Date</label>
            <input
              type="date"
              value={alertDate}
              onChange={(e) => setAlertDate(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>
          <div className="md:col-span-3">
            <label className="font-semibold text-slate-600 block mb-1">Description Détaillée</label>
            <input
              type="text"
              placeholder="Ex: Décharge sauvage avec accumulation de plastiques bloquant le caniveau..."
              value={alertDesc}
              onChange={(e) => setAlertDesc(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
            />
          </div>
        </div>
      </form>

      {/* Grid with Section 3, 4, 5, 6, 7, 8 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Form 3: Citizen Report */}
        <form onSubmit={handleAddReport} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-sm font-bold text-slate-900">3. Signalement Citoyen Rapide</h3>
            <button type="submit" className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-bold">
              Ajouter
            </button>
          </div>
          <textarea
            rows={2}
            placeholder="Description du signalement citoyen..."
            value={reportDesc}
            onChange={(e) => setReportDesc(e.target.value)}
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
          />
        </form>

        {/* Form 4: Sanitary surveillance */}
        <form onSubmit={handleAddSanitary} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Stethoscope className="w-4 h-4 text-teal-600" />
              <span>4. Surveillance Sanitaire</span>
            </h3>
            <button type="submit" className="px-3 py-1 bg-teal-600 text-white rounded-lg text-xs font-bold">
              Ajouter
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <input
              type="text"
              placeholder="Centre de santé / Hôpital"
              value={sanitaryCenter}
              onChange={(e) => setSanitaryCenter(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Cas observés"
              value={sanitaryCases}
              onChange={(e) => setSanitaryCases(Number(e.target.value))}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Maladie (ex: Malaria)"
              value={sanitaryDisease}
              onChange={(e) => setSanitaryDisease(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Quartier (ex: Panzi)"
              value={sanitaryNeighborhood}
              onChange={(e) => setSanitaryNeighborhood(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
          </div>
        </form>

        {/* Form 5: Environmental inspection */}
        <form onSubmit={handleAddInspection} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-600" />
              <span>5. Inspection Environnementale</span>
            </h3>
            <button type="submit" className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-bold">
              Ajouter
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <select
              value={canalState}
              onChange={(e) => setCanalState(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            >
              <option value="Bon">Caniveaux : Bon</option>
              <option value="Moyen">Caniveaux : Moyen</option>
              <option value="Critique">Caniveaux : Critique</option>
            </select>
            <select
              value={floodRisk}
              onChange={(e) => setFloodRisk(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            >
              <option value="Faible">Risque Inondation : Faible</option>
              <option value="Moyen">Risque Inondation : Moyen</option>
              <option value="Élevé">Risque Inondation : Élevé</option>
            </select>
            <input
              type="text"
              placeholder="Déchets observés (plastiques, boue...)"
              value={inspectionWaste}
              onChange={(e) => setInspectionWaste(e.target.value)}
              className="col-span-2 p-2 bg-slate-50 border rounded-lg"
            />
          </div>
        </form>

        {/* Form 6: Provider Followup */}
        <form onSubmit={handleAddFollowup} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-indigo-600" />
              <span>6. Suivi des Prestataires</span>
            </h3>
            <button type="submit" className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold">
              Ajouter
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <input
              type="text"
              placeholder="Nom prestataire (ex: EcoPro)"
              value={followProvider}
              onChange={(e) => setFollowProvider(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Zone desservie (ex: Cité Mwanga)"
              value={followZone}
              onChange={(e) => setFollowZone(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <select
              value={followCollected}
              onChange={(e) => setFollowCollected(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            >
              <option value="Oui">Collecte effectuée : Oui</option>
              <option value="Non">Collecte effectuée : Non</option>
            </select>
            <input
              type="text"
              placeholder="Notes ou observations"
              value={followNotes}
              onChange={(e) => setFollowNotes(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
          </div>
        </form>

        {/* Form 7: New Enterprise */}
        <form onSubmit={handleAddEnterprise} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-purple-600" />
              <span>7. Ajouter une Entreprise Agréée</span>
            </h3>
            <button type="submit" className="px-3 py-1 bg-purple-600 text-white rounded-lg text-xs font-bold">
              Ajouter
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <input
              type="text"
              placeholder="Nom (ex: Kivu Clean SARL)"
              value={entName}
              onChange={(e) => setEntName(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Ménages desservis"
              value={entMenages}
              onChange={(e) => setEntMenages(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <input
              type="number"
              step="0.1"
              placeholder="Tonnage / Jour"
              value={entTonJour}
              onChange={(e) => setEntTonJour(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Action IA conseillée"
              value={entAction}
              onChange={(e) => setEntAction(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
          </div>
        </form>

        {/* Form 8: New Subscriber */}
        <form onSubmit={handleAddSubscriber} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex justify-between items-center border-b pb-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-600" />
              <span>8. Ajouter un Nouvel Abonné</span>
            </h3>
            <button type="submit" className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-xs font-bold">
              Ajouter
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <input
              type="text"
              placeholder="Nom (ex: Mme Tshala)"
              value={subName}
              onChange={(e) => setSubName(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <select
              value={subType}
              onChange={(e) => setSubType(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            >
              <option value="Ménage">Ménage</option>
              <option value="Commerce">Commerce</option>
              <option value="Entreprise">Entreprise</option>
            </select>
            <input
              type="text"
              placeholder="Adresse (ex: Avenue du Lac)"
              value={subAdresse}
              onChange={(e) => setSubAdresse(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            />
            <select
              value={subCommune}
              onChange={(e) => setSubCommune(e.target.value)}
              className="p-2 bg-slate-50 border rounded-lg"
            >
              <option value="Ibanda">Ibanda</option>
              <option value="Kadutu">Kadutu</option>
              <option value="Bagira">Bagira</option>
            </select>
          </div>
        </form>
      </div>

      {/* Shared Data Inspection Tables */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900">
          📋 Vue des Données Partagées en Temps Réel (Store Central)
        </h3>

        <div className="overflow-x-auto max-h-72">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="bg-slate-50 sticky top-0">
              <tr className="border-b text-slate-500 uppercase">
                <th className="py-2 px-3">Type</th>
                <th className="py-2 px-3">Détails</th>
                <th className="py-2 px-3">Zone / Commune</th>
                <th className="py-2 px-3">Date</th>
                <th className="py-2 px-3 text-right">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {store.alerts.map((al, idx) => (
                <tr key={`al-${idx}`} className="hover:bg-slate-50">
                  <td className="py-2 px-3 font-bold text-red-700">{al.title}</td>
                  <td className="py-2 px-3 text-slate-600">{al.desc || al.description}</td>
                  <td className="py-2 px-3">{al.commune || 'Bukavu'}</td>
                  <td className="py-2 px-3 text-slate-400">{al.date}</td>
                  <td className="py-2 px-3 text-right font-bold text-slate-700">{al.status || 'Actif'}</td>
                </tr>
              ))}
              {store.subscribers.map((sub, idx) => (
                <tr key={`sub-${idx}`} className="hover:bg-slate-50">
                  <td className="py-2 px-3 font-bold text-emerald-700">Abonné: {sub.nom}</td>
                  <td className="py-2 px-3 text-slate-600">{sub.type} • {sub.adresse}</td>
                  <td className="py-2 px-3">{sub.commune}</td>
                  <td className="py-2 px-3 text-slate-400">Actif</td>
                  <td className="py-2 px-3 text-right font-bold text-emerald-600">Enrôlé</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
