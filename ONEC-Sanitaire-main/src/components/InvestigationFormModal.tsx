import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Check,
  AlertTriangle,
  MapPin,
  Calendar,
  Camera,
  Droplets,
  Home,
  Trash2,
  Waves,
  ShieldAlert,
  Activity,
  FileText,
  CheckCircle2,
  Share2,
  Send,
  Phone,
  User,
  FlaskConical,
  Clock,
  Sparkles,
  ClipboardList,
  Compass,
  Mic,
  MicOff,
  Crosshair,
  Volume2,
  Layers,
  Thermometer,
  Wind,
  Bug,
  Flame,
  AlertOctagon,
  CheckSquare,
  Square,
  Radio,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Save,
  BellRing
} from 'lucide-react';

export type InvestigationType = 'caniveau' | 'lac_kivu' | 'menage' | 'decharge';

export interface InvestigationData {
  id: string;
  type: InvestigationType;
  title: string;
  titleSw?: string;
  subtitle?: string;
  subtitleSw?: string;
  code: string;
  priority: 'critique' | 'elevee' | 'moyenne';
  location: string;
  commune: string;
  dateReported: string;
  investigatorName: string;
  investigatorRole: string;
  gpsCoords?: { lat: number; lng: number };
}

interface InvestigationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  investigation: InvestigationData | null;
  lang: 'fr' | 'sw';
  onComplete: (data: any) => void;
}

