import React, { useState } from 'react';
import {
  MapPin,
  ClipboardList,
  TrendingUp,
  RefreshCw,
  Home,
  Megaphone,
  Trash2,
  Waves,
  BriefcaseMedical,
  FileSpreadsheet,
  BookOpen,
  BarChart3,
  Bug,
  Thermometer,
  Droplet,
  Search,
  ShieldAlert,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  X,
  User,
  Bell,
  Eye,
  Info,
  ChevronRight,
  Download,
  Share2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';

interface HomeSurveillanceViewProps {
  profile: UserProfile;
  lang: 'fr' | 'sw';
  onNavigateTab: (tab: 'accueil' | 'signaler' | 'mission' | 'messages' | 'profil' | 'boutique', target?: any) => void;
  onOpenReportModal?: (type: string) => void;
  onOpenProtocols?: () => void;
}

export const HomeSurveillanceView: React.FC<HomeSurveillanceViewProps> = ({
  profile,
  lang,
  onNavigateTab,
  onOpenReportModal,
  onOpenProtocols
}) => {
  const [showBulletinModal, setShowBulletinModal] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [showAiresModal, setShowAiresModal] = useState(false);

  return (
    <div className="space-y-4.5 pb-6 text-left font-sans">
      
      {/* 1. HERO BANNER: Bienvenue dans l'équipe ONEC Surveillance */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-gradient-to-br from-[#dc2626] via-[#d92d20] to-[#b91c1c] text-white p-6 sm:p-7 rounded-2xl relative overflow-hidden shadow-md"
      >
        {/* Subtle geometric watermark icon */}
        <div className="absolute -top-4 -right-4 w-32 h-32 text-white/10 pointer-events-none flex items-center justify-center">
          <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
            <polygon points="50,0 63,38 100,38 69,59 82,100 50,75 18,100 31,59 0,38 37,38" />
          </svg>
        </div>

        <div className="relative z-10 space-y-2.5">
          <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight tracking-tight">
            {lang === 'fr' 
              ? "Bienvenue dans l'équipe ONEC Surveillance" 
              : "Karibu katika timu ya ONEC Surveillance"}
          </h2>
          <p className="text-sm sm:text-base text-white/95 leading-relaxed font-normal">
            {lang === 'fr'
              ? "Votre engagement est crucial pour la santé de notre communauté. Vous êtes désormais officiellement affecté en tant que relais communautaire."
              : "Kujitolea kwako ni muhimu sana kwa afya ya jamii yetu. Sasa umepangiwa rasmi kama mshauri wa jamii (Relais Communautaire)."}
          </p>
        </div>
      </motion.div>

      {/* 2. CARD: Votre Aire d'Intervention */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4"
      >
        <div className="flex items-center space-x-2.5 text-slate-900 font-black text-base sm:text-lg">
          <MapPin className="w-5 h-5 text-red-600 shrink-0" />
          <span>{lang === 'fr' ? "Votre Aire d'Intervention" : "Eneo Lako la Kazi"}</span>
        </div>

        <div className="space-y-3 text-sm sm:text-base">
          <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-700 font-semibold">{lang === 'fr' ? "Secteur Affecté" : "Eneo Lililopangwa"}</span>
            <span className="bg-[#e0f2fe] text-[#0369a1] font-bold px-3 py-1.5 rounded-lg text-xs sm:text-sm">
              {profile.healthZone ? `Aire de Santé de ${profile.healthZone}` : "Aire de Santé de Bagira"}
            </span>
          </div>

          <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span className="text-slate-700 font-semibold">{lang === 'fr' ? "Structure de Rattachement" : "Kituo cha Afya"}</span>
            <span className="bg-[#e0f2fe] text-[#0369a1] font-bold px-3 py-1.5 rounded-lg text-xs sm:text-sm">
              Hôpital Provincial de Bukavu
            </span>
          </div>

          <div className="flex items-center justify-between py-1.5">
            <span className="text-slate-700 font-semibold">{lang === 'fr' ? "Superviseur Assigné" : "Msimamizi Wako"}</span>
            <span className="bg-[#e0f2fe] text-[#0369a1] font-bold px-3 py-1.5 rounded-lg text-xs sm:text-sm">
              Dr. Mukwege (D.R. Santé)
            </span>
          </div>
        </div>

        {/* Map Preview Graphic */}
        <div className="relative w-full h-40 sm:h-48 rounded-xl overflow-hidden border border-slate-200 bg-[#f8fafc] flex items-center justify-center shadow-inner group">
          {/* Stylized vector map graphic */}
          <svg className="absolute inset-0 w-full h-full opacity-60" preserveAspectRatio="none" viewBox="0 0 400 200">
            <path d="M0,40 Q100,20 200,60 T400,30 L400,200 L0,200 Z" fill="#e2e8f0" />
            <path d="M0,90 Q150,110 250,70 T400,120 L400,200 L0,200 Z" fill="#cbd5e1" opacity="0.5" />
            {/* Lac Kivu shoreline representation */}
            <path d="M 280,0 C 310,50 290,120 340,160 C 370,180 400,190 400,200 L 400,0 Z" fill="#bae6fd" opacity="0.7" />
            <path d="M 280,0 C 310,50 290,120 340,160" stroke="#0284c7" strokeWidth="2" strokeDasharray="3,3" fill="none" />
            {/* Roads */}
            <line x1="0" y1="100" x2="300" y2="100" stroke="#94a3b8" strokeWidth="2" />
            <line x1="120" y1="0" x2="220" y2="200" stroke="#94a3b8" strokeWidth="2" />
            <line x1="80" y1="200" x2="280" y2="40" stroke="#cbd5e1" strokeWidth="1.5" />
          </svg>

          {/* Map labels */}
          <div className="absolute top-2.5 left-2.5 text-xs font-semibold text-slate-700 bg-white/90 px-2.5 py-1 rounded-md shadow-xs backdrop-blur-xs">
            {lang === 'fr' ? "Aire d'Intervention : Bagira" : "Eneo la Kazi : Bagira"}
          </div>

          {/* Active Zone Red Pin Badge */}
          <div className="relative z-10 bg-white/95 backdrop-blur-xs px-4 py-2 rounded-full border border-red-200 shadow-md flex items-center space-x-2 text-xs sm:text-sm font-bold text-slate-900 transition-transform group-hover:scale-105">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 -ml-4.5" />
            <span>{lang === 'fr' ? "Zone Active" : "Eneo Linalofanya Kazi"}</span>
          </div>

          {/* Lake Kivu subtle tag */}
          <div className="absolute bottom-2.5 right-2.5 text-xs font-bold text-sky-900 bg-sky-100/90 px-2.5 py-1 rounded-md backdrop-blur-xs border border-sky-200/50">
            Lac Kivu
          </div>
        </div>
      </motion.div>

      {/* 3. CARD: Vos Missions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4"
      >
        <div className="flex items-center space-x-2.5 text-slate-900 font-black text-base sm:text-lg pb-2.5 border-b border-slate-100">
          <ClipboardList className="w-5 h-5 text-red-600 shrink-0" />
          <span>{lang === 'fr' ? "Vos Missions" : "Kazi Zako"}</span>
        </div>

        <div className="space-y-4">
          {/* Mission 1 */}
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
              <TrendingUp className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                {lang === 'fr' ? "Surveillance Épidémiologique" : "Uchunguzi wa Magonjwa"}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                {lang === 'fr' 
                  ? "Détection et signalement rapide des cas suspects de maladies prioritaires."
                  : "Kutambua na kutoa taarifa za haraka za washukiwa wa magonjwa ya kipaumbele."}
              </p>
            </div>
          </div>

          {/* Mission 2 */}
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
              <RefreshCw className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                {lang === 'fr' ? "Signalement Environnemental" : "Ufuatiliaji wa Mazingira"}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                {lang === 'fr'
                  ? "Identification des risques : décharges sauvages, caniveaux bouchés, eau stagnante."
                  : "Kutambua hatari za mazingira: dampo haramu, mitaro iliyoziba, maji yaliyotuama."}
              </p>
            </div>
          </div>

          {/* Mission 3 */}
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 mt-0.5">
              <Home className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                {lang === 'fr' ? "Enquêtes Ménages" : "Tathmini ya Kaya"}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                {lang === 'fr'
                  ? "Collecte de données démographiques et sanitaires au niveau communautaire."
                  : "Ukusanyaji wa takwimu za kaya na hali ya afya katika jamii."}
              </p>
            </div>
          </div>
        </div>

        {/* CTA Button: Commencer ma mission */}
        <button
          onClick={() => onNavigateTab('mission')}
          className="w-full bg-[#b91c1c] hover:bg-[#991b1b] active:scale-[0.99] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 text-sm sm:text-base shadow-sm transition-all cursor-pointer mt-2"
        >
          <span>{lang === 'fr' ? "Commencer ma mission" : "Anza kazi yangu"}</span>
          <ArrowRight className="w-4.5 h-4.5" />
        </button>
      </motion.div>

      {/* 4. SECTION: Déclencher un signalement */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center space-x-2 text-slate-900 font-black text-sm">
          <Megaphone className="w-4 h-4 text-red-600 shrink-0" />
          <span>{lang === 'fr' ? "Déclencher un signalement" : "Toa Taarifa / Ripoti"}</span>
        </div>

        {/* 2x2 Action Cards */}
        <div className="grid grid-cols-2 gap-3">
          {/* Card 1: Dépôt sauvage */}
          <button
            onClick={() => onNavigateTab('signaler', 'decharge')}
            className="bg-[#065f46] hover:bg-[#047857] active:scale-97 text-white p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 shadow-xs transition-transform cursor-pointer min-h-[96px]"
          >
            <Trash2 className="w-6 h-6 stroke-[2]" />
            <span className="text-xs font-bold leading-tight">
              {lang === 'fr' ? "Dépôt sauvage" : "Dampo haramu"}
            </span>
          </button>

          {/* Card 2: Caniveau obstrué */}
          <button
            onClick={() => onNavigateTab('signaler', 'caniveau')}
            className="bg-[#1e293b] hover:bg-[#0f172a] active:scale-97 text-white p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 shadow-xs transition-transform cursor-pointer min-h-[96px]"
          >
            <Home className="w-6 h-6 stroke-[2]" />
            <span className="text-xs font-bold leading-tight">
              {lang === 'fr' ? "Caniveau obstrué" : "Mtaro ulioziba"}
            </span>
          </button>

          {/* Card 3: Maladie hydrique / Malaria */}
          <button
            onClick={() => onNavigateTab('signaler', 'sante')}
            className="bg-[#991b1b] hover:bg-[#7f1d1d] active:scale-97 text-white p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 shadow-xs transition-transform cursor-pointer min-h-[96px]"
          >
            <BriefcaseMedical className="w-6 h-6 stroke-[2]" />
            <span className="text-xs font-bold leading-tight">
              {lang === 'fr' ? "Maladie hydrique / Malaria" : "Ugonjwa wa maji / Malaria"}
            </span>
          </button>

          {/* Card 4: Lac Kivu (Eaux sales) */}
          <button
            onClick={() => onNavigateTab('signaler', 'caniveau_lac')}
            className="bg-[#0284c7] hover:bg-[#0369a1] active:scale-97 text-white p-4 rounded-2xl flex flex-col items-center justify-center text-center space-y-2 shadow-xs transition-transform cursor-pointer min-h-[96px]"
          >
            <Waves className="w-6 h-6 stroke-[2]" />
            <span className="text-xs font-bold leading-tight">
              {lang === 'fr' ? "Lac Kivu (Eaux sales)" : "Ziwa Kivu (Maji machafu)"}
            </span>
          </button>
        </div>

        {/* Secondary Quick Links */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {/* Bulletin S33 */}
          <button
            onClick={() => setShowBulletinModal(true)}
            className="bg-white hover:bg-slate-50 border border-slate-200/90 rounded-2xl p-3 flex items-center space-x-2.5 text-left shadow-2xs transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-4.5 h-4.5 stroke-[2]" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 leading-tight">Bulletin S33</div>
              <div className="text-[10px] text-slate-500">{lang === 'fr' ? "Synthèse Hebdo" : "Muhtasari wa Wiki"}</div>
            </div>
          </button>

          {/* Guide Réflexe & Protocoles Cliniques */}
          <button
            onClick={() => {
              if (onOpenProtocols) {
                onOpenProtocols();
              } else {
                setShowGuideModal(true);
              }
            }}
            className="bg-white hover:bg-slate-50 border border-slate-200/90 rounded-2xl p-3 flex items-center space-x-2.5 text-left shadow-2xs transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-red-50 text-red-700 flex items-center justify-center shrink-0">
              <BookOpen className="w-4.5 h-4.5 stroke-[2]" />
            </div>
            <div>
              <div className="text-xs font-bold text-red-700 leading-tight">Guide & Protocoles</div>
              <div className="text-[10px] text-slate-500">{lang === 'fr' ? "Directives DPS" : "Miongozo ya DPS"}</div>
            </div>
          </button>
        </div>
      </div>

      {/* 5. SECTION: Indicateurs Clés de Surveillance */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center space-x-2 text-slate-900 font-black text-sm">
          <BarChart3 className="w-4 h-4 text-red-600 shrink-0" />
          <span>{lang === 'fr' ? "Indicateurs Clés de Surveillance" : "Vipimo Muhimu vya Ufuatiliaji"}</span>
        </div>

        {/* 2x2 Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Stat 1: Paludisme TDR+ */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-2xs space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-700">Paludisme TDR+</span>
              <Bug className="w-3.5 h-3.5 text-red-600" />
            </div>
            <div className="text-3xl font-black text-[#991b1b] leading-tight">82</div>
            <div className="text-[11px] text-slate-500 font-medium">Taux pos. ~80.7%</div>
          </div>

          {/* Stat 2: Cas Fébrile */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-2xs space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-700">{lang === 'fr' ? "Cas Fébrile" : "Wenye Homa"}</span>
              <Thermometer className="w-3.5 h-3.5 text-orange-600" />
            </div>
            <div className="text-3xl font-black text-[#ea580c] leading-tight">146</div>
            <div className="text-[11px] text-slate-500 font-medium">+74% cette semaine</div>
          </div>

          {/* Stat 3: Maladies Diarrhéiques */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-2xs space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-700">{lang === 'fr' ? "Maladies Diarrhéiques" : "Kuharisha"}</span>
              <Droplet className="w-3.5 h-3.5 text-blue-600" />
            </div>
            <div className="text-3xl font-black text-[#2563eb] leading-tight">28</div>
            <div className="text-[11px] text-slate-500 font-medium">Alerte eau Kadutu</div>
          </div>

          {/* Stat 4: Investigations */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-2xs space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-700">Investigations</span>
              <Search className="w-3.5 h-3.5 text-red-600" />
            </div>
            <div className="flex items-baseline space-x-1.5 leading-tight">
              <span className="text-3xl font-black text-[#991b1b]">1</span>
              <span className="text-xs font-black text-[#991b1b]">en cours</span>
            </div>
            <div className="text-[11px] text-slate-500 font-medium">3 alertes actives</div>
          </div>
        </div>
      </div>

      {/* 6. SECTION: Surveillance Environnementale */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center space-x-2 text-slate-900 font-black text-sm">
          <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
          <span>{lang === 'fr' ? "Surveillance Environnementale" : "Ufuatiliaji wa Mazingira"}</span>
        </div>

        {/* Card 1: Décharges Sauvages */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-2xs flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
              <Trash2 className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">
                {lang === 'fr' ? "Décharges Sauvages" : "Dampo Haramu"}
              </div>
              <div className="text-base font-black text-[#ea580c]">12 actives</div>
            </div>
          </div>

          <span className="bg-amber-100/90 text-amber-900 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-200/80 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>{lang === 'fr' ? "Risque modéré" : "Hatari ya Wastani"}</span>
          </span>
        </div>

        {/* Card 2: Observation Lac Kivu */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-2xs flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
              <Waves className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900">Observation Lac Kivu</div>
              <div className="text-base font-black text-[#991b1b]">Stable</div>
              <div className="text-[10px] text-slate-500">Niveau d'alerte : Bas</div>
            </div>
          </div>

          <span className="bg-emerald-100/90 text-emerald-900 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-200/80 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>Normal</span>
          </span>
        </div>
      </div>

      {/* 7. SECTION: Aires de Santé sous Surveillance */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-slate-900 font-black text-sm">
            <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
            <span>{lang === 'fr' ? "Aires de Santé sous Surveillance" : "Maeneo ya Afya Chini ya Ulinzi"}</span>
          </div>
          <button 
            onClick={() => setShowAiresModal(true)}
            className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
          >
            {lang === 'fr' ? "Voir tout" : "Tazama yote"}
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-3.5 shadow-2xs flex items-center justify-between">
          <div>
            <div className="text-xs font-black text-slate-900">Bagira</div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              68 cas fébriles actifs • Positivité: 80.7%
            </div>
          </div>

          <span className="bg-rose-100 text-rose-900 text-[10px] font-bold px-2.5 py-1 rounded-full border border-rose-200 flex items-center space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
            <span>{lang === 'fr' ? "Forte concentration" : "Mkusanyiko mkubwa"}</span>
          </span>
        </div>
      </div>

      {/* MODAL 1: Bulletin Épidémiologique S33 */}
      <AnimatePresence>
        {showBulletinModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl border border-slate-100 text-left space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center space-x-2 text-slate-900 font-black text-sm">
                  <FileSpreadsheet className="w-4.5 h-4.5 text-sky-700" />
                  <span>Bulletin Épidémiologique S33</span>
                </div>
                <button
                  onClick={() => setShowBulletinModal(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                <div className="bg-sky-50 text-sky-950 p-3 rounded-xl border border-sky-100 font-medium">
                  <strong>Période :</strong> 25 Août - 31 Août 2026<br />
                  <strong>Coordination :</strong> Division Provinciale de la Santé (DPS Sud-Kivu) & Bureau Central de Zone
                </div>

                <h5 className="font-black text-slate-900 text-xs uppercase tracking-wider">Points Clés de la Semaine :</h5>
                <ul className="space-y-1.5 list-disc list-inside">
                  <li><strong>Paludisme :</strong> 82 cas confirmés par TDR (taux de positivité de 80.7% à Bagira).</li>
                  <li><strong>Fièvre Typhoïde :</strong> 24 cas enregistrés autour des collecteurs d'eau non curés.</li>
                  <li><strong>Diarrhées Aqueuses :</strong> 28 cas localisés principalement à Kadutu Nkafu suite aux débordements d'eaux pluviales.</li>
                </ul>

                <div className="bg-amber-50 border border-amber-200 text-amber-900 p-2.5 rounded-xl">
                  ⚠️ <strong>Recommandation aux Relais :</strong> Intensifier la recherche active des gîtes larvaires et encourager l'utilisation de chlore dans les ménages.
                </div>
              </div>

              <button
                onClick={() => setShowBulletinModal(false)}
                className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs"
              >
                Fermer
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: Guide Réflexe (Signes de Danger) */}
      <AnimatePresence>
        {showGuideModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl border border-slate-100 text-left space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center space-x-2 text-red-700 font-black text-sm">
                  <BookOpen className="w-4.5 h-4.5 text-red-700" />
                  <span>Guide Réflexe - Signes de Danger</span>
                </div>
                <button
                  onClick={() => setShowGuideModal(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
                <div className="bg-red-50 text-red-950 p-3 rounded-xl border border-red-100 font-medium">
                  <strong>Conduite à tenir immédiate :</strong> Référer immédiatement au Centre de Santé le plus proche et notifier via l'application.
                </div>

                <div className="space-y-2">
                  <div className="p-2.5 rounded-xl border border-slate-200">
                    <h6 className="font-black text-red-700">1. Fièvre Élevée & Convulsions</h6>
                    <p className="text-[11px] text-slate-600 mt-0.5">Enfant incapable de boire/téter, somnolence excessive, vomissements incoercibles.</p>
                  </div>

                  <div className="p-2.5 rounded-xl border border-slate-200">
                    <h6 className="font-black text-blue-700">2. Diarrhée avec Déshydratation Sévère</h6>
                    <p className="text-[11px] text-slate-600 mt-0.5">Yeux enfoncés, pli cutané s'effaçant très lentement, soif intense ou léthargie.</p>
                  </div>

                  <div className="p-2.5 rounded-xl border border-slate-200">
                    <h6 className="font-black text-amber-700">3. Ictère (Yeux Jaunes) & Saignements</h6>
                    <p className="text-[11px] text-slate-600 mt-0.5">Signe d'atteinte hépatique ou forme sévère de typhoïde/hépatite.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowGuideModal(false)}
                className="w-full bg-[#b91c1c] text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Compris
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: Aires de Santé sous Surveillance */}
      <AnimatePresence>
        {showAiresModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl border border-slate-100 text-left space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center space-x-2 text-slate-900 font-black text-sm">
                  <MapPin className="w-4.5 h-4.5 text-blue-600" />
                  <span>Aires de Santé de Bukavu</span>
                </div>
                <button
                  onClick={() => setShowAiresModal(false)}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 text-xs">
                {/* Bagira */}
                <div className="p-3 rounded-xl border border-rose-200 bg-rose-50/50 flex items-center justify-between">
                  <div>
                    <div className="font-black text-slate-900">Aire de Bagira (Zone Bagira)</div>
                    <div className="text-[11px] text-slate-500">68 cas fébriles • Positivité: 80.7%</div>
                  </div>
                  <span className="text-[10px] font-bold bg-rose-200 text-rose-900 px-2 py-0.5 rounded-full">Forte</span>
                </div>

                {/* Nyalukemba */}
                <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 flex items-center justify-between">
                  <div>
                    <div className="font-black text-slate-900">Aire de Nyalukemba (Zone Ibanda)</div>
                    <div className="text-[11px] text-slate-500">34 cas fébriles • Positivité: 62.4%</div>
                  </div>
                  <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full">Moyenne</span>
                </div>

                {/* Panzi */}
                <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <div>
                    <div className="font-black text-slate-900">Aire de Panzi (Zone Ibanda)</div>
                    <div className="text-[11px] text-slate-500">22 cas fébriles • Positivité: 48.0%</div>
                  </div>
                  <span className="text-[10px] font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full">Stable</span>
                </div>

                {/* Kadutu Nkafu */}
                <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50 flex items-center justify-between">
                  <div>
                    <div className="font-black text-slate-900">Aire de Nkafu (Zone Kadutu)</div>
                    <div className="text-[11px] text-slate-500">45 cas fébriles • Positivité: 71.2%</div>
                  </div>
                  <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full">Moyenne</span>
                </div>
              </div>

              <button
                onClick={() => setShowAiresModal(false)}
                className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Fermer
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
