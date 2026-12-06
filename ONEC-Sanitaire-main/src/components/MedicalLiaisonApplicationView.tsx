import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Search, 
  CheckSquare, 
  Square, 
  FileText, 
  UploadCloud, 
  Send, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  AlertCircle, 
  Hospital, 
  MapPin, 
  Phone, 
  User, 
  FileCheck,
  Sparkles,
  Info
} from 'lucide-react';

interface MedicalLiaisonApplicationViewProps {
  profile: any;
  lang: 'fr' | 'sw';
  onBack: () => void;
  onSubmitSuccess: (data: any) => void;
  onOpenDirectLiaison?: () => void;
}

const HEALTH_STRUCTURES = [
  { id: 'hpgrb', name: 'Hôpital Provincial Général de Référence de Bukavu (HPGRB)', zone: 'Ibanda', type: 'Hôpital Tertiaire' },
  { id: 'panzi', name: 'Hôpital Général de Référence de Panzi (HGR Panzi)', zone: 'Ibanda', type: 'Hôpital Universitaire' },
  { id: 'ciriri', name: 'Hôpital Général de Référence de Ciriri', zone: 'Kadutu', type: 'Hôpital de Référence' },
  { id: 'bagira_hgr', name: 'Hôpital Général de Référence de Bagira', zone: 'Bagira', type: 'Hôpital de Référence' },
  { id: 'cs_muhungu', name: 'Centre de Santé de Référence Muhungu', zone: 'Ibanda', type: 'Centre de Santé' },
  { id: 'cs_kadutu', name: 'Centre de Santé Urbain de Kadutu', zone: 'Kadutu', type: 'Centre de Santé' },
  { id: 'cs_kasha', name: 'Centre de Santé Kasha', zone: 'Bagira', type: 'Centre de Santé' },
  { id: 'clinique_univ', name: 'Cliniques Universitaires UOB Bukavu', zone: 'Kadutu', type: 'Hôpital Universitaire' },
  { id: 'centre_chira', name: 'Centre Médical Chiramiro', zone: 'Ibanda', type: 'Clinique Spécialisée' },
  { id: 'cs_lumumba', name: 'Centre de Santé Patrice Lumumba', zone: 'Bagira', type: 'Centre de Santé' },
];

