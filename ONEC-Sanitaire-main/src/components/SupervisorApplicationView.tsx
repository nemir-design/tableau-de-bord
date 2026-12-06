import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  MapPin,
  FileText,
  UploadCloud,
  Check,
  AlertCircle,
  Send,
  Sparkles,
  FileCheck2,
  Trash2,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';

interface SupervisorApplicationViewProps {
  profile: UserProfile;
  lang: 'fr' | 'sw';
  onBack: () => void;
  onSubmitSuccess: (applicationData: any) => void;
  onOpenSupervisorConsole?: () => void;
}

export const SupervisorApplicationView: React.FC<SupervisorApplicationViewProps> = ({
  profile,
  lang,
  onBack,
  onSubmitSuccess,
  onOpenSupervisorConsole
}) => {
  const [selectedZone, setSelectedZone] = useState<string>('');
  const [motivationText, setMotivationText] = useState<string>('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    'surveillance_epidemio',
    'gestion_equipe'
  ]);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; size: string }>>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Calculate word count
  const wordCount = motivationText
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;

  const toggleSkill = (skillId: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skillId)
        ? prev.filter((id) => id !== skillId)
        : [...prev, skillId]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map((f: File) => ({
        name: f.name,
        size: `${(f.size / (1024 * 1024)).toFixed(1)} MB`
      }));
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files).map((f: File) => ({
        name: f.name,
        size: `${(f.size / (1024 * 1024)).toFixed(1)} MB`
      }));
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleRemoveFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!selectedZone) {
      setErrorMessage(
        lang === 'fr'
          ? 'Veuillez sélectionner une zone de santé souhaitée pour la supervision.'
          : 'Tafadhali chagua eneo la afya unalotaka kusimamia.'
      );
      return;
    }

    if (!motivationText.trim() || wordCount < 10) {
      setErrorMessage(
        lang === 'fr'
          ? "Veuillez détailler votre déclaration d'intention et motivation (au moins quelques phrases)."
          : 'Tafadhali eleza sababu na nia yako ya kuwa msimamizi.'
      );
      return;
    }

    if (selectedSkills.length === 0) {
      setErrorMessage(
        lang === 'fr'
          ? 'Veuillez cocher au moins une compétence spécialisée confirmée.'
          : 'Tafadhali chagua angalau ujuzi mmoja unaothibitishwa.'
      );
      return;
    }

    setIsSubmitting(true);

    const applicationPayload = {
      id: `CAND-SUP-${Date.now().toString().slice(-4)}`,
      applicantName: profile.name || 'Agent Relais',
      matricule: (profile as any).recoBadgeNumber || '#RC-8472-A',
      currentRank: 'Relais Communautaire (Niveau 2)',
      completedMissions: 142,
      seniorityYears: 3.5,
      requestedZone: selectedZone,
      motivation: motivationText,
      confirmedSkills: selectedSkills,
      documentsCount: uploadedFiles.length,
      submittedAt: new Date().toISOString(),
      status: 'en_cours_d_examen'
    };

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      onSubmitSuccess(applicationPayload);
    }, 1200);
  };

  return (
    <div className="space-y-4 text-left pb-16 font-sans">
      {/* Back Button */}
      <div className="pt-1">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-red-700 transition-colors cursor-pointer py-1 group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>
            {lang === 'fr' ? 'Retour au Profil' : 'Rudi kwenye Wasifu'}
          </span>
        </button>
      </div>

      {/* Title & Introduction */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
          {lang === 'fr'
            ? 'Postuler au rang de Superviseur'
            : 'Omba Nafasi ya Msimamizi'}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
          {lang === 'fr'
            ? 'Votre candidature sera examinée par la coordination régionale. Veuillez fournir des informations précises sur vos qualifications et motivations pour ce rôle critique de santé publique.'
            : 'Maombi yako yatakaguliwa na uratibu wa mkoa. Tafadhali toa maelezo sahihi kuhusu sifa na motisha zako kwa jukumu hili muhimu la afya ya umma.'}
        </p>
      </div>

      {/* TOP 3 STATS CARDS */}
      <div className="space-y-3">
        {/* CARD 1: STATUT ACTUEL */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs relative overflow-hidden">
          {/* Subtle watermark badge */}
          <div className="absolute top-2 right-2 w-20 h-20 text-slate-100/80 pointer-events-none flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-current">
              <path d="M50 10 L85 30 L85 70 L50 90 L15 70 L15 30 Z" />
            </svg>
          </div>

          <div className="space-y-1 relative z-10">
            <p className="text-[10px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wider">
              {lang === 'fr' ? 'STATUT ACTUEL' : 'HALI YA SASA'}
            </p>
            <div className="flex items-center space-x-2.5 pt-0.5">
              <h3 className="text-lg sm:text-xl font-black text-slate-900">
                {lang === 'fr' ? 'Relais Communautaire' : 'Mhudumu wa Jamii'}
              </h3>
              <span className="bg-[#e0f2fe] text-[#0369a1] font-bold text-[11px] sm:text-xs px-2.5 py-0.5 rounded-md border border-sky-200/50">
                {lang === 'fr' ? 'Niveau 2' : 'Ngazi ya 2'}
              </span>
            </div>
            <p className="text-xs text-slate-600 font-medium pt-1">
              Matricule: {(profile as any).recoBadgeNumber || '#RC-8472-A'}
            </p>
          </div>
        </div>

        {/* CARD 2: MISSIONS COMPLÉTÉES */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-3">
          <p className="text-[10px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            {lang === 'fr' ? 'MISSIONS COMPLÉTÉES' : 'KAZI ZILIZOKAMILIKA'}
          </p>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl sm:text-4xl font-black text-red-600 leading-none">
              142
            </span>
            <span className="text-sm sm:text-base text-slate-600 font-medium">
              {lang === 'fr' ? 'missions' : 'kazi'}
            </span>
          </div>

          {/* Progress bar */}
          <div className="space-y-1.5 pt-1">
            <div className="w-full bg-[#e0f2fe] h-2.5 rounded-full overflow-hidden flex">
              <div
                className="bg-red-600 h-full rounded-full transition-all duration-700"
                style={{ width: '85%' }}
              />
            </div>
            <div className="flex justify-end">
              <span className="text-xs font-bold text-slate-700">
                {lang === 'fr' ? 'Éligibilité: Élevée' : 'Ustahiki: Wa Juu'}
              </span>
            </div>
          </div>
        </div>

        {/* CARD 3: ANCIENNETÉ */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-2">
          <p className="text-[10px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wider">
            {lang === 'fr' ? 'ANCIENNETÉ' : 'MUDA WA UTUMISHI'}
          </p>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl sm:text-4xl font-black text-slate-900 leading-none">
              3.5
            </span>
            <span className="text-sm sm:text-base text-slate-600 font-medium">
              {lang === 'fr' ? 'années' : 'miaka'}
            </span>
          </div>

          <div className="flex items-center space-x-1.5 pt-0.5 text-slate-600">
            <ChevronDown className="w-4 h-4" />
          </div>

          <div className="flex items-center space-x-1.5 text-emerald-700 text-xs sm:text-[13px] font-bold pt-1">
            <span>✓</span>
            <span>
              {lang === 'fr'
                ? "Pré-requis d'ancienneté atteint"
                : 'Muda wa chini unaohitajika umefikiwa'}
            </span>
          </div>
        </div>
      </div>

      {/* SUCCESS BANNER WHEN SUBMITTED */}
      <AnimatePresence>
        {isSubmitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-emerald-50 border-2 border-emerald-500 text-emerald-900 p-5 rounded-2xl shadow-sm space-y-2"
          >
            <div className="flex items-center space-x-2 font-black text-base text-emerald-800">
              <FileCheck2 className="w-5 h-5 text-emerald-600" />
              <span>
                {lang === 'fr'
                  ? 'Candidature Soumise avec Succès !'
                  : 'Maombi Yametumwa Kikamilifu !'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
              {lang === 'fr'
                ? 'Votre dossier #CAND-SUP a été transmis à la Cellule de Coordination Régionale DPS Sud-Kivu. Vous recevrez une notification officielle sous 48h à 72h.'
                : 'Faili yako ya maombi imepokelewa na uratibu wa DPS Sud-Kivu. Utapokea taarifa rasmi ndani ya saa 48 hadi 72.'}
            </p>
            <div className="pt-3 flex flex-col sm:flex-row gap-2">
              {onOpenSupervisorConsole && (
                <button
                  onClick={() => {
                    onOpenSupervisorConsole();
                  }}
                  className="bg-red-700 hover:bg-red-800 active:scale-98 text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm shadow-md cursor-pointer transition-all flex items-center justify-center space-x-2"
                >
                  <span>🚀 {lang === 'fr' ? 'Accéder à la Console Superviseur' : 'Fungua Dashibodi ya Msimamizi'}</span>
                </button>
              )}
              <button
                onClick={onBack}
                className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-xs cursor-pointer transition-colors"
              >
                {lang === 'fr' ? 'Fermer et Retourner' : 'Funga na Rudi'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FORM SECTION: DOSSIER DE CANDIDATURE */}
      {!isSubmitted && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          {/* Header of the Form Container */}
          <div className="bg-slate-50 border-b border-slate-150 px-5 py-4">
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              {lang === 'fr' ? 'Dossier de Candidature' : 'Faili ya Maombi'}
            </h2>
          </div>

          <div className="p-5 sm:p-6 space-y-6">
            {/* Error banner */}
            {errorMessage && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs font-semibold flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Field 1: Zone de Santé Souhaitée */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-xs sm:text-sm font-bold text-slate-900">
                <MapPin className="w-4 h-4 text-slate-700 shrink-0" />
                <span>
                  {lang === 'fr'
                    ? 'Zone de Santé Souhaitée pour la Supervision'
                    : 'Eneo la Afya Linalotakiwa kwa Usimamizi'}
                </span>
              </label>

              <div className="relative">
                <select
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl py-3 px-3.5 pr-10 text-xs sm:text-sm text-slate-800 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="">
                    {lang === 'fr'
                      ? 'Sélectionnez une zone épidémiologique...'
                      : 'Chagua eneo la afya...'}
                  </option>
                  <option value="Ibanda">Zone de Santé d'Ibanda (Bukavu)</option>
                  <option value="Bagira">Zone de Santé de Bagira (Bukavu)</option>
                  <option value="Kadutu">Zone de Santé de Kadutu (Bukavu)</option>
                  <option value="Panzi">Zone de Santé de Panzi (Bukavu)</option>
                  <option value="DPS_Sud_Kivu">Coordination Provinciale DPS Sud-Kivu</option>
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Field 2: Déclaration d'Intention et Motivation */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-xs sm:text-sm font-bold text-slate-900">
                <FileText className="w-4 h-4 text-slate-700 shrink-0" />
                <span>
                  {lang === 'fr'
                    ? "Déclaration d'Intention et Motivation"
                    : 'Tamko la Nia na Motisha'}
                </span>
              </label>

              <div className="space-y-1.5">
                <textarea
                  value={motivationText}
                  onChange={(e) => setMotivationText(e.target.value)}
                  rows={5}
                  placeholder={
                    lang === 'fr'
                      ? 'Expliquez pourquoi vous souhaitez devenir superviseur et comment votre expérience sur le terrain vous a préparé à ce rôle...'
                      : 'Eleza kwa nini unataka kuwa msimamizi na jinsi uzoefu wako unavyokutayarisha kwa jukumu hili...'
                  }
                  className="w-full bg-white border border-slate-300 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition-all leading-relaxed resize-none"
                />
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium px-1">
                  <span className={wordCount >= 150 ? 'text-emerald-600 font-bold' : 'text-slate-500'}>
                    {wordCount} {lang === 'fr' ? 'mots' : 'maneno'}
                  </span>
                  <span>
                    {lang === 'fr' ? 'Minimum 150 mots requis' : 'Kiwango cha chini: maneno 150'}
                  </span>
                </div>
              </div>
            </div>

            {/* Field 3: Compétences Spécialisées Confirmées */}
            <div className="space-y-3">
              <label className="flex items-center space-x-2 text-xs sm:text-sm font-bold text-slate-900">
                <Sparkles className="w-4 h-4 text-slate-700 shrink-0" />
                <span>
                  {lang === 'fr'
                    ? 'Compétences Spécialisées Confirmées'
                    : 'Ujuzi Maalumu Uliothibitishwa'}
                </span>
              </label>

              <div className="space-y-2.5">
                {/* Skill 1 */}
                <div
                  onClick={() => toggleSkill('surveillance_epidemio')}
                  className={`border rounded-xl p-3.5 transition-all cursor-pointer flex items-start space-x-3 select-none ${
                    selectedSkills.includes('surveillance_epidemio')
                      ? 'border-red-400 bg-red-50/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center transition-colors ${
                      selectedSkills.includes('surveillance_epidemio')
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {selectedSkills.includes('surveillance_epidemio') && (
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      {lang === 'fr'
                        ? 'Surveillance Épidémiologique'
                        : 'Ufuatiliaji wa Magonjwa'}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 leading-snug mt-0.5">
                      {lang === 'fr'
                        ? 'Identification précoce des clusters'
                        : 'Kutambua mapema milipuko ya magonjwa'}
                    </p>
                  </div>
                </div>

                {/* Skill 2 */}
                <div
                  onClick={() => toggleSkill('eval_risques')}
                  className={`border rounded-xl p-3.5 transition-all cursor-pointer flex items-start space-x-3 select-none ${
                    selectedSkills.includes('eval_risques')
                      ? 'border-red-400 bg-red-50/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center transition-colors ${
                      selectedSkills.includes('eval_risques')
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {selectedSkills.includes('eval_risques') && (
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      {lang === 'fr'
                        ? 'Évaluation des Risques Environnementaux'
                        : 'Tathmini ya Hatari za Mazingira'}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 leading-snug mt-0.5">
                      {lang === 'fr'
                        ? 'Cartographie des vecteurs de transmission'
                        : 'Kuchora ramani ya maeneo ya maambukizi'}
                    </p>
                  </div>
                </div>

                {/* Skill 3 */}
                <div
                  onClick={() => toggleSkill('gestion_equipe')}
                  className={`border rounded-xl p-3.5 transition-all cursor-pointer flex items-start space-x-3 select-none ${
                    selectedSkills.includes('gestion_equipe')
                      ? 'border-red-400 bg-red-50/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center transition-colors ${
                      selectedSkills.includes('gestion_equipe')
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {selectedSkills.includes('gestion_equipe') && (
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      {lang === 'fr'
                        ? "Gestion d'Équipe Terrain"
                        : 'Uongozi wa Timu ya Nyanjani'}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 leading-snug mt-0.5">
                      {lang === 'fr'
                        ? "Coordination d'interventions rapides"
                        : 'Uratibu wa hatua za haraka'}
                    </p>
                  </div>
                </div>

                {/* Skill 4 */}
                <div
                  onClick={() => toggleSkill('analyse_donnees')}
                  className={`border rounded-xl p-3.5 transition-all cursor-pointer flex items-start space-x-3 select-none ${
                    selectedSkills.includes('analyse_donnees')
                      ? 'border-red-400 bg-red-50/20'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border mt-0.5 flex items-center justify-center transition-colors ${
                      selectedSkills.includes('analyse_donnees')
                        ? 'bg-red-600 border-red-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {selectedSkills.includes('analyse_donnees') && (
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                      {lang === 'fr'
                        ? 'Analyse de Données de Santé'
                        : 'Uchambuzi wa Takwimu za Afya'}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 leading-snug mt-0.5">
                      {lang === 'fr'
                        ? 'Utilisation avancée des outils de reporting'
                        : 'Matumizi ya hali ya juu ya mifumo ya ripoti'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Field 4: Certifications et Diplômes (Optionnel) */}
            <div className="space-y-2.5">
              <label className="flex items-center space-x-2 text-xs sm:text-sm font-bold text-slate-900">
                <UploadCloud className="w-4 h-4 text-slate-700 shrink-0" />
                <span>
                  {lang === 'fr'
                    ? 'Certifications et Diplômes (Optionnel)'
                    : 'Vyeti na Stashahada (Hiari)'}
                </span>
              </label>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="hidden"
              />

              {/* Upload Drop Area */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition-all cursor-pointer ${
                  isDragging
                    ? 'border-red-500 bg-red-50/40'
                    : 'border-slate-300 hover:border-red-400 bg-slate-50/50'
                }`}
              >
                <div className="flex flex-col items-center justify-center space-y-2">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <UploadCloud className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800">
                    {lang === 'fr'
                      ? 'Glissez-déposez vos documents ici'
                      : 'Buruta na uweke stakabadhi hapa'}
                  </p>
                  <span className="text-[11px] text-slate-400 font-medium">
                    {lang === 'fr' ? 'ou' : 'au'}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    className="border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-2xs transition-colors cursor-pointer"
                  >
                    {lang === 'fr' ? 'Parcourir les fichiers' : 'Tafuta mafaili'}
                  </button>
                  <p className="text-[10px] text-slate-400 font-medium pt-1">
                    {lang === 'fr'
                      ? 'Formats acceptés: PDF, JPG, PNG (Max 5MB)'
                      : 'Muundo unaokubaliwa: PDF, JPG, PNG (Hadi 5MB)'}
                  </p>
                </div>
              </div>

              {/* Uploaded files list */}
              {uploadedFiles.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  {uploadedFiles.map((file, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 px-3 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center space-x-2 truncate">
                        <FileCheck2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-semibold text-slate-800 truncate">
                          {file.name}
                        </span>
                        <span className="text-[10px] text-slate-400 shrink-0">
                          ({file.size})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(idx)}
                        className="text-slate-400 hover:text-red-600 p-1 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Warning Callout */}
            <div className="bg-red-50/80 border border-red-200/70 p-3.5 rounded-xl flex items-start space-x-2.5 text-xs text-red-800 leading-snug">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <p className="font-medium">
                {lang === 'fr'
                  ? 'Toute fausse déclaration entraînera l’annulation de la candidature.'
                  : 'Tamko lolote la uongo litasababisha kufutwa kwa maombi yako.'}
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] active:scale-[0.99] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 text-sm sm:text-base shadow-md transition-all cursor-pointer disabled:opacity-70"
            >
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  <span>
                    {lang === 'fr'
                      ? 'Transmission en cours...'
                      : 'Inatuma maombi...'}
                  </span>
                </div>
              ) : (
                <>
                  <Send className="w-4 h-4 stroke-[2.2]" />
                  <span>
                    {lang === 'fr'
                      ? 'Soumettre la Candidature'
                      : 'Tuma Maombi Yako'}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
