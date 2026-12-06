import React, { useState } from 'react';
import {
  ArrowLeft,
  Printer,
  ShieldCheck,
  Check,
  AlertTriangle,
  Share2,
  Lock,
  MapPin,
  FileCheck,
  Download,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { InvestigationType } from './InvestigationPageView';

export interface AutomaticInvestigationReportProps {
  type?: InvestigationType;
  missionId?: string;
  date?: string;
  agentCode?: string;
  commune?: string;
  onBack: () => void;
  onCloseDefinitively?: () => void;
  lang?: 'fr' | 'sw';
}

export const AutomaticInvestigationReportView: React.FC<AutomaticInvestigationReportProps> = ({
  type = 'caniveau',
  missionId = '#INV-0248',
  date = '29 août 2026 - 14:30',
  agentCode = 'RC-024',
  commune = 'Kadutu',
  onBack,
  onCloseDefinitively,
  lang = 'fr'
}) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isClosed, setIsClosed] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSharePdf = () => {
    showToast('Exportation du rapport PDF en cours...');
    setTimeout(() => {
      showToast('Rapport officiel ONEC téléchargé avec succès (PDF) !');
    }, 1200);
  };

  const handleCloturer = () => {
    setIsClosed(true);
    showToast('Mission et rapport clôturés définitivement au registre officiel ONEC !');
    if (onCloseDefinitively) {
      setTimeout(() => onCloseDefinitively(), 1800);
    }
  };

  // Content configurations based on type
  const reportData = {
    caniveau: {
      missionId: '#INV-0248',
      date: '29 août 2026 - 14:30',
      agent: 'RC-024',
      zone: 'Kadutu',
      objet: 'Investigation concernant un signalement de caniveau bouché',
      statut: 'Confirmé',
      priorite: 'Priorité Élevée',
      constat:
        "Le problème signalé a été observé sur place lors de notre inspection du 29 août à 14:30. Le caniveau principal situé à l'intersection des rues principales de la zone de Kadutu est entièrement obstrué par une accumulation de déchets solides (plastiques, débris organiques) et de boues. Cette obstruction empêche totalement l'écoulement des eaux usées, provoquant des débordements mineurs sur la chaussée adjacente. Le risque de débordement majeur en cas de précipitations est imminent.",
      actionTitre: 'Action requise : Intervention de nettoyage recommandée d\'urgence.',
      actions: [
        'Déploiement immédiat de l\'équipe de curage.',
        'Évacuation des déchets vers la décharge municipale certifiée.',
        'Inspection post-curage pour vérifier l\'intégrité structurelle du caniveau.'
      ],
      gps: '-2.5083° S, 28.8458° E',
      mapImage: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800',
      photo1: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600',
      photo2: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600'
    },
    decharge: {
      missionId: '#INV-0250',
      date: '29 août 2026 - 15:15',
      agent: 'RC-024',
      zone: 'Ibanda • Muhumba',
      objet: 'Investigation de décharge sauvage illégale à proximité d\'habitations',
      statut: 'Confirmé',
      priorite: 'Priorité Critique',
      constat:
        "Dépôt massif d'immondices constaté sur le site non autorisé de Muhumba. Présence avérée de plastiques, déchets putrescibles et résidus biomédicaux à l'air libre. Émanation d'odeurs intenses et prolifération de rongeurs et insectes vecteurs à proximité immédiate des concessions résidentielles et du lac Kivu.",
      actionTitre: 'Action requise : Évacuation massive et scellage de la zone.',
      actions: [
        'Réquisition d\'un camion benne de 15m³ pour évacuation vers le centre de transfert.',
        'Désinfection et saupoudrage de chaux vive sur les sols contaminés.',
        'Pose de panneaux d\'interdiction formelle et patrouille de surveillance.'
      ],
      gps: '-2.5140° S, 28.8610° E',
      mapImage: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800',
      photo1: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=600',
      photo2: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600'
    },
    menage: {
      missionId: '#INV-0249',
      date: '29 août 2026 - 11:00',
      agent: 'RC-024',
      zone: 'Bagira • Lumumba',
      objet: 'Enquête épidémiologique & environnementale auprès du ménage',
      statut: 'Validé',
      priorite: 'Moyenne',
      constat:
        "Visite domiciliaire réalisée avec succès. Famille de 7 personnes utilisant l'eau d'une borne fontaine non chlorée. Absence de latrine conforme à fosse ventilée. Aucun cas de diarrhée aiguë rapporté ces 7 derniers jours mais présence d'un cas fébrile pris en charge.",
      actionTitre: 'Action requise : Dotation kits Aquatabs et sensibilisation WASH.',
      actions: [
        'Distribution de 60 comprimés de purification d\'eau Aquatabs.',
        'Sensibilisation au lavage des mains au savon et conservation sécurisée de l\'eau.',
        'Recommandation d\'aménagement d\'une dalle sanitaire étanche.'
      ],
      gps: '-2.4820° S, 28.8320° E',
      mapImage: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800',
      photo1: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600',
      photo2: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600'
    },
    lac_kivu: {
      missionId: '#INV-0251',
      date: '29 août 2026 - 14:30',
      agent: 'RC-024',
      zone: 'Secteur Nord • Lac Kivu',
      objet: 'Fiche de surveillance environnementale côtière du Lac Kivu',
      statut: 'Observation Confirmée',
      priorite: 'Priorité Élevée',
      constat:
        "Inspection du littoral lacustre au niveau du Secteur Nord. Coloration de l'eau verdâtre avec présence de débris plastiques flottants sur une bande de 25 mètres. Activités de lessive directe et de baignade observées malgré les alertes locales. Aucune mortalité piscicole détectée.",
      actionTitre: 'Action requise : Nettoyage littoral et interdiction des déversements.',
      actions: [
        'Campagne de ramassage des plastiques flottants avec les brigades lacustres.',
        'Information communautaire sur l\'interdiction de lessive sur berge non traitée.',
        'Prélèvement d\'échantillon d\'eau pour analyse microbiologique au laboratoire.'
      ],
      gps: '-1.6333° S, 29.2333° E',
      mapImage: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800',
      photo1: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
      photo2: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600'
    }
  }[type] || {
    missionId,
    date,
    agent: agentCode,
    zone: commune,
    objet: 'Investigation concernant un signalement environnemental',
    statut: 'Confirmé',
    priorite: 'Priorité Élevée',
    constat:
      'Le problème signalé a été observé sur place lors de notre inspection. Intervention requise.',
    actionTitre: 'Action requise : Intervention recommandée.',
    actions: ['Déploiement des équipes', 'Suivi terrain'],
    gps: '-2.5083° S, 28.8458° E',
    mapImage: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800',
    photo1: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600',
    photo2: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600'
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-start pb-12 select-text font-sans text-slate-800">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center space-x-2 border border-slate-700 animate-in fade-in slide-in-from-top-4 duration-300">
          <Check className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Main Container simulating 1:1 mobile layout */}
      <div className="w-full max-w-[440px] bg-white min-h-screen shadow-2xl flex flex-col relative border-x border-slate-200">
        
        {/* ========================================================================= */}
        {/* TOP BAR HEADER: ← verified_user ONEC                          🖨️        */}
        {/* ========================================================================= */}
        <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="p-1.5 -ml-1 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            title="Retour"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* verified_user ONEC branding */}
          <div className="flex items-center space-x-1.5 text-slate-900">
            <span className="text-emerald-600 font-bold text-sm tracking-tight flex items-center">
              <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600 inline" />
              verified_user
            </span>
            <span className="text-[#991b1b] font-black text-sm tracking-wide">
              ONEC
            </span>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="p-1.5 -mr-1 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            title="Imprimer"
          >
            <Printer className="w-5 h-5 text-slate-700" />
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TITLE BANNER: RAPPORT D'INVESTIGATION                                     */}
        {/* ========================================================================= */}
        <div className="bg-[#f0f9ff] border-b border-blue-100/80 py-3.5 px-4 text-center">
          <h1 className="text-[17px] font-black tracking-wide text-[#0f172a] uppercase">
            RAPPORT D'INVESTIGATION
          </h1>
        </div>

        {/* ========================================================================= */}
        {/* REPORT CONTENT BODY                                                       */}
        {/* ========================================================================= */}
        <div className="p-5 space-y-6 flex-1">
          
          {/* Card 1: MISSION ID & Metadata */}
          <div className="border border-blue-100 rounded-xl p-4 bg-white shadow-xs space-y-3">
            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                MISSION ID
              </div>
              <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                {reportData.missionId}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                DATE & HEURE
              </div>
              <div className="text-xs font-semibold text-slate-800 mt-0.5">
                {reportData.date}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                AGENT RESPONSABLE
              </div>
              <div className="text-xs font-semibold text-slate-800 mt-0.5">
                {reportData.agent}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                ZONE D'INTERVENTION
              </div>
              <div className="text-xs font-semibold text-slate-800 mt-0.5">
                {reportData.zone}
              </div>
            </div>
          </div>

          {/* Card 2: Objet de l'Investigation */}
          <div className="space-y-2.5">
            <h2 className="text-sm font-extrabold text-slate-900">
              Objet de l'Investigation
            </h2>

            <div className="border-l-4 border-[#991b1b] bg-[#f0f7ff] rounded-r-lg p-3 text-xs font-bold text-slate-900 leading-snug">
              {reportData.objet}
            </div>

            {/* Badges: Confirmé & Priorité */}
            <div className="flex items-center space-x-2 pt-0.5">
              <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-[#ecfdf5] text-[#059669] border border-[#a7f3d0]">
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>{reportData.statut}</span>
              </span>

              <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-[#fef2f2] text-[#dc2626] border border-[#fecaca]">
                <span>!</span>
                <span>{reportData.priorite}</span>
              </span>
            </div>
          </div>

          {/* Section: CONSTAT SUR SITE */}
          <div className="space-y-2">
            <div className="text-[11px] font-black uppercase tracking-wider text-slate-700 pb-1.5 border-b border-slate-200">
              CONSTAT SUR SITE
            </div>

            <p className="text-xs text-slate-700 leading-relaxed text-justify">
              {reportData.constat}
            </p>
          </div>

          {/* Section: RECOMMANDATIONS */}
          <div className="space-y-2">
            <div className="text-[11px] font-black uppercase tracking-wider text-slate-700">
              RECOMMANDATIONS
            </div>

            <div className="bg-[#f0f7ff] border border-blue-100 rounded-xl p-4 space-y-2.5">
              <p className="text-xs font-extrabold text-slate-900">
                {reportData.actionTitre}
              </p>

              <div className="space-y-1.5 text-xs text-slate-700 pl-2">
                {reportData.actions.map((act, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {act}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Section: PIÈCES JOINTES & LOCALISATION */}
          <div className="space-y-3">
            <div className="text-[11px] font-black uppercase tracking-wider text-slate-700 pb-1.5 border-b border-slate-200">
              PIÈCES JOINTES & LOCALISATION
            </div>

            {/* Map image with coordinate pill */}
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-xs relative h-48 bg-slate-100">
              <img
                src={reportData.mapImage}
                alt="Localisation plan cadastral"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded text-[8px] font-mono text-slate-700 border border-slate-200">
                PLAN CADASTRAL KADUTU - RDC
              </div>
              <div className="absolute bottom-2.5 left-2.5 bg-white/95 text-slate-900 border border-slate-300 px-2.5 py-1 text-[11px] font-bold rounded-lg shadow-sm flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-600" />
                <span>{reportData.gps}</span>
              </div>
            </div>

            {/* Photos Side by Side */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="h-44 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-900">
                <img
                  src={reportData.photo1}
                  alt="Preuve 1 caniveau obstrué"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="h-44 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-900">
                <img
                  src={reportData.photo2}
                  alt="Preuve 2 débordement chaussée"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Status Closed Banner if closed */}
          {isClosed && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-800 flex items-center space-x-2 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>Ce rapport a été officiellement clôturé et certifié par l'ONEC.</span>
            </div>
          )}

        </div>

        {/* ========================================================================= */}
        {/* BOTTOM ACTION BUTTONS: Partager le rapport (PDF) & Clôturer               */}
        {/* ========================================================================= */}
        <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4 space-y-2.5 shadow-lg">
          <button
            type="button"
            onClick={handleSharePdf}
            className="w-full py-3.5 px-4 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-xs transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-slate-600" />
            <span>Partager le rapport (PDF)</span>
          </button>

          <button
            type="button"
            disabled={isClosed}
            onClick={handleCloturer}
            className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-xs flex items-center justify-center space-x-2 shadow-md uppercase tracking-wider transition-all cursor-pointer ${
              isClosed
                ? 'bg-emerald-700 text-white opacity-90'
                : 'bg-[#991b1b] hover:bg-[#7f1d1d] text-white'
            }`}
          >
            {isClosed ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Rapport Clôturé ✓</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Clôturer définitivement</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
