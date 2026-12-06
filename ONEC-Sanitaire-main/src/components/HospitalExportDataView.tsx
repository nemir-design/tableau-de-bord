import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  RotateCw, 
  ChevronDown, 
  Calendar, 
  Folder, 
  X, 
  Send, 
  Target, 
  ArrowLeft, 
  CheckCircle2, 
  Share2, 
  Download, 
  Building2, 
  AlertCircle,
  Clock,
  Sparkles,
  Eye,
  Hospital,
  ShieldCheck
} from 'lucide-react';

interface HospitalExportDataViewProps {
  lang: 'fr' | 'sw' | 'en';
  profile?: any;
  currentHospitalName?: string;
  onBack: () => void;
  onRequestZoneAssignment?: () => void;
  onTransmissionComplete?: (reportInfo: any) => void;
}

export const HospitalExportDataView: React.FC<HospitalExportDataViewProps> = ({
  lang = 'fr',
  profile,
  currentHospitalName = 'Central District Hospital',
  onBack,
  onRequestZoneAssignment,
  onTransmissionComplete
}) => {
  // Report Generation State
  const [reportType, setReportType] = useState<string>('Weekly Surveillance Summary');
  const [dateRange, setDateRange] = useState<string>('10/23/2023');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedFile, setGeneratedFile] = useState<string | null>('epi_report_wk42.pdf');
  const [isSyncing, setIsSyncing] = useState<boolean>(true);

  // Transmission State
  const [isTransmitting, setIsTransmitting] = useState<boolean>(false);
  const [transmissionSuccess, setTransmissionSuccess] = useState<boolean>(false);
  const [showPreviewModal, setShowPreviewModal] = useState<boolean>(false);
  const [selectedHospital, setSelectedHospital] = useState<string>(
    profile?.healthCenter || currentHospitalName || 'Central District Hospital'
  );

  const REPORT_OPTIONS = [
    { value: 'Weekly Surveillance Summary', labelEn: 'Weekly Surveillance Summary', labelFr: 'Synthèse Hebdomadaire de Surveillance', labelSw: 'Muhtasari wa Wiki wa Ufuatiliaji' },
    { value: 'Daily Epidemic Triage Sheet', labelEn: 'Daily Epidemic Triage Sheet', labelFr: 'Feuille Journalière de Triage Épidémique', labelSw: 'Orodha ya Kila Siku ya Triage' },
    { value: 'Waterborne Diseases & Cholera Outbreak Log', labelEn: 'Waterborne Diseases & Cholera Outbreak Log', labelFr: 'Registre Maladies Hydriques & Choléra', labelSw: 'Daftari la Magonjwa ya Maji & Kipindupindu' },
    { value: 'Malaria & Vector Incidents Report', labelEn: 'Malaria & Vector Incidents Report', labelFr: 'Rapport Paludisme & Incidents Vectoriels', labelSw: 'Ripoti ya Malaria na Wadudu' },
    { value: 'Lake Kivu Coastal Health Monitoring', labelEn: 'Lake Kivu Coastal Health Monitoring', labelFr: 'Surveillance Sanitaire Côtière Lac Kivu', labelSw: 'Ufuatiliaji wa Pwani ya Ziwa Kivu' }
  ];

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const now = new Date();
      const weekNum = Math.ceil((now.getDate() + 6) / 7);
      const filename = `epi_report_wk${weekNum > 0 ? weekNum : 42}_${now.toISOString().slice(0, 10)}.pdf`;
      setGeneratedFile(filename);
      setIsGenerating(false);
    }, 1200);
  };

  const handleTransmit = () => {
    if (!generatedFile) return;
    setIsTransmitting(true);
    setTimeout(() => {
      setIsTransmitting(false);
      setTransmissionSuccess(true);
      if (onTransmissionComplete) {
        onTransmissionComplete({
          filename: generatedFile,
          reportType,
          dateRange,
          destination: selectedHospital,
          timestamp: new Date().toLocaleTimeString()
        });
      }
    }, 1400);
  };

  const handleShareWhatsApp = () => {
    const text = `🏥 *TRANSMISSION ÉPIDÉMIOLOGIQUE OFFICIELLE*\n\n` +
      `📁 *Fichier généré* : ${generatedFile}\n` +
      `📊 *Type de rapport* : ${reportType}\n` +
      `📅 *Période* : ${dateRange}\n` +
      `🏥 *Destination* : ${selectedHospital} (Epidemiology Dept.)\n` +
      `👤 *Transmis par* : ${profile?.name || 'Relais de Liaison Médicale'} (${profile?.phone || '+243 985 619 517'})\n` +
      `📍 *Zone de Santé* : ${profile?.healthZone || 'Ibanda / Kadutu'}\n\n` +
      `_Système Intégré de Surveillance DPS Sud-Kivu & ECSS._`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen text-left pb-32 font-sans antialiased">
      {/* Top App Header */}
      <header className="bg-white border-b border-slate-200/90 px-4 py-3 sticky top-0 z-30 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onBack}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
            title="Retour"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-sm font-black text-slate-900 tracking-tight leading-none">
                Espace Liaison Hospitalière
              </h1>
              <span className="bg-blue-100 text-blue-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded">
                HOSP-LIAISON
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              {selectedHospital}
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsSyncing(!isSyncing)}
          className="flex items-center space-x-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-xl transition-colors cursor-pointer"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-blue-600' : 'text-slate-500'}`} />
          <span className="text-[10px] hidden sm:inline">Sync</span>
        </button>
      </header>

      {/* Main Content Container matching mockup */}
      <div className="max-w-md mx-auto p-4 sm:p-5 space-y-5">
        
        {/* Page Title & Subtitle + Sync Pill */}
        <div className="space-y-2 text-left">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
            Export Data
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
            Generate and transmit weekly epidemiological reports.
          </p>

          {/* Sync Progress Pill */}
          <div className="pt-1">
            <div className="inline-flex items-center space-x-2 bg-[#e0f2fe]/80 border border-[#bae6fd] text-[#0369a1] px-3 py-1.5 rounded-md text-xs font-bold shadow-3xs">
              <RotateCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-[#0284c7]' : ''}`} />
              <span className="text-[11px] font-extrabold tracking-tight">
                Data sync in progress
              </span>
            </div>
          </div>
        </div>

        {/* SECTION 1: Generate PDF Report */}
        <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-xs text-left space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-md bg-red-50 text-[#b91c1c] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4 stroke-[2.5]" />
            </div>
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              1. Generate PDF Report
            </h3>
          </div>

          {/* Report Type Selector */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Report Type
            </label>
            <div className="relative">
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="w-full appearance-none bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 pr-10 text-xs font-semibold text-slate-800 shadow-3xs focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all cursor-pointer"
              >
                {REPORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.value}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500">
                <ChevronDown className="w-4 h-4 stroke-[2.5]" />
              </div>
            </div>
          </div>

          {/* Date Range Selector */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">
              Date Range
            </label>
            <div className="relative">
              <input
                type="text"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                placeholder="MM/DD/YYYY"
                className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 shadow-3xs focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 pointer-events-none">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Generate Button matching mockup */}
          <div className="pt-1">
            <button
              onClick={handleGenerateReport}
              disabled={isGenerating}
              className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] active:scale-98 text-white py-3 px-4 rounded-xl text-xs font-black flex items-center justify-center space-x-2 transition-all shadow-xs cursor-pointer disabled:opacity-75"
            >
              {isGenerating ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin" />
                  <span>Generating PDF...</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" />
                  <span>Generate Report</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* SECTION 2: Select Generated File */}
        <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-xs text-left space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-md bg-red-50 text-[#b91c1c] flex items-center justify-center shrink-0">
              <Folder className="w-4 h-4 stroke-[2.5]" />
            </div>
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              2. Select Generated File
            </h3>
          </div>

          {/* Dashed Drag/Drop Container matching mockup */}
          <div className="border-2 border-dashed border-red-200/90 bg-red-50/20 rounded-[18px] p-6 text-center space-y-3 transition-colors hover:bg-red-50/30">
            <div className="flex justify-center">
              <div className="w-12 h-12 text-slate-700 flex items-center justify-center">
                <Folder className="w-10 h-10 text-slate-700 stroke-[1.8]" />
              </div>
            </div>

            <div className="space-y-0.5">
              <p className="text-xs font-bold text-slate-900">
                Tap to browse local storage
              </p>
              <p className="text-[11px] text-slate-500 font-medium">
                Select the PDF generated in Step 1
              </p>
            </div>

            {/* Selected File Tag / Pill matching mockup */}
            {generatedFile ? (
              <div className="pt-2 flex justify-center">
                <div className="inline-flex items-center space-x-2 bg-white border border-slate-300 rounded-lg px-3 py-1.5 shadow-3xs max-w-full">
                  <div className="bg-red-100 text-red-700 p-0.5 rounded text-[10px] font-black uppercase">
                    PDF
                  </div>
                  <span className="text-xs font-extrabold text-slate-900 truncate max-w-[200px]">
                    {generatedFile}
                  </span>
                  <button
                    onClick={() => setGeneratedFile(null)}
                    className="text-slate-400 hover:text-slate-700 p-0.5 rounded-full hover:bg-slate-100 cursor-pointer transition-colors"
                  >
                    <X className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-2 flex justify-center">
                <button
                  onClick={handleGenerateReport}
                  className="text-xs font-extrabold text-red-700 hover:underline cursor-pointer"
                >
                  + Generate or choose file
                </button>
              </div>
            )}
          </div>
        </div>

        {/* SECTION 3: Transmit */}
        <div className="bg-white border border-slate-200/90 rounded-[20px] p-5 shadow-xs text-left space-y-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-md bg-red-50 text-[#b91c1c] flex items-center justify-center shrink-0">
              <Send className="w-4 h-4 stroke-[2.5]" />
            </div>
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              3. Transmit
            </h3>
          </div>

          {/* Destination Box matching mockup */}
          <div className="bg-slate-50/80 border border-slate-200/90 rounded-2xl p-4 text-left space-y-1">
            <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              DESTINATION
            </div>
            <div className="text-sm font-black text-slate-950">
              {selectedHospital}
            </div>
            <div className="text-xs font-semibold text-slate-500">
              Epidemiology Dept.
            </div>
          </div>

          {/* Action Button: Demander affectation zone matching mockup */}
          <div>
            <button
              onClick={() => {
                if (onRequestZoneAssignment) {
                  onRequestZoneAssignment();
                } else {
                  alert(lang === 'fr' ? "Ouverture du formulaire d'affectation de zone" : "Opening zone assignment request");
                }
              }}
              className="w-full bg-slate-100 hover:bg-slate-200 active:scale-98 text-slate-800 py-3 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 transition-all cursor-pointer border border-slate-200/80"
            >
              <Target className="w-4 h-4 text-slate-700" />
              <span>Demander affectation zone</span>
            </button>
          </div>

          {/* Primary Action Button: Send to Hospital matching mockup */}
          <div>
            <button
              onClick={handleTransmit}
              disabled={isTransmitting || !generatedFile}
              className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] active:scale-98 text-white py-3.5 px-4 rounded-xl text-xs font-black flex items-center justify-center space-x-2 transition-all shadow-xs cursor-pointer disabled:opacity-60"
            >
              {isTransmitting ? (
                <>
                  <RotateCw className="w-4 h-4 animate-spin" />
                  <span>Transmitting to {selectedHospital}...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send to Hospital</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* SUCCESS CONFIRMATION MODAL */}
      <AnimatePresence>
        {transmissionSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-sm rounded-[24px] p-6 shadow-2xl text-left space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
              </div>

              <div className="text-center space-y-1">
                <h3 className="text-lg font-black text-slate-900">
                  Rapport Transmis avec Succès !
                </h3>
                <p className="text-xs text-slate-600 font-medium">
                  Le fichier <span className="font-bold text-slate-900">{generatedFile}</span> a été acheminé au Département d'Épidémiologie de <span className="font-bold">{selectedHospital}</span>.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Horodatage :</span>
                  <span className="font-bold text-slate-800">{new Date().toLocaleTimeString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-medium">Accréditation :</span>
                  <span className="font-bold text-emerald-700">DPS / RL-HOSP-2026</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleShareWhatsApp}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 shadow-xs cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Partager le reçu sur WhatsApp</span>
                </button>
                <button
                  onClick={() => setTransmissionSuccess(false)}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-2.5 px-4 rounded-xl text-xs cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