export const MedicalLiaisonApplicationView: React.FC<MedicalLiaisonApplicationViewProps> = ({
  profile,
  lang,
  onBack,
  onSubmitSuccess,
  onOpenDirectLiaison
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStructure, setSelectedStructure] = useState<string>('');
  const [selectedSkills, setSelectedSkills] = useState<{ [key: string]: boolean }>({
    'collecte_donnees': false,
    'coordination_soignant': false,
    'gestion_stocks': false,
    'reporting_admissions': false
  });
  const [motivationText, setMotivationText] = useState<string>('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const skillsList = [
    {
      id: 'collecte_donnees',
      labelFr: 'Collecte de données épidémiologiques hospitalières',
      labelSw: 'Ukusanyaji wa data za magonjwa hospitalini'
    },
    {
      id: 'coordination_soignant',
      labelFr: 'Coordination avec le personnel soignant',
      labelSw: 'Uratibu na wauguzi na madaktari'
    },
    {
      id: 'gestion_stocks',
      labelFr: 'Gestion des stocks de médicaments d\'urgence',
      labelSw: 'Usimamizi wa akiba ya dawa za dharura'
    },
    {
      id: 'reporting_admissions',
      labelFr: 'Reporting quotidien des admissions',
      labelSw: 'Ripoti ya kila siku ya wagonjwa wanaolazwa'
    }
  ];

  const filteredStructures = HEALTH_STRUCTURES.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.zone.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev => ({
      ...prev,
      [skillId]: !prev[skillId]
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
      setUploadedFileName(file.name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!selectedStructure) {
      setValidationError(
        lang === 'fr' 
          ? "Veuillez sélectionner une structure de santé d'affectation." 
          : "Tafadhali chagua kituo cha afya au hospitali ya kupewa kazi."
      );
      return;
    }

    const checkedCount = Object.values(selectedSkills).filter(Boolean).length;
    if (checkedCount === 0) {
      setValidationError(
        lang === 'fr'
          ? "Veuillez cocher au moins une compétence requise confirmée."
          : "Tafadhali chagua angalau ujuzi mmoja unaothibitisha."
      );
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      const targetStruct = HEALTH_STRUCTURES.find(s => s.id === selectedStructure);
      const appData = {
        roleType: 'relais_liaison_medicale',
        targetStructureId: selectedStructure,
        targetStructureName: targetStruct?.name || selectedStructure,
        targetZone: targetStruct?.zone || 'Ibanda',
        skills: selectedSkills,
        motivation: motivationText,
        fileName: uploadedFileName || 'Attestation_Medicale.pdf',
        submittedAt: new Date().toISOString()
      };

      onSubmitSuccess(appData);

      // WhatsApp notification
      const skillsStr = Object.entries(selectedSkills)
        .filter(([_, v]) => v)
        .map(([k, _]) => skillsList.find(s => s.id === k)?.labelFr)
        .join(', ');

      const whatsappMsg = `🏥 *DEMANDE D'AFFECTATION : RELAIS DE LIAISON MÉDICALE* 🏥\n\n` +
        `👤 *Candidat* : ${profile?.nom || profile?.responsibleName || 'Agent Sentinelle'}\n` +
        `📞 *Téléphone* : ${profile?.phone || '+243 985 619 517'}\n` +
        `🏥 *Structure Demandée* : ${targetStruct?.name}\n` +
        `📍 *Zone de Santé* : ${targetStruct?.zone} (Bukavu)\n` +
        `🗹 *Compétences Validées* : ${skillsStr}\n` +
        `📝 *Motivation* : ${motivationText || 'Expérience terrain avérée avec le DPS'}\n` +
        `📎 *Document joint* : ${uploadedFileName || 'Attestation / Certificat clinique'}\n\n` +
        `_Dossier transmis via ONEC Surveillance DPS Sud-Kivu._`;

      const encoded = encodeURIComponent(whatsappMsg);
      window.open(`https://wa.me/243985619517?text=${encoded}`, '_blank');
    }, 1200);
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen text-left pb-32 font-sans">
      {/* Top Header Bar matching mockup */}
      <header className="bg-white border-b border-neutral-150 px-4 py-3 sticky top-0 z-30 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onBack}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
            title={lang === 'fr' ? "Retour" : "Rudi"}
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center text-red-600">
              <Hospital className="w-4 h-4" />
            </div>
            <h1 className="text-base font-black text-red-700 tracking-tight">
              ONEC <span className="text-slate-900 font-extrabold">Surveillance</span>
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 text-xs font-black">
            {profile?.nom?.charAt(0) || profile?.responsibleName?.charAt(0) || 'R'}
          </div>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-4">
        {/* HERO CARD: Relais de Liaison Hôpitaux & Centres de Santé */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#991b1b] text-white rounded-[24px] p-5 shadow-md relative overflow-hidden"
        >
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-xs">
              <Hospital className="w-5 h-5 stroke-[2.4]" />
            </div>
            <div>
              <h2 className="text-lg font-black tracking-tight leading-snug">
                {lang === 'fr' 
                  ? 'Relais de Liaison Hôpitaux & Centres de Santé' 
                  : 'Mwakilishi wa Uratibu wa Hospitali na Vituo vya Afya'}
              </h2>
              <p className="text-xs text-red-100 font-medium mt-2 leading-relaxed opacity-95">
                {lang === 'fr'
                  ? 'Demande d\'affectation pour le rôle de liaison. Ce poste requiert une rigueur clinique absolue et une capacité à coordonner les informations critiques entre le terrain et les structures médicales.'
                  : 'Maombi ya kazi ya uratibu wa matibabu. Wajibu huu unahitaji umakini wa juu na uwezo wa kuunganisha data za wagonjwa kutoka mtaani hadi hospitali.'}
              </p>
            </div>
          </div>
        </motion.div>

        {isSubmitted ? (
          /* SUCCESS STATE */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-emerald-200 rounded-[24px] p-6 shadow-sm text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-xs">
              <CheckCircle2 className="w-8 h-8 stroke-[2.4]" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-black tracking-wider bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                {lang === 'fr' ? 'Dossier Transmis avec Succès' : 'Maombi Yametumwa Kikamilifu'}
              </span>
              <h3 className="text-lg font-black text-slate-900 mt-2">
                {lang === 'fr' ? 'Affectation en cours de traitement' : 'Maombi yanashughulikiwa'}
              </h3>
              <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
                {lang === 'fr'
                  ? `Votre dossier pour la structure ${HEALTH_STRUCTURES.find(s => s.id === selectedStructure)?.name} a été enregistré auprès de la DPS Sud-Kivu. Vous serez notifié par SMS et WhatsApp dès validation.`
                  : `Ombi lako la kituo limepokelewa na DPS Sud-Kivu. Utapokea taarifa kupitia SMS na WhatsApp baada ya ukaguzi.`}
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={onBack}
                className="w-full bg-[#991b1b] hover:bg-red-800 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors shadow-sm cursor-pointer"
              >
                {lang === 'fr' ? 'Retour au tableau de bord' : 'Rudi kwenye dashibodi'}
              </button>
            </div>
          </motion.div>
        ) : (
          /* APPLICATION FORM */
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Validation Error Alert */}
            {validationError && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-2xl text-xs font-bold flex items-center space-x-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{validationError}</span>
              </motion.div>
            )}

            {/* CARD 1: Affectation Cible */}
            <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-md bg-red-100 text-red-700 flex items-center justify-center font-black text-xs">
                  +
                </div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  {lang === 'fr' ? 'Affectation Cible' : 'Kituo cha Afya Unacholenga'}
                </h3>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {lang === 'fr' ? 'Structure de Santé' : 'Jina la Kituo cha Afya au Hospitali'}
                </label>
                
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === 'fr' ? 'Rechercher un hôpital ou centre de santé...' : 'Tafuta hospitali au kituo cha afya...'}
                    className="w-full pl-9.5 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all placeholder:text-slate-400"
                  />
                </div>

                {/* List of structures */}
                <div className="mt-2.5 max-h-48 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
                  {filteredStructures.map(structure => {
                    const isSelected = selectedStructure === structure.id;
                    return (
                      <div
                        key={structure.id}
                        onClick={() => setSelectedStructure(structure.id)}
                        className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-red-50 border-red-500 text-red-900 font-bold shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="font-extrabold text-slate-900 text-xs">
                            {structure.name}
                          </div>
                          <div className="flex items-center space-x-2 text-[10px] text-slate-500">
                            <span>📍 Zone {structure.zone}</span>
                            <span>•</span>
                            <span>{structure.type}</span>
                          </div>
                        </div>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0 ml-2" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <p className="text-[11px] text-slate-500 font-medium mt-2">
                  {lang === 'fr' 
                    ? 'Sélectionnez l\'établissement principal pour votre affectation.' 
                    : 'Chagua kituo kikuu ambacho utakuwa ukiunganisha data.'}
                </p>
              </div>
            </div>

            {/* CARD 2: Compétences Requises */}
            <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3.5">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-md bg-red-100 text-red-700 flex items-center justify-center">
                  <CheckSquare className="w-3.5 h-3.5" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  {lang === 'fr' ? 'Compétences Requises' : 'Ujuzi Unaohitajika'}
                </h3>
              </div>

              <p className="text-xs text-slate-600 font-medium">
                {lang === 'fr'
                  ? 'Veuillez confirmer vos aptitudes pour les tâches spécialisées suivantes :'
                  : 'Tafadhali thibitisha uwezo wako kwa kazi hizi maalum :'}
              </p>

              <div className="space-y-2.5">
                {skillsList.map(skill => {
                  const isChecked = !!selectedSkills[skill.id];
                  return (
                    <div
                      key={skill.id}
                      onClick={() => toggleSkill(skill.id)}
                      className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-red-50/60 border-red-300 text-slate-900 font-bold'
                          : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100/80'
                      }`}
                    >
                      <div className="shrink-0 text-red-600">
                        {isChecked ? (
                          <CheckSquare className="w-4.5 h-4.5 text-red-600 stroke-[2.4]" />
                        ) : (
                          <Square className="w-4.5 h-4.5 text-slate-300" />
                        )}
                      </div>
                      <span className="text-xs font-semibold select-none leading-snug">
                        {lang === 'fr' ? skill.labelFr : skill.labelSw}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CARD 3: Motivation et Expérience */}
            <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-md bg-red-100 text-red-700 flex items-center justify-center">
                  <FileText className="w-3.5 h-3.5" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  {lang === 'fr' ? 'Motivation et Expérience' : 'Sababu na Uzoefu'}
                </h3>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  {lang === 'fr' ? 'Justification de la demande' : 'Maelezo ya maombi'}
                </label>
                <textarea
                  rows={4}
                  value={motivationText}
                  onChange={(e) => setMotivationText(e.target.value)}
                  placeholder={
                    lang === 'fr'
                      ? "Détaillez votre expérience clinique et votre aptitude à gérer les flux d'informations critiques..."
                      : "Eleza uzoefu wako wa kiafya na uwezo wako wa kuwasiliana na madaktari..."
                  }
                  className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all placeholder:text-slate-400 resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* CARD 4: Certifications Médicales */}
            <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 rounded-md bg-red-100 text-red-700 flex items-center justify-center">
                  <UploadCloud className="w-3.5 h-3.5" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  {lang === 'fr' ? 'Certifications Médicales' : 'Vyeti vya Matibabu'}
                </h3>
              </div>

              <label className="border-2 border-dashed border-slate-200 hover:border-red-400 bg-slate-50/60 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors text-center block">
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-700 flex items-center justify-center mb-2 shadow-2xs">
                  <UploadCloud className="w-5 h-5" />
                </div>
                {uploadedFileName ? (
                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-emerald-700 flex items-center justify-center space-x-1">
                      <FileCheck className="w-4 h-4" />
                      <span>{uploadedFileName}</span>
                    </p>
                    <p className="text-[10px] text-slate-400 font-semibold">
                      {lang === 'fr' ? 'Fichier sélectionné (Prêt à l\'envoi)' : 'Faili imechaguliwa'}
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="text-xs font-extrabold text-slate-800">
                      {lang === 'fr' ? 'Cliquer pour uploader ou glisser-déposer' : 'Bofya kupakia faili au vuta hapa'}
                    </p>
                    <p className="text-[10px] text-slate-400 font-bold mt-1 uppercase">
                      PDF, JPG ou PNG (Max 10MB)
                    </p>
                  </>
                )}
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] active:scale-[0.99] text-white font-black py-4 px-6 rounded-2xl text-sm shadow-md flex items-center justify-center space-x-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4.5 h-4.5" />
                    <span>
                      {lang === 'fr' ? 'Soumettre ma demande de liaison' : 'Tuma maombi ya uratibu'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
