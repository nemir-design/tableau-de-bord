import React, { useState } from 'react';
import {
  ArrowLeft,
  User,
  MapPin,
  RefreshCw,
  Camera,
  Mic,
  Navigation,
  Check,
  AlertTriangle,
  FileText,
  Radio,
  Clock,
  Compass,
  Droplets,
  Waves,
  Sun,
  Cloud,
  Thermometer,
  Wind,
  CheckSquare,
  Square,
  Volume2,
  Trash2,
  Share2,
  Shield,
  Activity,
  Layers,
  Map as MapIcon,
  Bell,
  Home,
  FileSpreadsheet,
  Rss,
  Printer,
  Sparkles
} from 'lucide-react';
import { AutomaticInvestigationReportView } from './AutomaticInvestigationReportView';
import { ECSSLogo } from './ECSSLogo';

export type InvestigationType = 'caniveau' | 'decharge' | 'menage' | 'lac_kivu';

export interface InvestigationPageProps {
  type: InvestigationType;
  onBack: () => void;
  onNavigateTab?: (tab: string) => void;
  lang?: 'fr' | 'sw';
}

export const InvestigationPageView: React.FC<InvestigationPageProps> = ({
  type: initialType,
  onBack,
  onNavigateTab,
  lang = 'fr'
}) => {
  // Active fiche type (allows switching directly between the 4 pages)
  const [activeFiche, setActiveFiche] = useState<InvestigationType>(initialType);
  const [showAutomaticReport, setShowAutomaticReport] = useState(false);

  // Common notification feedback
  const [showSuccessToast, setShowSuccessToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setShowSuccessToast(msg);
    setTimeout(() => setShowSuccessToast(null), 3000);
  };

  // =========================================================================
  // STATE 1: CANIVEAU BOUCHÉ (#INV-0248)
  // =========================================================================
  const [caniveauChecklist, setCaniveauChecklist] = useState({
    visible: false,
    localisation: false,
    inondation: false
  });
  const [caniveauStatus, setCaniveauStatus] = useState<string | null>(null);
  const [caniveauNotes, setCaniveauNotes] = useState('');
  const [caniveauGpsConfirmed, setCaniveauGpsConfirmed] = useState(false);
  const [caniveauActions, setCaniveauActions] = useState({
    nettoyage: false,
    inspection: false,
    sensibilisation: false,
    engin: false
  });
  const [isRecordingMemo, setIsRecordingMemo] = useState(false);

  // =========================================================================
  // STATE 2: DÉCHARGE SAUVAGE
  // =========================================================================
  const [dechargeAddress, setDechargeAddress] = useState('');
  const [dechargeTypes, setDechargeTypes] = useState({
    plastiques: false,
    organiques: false,
    medicaux: false,
    gravats: false
  });
  const [dechargeVolume, setDechargeVolume] = useState<'faible' | 'moyen' | 'important' | 'massif'>('moyen');
  const [dechargeRisks, setDechargeRisks] = useState({
    odeurs: true,
    vecteurs: true,
    ecoulement: false
  });

  // =========================================================================
  // STATE 3: ENQUÊTE MÉNAGE
  // =========================================================================
  const [menageChefNom, setMenageChefNom] = useState('');
  const [menageAdresse, setMenageAdresse] = useState('');
  const [menagePersonnes, setMenagePersonnes] = useState('');
  const [menageEau, setMenageEau] = useState('Robinet public');
  const [menageLatrines, setMenageLatrines] = useState<'oui' | 'non' | null>(null);
  const [menageSymptoms, setMenageSymptoms] = useState({
    fievre: false,
    diarrhee: false,
    toux: false
  });

  // =========================================================================
  // STATE 4: SURVEILLANCE LAC KIVU
  // =========================================================================
  const [kivuGps, setKivuGps] = useState('-1.6333, 29.2333');
  const [kivuTime, setKivuTime] = useState('14:30 CAT');
  const [kivuMeteo, setKivuMeteo] = useState('Dégagé');
  const [kivuCouleur, setKivuCouleur] = useState<'normale' | 'verdatre' | 'brune' | 'irisee' | null>(null);
  const [kivuDebris, setKivuDebris] = useState<'aucun' | 'plastiques' | 'organiques' | null>(null);
  const [kivuRisks, setKivuRisks] = useState({
    lessive: false,
    baignade: false,
    dechets: false
  });
  const [kivuBio, setKivuBio] = useState({
    poissonsMorts: false,
    algues: false
  });
  const [kivuNotes, setKivuNotes] = useState('');

  // Active navigation tab on the bottom bar for the screenshot look
  const [currentBottomTab, setCurrentBottomTab] = useState<'dashboard' | 'report' | 'feed' | 'map' | 'alerts'>('report');

  if (showAutomaticReport) {
    return (
      <AutomaticInvestigationReportView
        type={activeFiche}
        onBack={() => setShowAutomaticReport(false)}
        onCloseDefinitively={() => {
          setShowAutomaticReport(false);
          onBack();
        }}
        lang={lang}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-start pb-12 select-text font-sans">
      
      {/* Toast Notification */}
      {showSuccessToast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-2 border border-slate-700 animate-in fade-in slide-in-from-top-4 duration-300">
          <Check className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-bold">{showSuccessToast}</span>
        </div>
      )}

      {/* Container simulating mobile / tablet page with max width for perfect 1:1 fidelity */}
      <div className="w-full max-w-[440px] bg-white min-h-screen shadow-2xl flex flex-col relative border-x border-slate-200">
        
        {/* Floating Back button in top-left to return to dashboard easily */}
        <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md px-3 py-2 border-b border-slate-200 flex flex-col space-y-2">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex items-center space-x-1 text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'fr' ? 'Tableau de bord' : 'Dashibodi'}</span>
            </button>
            
            <div className="text-[11px] font-black text-[#b91c1c] uppercase tracking-wider">
              {activeFiche === 'caniveau' && "Page : Caniveau bouché"}
              {activeFiche === 'decharge' && 'Page : Décharge Sauvage'}
              {activeFiche === 'menage' && 'Page : Enquête Ménage'}
              {activeFiche === 'lac_kivu' && 'Page : Lac Kivu'}
            </div>

            <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
              <User className="w-4 h-4" />
            </div>
          </div>

          {/* 4 Fiches Switcher Pills + Rapport Auto Preview */}
          <div className="flex items-center space-x-1 overflow-x-auto pb-0.5 no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveFiche('caniveau')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFiche === 'caniveau'
                  ? 'bg-[#b91c1c] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              1. Caniveau
            </button>
            <button
              type="button"
              onClick={() => setActiveFiche('decharge')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFiche === 'decharge'
                  ? 'bg-[#b91c1c] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              2. Décharge
            </button>
            <button
              type="button"
              onClick={() => setActiveFiche('menage')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFiche === 'menage'
                  ? 'bg-[#b91c1c] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              3. Ménage
            </button>
            <button
              type="button"
              onClick={() => setActiveFiche('lac_kivu')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeFiche === 'lac_kivu'
                  ? 'bg-[#b91c1c] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              4. Lac Kivu
            </button>
            <button
              type="button"
              onClick={() => setShowAutomaticReport(true)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer bg-blue-50 text-[#0369a1] hover:bg-blue-100 border border-blue-200 flex items-center space-x-1"
            >
              <FileSpreadsheet className="w-3 h-3 text-[#0369a1]" />
              <span>Rapport Auto 📄</span>
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* PAGE 1: FICHE D'INVESTIGATION - CANIVEAU BOUCHÉ                           */}
        {/* ========================================================================= */}
        {activeFiche === 'caniveau' && (
          <div className="flex-1 flex flex-col">
            
            {/* Header Red Cross & User */}
            <div className="px-5 pt-4 pb-2 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-[#b91c1c] font-black text-sm tracking-wide">
                <ECSSLogo size="xs" variant="transparent" />
                <span className="uppercase text-xs font-extrabold tracking-wider">SURVEILLANCE</span>
              </div>

              <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
                <User className="w-4 h-4" />
              </div>
            </div>

            {/* Title & Metadata */}
            <div className="px-5 pt-2 pb-4 space-y-2">
              <h1 className="text-[22px] font-extrabold text-slate-900 leading-tight">
                Investigation : Caniveau bouché
              </h1>
              
              <div className="flex items-center space-x-3 text-xs text-slate-600 font-medium">
                <span># #INV-0248</span>
                <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md text-[11px] font-bold bg-[#fee2e2] text-[#b91c1c] border border-[#fca5a5]/60">
                  <RefreshCw className="w-3 h-3 text-[#b91c1c]" />
                  <span className="uppercase">EN COURS</span>
                </span>
                <span className="inline-flex items-center space-x-1 text-slate-500">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Kadutu</span>
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div className="px-5 space-y-5 pb-6">
              
              {/* Checklist d'Investigation */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <span className="text-slate-600">⊨</span>
                  <h2>Checklist d'Investigation</h2>
                </div>

                <div className="bg-[#f0f7ff] border border-blue-100 rounded-xl p-4 space-y-3.5">
                  
                  {/* Item 1 */}
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={caniveauChecklist.visible}
                      onChange={(e) => setCaniveauChecklist({ ...caniveauChecklist, visible: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-slate-900">
                        Le problème de caniveau bouché est-il visible sur place ?
                      </p>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Vérifiez la présence d'eau stagnante ou de déchets bloquants.
                      </p>
                    </div>
                  </label>

                  {/* Item 2 */}
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={caniveauChecklist.localisation}
                      onChange={(e) => setCaniveauChecklist({ ...caniveauChecklist, localisation: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-slate-900">
                        La localisation correspond-elle au signalement initial ?
                      </p>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Avenue de la Poste, croisement Kasai.
                      </p>
                    </div>
                  </label>

                  {/* Item 3 */}
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={caniveauChecklist.inondation}
                      onChange={(e) => setCaniveauChecklist({ ...caniveauChecklist, inondation: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-slate-900">
                        Y a-t-il un risque immédiat d'inondation des habitations ?
                      </p>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Évaluez la proximité des maisons et le niveau de l'eau.
                      </p>
                    </div>
                  </label>

                </div>
              </div>

              {/* Évaluation du Statut */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <h2>Évaluation du Statut</h2>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  
                  <button
                    type="button"
                    onClick={() => setCaniveauStatus('confirme')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                      caniveauStatus === 'confirme'
                        ? 'bg-blue-50 border-blue-600 text-blue-800 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full border border-slate-400 flex items-center justify-center">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                    <span>Confirmé</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCaniveauStatus('partiel')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                      caniveauStatus === 'partiel'
                        ? 'bg-blue-50 border-blue-600 text-blue-800 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5 text-slate-600" />
                    <span>Partiel</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCaniveauStatus('non_confirme')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                      caniveauStatus === 'non_confirme'
                        ? 'bg-blue-50 border-blue-600 text-blue-800 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <div className="w-4 h-4 rounded-full border border-slate-400 flex items-center justify-center text-[10px]">
                      ✕
                    </div>
                    <span>Non confirmé</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCaniveauStatus('resolu')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                      caniveauStatus === 'resolu'
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-800 shadow-sm'
                        : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5 text-slate-600" />
                    <span>Résolu</span>
                  </button>

                </div>

                {/* Escalader Button */}
                <button
                  type="button"
                  onClick={() => setCaniveauStatus('escalader')}
                  className={`w-full py-3 px-4 rounded-xl border font-bold text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                    caniveauStatus === 'escalader'
                      ? 'bg-red-50 border-red-600 text-red-700 shadow-sm'
                      : 'bg-white border-red-300 text-red-600 hover:bg-red-50/50'
                  }`}
                >
                  <div className="w-4 h-4 bg-red-600 text-white rounded-[2px] flex items-center justify-center text-[10px] font-black">
                    !
                  </div>
                  <span>Escalader</span>
                </button>
              </div>

              {/* Observations Terrain */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <span className="text-slate-600 font-black">≡</span>
                  <h2>Observations Terrain</h2>
                </div>

                <div className="border border-slate-200 rounded-xl p-3 bg-white relative">
                  <span className="text-[11px] text-slate-500 font-medium block mb-1">
                    Notes descriptives
                  </span>
                  <textarea
                    rows={3}
                    value={caniveauNotes}
                    onChange={(e) => setCaniveauNotes(e.target.value)}
                    placeholder="Décrivez la nature du blocage, les matériaux impliqués..."
                    className="w-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none resize-none pb-6"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setIsRecordingMemo(!isRecordingMemo);
                      triggerToast(isRecordingMemo ? 'Enregistrement vocal terminé' : 'Enregistrement vocal démarré...');
                    }}
                    className={`absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all ${
                      isRecordingMemo ? 'bg-red-500 text-white animate-pulse' : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Preuves Visuelles */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <Camera className="w-4 h-4 text-slate-700" />
                  <h2>Preuves Visuelles</h2>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* Photo Avant */}
                  <div className="h-36 bg-blue-50/70 border border-blue-200 rounded-xl flex flex-col items-center justify-center text-slate-500 space-y-1.5 cursor-pointer hover:bg-blue-50 transition-all">
                    <Camera className="w-6 h-6 text-slate-400" />
                    <span className="text-xs font-semibold text-slate-600">Photo Avant</span>
                  </div>

                  {/* Photo Problème (with actual picture) */}
                  <div className="h-36 bg-slate-900 rounded-xl overflow-hidden relative border border-slate-300">
                    <img
                      src="https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400"
                      alt="Problème caniveau"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-1 left-2 text-[9px] text-white/80 font-mono">
                      Fiche d'Investigation - En cours
                    </div>
                    <div className="absolute bottom-2 left-2 text-xs font-black text-white bg-black/60 px-2 py-0.5 rounded">
                      Problème
                    </div>
                  </div>

                  {/* Photo Après */}
                  <div className="h-36 bg-blue-50/70 border border-blue-200 rounded-xl flex flex-col items-center justify-center text-slate-500 space-y-1.5 cursor-pointer hover:bg-blue-50 transition-all">
                    <Camera className="w-6 h-6 text-slate-400" />
                    <span className="text-xs font-semibold text-slate-600">Photo Après</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => triggerToast('Module caméra ouvert')}
                  className="w-full py-2.5 px-4 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl font-bold text-xs text-slate-800 flex items-center justify-center space-x-2 transition-all cursor-pointer"
                >
                  <Camera className="w-4 h-4 text-slate-600" />
                  <span>Prendre une photo supplémentaire</span>
                </button>
              </div>

              {/* Localisation GPS */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <Compass className="w-4 h-4 text-slate-700" />
                  <h2>Localisation GPS</h2>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-xs">
                  {/* Map image placeholder */}
                  <div className="h-36 bg-slate-100 relative">
                    <img
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600"
                      alt="Plan de Kadutu"
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-7 h-7 bg-red-600 rounded-full flex items-center justify-center shadow-lg text-white border-2 border-white animate-bounce">
                        <MapPin className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] font-mono text-slate-700 border border-slate-200">
                      Fiche d'Investigation - En cours
                    </div>
                  </div>

                  <div className="p-3 space-y-2">
                    <div className="text-xs">
                      <span className="font-extrabold text-slate-900 block">-2.5028, 28.8475</span>
                      <span className="text-slate-500 text-[11px]">Précision: 4 mètres</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setCaniveauGpsConfirmed(true);
                        triggerToast('Position GPS confirmée (-2.5028, 28.8475)');
                      }}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                        caniveauGpsConfirmed
                          ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
                          : 'bg-[#e0f2fe] hover:bg-[#bae6fd] text-blue-900 border border-blue-200'
                      }`}
                    >
                      <Compass className="w-4 h-4" />
                      <span>{caniveauGpsConfirmed ? 'Position GPS Validée ✓' : 'Confirmer la position GPS'}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions Recommandées */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <CheckSquare className="w-4 h-4 text-slate-700" />
                  <h2>Actions Recommandées</h2>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center space-x-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={caniveauActions.nettoyage}
                      onChange={(e) => setCaniveauActions({ ...caniveauActions, nettoyage: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600"
                    />
                    <span className="text-xs font-bold text-slate-800">Nettoyage curatif urgent</span>
                  </label>

                  <label className="flex items-center space-x-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={caniveauActions.inspection}
                      onChange={(e) => setCaniveauActions({ ...caniveauActions, inspection: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600"
                    />
                    <span className="text-xs font-bold text-slate-800">Inspection infrastructure</span>
                  </label>

                  <label className="flex items-center space-x-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={caniveauActions.sensibilisation}
                      onChange={(e) => setCaniveauActions({ ...caniveauActions, sensibilisation: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600"
                    />
                    <span className="text-xs font-bold text-slate-800">Sensibilisation voisinage</span>
                  </label>

                  <label className="flex items-center space-x-3 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={caniveauActions.engin}
                      onChange={(e) => setCaniveauActions({ ...caniveauActions, engin: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600"
                    />
                    <span className="text-xs font-bold text-slate-800">Intervention engin lourd</span>
                  </label>
                </div>
              </div>

              {/* Bottom Big Action Buttons */}
              <div className="pt-3 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowAutomaticReport(true);
                  }}
                  className="w-full py-3.5 px-4 bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm uppercase tracking-wider transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>GÉNÉRER LE RAPPORT FINAL</span>
                </button>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      triggerToast('Alerte environnementale transmise aux équipes de voirie !');
                      setTimeout(() => onBack(), 1000);
                    }}
                    className="w-full py-3.5 px-4 bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm uppercase tracking-wider transition-all cursor-pointer"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>DÉCLARER UNE ALERTE ENVIRONNEMENTALE</span>
                  </button>
                  <p className="text-[11px] text-slate-500 text-center mt-1.5">
                    Cette action générera une notification immédiate aux équipes de voirie.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 2: INVESTIGATION : DÉCHARGE SAUVAGE                                  */}
        {/* ========================================================================= */}
        {activeFiche === 'decharge' && (
          <div className="flex-1 flex flex-col">
            
            {/* Top Bar Health Surveillance */}
            <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-slate-100">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <User className="w-4 h-4" />
              </div>
              
              <div className="text-[17px] font-black text-[#b91c1c] tracking-tight">
                Health Surveillance
              </div>

              <div className="text-slate-600">
                <MapPin className="w-5 h-5" />
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="px-5 pt-4 pb-3 space-y-1.5">
              <div className="flex items-center space-x-1 text-[#b91c1c] text-[11px] font-black uppercase tracking-wider">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>RAPPORT D'INCIDENT</span>
              </div>

              <h1 className="text-[22px] font-black text-slate-900 leading-tight">
                Investigation : Décharge Sauvage
              </h1>

              <p className="text-xs text-slate-600 font-medium">
                Veuillez documenter précisément la nature et les risques associés à cette zone.
              </p>
            </div>

            {/* Content Body */}
            <div className="px-5 space-y-6 pb-6">
              
              {/* Localisation précise */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <span className="w-1 h-4 bg-[#b91c1c] rounded-full inline-block"></span>
                  <h2>Localisation précise</h2>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Adresse ou Repère géographique
                  </label>
                  
                  <div className="border border-slate-300 rounded-xl p-3 bg-white flex items-center space-x-2">
                    <MapIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <input
                      type="text"
                      value={dechargeAddress}
                      onChange={(e) => setDechargeAddress(e.target.value)}
                      placeholder="Ex: Croisement Rue des Lilas, terrain vague..."
                      className="w-full text-xs text-slate-800 placeholder-slate-400 focus:outline-none"
                    />
                  </div>

                  {/* Satellite acquisition card */}
                  <div className="h-44 rounded-xl overflow-hidden relative border border-slate-200 shadow-xs">
                    <img
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600"
                      alt="Satellite terrain"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center space-y-1">
                      <div className="w-7 h-7 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div className="bg-white/95 px-3 py-1 rounded-md text-[11px] font-bold text-slate-800 shadow-md">
                        Acquisition GPS...
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Type de déchets */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <span className="w-1 h-4 bg-[#b91c1c] rounded-full inline-block"></span>
                  <h2>Type de déchets</h2>
                </div>

                <p className="text-[11px] text-slate-500 font-medium">
                  Sélectionnez toutes les catégories présentes (observation visuelle).
                </p>

                <div className="space-y-2.5 pt-1">
                  <label className="flex items-center space-x-3 cursor-pointer text-xs font-bold text-slate-800">
                    <input
                      type="checkbox"
                      checked={dechargeTypes.plastiques}
                      onChange={(e) => setDechargeTypes({ ...dechargeTypes, plastiques: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-red-600"
                    />
                    <span>♼ Plastiques & Synthétiques</span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer text-xs font-bold text-slate-800">
                    <input
                      type="checkbox"
                      checked={dechargeTypes.organiques}
                      onChange={(e) => setDechargeTypes({ ...dechargeTypes, organiques: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-red-600"
                    />
                    <span>♻ Organiques (Putrescibles)</span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer text-xs font-bold text-[#b91c1c]">
                    <input
                      type="checkbox"
                      checked={dechargeTypes.medicaux}
                      onChange={(e) => setDechargeTypes({ ...dechargeTypes, medicaux: e.target.checked })}
                      className="w-4 h-4 rounded border-red-400 text-red-600"
                    />
                    <span>✚ Médicaux / Dangereux</span>
                  </label>

                  <label className="flex items-center space-x-3 cursor-pointer text-xs font-bold text-slate-800">
                    <input
                      type="checkbox"
                      checked={dechargeTypes.gravats}
                      onChange={(e) => setDechargeTypes({ ...dechargeTypes, gravats: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-red-600"
                    />
                    <span>⚒ Gravats / Construction</span>
                  </label>
                </div>
              </div>

              {/* Volume estimé */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <span className="w-1 h-4 bg-[#b91c1c] rounded-full inline-block"></span>
                  <h2>Volume estimé</h2>
                </div>

                <div className="space-y-3 pt-1">
                  
                  {/* Faible */}
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="volume"
                      value="faible"
                      checked={dechargeVolume === 'faible'}
                      onChange={() => setDechargeVolume('faible')}
                      className="mt-1 w-4 h-4 text-red-600 focus:ring-red-500"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-slate-900">Faible (&lt; 1 m³)</p>
                      <p className="text-slate-500 text-[11px]">Dépôt isolé, facilement nettoyable.</p>
                    </div>
                  </label>

                  {/* Moyen */}
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="volume"
                      value="moyen"
                      checked={dechargeVolume === 'moyen'}
                      onChange={() => setDechargeVolume('moyen')}
                      className="mt-1 w-4 h-4 text-red-600 focus:ring-red-500"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-slate-900">Moyen (1 à 5 m³)</p>
                      <p className="text-slate-500 text-[11px]">Accumulation nécessitant un véhicule utilitaire.</p>
                    </div>
                  </label>

                  {/* Important */}
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="volume"
                      value="important"
                      checked={dechargeVolume === 'important'}
                      onChange={() => setDechargeVolume('important')}
                      className="mt-1 w-4 h-4 text-red-600 focus:ring-red-500"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-slate-900">Important (5 à 20 m³)</p>
                      <p className="text-slate-500 text-[11px]">Décharge structurée, engins requis.</p>
                    </div>
                  </label>

                  {/* Massif */}
                  <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                      type="radio"
                      name="volume"
                      value="massif"
                      checked={dechargeVolume === 'massif'}
                      onChange={() => setDechargeVolume('massif')}
                      className="mt-1 w-4 h-4 text-red-600 focus:ring-red-500"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-red-700">⚠ Massif (&gt; 20 m³)</p>
                      <p className="text-slate-500 text-[11px]">Crise environnementale majeure locale.</p>
                    </div>
                  </label>

                </div>
              </div>

              {/* Risques de propagation */}
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <span className="w-1 h-4 bg-[#b91c1c] rounded-full inline-block"></span>
                  <h2>Risques de propagation</h2>
                </div>

                <p className="text-[11px] text-slate-500 font-medium">
                  Signalez la présence de facteurs aggravants nécessitant une intervention d'urgence.
                </p>

                <div className="border border-slate-200 rounded-xl p-3 bg-white divide-y divide-slate-100">
                  
                  {/* Switch 1: Odeurs */}
                  <div className="py-2 flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <Wind className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">Odeurs nauséabondes</p>
                        <p className="text-[10px] text-slate-500">Gêne pour le voisinage</p>
                      </div>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => setDechargeRisks({ ...dechargeRisks, odeurs: !dechargeRisks.odeurs })}
                      className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                        dechargeRisks.odeurs ? 'bg-[#b91c1c]' : 'bg-slate-300'
                      }`}
                    >
                      <span className={`block w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                        dechargeRisks.odeurs ? 'translate-x-5' : 'translate-x-0.5'
                      }`} />
                    </button>
                  </div>

                  {/* Switch 2: Vecteurs */}
                  <div className="py-2 flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <Activity className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">Présence de vecteurs</p>
                        <p className="text-[10px] text-slate-500">Mouches, rongeurs observés</p>
                      </div>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => setDechargeRisks({ ...dechargeRisks, vecteurs: !dechargeRisks.vecteurs })}
                      className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                        dechargeRisks.vecteurs ? 'bg-[#b91c1c]' : 'bg-slate-300'
                      }`}
                    >
                      <span className={`block w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                        dechargeRisks.vecteurs ? 'translate-x-5' : 'translate-x-0.5'
                      }`} />
                    </button>
                  </div>

                  {/* Switch 3: Ecoulement */}
                  <div className="py-2 flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <Droplets className="w-4 h-4 text-slate-600" />
                      <div>
                        <p className="text-xs font-bold text-slate-900">Écoulement liquide suspect</p>
                        <p className="text-[10px] text-slate-500">Risque de contamination des sols/eaux</p>
                      </div>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => setDechargeRisks({ ...dechargeRisks, ecoulement: !dechargeRisks.ecoulement })}
                      className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                        dechargeRisks.ecoulement ? 'bg-[#b91c1c]' : 'bg-slate-300'
                      }`}
                    >
                      <span className={`block w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                        dechargeRisks.ecoulement ? 'translate-x-5' : 'translate-x-0.5'
                      }`} />
                    </button>
                  </div>

                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowAutomaticReport(true);
                  }}
                  className="w-full py-3.5 px-4 bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm uppercase tracking-wider transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>GÉNÉRER LE RAPPORT FINAL</span>
                </button>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      triggerToast('Alerte environnementale transmise aux équipes de voirie !');
                      setTimeout(() => onBack(), 1000);
                    }}
                    className="w-full py-3.5 px-4 bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm uppercase tracking-wider transition-all cursor-pointer"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>DÉCLARER UNE ALERTE ENVIRONNEMENTALE</span>
                  </button>
                  <p className="text-[11px] text-slate-500 text-center mt-1.5">
                    Cette action générera une notification immédiate aux équipes de voirie.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 3: FICHE D'INVESTIGATION - ENQUÊTE MÉNAGE                             */}
        {/* ========================================================================= */}
        {activeFiche === 'menage' && (
          <div className="flex-1 flex flex-col">
            
            {/* Top Bar Health Surveillance */}
            <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-slate-100">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <User className="w-4 h-4" />
              </div>
              
              <div className="text-[17px] font-black text-[#b91c1c] tracking-tight">
                Health Surveillance
              </div>

              <div className="text-slate-600">
                <MapPin className="w-5 h-5" />
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="px-5 pt-4 pb-3 space-y-1">
              <h1 className="text-[22px] font-black text-slate-900 leading-tight">
                Fiche d'investigation
              </h1>

              <p className="text-xs text-slate-600 font-medium">
                Veuillez remplir les informations suite à la visite du ménage.
              </p>
            </div>

            {/* Content Body */}
            <div className="px-5 space-y-5 pb-6">
              
              {/* Card 1: Identification du ménage */}
              <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3.5">
                <h2 className="text-sm font-bold text-slate-900">
                  Identification du ménage
                </h2>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Nom du chef de ménage
                  </label>
                  <input
                    type="text"
                    value={menageChefNom}
                    onChange={(e) => setMenageChefNom(e.target.value)}
                    placeholder="Ex: Jean Dupont"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Coordonnées GPS / Adresse
                  </label>
                  <div className="border border-slate-300 rounded-lg p-2.5 flex items-center space-x-2">
                    <MapIcon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                    <input
                      type="text"
                      value={menageAdresse}
                      onChange={(e) => setMenageAdresse(e.target.value)}
                      placeholder="Quartier, Rue..."
                      className="w-full text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Nombre de personnes dans le ménage
                  </label>
                  <input
                    type="number"
                    value={menagePersonnes}
                    onChange={(e) => setMenagePersonnes(e.target.value)}
                    placeholder=""
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:outline-none focus:border-red-600"
                  />
                </div>
              </div>

              {/* Card 2: Environnement immédiat */}
              <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3.5">
                <h2 className="text-sm font-bold text-slate-900">
                  Environnement immédiat
                </h2>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Accès à l'eau potable
                  </label>
                  <select
                    value={menageEau}
                    onChange={(e) => setMenageEau(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg bg-white focus:outline-none"
                  >
                    <option value="Robinet public">Robinet public</option>
                    <option value="Raccordement privé Regideso">Raccordement privé Regideso</option>
                    <option value="Borne fontaine / Source aménagée">Borne fontaine / Source aménagée</option>
                    <option value="Puits / Eau de pluie">Puits / Eau de pluie</option>
                    <option value="Lac Kivu non traité">Lac Kivu non traité</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Présence de latrines fonctionnelles
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="flex items-center space-x-2 border border-slate-300 rounded-lg p-2.5 cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="latrines"
                        value="oui"
                        checked={menageLatrines === 'oui'}
                        onChange={() => setMenageLatrines('oui')}
                        className="text-red-600 focus:ring-red-500"
                      />
                      <span className="text-xs font-bold text-slate-800">Oui</span>
                    </label>

                    <label className="flex items-center space-x-2 border border-slate-300 rounded-lg p-2.5 cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="latrines"
                        value="non"
                        checked={menageLatrines === 'non'}
                        onChange={() => setMenageLatrines('non')}
                        className="text-red-600 focus:ring-red-500"
                      />
                      <span className="text-xs font-bold text-slate-800">Non</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Card 3: Checklist santé (7 derniers jours) */}
              <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
                <h2 className="text-sm font-bold text-slate-900">
                  Checklist santé (7 derniers jours)
                </h2>

                <p className="text-[11px] text-slate-500 font-medium">
                  Cochez si au moins un membre du ménage a présenté ces symptômes :
                </p>

                <div className="space-y-2.5 pt-1">
                  
                  {/* Fièvre */}
                  <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                        <Thermometer className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900">Fièvre forte</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={menageSymptoms.fievre}
                      onChange={(e) => setMenageSymptoms({ ...menageSymptoms, fievre: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-red-600"
                    />
                  </label>

                  {/* Diarrhée */}
                  <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                        <Droplets className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900">Diarrhée aiguë</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={menageSymptoms.diarrhee}
                      onChange={(e) => setMenageSymptoms({ ...menageSymptoms, diarrhee: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600"
                    />
                  </label>

                  {/* Toux */}
                  <label className="flex items-center justify-between p-3 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center">
                        <Wind className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-900">Toux persistante</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={menageSymptoms.toux}
                      onChange={(e) => setMenageSymptoms({ ...menageSymptoms, toux: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-teal-600"
                    />
                  </label>

                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    triggerToast('Visite de ménage enregistrée (Statut normal).');
                    setTimeout(() => onBack(), 1000);
                  }}
                  className="w-full py-3 px-4 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-xs transition-all cursor-pointer"
                >
                  <span>💾 Enregistrer (Normal)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowAutomaticReport(true);
                  }}
                  className="w-full py-3.5 px-4 bg-[#b91c1c] hover:bg-[#991b1b] text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Générer le rapport final</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    triggerToast('Alerte sanitaire transmise à la zone de santé !');
                    setTimeout(() => onBack(), 1000);
                  }}
                  className="w-full py-3.5 px-4 bg-[#7f1d1d] hover:bg-[#450a0a] text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-300" />
                  <span>Signaler une alerte sanitaire</span>
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 4: SURVEILLANCE : LAC KIVU                                           */}
        {/* ========================================================================= */}
        {activeFiche === 'lac_kivu' && (
          <div className="flex-1 flex flex-col">
            
            {/* Top Bar Health Surveillance */}
            <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-slate-100">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <User className="w-4 h-4" />
              </div>
              
              <div className="text-[17px] font-black text-[#b91c1c] tracking-tight">
                Health Surveillance
              </div>

              <div className="text-slate-600">
                <MapPin className="w-5 h-5" />
              </div>
            </div>

            {/* Title & Subtitle */}
            <div className="px-5 pt-4 pb-3 space-y-1">
              <h1 className="text-[22px] font-black text-slate-900 leading-tight">
                Fiche de surveillance : Lac Kivu
              </h1>

              <p className="text-xs text-slate-600 font-medium">
                Agent : Jean Dupont | Zone : Secteur Nord | Date : 24 Oct 2023
              </p>
            </div>

            {/* Content Body */}
            <div className="px-5 space-y-5 pb-6">
              
              {/* Card 1: Point d'observation */}
              <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3.5">
                <h2 className="text-sm font-bold text-slate-900">
                  Point d'observation
                </h2>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Coordonnées GPS
                  </label>
                  <div className="bg-[#f0f7ff] border border-blue-200 rounded-lg p-2.5 flex items-center space-x-2 text-xs font-mono text-slate-800">
                    <Compass className="w-4 h-4 text-red-600 flex-shrink-0" />
                    <input
                      type="text"
                      value={kivuGps}
                      onChange={(e) => setKivuGps(e.target.value)}
                      className="w-full bg-transparent focus:outline-none font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Heure du relevé
                  </label>
                  <div className="bg-[#f0f7ff] border border-blue-200 rounded-lg p-2.5 flex items-center space-x-2 text-xs font-mono text-slate-800">
                    <Clock className="w-4 h-4 text-red-600 flex-shrink-0" />
                    <input
                      type="text"
                      value={kivuTime}
                      onChange={(e) => setKivuTime(e.target.value)}
                      className="w-full bg-transparent focus:outline-none font-bold"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Météo
                  </label>
                  <select
                    value={kivuMeteo}
                    onChange={(e) => setKivuMeteo(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg bg-white focus:outline-none"
                  >
                    <option value="Dégagé">Dégagé</option>
                    <option value="Nuageux">Nuageux</option>
                    <option value="Pluvieux">Pluvieux</option>
                    <option value="Orageux">Orageux</option>
                  </select>
                </div>
              </div>

              {/* Card 2: Qualité visuelle de l'eau */}
              <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3.5">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <Droplets className="w-4 h-4 text-red-600" />
                  <h2>Qualité visuelle de l'eau</h2>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Couleur dominante
                  </label>

                  <div className="grid grid-cols-2 gap-2.5">
                    
                    <label className="border border-slate-200 rounded-xl p-2.5 flex items-start space-x-2 cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="couleur"
                        value="normale"
                        checked={kivuCouleur === 'normale'}
                        onChange={() => setKivuCouleur('normale')}
                        className="mt-0.5 text-red-600 focus:ring-red-500"
                      />
                      <div className="text-xs">
                        <span className="font-bold text-slate-900 block">Normale</span>
                        <span className="text-[10px] text-slate-500">(Bleue/Claire)</span>
                      </div>
                    </label>

                    <label className="border border-slate-200 rounded-xl p-2.5 flex items-start space-x-2 cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="couleur"
                        value="verdatre"
                        checked={kivuCouleur === 'verdatre'}
                        onChange={() => setKivuCouleur('verdatre')}
                        className="mt-0.5 text-red-600 focus:ring-red-500"
                      />
                      <div className="text-xs">
                        <span className="font-bold text-slate-900 block">Verdâtre</span>
                        <span className="text-[10px] text-slate-500">(Algues)</span>
                      </div>
                    </label>

                    <label className="border border-slate-200 rounded-xl p-2.5 flex items-start space-x-2 cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="couleur"
                        value="brune"
                        checked={kivuCouleur === 'brune'}
                        onChange={() => setKivuCouleur('brune')}
                        className="mt-0.5 text-red-600 focus:ring-red-500"
                      />
                      <div className="text-xs">
                        <span className="font-bold text-slate-900 block">Brune</span>
                        <span className="text-[10px] text-slate-500">(Sédiments/Boue)</span>
                      </div>
                    </label>

                    <label className="border border-slate-200 rounded-xl p-2.5 flex items-start space-x-2 cursor-pointer hover:bg-slate-50">
                      <input
                        type="radio"
                        name="couleur"
                        value="irisee"
                        checked={kivuCouleur === 'irisee'}
                        onChange={() => setKivuCouleur('irisee')}
                        className="mt-0.5 text-red-600 focus:ring-red-500"
                      />
                      <div className="text-xs">
                        <span className="font-bold text-slate-900 block">Irisée</span>
                        <span className="text-[10px] text-slate-500">(Hydrocarbures)</span>
                      </div>
                    </label>

                  </div>
                </div>

                {/* Débris flottants */}
                <div className="space-y-1.5 pt-1">
                  <label className="text-[11px] text-slate-600 font-medium block">
                    Débris flottants
                  </label>

                  <div className="flex items-center space-x-4 pt-0.5">
                    <label className="flex items-center space-x-1.5 text-xs font-medium cursor-pointer">
                      <input
                        type="radio"
                        name="debris"
                        value="aucun"
                        checked={kivuDebris === 'aucun'}
                        onChange={() => setKivuDebris('aucun')}
                        className="text-red-600"
                      />
                      <span>Aucun</span>
                    </label>

                    <label className="flex items-center space-x-1.5 text-xs font-medium cursor-pointer">
                      <input
                        type="radio"
                        name="debris"
                        value="plastiques"
                        checked={kivuDebris === 'plastiques'}
                        onChange={() => setKivuDebris('plastiques')}
                        className="text-red-600"
                      />
                      <span>Plastiques</span>
                    </label>

                    <label className="flex items-center space-x-1.5 text-xs font-medium cursor-pointer">
                      <input
                        type="radio"
                        name="debris"
                        value="organiques"
                        checked={kivuDebris === 'organiques'}
                        onChange={() => setKivuDebris('organiques')}
                        className="text-red-600"
                      />
                      <span>Organiques (Branches)</span>
                    </label>
                  </div>
                </div>

              </div>

              {/* Card 3: Activités à risque */}
              <div className="border border-slate-200 rounded-xl p-4 bg-white space-y-3">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <h2>Activités à risque</h2>
                </div>

                <div className="space-y-2.5">
                  <label className="flex items-center justify-between p-3 bg-[#f0f7ff] border border-blue-100 rounded-xl cursor-pointer hover:bg-blue-50">
                    <div className="flex items-center space-x-2.5">
                      <Waves className="w-4 h-4 text-slate-600" />
                      <span className="text-xs font-bold text-slate-900">Lessive sur les berges</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={kivuRisks.lessive}
                      onChange={(e) => setKivuRisks({ ...kivuRisks, lessive: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-red-600"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 bg-[#f0f7ff] border border-blue-100 rounded-xl cursor-pointer hover:bg-blue-50">
                    <div className="flex items-center space-x-2.5">
                      <Activity className="w-4 h-4 text-slate-600" />
                      <span className="text-xs font-bold text-slate-900">Baignade (Zone interdite)</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={kivuRisks.baignade}
                      onChange={(e) => setKivuRisks({ ...kivuRisks, baignade: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-red-600"
                    />
                  </label>

                  <label className="flex items-center justify-between p-3 bg-[#f0f7ff] border border-blue-100 rounded-xl cursor-pointer hover:bg-blue-50">
                    <div className="flex items-center space-x-2.5">
                      <Trash2 className="w-4 h-4 text-slate-600" />
                      <span className="text-xs font-bold text-slate-900">Rejet de déchets solides</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={kivuRisks.dechets}
                      onChange={(e) => setKivuRisks({ ...kivuRisks, dechets: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-300 text-red-600"
                    />
                  </label>
                </div>
              </div>

              {/* Card 4: Signalements Biologiques Majeurs */}
              <div className="border border-slate-200 border-l-4 border-l-red-600 rounded-xl p-4 bg-white space-y-3">
                <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
                  <Activity className="w-4 h-4 text-red-600" />
                  <h2>Signalements Biologiques Majeurs</h2>
                </div>

                <div className="space-y-2.5">
                  <label className="flex items-start space-x-3 p-3 bg-[#f0f7ff] border border-blue-100 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={kivuBio.poissonsMorts}
                      onChange={(e) => setKivuBio({ ...kivuBio, poissonsMorts: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-red-600"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-slate-900">Poissons morts en surface</p>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Indicateur possible d'anoxie ou d'émanation de gaz.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-start space-x-3 p-3 bg-[#f0f7ff] border border-blue-100 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={kivuBio.algues}
                      onChange={(e) => setKivuBio({ ...kivuBio, algues: e.target.checked })}
                      className="mt-1 w-4 h-4 rounded border-slate-300 text-red-600"
                    />
                    <div className="text-xs">
                      <p className="font-bold text-slate-900">Prolifération d'algues</p>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        Eutrophisation sévère constatée.
                      </p>
                    </div>
                  </label>
                </div>

                <div className="pt-1">
                  <label className="text-[11px] text-slate-600 font-medium block mb-1">
                    Notes additionnelles
                  </label>
                  <textarea
                    rows={2}
                    value={kivuNotes}
                    onChange={(e) => setKivuNotes(e.target.value)}
                    placeholder="Détails supplémentaires sur l'observation..."
                    className="w-full text-xs p-2.5 bg-[#f0f7ff] border border-blue-200 rounded-lg focus:outline-none resize-none"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowAutomaticReport(true);
                  }}
                  className="w-full py-3.5 px-4 bg-[#0284c7] hover:bg-[#0369a1] text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm uppercase tracking-wider transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>GÉNÉRER LE RAPPORT FINAL</span>
                </button>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      triggerToast('Alerte environnementale transmise aux équipes de voirie !');
                      setTimeout(() => onBack(), 1000);
                    }}
                    className="w-full py-3.5 px-4 bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-extrabold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-sm uppercase tracking-wider transition-all cursor-pointer"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>DÉCLARER UNE ALERTE ENVIRONNEMENTALE</span>
                  </button>
                  <p className="text-[11px] text-slate-500 text-center mt-1.5">
                    Cette action générera une notification immédiate aux équipes de voirie.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Bottom Navigation Bar (as shown in screenshots 2, 3, 4) */}
        <div className="sticky bottom-0 z-30 bg-white border-t border-slate-200 px-4 py-2 flex items-center justify-around">
          
          <button
            onClick={() => {
              setCurrentBottomTab('dashboard');
              onBack();
            }}
            className={`flex flex-col items-center space-y-0.5 text-[10px] font-bold ${
              currentBottomTab === 'dashboard' ? 'text-red-700' : 'text-slate-600'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Dashboard</span>
          </button>

          <button
            onClick={() => setCurrentBottomTab('report')}
            className="flex flex-col items-center space-y-0.5 text-[10px] font-bold text-white bg-[#b91c1c] px-3.5 py-1 rounded-xl shadow-xs"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Report</span>
          </button>

          <button
            onClick={() => {
              setCurrentBottomTab('feed');
              if (onNavigateTab) onNavigateTab('messages');
              else onBack();
            }}
            className={`flex flex-col items-center space-y-0.5 text-[10px] font-bold ${
              currentBottomTab === 'feed' ? 'text-red-700' : 'text-slate-600'
            }`}
          >
            <Rss className="w-5 h-5" />
            <span>Feed</span>
          </button>

          <button
            onClick={() => {
              setCurrentBottomTab('map');
              if (onNavigateTab) onNavigateTab('mission');
              else onBack();
            }}
            className={`flex flex-col items-center space-y-0.5 text-[10px] font-bold ${
              currentBottomTab === 'map' ? 'text-red-700' : 'text-slate-600'
            }`}
          >
            <MapIcon className="w-5 h-5" />
            <span>Map</span>
          </button>

          <button
            onClick={() => {
              setCurrentBottomTab('alerts');
              if (onNavigateTab) onNavigateTab('messages');
              else onBack();
            }}
            className={`flex flex-col items-center space-y-0.5 text-[10px] font-bold ${
              currentBottomTab === 'alerts' ? 'text-red-700' : 'text-slate-600'
            }`}
          >
            <Bell className="w-5 h-5" />
            <span>Alerts</span>
          </button>

        </div>

      </div>
    </div>
  );
};