export default function InvestigationFormModal({
  isOpen,
  onClose,
  investigation,
  lang,
  onComplete
}: InvestigationFormModalProps) {
  if (!isOpen || !investigation) return null;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [alertDeclared, setAlertDeclared] = useState(false);
  const [reportGenerated, setReportGenerated] = useState(false);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [gpsAcquiring, setGpsAcquiring] = useState(false);
  const [gpsAcquired, setGpsAcquired] = useState(true);

  // ==========================================
  // 1. STATE FOR CANIVEAU BOUCHÉ (Image 4)
  // ==========================================
  const [caniveauChecklist, setCaniveauChecklist] = useState({
    visible: true,
    locationMatches: true,
    floodRisk: true
  });
  const [caniveauStatus, setCaniveauStatus] = useState<'confirme' | 'partiel' | 'non_confirme' | 'resolu' | 'escalade'>('confirme');
  const [caniveauObservations, setCaniveauObservations] = useState(
    "Blocage sévère causé par l'accumulation de bouteilles plastiques, détritus ménagers et boue d'érosion. Écoulement totalement interrompu avec présence avérée d'eau croupie."
  );
  const [caniveauPhotos, setCaniveauPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=500&auto=format&fit=crop&q=60'
  ]);
  const [caniveauGps, setCaniveauGps] = useState({ lat: -2.5028, lng: 28.8475, accuracy: '4' });
  const [caniveauActions, setCaniveauActions] = useState<string[]>(['nettoyage_curatif', 'intervention_engin']);

  // ==========================================
  // 2. STATE FOR SURVEILLANCE LAC KIVU (Image 1)
  // ==========================================
  const [lacGps, setLacGps] = useState('-1.6333, 29.2333');
  const [lacTime, setLacTime] = useState('14:30 CAT');
  const [lacWeather, setLacWeather] = useState('Dégagé');
  const [lacWaterColor, setLacWaterColor] = useState<'normale' | 'verdatre' | 'brune' | 'irisee'>('brune');
  const [lacDebris, setLacDebris] = useState<'aucun' | 'plastiques' | 'organiques'>('plastiques');
  const [lacRisks, setLacRisks] = useState<string[]>(['lessive', 'baignade']);
  const [lacBioAlerts, setLacBioAlerts] = useState({
    poissonsMorts: false,
    algaeBloom: true
  });
  const [lacNotes, setLacNotes] = useState(
    'Présence de nappes d’eutrophisation verdâtres le long de la rive. Plusieurs enfants observés en train de se baigner malgré la contamination visible.'
  );

  // ==========================================
  // 3. STATE FOR ENQUÊTE MÉNAGE - TERRAIN (Image 2)
  // ==========================================
  const [menageHead, setMenageHead] = useState('Faustin Birindwa');
  const [menageAddress, setMenageAddress] = useState('Bagira, Quartier Kasha, Av. Nyakavogo #42');
  const [menageMembersCount, setMenageMembersCount] = useState('6');
  const [menageWaterSource, setMenageWaterSource] = useState('Robinet public');
  const [menageLatrines, setMenageLatrines] = useState<'oui' | 'non'>('non');
  const [menageSymptoms, setMenageSymptoms] = useState<string[]>(['fievre', 'diarrhee']);

  // ==========================================
  // 4. STATE FOR INVESTIGATION DÉCHARGE SAUVAGE (Image 3)
  // ==========================================
  const [dechargeAddress, setDechargeAddress] = useState('Muhumba, bordure Lac Kivu, terrain vague');
  const [dechargeWasteTypes, setDechargeWasteTypes] = useState<string[]>(['plastiques', 'organiques', 'medicaux']);
  const [dechargeVolume, setDechargeVolume] = useState<'faible' | 'moyen' | 'important' | 'massif'>('moyen');
  const [dechargeRisks, setDechargeRisks] = useState({
    odeurs: true,
    vecteurs: true,
    ecoulement: true
  });

  const handleAcquireGps = () => {
    setGpsAcquiring(true);
    setTimeout(() => {
      setGpsAcquiring(false);
      setGpsAcquired(true);
      if (investigation.type === 'caniveau') {
        setCaniveauGps({ lat: -2.5028, lng: 28.8475, accuracy: '3' });
      } else if (investigation.type === 'lac_kivu') {
        setLacGps('-2.4989, 28.8582');
      }
    }, 800);
  };

  const toggleArrayItem = (list: string[], item: string, setter: (val: string[]) => void) => {
    if (list.includes(item)) {
      setter(list.filter(i => i !== item));
    } else {
      setter([...list, item]);
    }
  };

  const handleGenerateReport = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setReportGenerated(true);
      setTimeout(() => {
        onComplete({
          investigationId: investigation.id,
          type: investigation.type,
          status: 'report_generated',
          timestamp: new Date().toISOString()
        });
        onClose();
      }, 1400);
    }, 800);
  };

  const handleDeclareAlert = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setAlertDeclared(true);
      setTimeout(() => {
        onComplete({
          investigationId: investigation.id,
          type: investigation.type,
          status: 'alert_declared',
          timestamp: new Date().toISOString()
        });
        onClose();
      }, 1400);
    }, 800);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="bg-white border border-slate-200 rounded-[28px] w-full max-w-xl max-h-[92vh] flex flex-col overflow-hidden text-slate-800 shadow-2xl text-left relative my-auto"
        >
          {/* ======================================================== */}
          {/* MODAL HEADER: ADAPTED FOR EACH FORM TYPE                 */}
          {/* ======================================================== */}
          
          {/* 1. CANIVEAU HEADER */}
          {investigation.type === 'caniveau' && (
            <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-start justify-between flex-shrink-0 relative overflow-hidden">
              <div className="flex items-start space-x-3 z-10">
                <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-md flex-shrink-0">
                  <Plus className="w-6 h-6 stroke-[3]" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black tracking-wider text-red-400 uppercase">
                      ✚ SURVEILLANCE
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight text-white mt-0.5">
                    {lang === 'fr' ? 'Investigation : Caniveau bouché' : 'Uchunguzi : Mtaro ulioziba'}
                  </h2>
                  <div className="flex items-center space-x-2 mt-1.5 flex-wrap gap-y-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/10 text-slate-200">
                      #INV-0248
                    </span>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-red-500/90 text-white uppercase flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                      <span>{lang === 'fr' ? '⚡ EN COURS' : '⚡ INAENDELEA'}</span>
                    </span>
                    <span className="text-[10px] font-medium text-slate-300 flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-red-400" />
                      <span>Kadutu</span>
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-slate-300 hover:text-white transition-colors cursor-pointer z-10"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          )}

          {/* 2. LAC KIVU HEADER */}
          {investigation.type === 'lac_kivu' && (
            <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-start justify-between flex-shrink-0 relative overflow-hidden">
              <div className="flex items-start space-x-3 z-10">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md flex-shrink-0">
                  <Waves className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black tracking-wider text-blue-400 uppercase">
                      HEALTH SURVEILLANCE
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight text-white mt-0.5">
                    {lang === 'fr' ? 'Fiche de surveillance : Lac Kivu' : 'Uchunguzi wa Ziwa Kivu'}
                  </h2>
                  <p className="text-xs text-slate-300 font-medium mt-1">
                    Agent : Jean Dupont | Zone : Secteur Nord | Date : 24 Oct 2023
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-slate-300 hover:text-white transition-colors cursor-pointer z-10"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          )}

          {/* 3. ENQUÊTE MÉNAGE HEADER */}
          {investigation.type === 'menage' && (
            <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-start justify-between flex-shrink-0 relative overflow-hidden">
              <div className="flex items-start space-x-3 z-10">
                <div className="w-10 h-10 rounded-xl bg-[#b91c1c] flex items-center justify-center text-white shadow-md flex-shrink-0">
                  <User className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black tracking-wider text-red-400 uppercase">
                      HEALTH SURVEILLANCE
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight text-white mt-0.5">
                    {lang === 'fr' ? "Fiche d'investigation" : 'Fomu ya Uchunguzi wa Kaya'}
                  </h2>
                  <p className="text-xs text-slate-300 font-medium mt-1">
                    {lang === 'fr'
                      ? 'Veuillez remplir les informations suite à la visite du ménage.'
                      : 'Tafadhali jaza taarifa zifuatazo baada ya kutembelea kaya.'}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-slate-300 hover:text-white transition-colors cursor-pointer z-10"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          )}

          {/* 4. DÉCHARGE SAUVAGE HEADER */}
          {investigation.type === 'decharge' && (
            <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-start justify-between flex-shrink-0 relative overflow-hidden">
              <div className="flex items-start space-x-3 z-10">
                <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center text-white shadow-md flex-shrink-0">
                  <Trash2 className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black tracking-wider text-amber-400 uppercase flex items-center space-x-1">
                      <AlertTriangle className="w-3 h-3" />
                      <span>RAPPORT D'INCIDENT</span>
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black tracking-tight text-white mt-0.5">
                    {lang === 'fr' ? 'Investigation : Décharge Sauvage' : 'Uchunguzi : Dampo Haramu'}
                  </h2>
                  <p className="text-xs text-slate-300 font-medium mt-1">
                    {lang === 'fr'
                      ? 'Veuillez documenter précisément la nature et les risques associés à cette zone.'
                      : 'Hati na taarifa za hatari za dampo hili la kiholela.'}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-slate-300 hover:text-white transition-colors cursor-pointer z-10"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
          )}

          {/* ======================================================== */}
          {/* SCROLLABLE FORM BODY                                     */}
          {/* ======================================================== */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5 text-slate-800 text-xs">

            {/* ======================================================== */}
            {/* 1. CANIVEAU BOUCHÉ FORM (Screen 4)                       */}
            {/* ======================================================== */}
            {investigation.type === 'caniveau' && (
              <div className="space-y-5">
                {/* 1. Checklist d'Investigation */}
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2">
                    <ClipboardList className="w-4 h-4 text-slate-700" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Checklist d'Investigation
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-start space-x-3 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-100/70 transition-colors cursor-pointer">
                      <input
                        type="checkbox"
                        checked={caniveauChecklist.visible}
                        onChange={(e) =>
                          setCaniveauChecklist({ ...caniveauChecklist, visible: e.target.checked })
                        }
                        className="w-4 h-4 text-red-600 rounded mt-0.5 border-slate-300 focus:ring-red-500"
                      />
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900 block">
                          Le problème de caniveau bouché est-il visible sur place ?
                        </span>
                        <span className="text-[11px] text-slate-500 block">
                          Vérifiez la présence d'eau stagnante ou de déchets bloquants.
                        </span>
                      </div>
                    </label>

                    <label className="flex items-start space-x-3 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-100/70 transition-colors cursor-pointer">
                      <input
                        type="checkbox"
                        checked={caniveauChecklist.locationMatches}
                        onChange={(e) =>
                          setCaniveauChecklist({ ...caniveauChecklist, locationMatches: e.target.checked })
                        }
                        className="w-4 h-4 text-red-600 rounded mt-0.5 border-slate-300 focus:ring-red-500"
                      />
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900 block">
                          La localisation correspond-elle au signalement initial ?
                        </span>
                        <span className="text-[11px] text-slate-500 block">
                          Avenue de la Poste, croisement Kasai.
                        </span>
                      </div>
                    </label>

                    <label className="flex items-start space-x-3 p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-100/70 transition-colors cursor-pointer">
                      <input
                        type="checkbox"
                        checked={caniveauChecklist.floodRisk}
                        onChange={(e) =>
                          setCaniveauChecklist({ ...caniveauChecklist, floodRisk: e.target.checked })
                        }
                        className="w-4 h-4 text-red-600 rounded mt-0.5 border-slate-300 focus:ring-red-500"
                      />
                      <div className="space-y-0.5">
                        <span className="font-bold text-slate-900 block">
                          Y a-t-il un risque immédiat d'inondation des habitations ?
                        </span>
                        <span className="text-[11px] text-slate-500 block">
                          Évaluez la proximité des maisons et le niveau de l'eau.
                        </span>
                      </div>
                    </label>
                  </div>
                </div>

                {/* 2. Évaluation du Statut */}
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Évaluation du Statut
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'confirme', label: '✓ Confirmé', color: 'border-emerald-500 bg-emerald-50 text-emerald-800' },
                      { id: 'partiel', label: '💡 Partiel', color: 'border-amber-500 bg-amber-50 text-amber-800' },
                      { id: 'non_confirme', label: '✕ Non confirmé', color: 'border-slate-300 bg-slate-50 text-slate-700' },
                      { id: 'resolu', label: '🛡️ Résolu', color: 'border-blue-500 bg-blue-50 text-blue-800' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setCaniveauStatus(st.id as any)}
                        className={`p-3 rounded-xl font-black text-xs border text-center transition-all cursor-pointer ${
                          caniveauStatus === st.id
                            ? `${st.color} ring-2 ring-slate-900 shadow-xs font-black`
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setCaniveauStatus('escalade')}
                    className={`w-full p-2.5 rounded-xl font-bold text-xs border transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                      caniveauStatus === 'escalade'
                        ? 'bg-red-600 text-white border-red-600 shadow-md'
                        : 'border-red-300 text-red-600 hover:bg-red-50 bg-white'
                    }`}
                  >
                    <AlertOctagon className="w-4 h-4" />
                    <span>🚨 Escalader aux équipes d'intervention d'urgence</span>
                  </button>
                </div>

                {/* 3. Observations Terrain */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Observations Terrain
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsRecordingVoice(!isRecordingVoice)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center space-x-1 transition-all ${
                        isRecordingVoice
                          ? 'bg-red-600 text-white animate-pulse'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {isRecordingVoice ? <MicOff className="w-3 h-3" /> : <Mic className="w-3 h-3 text-[#b91c1c]" />}
                      <span>{isRecordingVoice ? 'Enregistrement vocal...' : 'Mémo vocal'}</span>
                    </button>
                  </div>

                  <textarea
                    rows={3}
                    value={caniveauObservations}
                    onChange={(e) => setCaniveauObservations(e.target.value)}
                    placeholder="Décrivez la nature du blocage, les matériaux impliqués..."
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 font-medium focus:outline-hidden focus:ring-2 focus:ring-red-500 leading-relaxed"
                  />
                </div>

                {/* 4. Preuves Visuelles */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Preuves Visuelles
                  </h3>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="aspect-square rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-slate-400 p-2 text-center hover:bg-slate-100 transition-colors cursor-pointer">
                      <Camera className="w-5 h-5 mb-1" />
                      <span className="text-[10px] font-bold">Photo Avant</span>
                    </div>

                    <div className="aspect-square rounded-xl border border-slate-200 overflow-hidden relative group">
                      <img
                        src="https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=500&auto=format&fit=crop&q=60"
                        alt="Problème caniveau"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-1 left-1 bg-black/70 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                        Problème
                      </span>
                    </div>

                    <div className="aspect-square rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-slate-400 p-2 text-center hover:bg-slate-100 transition-colors cursor-pointer">
                      <Camera className="w-5 h-5 mb-1" />
                      <span className="text-[10px] font-bold">Photo Après</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="w-full py-2.5 border border-slate-300 rounded-xl font-bold text-slate-700 bg-white hover:bg-slate-50 text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
                  >
                    <Camera className="w-4 h-4 text-slate-500" />
                    <span>📷 Prendre une photo supplémentaire</span>
                  </button>
                </div>

                {/* 5. Localisation GPS */}
                <div className="space-y-2">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Localisation GPS
                  </h3>

                  <div className="bg-slate-100 rounded-2xl p-3 border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-mono font-bold text-slate-900 text-xs block">
                          {caniveauGps.lat}, {caniveauGps.lng}
                        </span>
                        <span className="text-[10px] text-slate-500">Précision: {caniveauGps.accuracy} mètres</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleAcquireGps}
                      disabled={gpsAcquiring}
                      className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl font-bold text-[11px] flex items-center space-x-1 cursor-pointer transition-all shadow-2xs"
                    >
                      <Crosshair className={`w-3.5 h-3.5 text-red-600 ${gpsAcquiring ? 'animate-spin' : ''}`} />
                      <span>{gpsAcquiring ? 'Acquisition...' : 'Confirmer la position GPS'}</span>
                    </button>
                  </div>
                </div>

                {/* 6. Actions Recommandées */}
                <div className="space-y-2">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Actions Recommandées
                  </h3>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'nettoyage_curatif', label: 'Nettoyage curatif urgent' },
                      { id: 'inspection_infra', label: 'Inspection infrastructure' },
                      { id: 'sensibilisation', label: 'Sensibilisation voisinage' },
                      { id: 'intervention_engin', label: 'Intervention engin lourd' },
                    ].map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => toggleArrayItem(caniveauActions, act.id, setCaniveauActions)}
                        className={`p-2.5 rounded-xl border text-left font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                          caniveauActions.includes(act.id)
                            ? 'bg-red-50 border-red-300 text-red-900'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span>{act.label}</span>
                        {caniveauActions.includes(act.id) && (
                          <Check className="w-3.5 h-3.5 text-red-600 stroke-[3]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* 2. SURVEILLANCE LAC KIVU FORM (Screen 1)                 */}
            {/* ======================================================== */}
            {investigation.type === 'lac_kivu' && (
              <div className="space-y-5">
                {/* 1. Point d'observation */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Point d'observation
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Coordonnées GPS
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={lacGps}
                          onChange={(e) => setLacGps(e.target.value)}
                          className="w-full pl-8 pr-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs font-bold text-slate-800"
                        />
                        <Crosshair className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Heure du relevé
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={lacTime}
                          onChange={(e) => setLacTime(e.target.value)}
                          className="w-full pl-8 pr-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs font-bold text-slate-800"
                        />
                        <Clock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Météo
                      </label>
                      <select
                        value={lacWeather}
                        onChange={(e) => setLacWeather(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                      >
                        <option value="Dégagé">Dégagé ☀️</option>
                        <option value="Nuageux">Nuageux ⛅</option>
                        <option value="Pluvieux">Pluvieux 🌧️</option>
                        <option value="Orageux">Orageux ⛈️</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 2. Qualité visuelle de l'eau */}
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2">
                    <Droplets className="w-4 h-4 text-blue-600" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Qualité visuelle de l'eau
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-slate-700 block">
                      Couleur dominante :
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: 'normale', label: 'Normale (Bleue/Claire)' },
                        { id: 'verdatre', label: 'Verdâtre (Algues)' },
                        { id: 'brune', label: 'Brune (Sédiments/Boue)' },
                        { id: 'irisee', label: 'Irisée (Hydrocarbures)' },
                      ].map((col) => (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => setLacWaterColor(col.id as any)}
                          className={`p-2.5 rounded-xl border text-left font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                            lacWaterColor === col.id
                              ? 'bg-blue-50 border-blue-400 text-blue-900 shadow-2xs'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span>{col.label}</span>
                          {lacWaterColor === col.id && (
                            <Check className="w-3.5 h-3.5 text-blue-600 stroke-[3]" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <label className="text-[11px] font-bold text-slate-700 block">
                      Débris flottants :
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'aucun', label: 'Aucun' },
                        { id: 'plastiques', label: 'Plastiques' },
                        { id: 'organiques', label: 'Organiques (Branches)' },
                      ].map((deb) => (
                        <button
                          key={deb.id}
                          type="button"
                          onClick={() => setLacDebris(deb.id as any)}
                          className={`p-2 rounded-xl border text-center font-bold text-xs transition-all cursor-pointer ${
                            lacDebris === deb.id
                              ? 'bg-blue-50 border-blue-400 text-blue-900 shadow-2xs'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {deb.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3. Activités à risque */}
                <div className="space-y-2.5">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Activités à risque
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {[
                      { id: 'lessive', icon: '📷', label: 'Lessive sur les berges' },
                      { id: 'baignade', icon: '🏊', label: 'Baignade (Zone interdite)' },
                      { id: 'rejet', icon: '🗑️', label: 'Rejet de déchets solides' },
                    ].map((act) => (
                      <label
                        key={act.id}
                        className={`flex items-center justify-between p-3 rounded-xl border transition-colors cursor-pointer ${
                          lacRisks.includes(act.id)
                            ? 'bg-amber-50/70 border-amber-300'
                            : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <span className="font-bold text-slate-800 text-xs">
                          {act.icon} {act.label}
                        </span>
                        <input
                          type="checkbox"
                          checked={lacRisks.includes(act.id)}
                          onChange={() => toggleArrayItem(lacRisks, act.id, setLacRisks)}
                          className="w-4 h-4 text-amber-600 rounded border-slate-300 focus:ring-amber-500"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                {/* 4. Signalements Biologiques Majeurs */}
                <div className="border-l-4 border-red-500 pl-3 py-1 space-y-3 bg-red-50/30 p-3 rounded-r-2xl border border-red-100">
                  <div className="flex items-center space-x-2">
                    <Bug className="w-4 h-4 text-red-600" />
                    <h3 className="text-xs font-black uppercase tracking-wider text-red-900">
                      Signalements Biologiques Majeurs
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={lacBioAlerts.poissonsMorts}
                        onChange={(e) =>
                          setLacBioAlerts({ ...lacBioAlerts, poissonsMorts: e.target.checked })
                        }
                        className="w-4 h-4 text-red-600 rounded mt-0.5 border-slate-300"
                      />
                      <div>
                        <span className="font-bold text-slate-900 block">Poissons morts en surface</span>
                        <span className="text-[11px] text-slate-500 block">
                          Indicateur possible d'anoxie ou d'émanation de gaz (méthane/CO2).
                        </span>
                      </div>
                    </label>

                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={lacBioAlerts.algaeBloom}
                        onChange={(e) =>
                          setLacBioAlerts({ ...lacBioAlerts, algaeBloom: e.target.checked })
                        }
                        className="w-4 h-4 text-red-600 rounded mt-0.5 border-slate-300"
                      />
                      <div>
                        <span className="font-bold text-slate-900 block">Prolifération d'algues</span>
                        <span className="text-[11px] text-slate-500 block">
                          Eutrophisation sévère constatée le long des rives.
                        </span>
                      </div>
                    </label>
                  </div>

                  <div className="pt-2">
                    <label className="text-[10px] font-bold text-slate-600 uppercase block mb-1">
                      Notes additionnelles
                    </label>
                    <textarea
                      rows={2}
                      value={lacNotes}
                      onChange={(e) => setLacNotes(e.target.value)}
                      placeholder="Détails supplémentaires sur l'observation..."
                      className="w-full p-2.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 font-medium"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* 3. ENQUÊTE MÉNAGE - TERRAIN FORM (Screen 2)             */}
            {/* ======================================================== */}
            {investigation.type === 'menage' && (
              <div className="space-y-5">
                {/* 1. Identification du ménage */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Identification du ménage
                  </h3>

                  <div className="space-y-2">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Nom du chef de ménage
                      </label>
                      <input
                        type="text"
                        value={menageHead}
                        onChange={(e) => setMenageHead(e.target.value)}
                        placeholder="Ex: Jean Dupont"
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Coordonnées GPS / Adresse
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={menageAddress}
                          onChange={(e) => setMenageAddress(e.target.value)}
                          placeholder="Quartier, Rue..."
                          className="w-full pl-8 pr-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                        />
                        <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Nombre de personnes dans le ménage
                      </label>
                      <input
                        type="number"
                        value={menageMembersCount}
                        onChange={(e) => setMenageMembersCount(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Environnement immédiat */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Environnement immédiat
                  </h3>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                        Accès à l'eau potable
                      </label>
                      <select
                        value={menageWaterSource}
                        onChange={(e) => setMenageWaterSource(e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                      >
                        <option value="Robinet public">Robinet public REGIDESO</option>
                        <option value="Borne fontaine">Borne fontaine communautaire</option>
                        <option value="Puits ou Source">Puits / Source non protégée</option>
                        <option value="Lac Kivu">Directement du Lac Kivu</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1.5">
                        Présence de latrines fonctionnelles
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setMenageLatrines('oui')}
                          className={`p-2.5 rounded-xl border text-center font-bold text-xs transition-all cursor-pointer ${
                            menageLatrines === 'oui'
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-black'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          Oui ✔️
                        </button>
                        <button
                          type="button"
                          onClick={() => setMenageLatrines('non')}
                          className={`p-2.5 rounded-xl border text-center font-bold text-xs transition-all cursor-pointer ${
                            menageLatrines === 'non'
                              ? 'bg-red-50 border-red-400 text-red-900 font-black'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          Non ❌
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Checklist santé (7 derniers jours) */}
                <div className="space-y-2">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Checklist santé (7 derniers jours)
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Cochez si au moins un membre du ménage a présenté ces symptômes :
                    </p>
                  </div>

                  <div className="space-y-2">
                    {[
                      { id: 'fievre', icon: '🌡️', label: 'Fièvre forte' },
                      { id: 'diarrhee', icon: '💧', label: 'Diarrhée aiguë' },
                      { id: 'toux', icon: '💨', label: 'Toux persistante' },
                    ].map((sym) => (
                      <label
                        key={sym.id}
                        className={`flex items-center justify-between p-3 rounded-xl border transition-colors cursor-pointer ${
                          menageSymptoms.includes(sym.id)
                            ? 'bg-red-50/80 border-red-300 text-red-900'
                            : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <span className="font-bold text-xs">
                          {sym.icon} {sym.label}
                        </span>
                        <input
                          type="checkbox"
                          checked={menageSymptoms.includes(sym.id)}
                          onChange={() => toggleArrayItem(menageSymptoms, sym.id, setMenageSymptoms)}
                          className="w-4 h-4 text-red-600 rounded border-slate-300"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* 4. INVESTIGATION DÉCHARGE SAUVAGE FORM (Screen 3)        */}
            {/* ======================================================== */}
            {investigation.type === 'decharge' && (
              <div className="space-y-5">
                {/* 1. Localisation précise */}
                <div className="space-y-2.5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Localisation précise
                  </h3>

                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                      Adresse ou Repère géographique
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={dechargeAddress}
                        onChange={(e) => setDechargeAddress(e.target.value)}
                        placeholder="Ex: Croisement Rue des Lilas, terrain vague..."
                        className="w-full pl-8 pr-2.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                      />
                      <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
                    </div>
                  </div>

                  {/* Satellite preview card */}
                  <div className="rounded-2xl border border-slate-200 overflow-hidden relative group">
                    <img
                      src="https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=700&auto=format&fit=crop&q=60"
                      alt="Satellite GPS"
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end justify-between p-3">
                      <div className="text-white">
                        <span className="text-[10px] font-bold block opacity-80">Point GPS Relevé</span>
                        <span className="text-xs font-mono font-black">-2.5114, 28.8621</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleAcquireGps}
                        className="px-3 py-1 bg-white text-slate-900 font-bold rounded-lg text-[10px] flex items-center space-x-1 shadow-md hover:bg-slate-100 cursor-pointer"
                      >
                        <Crosshair className="w-3 h-3 text-red-600" />
                        <span>Acquisition GPS...</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* 2. Type de déchets */}
                <div className="space-y-2">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Type de déchets
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Sélectionnez toutes les catégories présentes (observation visuelle).
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'plastiques', icon: '🧴', label: 'Plastiques & Synthétiques' },
                      { id: 'organiques', icon: '🥬', label: 'Organiques (Putrescibles)' },
                      { id: 'medicaux', icon: '✚', label: 'Médicaux / Dangereux', isDanger: true },
                      { id: 'gravats', icon: '🛠️', label: 'Gravats / Construction' },
                    ].map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => toggleArrayItem(dechargeWasteTypes, w.id, setDechargeWasteTypes)}
                        className={`p-2.5 rounded-xl border text-left font-bold text-xs flex items-center justify-between transition-all cursor-pointer ${
                          dechargeWasteTypes.includes(w.id)
                            ? w.isDanger
                              ? 'bg-red-50 border-red-300 text-red-700 shadow-2xs'
                              : 'bg-amber-50 border-amber-300 text-amber-900 shadow-2xs'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span>
                          {w.icon} {w.label}
                        </span>
                        {dechargeWasteTypes.includes(w.id) && (
                          <Check className="w-3.5 h-3.5 text-slate-800 stroke-[3]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Volume estimé */}
                <div className="space-y-2">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Volume estimé
                  </h3>

                  <div className="space-y-2">
                    {[
                      {
                        id: 'faible',
                        title: 'Faible (< 1 m³)',
                        desc: 'Dépôt isolé, facilement nettoyable.'
                      },
                      {
                        id: 'moyen',
                        title: 'Moyen (1 à 5 m³)',
                        desc: 'Accumulation nécessitant un véhicule utilitaire.'
                      },
                      {
                        id: 'important',
                        title: 'Important (5 à 20 m³)',
                        desc: 'Décharge structurée, engins requis.'
                      },
                      {
                        id: 'massif',
                        title: '⚠️ Massif (> 20 m³)',
                        desc: 'Crise environnementale majeure locale.'
                      },
                    ].map((vol) => (
                      <label
                        key={vol.id}
                        onClick={() => setDechargeVolume(vol.id as any)}
                        className={`flex items-start space-x-3 p-2.5 rounded-xl border transition-colors cursor-pointer ${
                          dechargeVolume === vol.id
                            ? 'bg-amber-50/80 border-amber-400 text-amber-950'
                            : 'bg-white border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="decharge_volume"
                          checked={dechargeVolume === vol.id}
                          onChange={() => {}}
                          className="w-4 h-4 text-amber-600 mt-0.5 border-slate-300"
                        />
                        <div>
                          <span className="font-bold text-xs block">{vol.title}</span>
                          <span className="text-[11px] text-slate-500 block">{vol.desc}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 4. Risques de propagation */}
                <div className="space-y-2">
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
                      Risques de propagation
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Signalez la présence de facteurs aggravants nécessitant une intervention d'urgence.
                    </p>
                  </div>

                  <div className="space-y-2">
                    {[
                      {
                        id: 'odeurs',
                        icon: '💨',
                        label: 'Odeurs nauséabondes',
                        sub: 'Gêne pour le voisinage',
                        value: dechargeRisks.odeurs,
                        setter: (v: boolean) => setDechargeRisks({ ...dechargeRisks, odeurs: v })
                      },
                      {
                        id: 'vecteurs',
                        icon: '🪰',
                        label: 'Présence de vecteurs',
                        sub: 'Mouches, rongeurs observés',
                        value: dechargeRisks.vecteurs,
                        setter: (v: boolean) => setDechargeRisks({ ...dechargeRisks, vecteurs: v })
                      },
                      {
                        id: 'ecoulement',
                        icon: '💧',
                        label: 'Écoulement liquide suspect',
                        sub: 'Risque de contamination des sols/eaux',
                        value: dechargeRisks.ecoulement,
                        setter: (v: boolean) => setDechargeRisks({ ...dechargeRisks, ecoulement: v })
                      },
                    ].map((r) => (
                      <div
                        key={r.id}
                        className="flex items-center justify-between p-3 rounded-xl border border-slate-200 bg-slate-50/60"
                      >
                        <div>
                          <span className="font-bold text-slate-900 text-xs block">
                            {r.icon} {r.label}
                          </span>
                          <span className="text-[10px] text-slate-500 block">{r.sub}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => r.setter(!r.value)}
                          className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                            r.value ? 'bg-amber-600' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${
                              r.value ? 'left-6' : 'left-1'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ======================================================== */}
          {/* BOTTOM ACTION BUTTONS: EXACTLY LIKE THE MOCKUPS          */}
          {/* ======================================================== */}
          <div className="bg-slate-50 border-t border-slate-200 p-4 flex-shrink-0 space-y-2">
            
            {/* For Caniveau: Annuler / Sauvegarder / Finaliser */}
            {investigation.type === 'caniveau' ? (
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="py-3 px-3.5 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 transition-all cursor-pointer text-center"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitting(true);
                    setTimeout(() => {
                      setIsSubmitting(false);
                      onComplete({
                        investigationId: investigation.id,
                        type: investigation.type,
                        status: 'saved_draft',
                        timestamp: new Date().toISOString()
                      });
                      onClose();
                    }, 600);
                  }}
                  className="flex-1 py-3 px-3 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl flex items-center justify-center space-x-1.5 shadow-sm transition-all cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Sauvegarder</span>
                </button>
                <button
                  type="button"
                  onClick={handleGenerateReport}
                  disabled={isSubmitting}
                  className="flex-1 py-3 px-3 bg-red-600 hover:bg-red-700 text-white font-black text-xs rounded-xl flex items-center justify-center space-x-1.5 shadow-md transition-all cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Finaliser le rapport</span>
                </button>
              </div>
            ) : investigation.type === 'menage' ? (
              /* For Menage: 3 buttons */
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleGenerateReport}
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs rounded-xl flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer uppercase tracking-wider"
                >
                  <FileText className="w-4 h-4" />
                  <span>GÉNÉRER LE RAPPORT FINAL</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="py-2.5 px-3 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl border border-slate-200 transition-all cursor-pointer text-center"
                  >
                    Enregistrer sans alerte
                  </button>

                  <button
                    type="button"
                    onClick={handleDeclareAlert}
                    disabled={isSubmitting}
                    className="py-2.5 px-3 bg-[#b91c1c] hover:bg-[#991b1b] text-white font-black text-xs rounded-xl flex items-center justify-center space-x-1.5 shadow-md transition-all cursor-pointer"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    <span>Signaler une alerte</span>
                  </button>
                </div>
              </div>
            ) : (
              /* For Lac Kivu & Décharge: 2 main action buttons */
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={handleGenerateReport}
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-black text-xs rounded-xl flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer uppercase tracking-wider"
                >
                  <FileText className="w-4 h-4" />
                  <span>GÉNÉRER LE RAPPORT</span>
                </button>

                <div>
                  <button
                    type="button"
                    onClick={handleDeclareAlert}
                    disabled={isSubmitting}
                    className="w-full py-2.5 px-4 bg-[#b91c1c] hover:bg-[#991b1b] text-white font-black text-xs rounded-xl flex items-center justify-center space-x-2 shadow-md transition-all cursor-pointer uppercase tracking-wider"
                  >
                    <BellRing className="w-4 h-4" />
                    <span>DÉCLARER UNE ALERTE</span>
                  </button>
                  <p className="text-[10px] text-slate-500 text-center mt-1">
                    Cette action générera une notification immédiate aux équipes d'intervention d'urgence.
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
