import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Send, CheckCircle2, Loader2, Users, Stethoscope, Building2, ShieldCheck, Sparkles, Building, PhoneCall, Mail, Activity } from 'lucide-react';
import { UserRole } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ECSSLogo } from './ECSSLogo';

interface RegisterFormViewProps {
  role: UserRole;
  onBack: () => void;
  onSubmit: (profile: any) => void;
}

export default function RegisterFormView({ role, onBack, onSubmit }: RegisterFormViewProps) {
  // Geographic anchor states
  const [healthZone, setHealthZone] = useState<'Ibanda' | 'Kadutu' | 'Bagira' | 'Kasha'>('Ibanda');
  const [commune, setCommune] = useState('Ibanda');
  const [quartier, setQuartier] = useState('Nyalukemba');
  const [addressDetail, setAddressDetail] = useState('');
  const [landmark, setLandmark] = useState('');
  const [phone, setPhone] = useState('+243 ');

  // Geolocation state
  const [isLocating, setIsLocating] = useState(false);
  const [locateSuccess, setLocateSuccess] = useState(false);
  const [coords, setCoords] = useState({ lat: -2.5026, lng: 28.8662, captured: false });

  // A. RELAIS COMMUNAUTAIRE (RECO) specific fields
  const [recoName, setRecoName] = useState('');
  const [recoHealthArea, setRecoHealthArea] = useState('Nyalukemba');
  const [recoCoveredAvenue, setRecoCoveredAvenue] = useState('Avenue Patrice Emery Lumumba');
  const [recoStructureRattachement, setRecoStructureRattachement] = useState('Centre de Santé Nyalukemba');
  const [recoRoleSysteme] = useState<'RECO'>('RECO');
  const [recoStatutCompte, setRecoStatutCompte] = useState<'En attente de validation' | 'Actif' | 'Inactif' | 'Suspendu'>('Actif');
  const [recoGeneratedId, setRecoGeneratedId] = useState('RECO-2026-IBD-042');
  const [supervisedHouseholdsCount, setSupervisedHouseholdsCount] = useState(50);

  // B. CENTRE DE SANTE (CS) specific fields
  const [csName, setCsName] = useState('CS Nyalukemba');
  const [csCodeFosa, setCsCodeFosa] = useState('FOSA-SK-IBD-014');
  const [csType, setCsType] = useState<string>('Centre de Santé (CS)');
  const [csStatutJuridique, setCsStatutJuridique] = useState<string>('État / Public');
  const [csHealthArea, setCsHealthArea] = useState('Aire de Santé Nyalukemba');
  const [csResponsibleName, setCsResponsibleName] = useState('IT. Mukamba Jean-Pierre');
  const [csEmergencyPhone, setCsEmergencyPhone] = useState('+243 997 123 456');
  const [csEmail, setCsEmail] = useState('cs.nyalukemba@sante.cd');

  // S. SUPERVISEUR DE ZONE specific fields
  const [supervisorName, setSupervisorName] = useState('Dr. Kalume Jean-Luc');
  const [supervisorTitle, setSupervisorTitle] = useState('Médecin Chef de Zone (MCZ)');
  const [supervisorDpsCode, setSupervisorDpsCode] = useState('DPS-SK-IBD-SUP-01');
  const [supervisorEmail, setSupervisorEmail] = useState('mcz.ibanda@sante.cd');
  const [csCapacityBeds, setCsCapacityBeds] = useState(15);

  // C. HOPITAL (HGR) specific fields
  const [hgrName, setHgrName] = useState('Hôpital Général de Référence de Bukavu');
  const [hgrCodeFosa, setHgrCodeFosa] = useState('FOSA-SK-HGR-001');
  const [hgrLevel, setHgrLevel] = useState<string>('Hôpital Général de Référence (HGR)');
  const [hgrStatutJuridique, setHgrStatutJuridique] = useState<string>('État / Public');
  const [hgrMedecinDirecteur, setHgrMedecinDirecteur] = useState('Prof. Dr. Guy Mulinganya');
  const [hgrPointFocalSurveillance, setHgrPointFocalSurveillance] = useState('Dr. Bahati Safari (Hygiéniste & Point Focal)');
  const [hgrEmergencyPhone, setHgrEmergencyPhone] = useState('+243 850 000 112');
  const [hgrEmail, setHgrEmail] = useState('hgr.bukavu@sante.cd');

  // Fallback states (Ménage / Commerce / Organisation)
  const [familyName, setFamilyName] = useState('');
  const [chiefName, setChiefName] = useState('');
  const [memberCount, setMemberCount] = useState(4);
  const [householdStatus, setHouseholdStatus] = useState<'Actif' | 'Inactif' | 'Déménagé'>('Actif');
  const [commerceName, setCommerceName] = useState('');
  const [activityType, setActivityType] = useState('Alimentation / Kiosque');
  const [companyName, setCompanyName] = useState('');
  const [companyType, setCompanyType] = useState('ONG Locale / ASBL');
  const [responsibleName, setResponsibleName] = useState('');
  const [generalEmail, setGeneralEmail] = useState('');

  // Error messaging
  const [errorMessage, setErrorMessage] = useState('');

  // Options
  const healthZoneOptions = ['Ibanda', 'Kadutu', 'Bagira', 'Kasha'];

  const aireDeSanteMap: Record<string, string[]> = {
    Ibanda: ['Nyalukemba', 'Panzi', 'Mukukwe', 'Ndendere', 'Muhumba', 'Ibanda Centre'],
    Kadutu: ['Nkafu', 'Cahi', 'Mosala', 'Kasenyi', 'Kadutu Centre', 'Taba-Congo'],
    Bagira: ['Bagira Centre', 'Lumumba', 'Fariala', 'Kikungwe', 'Kaniola'],
    Kasha: ['Kasha Centre', 'Ciriri', 'Mulambula', 'Chahi-Kasha']
  };

  const csStructuresMap: Record<string, string[]> = {
    Ibanda: ['CS Nyalukemba', 'CS Sainte Famille', 'CS Panzi', 'CS Mukukwe', 'CS Muhumba'],
    Kadutu: ['CS Kadutu', 'CS Nkafu', 'CS Cahi', 'CS Saint Vincent', 'CS Kasenyi'],
    Bagira: ['CS Bagira', 'CS Lumumba', 'CS Saint Esprit', 'CS Kaniola'],
    Kasha: ['CS Kasha', 'CS Ciriri', 'CS Mulambula']
  };

  // Automatically generate RECO ID based on Zone and Year
  useEffect(() => {
    const zoneCode = healthZone === 'Ibanda' ? 'IBD' : healthZone === 'Kadutu' ? 'KDT' : healthZone === 'Bagira' ? 'BGR' : 'KSH';
    const randNum = Math.floor(10 + Math.random() * 90);
    setRecoGeneratedId(`RECO-2026-${zoneCode}-${randNum}`);
  }, [healthZone]);

  // Adjust commune when zone changes
  useEffect(() => {
    if (healthZone === 'Ibanda' || healthZone === 'Kadutu' || healthZone === 'Bagira') {
      setCommune(healthZone);
    }
  }, [healthZone]);

  const handleGeolocate = () => {
    setIsLocating(true);
    setErrorMessage('');

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setCoords({ lat, lng, captured: true });
          setIsLocating(false);
          setLocateSuccess(true);
        },
        (error) => {
          console.warn('Geolocation fallback to Bukavu coordinates:', error.message);
          setTimeout(() => {
            // Default exact coordinates in Bukavu based on Zone
            const zoneCoords: Record<string, { lat: number; lng: number }> = {
              Ibanda: { lat: -2.5026, lng: 28.8662 },
              Kadutu: { lat: -2.5083, lng: 28.8458 },
              Bagira: { lat: -2.4833, lng: 28.8167 },
              Kasha: { lat: -2.4721, lng: 28.8350 }
            };
            const current = zoneCoords[healthZone] || { lat: -2.5026, lng: 28.8662 };
            setCoords({ lat: current.lat, lng: current.lng, captured: true });
            setIsLocating(false);
            setLocateSuccess(true);
          }, 800);
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setTimeout(() => {
        setCoords({ lat: -2.5026, lng: 28.8662, captured: true });
        setIsLocating(false);
        setLocateSuccess(true);
      }, 600);
    }
  };

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    let profileData: any = {
      id: `user_${Math.random().toString(36).substr(2, 9)}`,
      role,
      phone: phone.trim(),
      commune: commune.trim(),
      quartier: quartier.trim(),
      addressDetail: addressDetail.trim() || 'Avenue Principale, Bukavu',
      location: { ...coords, captured: true },
      isVerified: true,
      createdAt: new Date().toISOString(),
      healthZone,
      landmark: landmark.trim()
    };

    if (role === 'superviseur_zone') {
      if (!supervisorName.trim()) {
        setErrorMessage('Le nom complet du Superviseur de Zone est obligatoire.');
        return;
      }
      profileData = {
        ...profileData,
        supervisorName: supervisorName.trim(),
        responsibleName: supervisorName.trim(),
        supervisorTitle: supervisorTitle.trim(),
        healthZone,
        healthAreasSupervised: aireDeSanteMap[healthZone] || ['Nyalukemba', 'Panzi', 'Mukukwe'],
        dpsCode: supervisorDpsCode.trim(),
        phone: phone.trim() || '+243 994 000 000',
        email: supervisorEmail.trim(),
        recoNetworkCount: 18,
        statutCompte: 'Actif',
        householdId: supervisorDpsCode.trim() || 'DPS-SUP-01'
      };
    } else if (role === 'relais_communautaire') {
      if (!recoName.trim()) {
        setErrorMessage('Le nom complet du Relais Communautaire (RECO) est obligatoire.');
        return;
      }
      if (!recoCoveredAvenue.trim()) {
        setErrorMessage('L\'axe / avenue sous la responsabilité du RECO est obligatoire.');
        return;
      }

      profileData = {
        ...profileData,
        recoId: recoGeneratedId,
        recoName: recoName.trim(),
        responsibleName: recoName.trim(),
        phone: phone.trim() || '+243 994 000 000',
        healthZone,
        healthArea: recoHealthArea,
        coveredAvenue: recoCoveredAvenue.trim(),
        structureRattachement: recoStructureRattachement,
        roleSysteme: recoRoleSysteme,
        statutCompte: recoStatutCompte,
        supervisedHouseholdsCount: Number(supervisedHouseholdsCount) || 50,
        badgeNumber: recoGeneratedId,
        householdId: recoGeneratedId
      };
    } else if (role === 'centre_sante') {
      if (!csName.trim()) {
        setErrorMessage('Le nom officiel du Centre de Santé est obligatoire.');
        return;
      }
      if (!csCodeFosa.trim()) {
        setErrorMessage('Le Code FOSA / Identifiant Unique Sanitaire est obligatoire.');
        return;
      }
      if (!csResponsibleName.trim()) {
        setErrorMessage('Le nom du Titulaire / Infirmier Titulaire (IT) est obligatoire.');
        return;
      }

      profileData = {
        ...profileData,
        centreName: csName.trim(),
        companyName: csName.trim(),
        codeFosa: csCodeFosa.trim(),
        centreType: csType,
        companyType: csType,
        statutJuridique: csStatutJuridique,
        responsibleName: csResponsibleName.trim(),
        itName: csResponsibleName.trim(),
        healthZone,
        healthArea: csHealthArea,
        phone: csEmergencyPhone.trim() || phone.trim(),
        emergencyPhone: csEmergencyPhone.trim(),
        email: csEmail.trim() || `${csName.toLowerCase().replace(/\s+/g, '')}@sante.cd`,
        capacityBeds: Number(csCapacityBeds) || 15,
        householdId: csCodeFosa.trim()
      };
    } else if (role === 'hopital') {
      if (!hgrName.trim()) {
        setErrorMessage('Le nom officiel de l\'Hôpital est obligatoire.');
        return;
      }
      if (!hgrCodeFosa.trim()) {
        setErrorMessage('Le Code FOSA / Code Unique Sanitaire est obligatoire.');
        return;
      }
      if (!hgrMedecinDirecteur.trim()) {
        setErrorMessage('Le nom du Médecin Directeur / Directeur Général est obligatoire.');
        return;
      }
      if (!hgrEmergencyPhone.trim()) {
        setErrorMessage('Le numéro d\'urgence 24/7 (Ligne rouge) est obligatoire.');
        return;
      }

      profileData = {
        ...profileData,
        hopitalName: hgrName.trim(),
        companyName: hgrName.trim(),
        codeFosa: hgrCodeFosa.trim(),
        hopitalCategory: hgrLevel,
        companyType: hgrLevel,
        statutJuridique: hgrStatutJuridique,
        responsibleName: hgrMedecinDirecteur.trim(),
        medecinDirecteur: hgrMedecinDirecteur.trim(),
        pointFocalSurveillance: hgrPointFocalSurveillance.trim(),
        healthZone,
        email: hgrEmail.trim(),
        emergencyPhone: hgrEmergencyPhone.trim(),
        phone: hgrEmergencyPhone.trim(),
        epidemicServiceActive: true,
        householdId: hgrCodeFosa.trim()
      };
    } else if (role === 'menage') {
      if (!familyName.trim()) {
        setErrorMessage('Le nom de la famille est obligatoire.');
        return;
      }
      profileData = {
        ...profileData,
        familyName: familyName.trim(),
        responsibleName: chiefName.trim() || familyName.trim(),
        chiefName: chiefName.trim() || familyName.trim(),
        memberCount,
        householdStatus,
        householdId: 'HH-BVK-' + Math.random().toString(36).substring(2, 6).toUpperCase()
      };
    } else if (role === 'commerce') {
      profileData = {
        ...profileData,
        commerceName: commerceName.trim() || 'Commerce Bukavu',
        companyName: commerceName.trim() || 'Commerce Bukavu',
        activityType,
        responsibleName: responsibleName.trim() || 'Gérant Commerce',
        email: generalEmail.trim(),
        householdId: 'CM-BVK-' + Math.random().toString(36).substring(2, 6).toUpperCase()
      };
    } else if (role === 'organisation') {
      profileData = {
        ...profileData,
        companyName: companyName.trim() || 'Organisation Bukavu',
        companyType,
        responsibleName: responsibleName.trim() || 'Responsable',
        email: generalEmail.trim(),
        householdId: 'OR-BVK-' + Math.random().toString(36).substring(2, 6).toUpperCase()
      };
    }

    onSubmit(profileData);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-16 font-sans text-slate-900">
      {/* Navigation Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-3.5 sticky top-0 z-30 shadow-xs flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            onClick={onBack}
            className="p-1.5 hover:bg-red-50 rounded-xl transition-colors text-slate-700 flex items-center gap-1 text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4 text-red-600" />
            <span>Retour</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <ECSSLogo size="xs" variant="transparent" />
          <span className="font-black text-slate-900 text-xs md:text-sm tracking-tight font-sans">
            {role === 'superviseur_zone' && 'Configuration Superviseur de Zone'}
            {role === 'relais_communautaire' && 'Enregistrement RECO'}
            {role === 'centre_sante' && 'Configuration Centre de Santé'}
            {role === 'hopital' && 'Configuration Hôpital (HGR)'}
            {role === 'menage' && 'Profil Ménage'}
            {role === 'commerce' && 'Profil Commerce'}
            {role === 'organisation' && 'Profil Organisation'}
          </span>
        </div>

        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-red-50 text-red-700 rounded-md border border-red-200">
          BCZS
        </span>
      </div>

      <div className="max-w-md mx-auto w-full px-4 mt-5">
        {/* Error Notification */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-red-50 border border-red-200 text-red-700 p-3.5 rounded-xl text-xs font-semibold mb-4 flex items-center space-x-2 shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
              <span>{errorMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={validateAndSubmit} className="space-y-5">
          
          {/* ======================================================== */}
          {/* SECTION: FORMULAIRE ENREGISTREMENT SUPERVISEUR DE ZONE    */}
          {/* ======================================================== */}
          {role === 'superviseur_zone' && (
            <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-left">
              {/* Header Box */}
              <div className="border-b border-slate-100 pb-3 flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-1.5 text-red-700 mb-0.5">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-wider">Supervision Sanitaire DPS / BCZS</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900">Superviseur de Zone de Santé</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Coordination et diffusion des directives aux Relais Communautaires (RECO).
                  </p>
                </div>
                <div className="bg-red-100 text-red-900 px-2.5 py-1 rounded-lg border border-red-300 text-center">
                  <span className="text-[9px] font-bold block uppercase tracking-wide">RÔLE</span>
                  <span className="text-xs font-black">SUPERVISEUR</span>
                </div>
              </div>

              {/* Code Matricule DPS */}
              <div className="bg-slate-900 text-white p-3 rounded-xl flex items-center justify-between shadow-xs">
                <div>
                  <span className="text-[9px] text-red-300 font-bold uppercase tracking-wider block">
                    Matricule / Code DPS Superviseur
                  </span>
                  <span className="text-sm font-black font-mono tracking-wider text-white">
                    {supervisorDpsCode}
                  </span>
                </div>
                <div className="flex items-center space-x-1 bg-red-600/30 border border-red-400/40 px-2 py-1 rounded-md">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
                  <span className="text-[10px] font-bold text-red-200">BCZS Autorisé</span>
                </div>
              </div>

              {/* Nom & Titre */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Nom Complet du Superviseur (Titre, Nom, Prénom) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dr. Kalume Jean-Luc"
                  value={supervisorName}
                  onChange={(e) => setSupervisorName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Fonction / Titre Officiel *
                </label>
                <select
                  value={supervisorTitle}
                  onChange={(e) => setSupervisorTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                >
                  <option value="Médecin Chef de Zone (MCZ)">Médecin Chef de Zone (MCZ)</option>
                  <option value="Superviseur Épidémiologique DPS">Superviseur Épidémiologique DPS Sud-Kivu</option>
                  <option value="Coordonnateur Eau, Hygiène & Assainissement (WASH)">Coordonnateur Eau, Hygiène & Assainissement (WASH)</option>
                  <option value="Animateur Communautaire de Zone (CAC)">Animateur Communautaire de Zone (CAC)</option>
                  <option value="Point Focal Surveillance Intégrée des Maladies">Point Focal Surveillance Intégrée des Maladies</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Numéro de Téléphone (Ligne directe / WhatsApp de coordination) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+243 994 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-mono font-semibold"
                />
              </div>

              {/* Zone de Santé Supervisée */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Zone de Santé Supervisée *
                </label>
                <select
                  value={healthZone}
                  onChange={(e: any) => setHealthZone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                >
                  {healthZoneOptions.map((z) => (
                    <option key={z} value={z}>
                      Zone de Santé de {z}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-red-50/70 border border-red-200 rounded-xl p-3 text-xs text-red-950 font-medium">
                <p className="font-bold text-red-900 mb-1">📡 Réseau Relais Communautaires sous tutelle :</p>
                <p>18 Relais Communautaires (RECO) actifs répertoriés dans les Aires de santé de {healthZone} (Nyalukemba, Panzi, Mukukwe, etc.).</p>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SECTION: FORMULAIRE ENREGISTREMENT RELAIS COMMUNAUTAIRE   */}
          {/* ======================================================== */}
          {role === 'relais_communautaire' && (
            <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-left">
              {/* Header Box */}
              <div className="border-b border-slate-100 pb-3 flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-1.5 text-red-600 mb-0.5">
                    <Users className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-wider">Pyramide Sanitaire RDC</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900">Enregistrement Relais Communautaire</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Sentinelle de surveillance épidémiologique et de salubrité de proximité.
                  </p>
                </div>
                <div className="bg-red-50 text-red-700 px-2 py-1 rounded-lg border border-red-200 text-center">
                  <span className="text-[9px] font-bold block uppercase tracking-wide">RÔLE</span>
                  <span className="text-xs font-black">RECO</span>
                </div>
              </div>

              {/* ID Unique Auto-généré */}
              <div className="bg-slate-900 text-white p-3 rounded-xl flex items-center justify-between shadow-xs">
                <div>
                  <span className="text-[9px] text-red-300 font-bold uppercase tracking-wider block">
                    Identifiant Unique (ID RECO) • Auto-généré
                  </span>
                  <span className="text-sm font-black font-mono tracking-wider text-white">
                    {recoGeneratedId}
                  </span>
                </div>
                <div className="flex items-center space-x-1 bg-red-600/30 border border-red-400/40 px-2 py-1 rounded-md">
                  <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
                  <span className="text-[10px] font-bold text-red-200">Certifié</span>
                </div>
              </div>

              {/* Nom & Téléphone */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Nom Complet du RECO (Nom, Post-nom, Prénom) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Patient Mitima Balegamire"
                  value={recoName}
                  onChange={(e) => setRecoName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Numéro de Téléphone (WhatsApp / Alertes SMS) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+243 994 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-mono font-semibold"
                />
              </div>

              {/* Zone de Santé & Aire de Santé */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Zone de Santé *</label>
                  <select
                    value={healthZone}
                    onChange={(e: any) => setHealthZone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                  >
                    {healthZoneOptions.map((z) => (
                      <option key={z} value={z}>{z}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Aire de Santé *</label>
                  <select
                    value={recoHealthArea}
                    onChange={(e) => setRecoHealthArea(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                  >
                    {(aireDeSanteMap[healthZone] || ['Centre', 'Périphérie']).map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quartier / Avenue sous responsabilité */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Quartier / Avenue (Axe précis sous sa responsabilité) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Av. Lumumba / Axe Ruzizi 1 (50 ménages)"
                  value={recoCoveredAvenue}
                  onChange={(e) => setRecoCoveredAvenue(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                />
              </div>

              {/* Structure de Santé de rattachement */}
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Structure de Santé de rattachement (Centre de Santé partenaire) *
                </label>
                <select
                  value={recoStructureRattachement}
                  onChange={(e) => setRecoStructureRattachement(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                >
                  {(csStructuresMap[healthZone] || ['CS de Référence']).map((cs) => (
                    <option key={cs} value={cs}>{cs}</option>
                  ))}
                </select>
              </div>

              {/* Statut du compte & Ménages encadrés */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Statut du Compte</label>
                  <select
                    value={recoStatutCompte}
                    onChange={(e: any) => setRecoStatutCompte(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                  >
                    <option value="Actif">Actif (Opérationnel)</option>
                    <option value="En attente de validation">En attente de validation</option>
                    <option value="Inactif">Inactif</option>
                    <option value="Suspendu">Suspendu</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Ménages encadrés</label>
                  <input
                    type="number"
                    min="1"
                    value={supervisedHouseholdsCount}
                    onChange={(e) => setSupervisedHouseholdsCount(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SECTION: FORMULAIRE ENREGISTREMENT CENTRE DE SANTÉ (CS)   */}
          {/* ======================================================== */}
          {role === 'centre_sante' && (
            <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-left">
              {/* Header Box */}
              <div className="border-b border-slate-100 pb-3 flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-1.5 text-red-600 mb-0.5">
                    <Stethoscope className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-wider">Soins Primaires & Triage</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900">Enregistrement Centre de Santé</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Validation des alertes RECO, triage sanitaire et gestion WASH.
                  </p>
                </div>
                <div className="bg-red-50 text-red-700 px-2 py-1 rounded-lg border border-red-200 text-center">
                  <span className="text-[9px] font-bold block uppercase tracking-wide">NIVEAU</span>
                  <span className="text-xs font-black">CS</span>
                </div>
              </div>

              {/* A. Identification & Statut */}
              <div className="space-y-3">
                <span className="text-[10px] font-black text-red-700 uppercase tracking-widest block border-b border-red-100 pb-1">
                  A. Identification & Statut de la Structure
                </span>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                    Nom officiel du Centre de Santé *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Centre de Santé de Nyalukemba"
                    value={csName}
                    onChange={(e) => setCsName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                      Code FOSA / Code Unique *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: FOSA-SK-IBD-014"
                      value={csCodeFosa}
                      onChange={(e) => setCsCodeFosa(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-mono font-bold text-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Type de structure *</label>
                    <select
                      value={csType}
                      onChange={(e) => setCsType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                    >
                      <option value="Centre de Santé (CS)">Centre de Santé (CS)</option>
                      <option value="Centre d'Abonnement et de Santé">Centre d'Abonnement et de Santé</option>
                      <option value="Centre Médical">Centre Médical</option>
                      <option value="Poste de Santé">Poste de Santé</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Statut Juridique / Gestionnaire *</label>
                  <select
                    value={csStatutJuridique}
                    onChange={(e) => setCsStatutJuridique(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                  >
                    <option value="État / Public">État / Public</option>
                    <option value="Confessionnel (Catholique)">Confessionnel (Catholique)</option>
                    <option value="Confessionnel (Protestant)">Confessionnel (Protestant)</option>
                    <option value="Privé">Privé</option>
                    <option value="ONG">ONG</option>
                  </select>
                </div>
              </div>

              {/* B. Localisation & Couverture */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-black text-red-700 uppercase tracking-widest block border-b border-red-100 pb-1">
                  B. Localisation & Couverture Géographique
                </span>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Zone de Santé *</label>
                    <select
                      value={healthZone}
                      onChange={(e: any) => setHealthZone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                    >
                      {healthZoneOptions.map((z) => (
                        <option key={z} value={z}>{z}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Aire de Santé Couverte *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Aire de Santé Nyalukemba"
                      value={csHealthArea}
                      onChange={(e) => setCsHealthArea(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* C. Contacts & Référent / Validateur */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-black text-red-700 uppercase tracking-widest block border-b border-red-100 pb-1">
                  C. Contacts & Agent Référent / Validateur
                </span>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                    Nom du Titulaire / Infirmier Titulaire (IT) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nom, Post-nom, Prénom de l'IT"
                    value={csResponsibleName}
                    onChange={(e) => setCsResponsibleName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Téléphone Officiel (Alertes) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+243 997 000 000"
                      value={csEmergencyPhone}
                      onChange={(e) => setCsEmergencyPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-mono font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Email Professionnel</label>
                    <input
                      type="email"
                      placeholder="contact@cs.sante.cd"
                      value={csEmail}
                      onChange={(e) => setCsEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SECTION: FORMULAIRE ENREGISTREMENT HÔPITAL (HGR)         */}
          {/* ======================================================== */}
          {role === 'hopital' && (
            <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-left">
              {/* Header Box */}
              <div className="border-b border-slate-100 pb-3 flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-1.5 text-red-600 mb-0.5">
                    <Building2 className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-wider">Hôpital Général de Référence</span>
                  </div>
                  <h3 className="text-base font-black text-slate-900">Enregistrement d'un Hôpital</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Configuration de l'établissement par le Bureau Central de Zone de Santé (BCZS).
                  </p>
                </div>
                <div className="bg-red-50 text-red-700 px-2 py-1 rounded-lg border border-red-200 text-center">
                  <span className="text-[9px] font-bold block uppercase tracking-wide">NIVEAU</span>
                  <span className="text-xs font-black">HGR</span>
                </div>
              </div>

              {/* A. Identification & Classification */}
              <div className="space-y-3">
                <span className="text-[10px] font-black text-red-700 uppercase tracking-widest block border-b border-red-100 pb-1">
                  A. Identification & Classification de l'Établissement
                </span>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                    Nom officiel de l'Hôpital *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Hôpital Général Provincial de Référence de Bukavu"
                    value={hgrName}
                    onChange={(e) => setHgrName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Code FOSA / Code Unique *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: FOSA-SK-HGR-001"
                      value={hgrCodeFosa}
                      onChange={(e) => setHgrCodeFosa(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-mono font-bold text-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Niveau de la Structure *</label>
                    <select
                      value={hgrLevel}
                      onChange={(e) => setHgrLevel(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                    >
                      <option value="Hôpital Général de Référence (HGR)">Hôpital Général de Référence (HGR)</option>
                      <option value="Hôpital Secondaire">Hôpital Secondaire</option>
                      <option value="Centre Hospitalier">Centre Hospitalier</option>
                      <option value="Hôpital Provincial">Hôpital Provincial</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Statut Juridique / Gestionnaire *</label>
                  <select
                    value={hgrStatutJuridique}
                    onChange={(e) => setHgrStatutJuridique(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                  >
                    <option value="État / Public">État / Public</option>
                    <option value="Confessionnel">Confessionnel (Catholique / Protestant)</option>
                    <option value="Privé">Privé</option>
                  </select>
                </div>
              </div>

              {/* B. Localisation & Ancrage territorial */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-black text-red-700 uppercase tracking-widest block border-b border-red-100 pb-1">
                  B. Localisation & Ancrage Territorial
                </span>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Zone de Santé de rattachement *</label>
                  <select
                    value={healthZone}
                    onChange={(e: any) => setHealthZone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-bold text-slate-800"
                  >
                    {healthZoneOptions.map((z) => (
                      <option key={z} value={z}>{z}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* C. Contacts & Responsables de Surveillance */}
              <div className="space-y-3 pt-2">
                <span className="text-[10px] font-black text-red-700 uppercase tracking-widest block border-b border-red-100 pb-1">
                  C. Contacts & Responsables de Surveillance
                </span>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                    Nom du Médecin Directeur / Directeur Général *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nom, Post-nom, Prénom"
                    value={hgrMedecinDirecteur}
                    onChange={(e) => setHgrMedecinDirecteur(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                    Point Focal Surveillance Épidémiologique / Hygiéniste *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nom et fonction du responsable des alertes"
                    value={hgrPointFocalSurveillance}
                    onChange={(e) => setHgrPointFocalSurveillance(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                      Ligne Rouge 24/7 (Urgences) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+243 850 000 000"
                      value={hgrEmergencyPhone}
                      onChange={(e) => setHgrEmergencyPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-mono font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Email Officiel *</label>
                    <input
                      type="email"
                      required
                      placeholder="hgr.bukavu@sante.cd"
                      value={hgrEmail}
                      onChange={(e) => setHgrEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-medium"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SECTION: FALLBACK POUR PROFILS CITOYENS / MENAGE          */}
          {/* ======================================================== */}
          {role === 'menage' && (
            <div className="space-y-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs text-left">
              <div className="border-b border-slate-100 pb-3">
                <h3 className="text-base font-black text-slate-900">Enregistrement Foyer / Ménage</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Participez à la veille sanitaire et au tri des déchets à Bukavu.
                </p>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Nom de la famille *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Famille Balegamire"
                  value={familyName}
                  onChange={(e) => setFamilyName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Nom du Chef de ménage</label>
                <input
                  type="text"
                  placeholder="Prénom et Nom"
                  value={chiefName}
                  onChange={(e) => setChiefName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Téléphone de contact *</label>
                <input
                  type="tel"
                  required
                  placeholder="+243 900 000 000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-mono font-semibold"
                />
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* SECTION: LOCALISATION & POSITIONNEMENT GPS                */}
          {/* ======================================================== */}
          <div className="border border-slate-200 bg-white p-5 rounded-2xl shadow-xs space-y-3.5 text-left">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-black text-slate-900 uppercase tracking-tight flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-600" />
                <span>Localisation & Coordonnées GPS Bukavu</span>
              </span>
              {coords.captured && (
                <span className="text-[10px] font-mono font-bold bg-red-50 text-red-700 px-2 py-0.5 rounded border border-red-200">
                  {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
                </span>
              )}
            </div>

            {/* Bouton GPS */}
            <button
              id="btn-geolocaliser"
              type="button"
              onClick={handleGeolocate}
              disabled={isLocating}
              className="w-full py-3 px-4 rounded-xl font-bold flex items-center justify-center space-x-2 border-2 border-dashed border-red-300 bg-red-50 text-red-700 hover:bg-red-100/70 cursor-pointer active:scale-98 transition-all"
            >
              {isLocating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-red-600" />
                  <span className="text-xs font-bold text-red-700">Recherche satellite GPS en cours...</span>
                </>
              ) : locateSuccess ? (
                <div className="flex items-center space-x-1.5 text-red-700 font-bold">
                  <CheckCircle2 className="w-4 h-4 text-red-600" />
                  <span className="text-xs font-bold">Position GPS capturée avec succès ✔️</span>
                </div>
              ) : (
                <>
                  <MapPin className="w-4 h-4 text-red-600" />
                  <span className="text-xs font-bold text-red-700">Capturer ma position GPS (Bukavu)</span>
                </>
              )}
            </button>

            {/* Champs d'adresse physique */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Commune *</label>
                <select
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-semibold text-slate-900"
                >
                  <option value="Ibanda">Ibanda</option>
                  <option value="Kadutu">Kadutu</option>
                  <option value="Bagira">Bagira</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Quartier *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Nyalukemba, Nkafu, Lumumba..."
                  value={quartier}
                  onChange={(e) => setQuartier(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-medium"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                Adresse Physique (Avenue / Rue et Numéro) *
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Avenue Patrice Emery Lumumba, n° 14"
                value={addressDetail}
                onChange={(e) => setAddressDetail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-red-500 focus:bg-white font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">Point de repère</label>
              <input
                type="text"
                placeholder="Ex: En face du bureau de quartier ou rond-point..."
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-red-500 focus:bg-white font-medium"
              />
            </div>
          </div>

          {/* BANDEAU OFFICIEL DE RATTACHEMENT */}
          <div className="bg-slate-900 text-white p-4 rounded-2xl border border-slate-800 shadow-sm flex items-center space-x-3 text-left">
            <ECSSLogo size="xs" variant="transparent" />
            <div>
              <span className="text-[9px] uppercase font-black tracking-widest text-red-400 block">
                Système Intégré de Surveillance Sanitaire
              </span>
              <p className="text-xs font-semibold text-slate-200 leading-snug">
                {role === 'superviseur_zone' && 'Console de supervision épidémiologique, diffusion de directives de zone & riposte sanitaire.'}
                {role === 'relais_communautaire' && 'Connecté au Centre de Santé de rattachement & Bureau Central de Zone (BCZS).'}
                {role === 'centre_sante' && 'Interface de validation des alertes épidémiques & transfert HGR.'}
                {role === 'hopital' && 'Point focal épidémiologique et prise en charge des cas référés.'}
                {role !== 'superviseur_zone' && role !== 'relais_communautaire' && role !== 'centre_sante' && role !== 'hopital' && 'Participez à la salubrité et à la santé publique de Bukavu.'}
              </p>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            id="btn-submit-registration"
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 active:scale-98 text-white py-4 px-6 rounded-2xl font-black flex items-center justify-center space-x-2 text-sm md:text-base shadow-md transition-all duration-300 cursor-pointer hover:shadow-lg"
          >
            <span>
              {role === 'superviseur_zone' && 'Activer la Console Superviseur de Zone'}
              {role === 'relais_communautaire' && 'Valider l\'Enregistrement RECO'}
              {role === 'centre_sante' && 'Enregistrer le Centre de Santé'}
              {role === 'hopital' && 'Enregistrer l\'Établissement Hospitalier'}
              {role !== 'superviseur_zone' && role !== 'relais_communautaire' && role !== 'centre_sante' && role !== 'hopital' && 'Finaliser l\'inscription'}
            </span>
            <Send className="w-4 h-4 ml-1 text-white" strokeWidth={2.5} />
          </button>
        </form>

        <p className="text-[11px] mt-6 text-slate-500 text-center font-bold">
          🔒 Plateforme Sanitaire & Environnementale de Bukavu • ECSS App v2.0
        </p>
      </div>
    </div>
  );
}
