import React, { useState, useEffect } from 'react';
import { UserProfile, WasteReport, WasteType } from '../types';
import { ECO_PRODUCTS, EcoProduct, Supplier } from '../data/ecoProducts';
import {
  Sparkles,
  MapPin,
  Trash2,
  Calendar,
  Layers,
  Send,
  AlertTriangle,
  Award,
  CheckCircle,
  Truck,
  Plus,
  Clock,
  Info,
  LogOut,
  TrendingUp,
  Loader2,
  Home,
  Bell,
  User,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
  Phone,
  Camera,
  Globe,
  Navigation,
  Map,
  MessageSquare,
  History,
  Zap,
  Check,
  X,
  Users,
  Activity,
  Headphones,
  Edit,
  Building,
  FileText,
  ArrowLeft,
  HelpCircle,
  Terminal,
  Database,
  Settings,
  ShoppingBag,
  Store,
  Video,
  Play,
  Pause,
  ExternalLink,
  Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  signInWithGoogle,
  initGoogleAuth,
  getGoogleAccessToken,
  logOutGoogle,
  createEcoTriSpreadsheet,
  bulkSyncToGoogleSheet,
  appendReportToGoogleSheet
} from '../lib/googleAuth';
import { sendDispatchTicketToFirebase } from '../lib/firebase';

interface DashboardViewProps {
  profile: any;
  onLogout?: () => void;
}

// Simulated active messages list
interface MessageItem {
  id: string;
  sender: 'user' | 'support' | 'system';
  senderName: string;
  text: string;
  time: string;
}

// Action timeline history list
interface HistoryItem {
  id: string;
  type: 'report' | 'passage_ok' | 'passage_fail' | 'ramassage_urgent';
  title: string;
  details: string;
  date: string;
  status: 'en_attente' | 'transmis' | 'resolu' | 'signale';
}

export default function DashboardView({ profile, onLogout }: DashboardViewProps) {
  // L'état de la langue active : 'fr' (Français) ou 'sw' (Kiswahili)
  const [lang, setLang] = useState<'fr' | 'sw'>(() => {
    try {
      const stored = localStorage.getItem('ecoTriLang');
      return (stored as 'fr' | 'sw') || 'fr';
    } catch {
      return 'fr';
    }
  });

  const translations = {
    fr: {
      langLabel: "FR",
      langToggle: "Swahili",
      noAlerte: "🔔 Aucune alerte en attente pour le moment.",
      alertUrgentReq: "⚡ Ramassage d’urgence demandé ! EcoCollect est averti de passer.",
      photoSuppr: "📷 Photo supprimée",
      photoSuccessRes: "📷 Photo de poubelles pleines ajoutée avec succès !",
      photoSuccessPub: "📷 Photo de déchets sur la route ajoutée avec succès !",
      gpsCaptureMessage: "📍 Coordonnées GPS capturées : -2.5026, 28.8662 (Ibanda, Bukavu)",
      writeDesc: "⚠️ Veuillez rédiger une courte description ou adresse.",
      pubReportSuccess: "🚀 Rapport de déchets civiques envoyé avec succès aux collecteurs de Bukavu !",
      passageSuccess: "✅ Merci pour votre confirmation ! Passage d’EcoCollect enregistré.",
      nonPassageSent: "🚨 Rapport de Non-Passage envoyé ! Les superviseurs communaux sont saisis.",
      profileSaved: "💾 ID unique, type & adresse actualisés avec succès !",
      copied: "📋 Code Copié :",
      systemNoticeQuartier: "Dossier de Non-Passage initié d'office pour",
      chatResponseSalongo: "Bien sûr ! Le Salongo de ce samedi commencera à 7h30 devant le bureau du quartier. Des sacs et râteaux seront distribués aux volontaires.",
      chatResponseMerci: "Avec grand plaisir ! C'est grâce à des citoyens engagés comme vous que Bukavu restera propre. 💪🌱",
      chatResponsePoubelle: "N'hésitez pas à introduire une demande de 'Ramassage d'urgence' dans l'onglet Signalement !",
      chatResponseDefault: "Nous avons bien reçu votre message. Nos équipes d'EcoCollect font le maximum.",
      chatResponseSupervision: "Enquête en cours avec le prestataire EcoCollect Bukavu.",

      // Home
      bjour: "Bonjour",
      pretAgir: "Prêt à agir pour votre quartier ?",
      bienvenue: "Bienvenue sur EcoTri",
      bienvenueDesc: "Ensemble, transformons Bukavu en une ville plus propre. Signalez les dépôts sauvages et suivez vos collectes en un clic.",
      cardSignalerTitle: "Signaler des Déchets",
      cardSignalerDesc: "Localisez et signalez un dépôt sauvage en quelques secondes.",
      cardSuiviTitle: "Suivre mon Entreprise",
      cardSuiviDesc: "Gérez vos collectes en cours et visualisez l'impact de votre structure.",
      objComm: "Objectif Communautaire",
      progMens: "Progression mensuelle",
      ensembleCollect: "Ensemble, nous avons collecté 1.2 tonnes",

      // Signaler
      signalerProb: "Signaler un Problème",
      signalerProbDesc: "Aidez-nous à garder Bukavu propre et sain.",
      maResidence: "MA RÉSIDENCE",
      poubellesPleines: "Poubelles pleines",
      immeubleDeborde: "Le conteneur de votre immeuble déborde.",
      urgent: "Urgent",
      addPhoto: "Ajouter une photo",
      retirerPhoto: "Retirer la Photo",
      ramassageUrgenceBtn: "Demander un ramassage d’urgence",
      ramassageUrgenceProgress: "Demande en cours de traitement",
      espacePublic: "ESPACE PUBLIC",
      signalerDechetsRoute: "Signaler des déchets en route",
      focusCaniveau: "Focus : caniveaux à Bukavu",
      captureGps: "Capture GPS",
      gpsCalcul: "Calcul GPS...",
      gpsAssoc: "📍 GPS Capturé",
      detailsAdresseLabel: "Détails & Adresse",
      detailsPlaceholder: "Décrivez l'obstruction ou l'emplacement exact...",
      impactCivique: "📍 Impact communautaire direct",
      envoyerRapport: "Envoyer le rapport",
      envoiEnCours: "Envoi du rapport...",
      objectifQuartier: "Objectif de quartier",
      cinqSignalementsLengo: "Plus que 5 signalements pour atteindre l'objectif hebdomadaire !",

      // Suivi
      aujourdhui: "Aujourd'hui",
      partenaireCertifie: "Partenaire Certifié",
      appelDirect: "Lancer l'appel direct",
      contactBrigadier: "Contacter un brigadier à Bukavu :",
      ecoCollectBio: "EcoCollect Bukavu assure la collecte porte-à-porte, le tri des déchets ménagers et la sensibilisation communautaire pour une ville plus propre et durable.",
      collPlastique: "Collecte Plastique",
      compostage: "Compostage",
      programmeCollecte: "Programme de Collecte",
      passageConfirmeTitle: "Passage Confirmé",
      passageConfirmeDesc: "L'entreprise a ramassé mes déchets",
      signalerNonPassageTitle: "Signaler un Non-Passage",
      signalerNonPassageDesc: "Le passage prévu n'a pas eu lieu",
      rapportNonPassageHeader: "Rapport de Non-Passage",
      motifLabel: "Motif principal",
      reasons: [
        "Le camion d'EcoCollect n'est pas venu",
        "Mes bacs de tri ont été oubliés",
        "Le ramassage a plus de 24h de retard",
        "Rond-point ou avenue non nettoyée"
      ],
      reasonsValue: [
        "Camion non venu",
        "Poubelle oubliée",
        "Retard intolérable",
        "Secteur non couvert"
      ],
      avenueRemarquesLabel: "Avenue ou remarques additionnelles",
      remarquesPlaceholder: "Ex: Bag n'a pas été pris devant maison n.4",
      envoyerKutokupita: "Envoyer le rapport de non-passage",
      semaineDate: "SEMAINE DU 14 OCTOBRE",
      lundi: "Lundi",
      mercredi: "Mercredi",
      samedi: "Samedi",
      salongoComm: "Salongo Communautaire",
      collecteHebdo: "Collecte Hebdomadaire",
      impactBukavuTitle: "Impact de Bukavu",
      tonnesRecyclees: "12.5 tonnes recyclées ce mois",

      // Messages
      messagerieCitoyenne: "Messagerie Citoyenne",
      discuterDesc: "Discutez en direct avec l'administration communale et collecteurs.",
      ecrivezMsg: "Posez une question (Ex: 'Salongo', 'Poubelle')",
      saisitReponse: "EcoCollect saisit sa réponse...",
      suggestionSalongo: "🧹 Infos Salongo",
      suggestionPlainte: "🚛 Plainte de ramassage",
      suggestionMerci: "❤️ Dire merci !",
      vous: "Vous",

      // Profil
      modifProfil: "MODIFIER MON PROFIL CITOYEN",
      nomResponsable: "Nom du Responsable ou Établissement",
      typeResident: "Type de Résident / Espace",
      menage: "🏡 Ménage",
      commerce: "🏪 Commerce",
      entreprise: "🏢 Entreprise / Org",
      telephone: "Numéro de Téléphone",
      editCommuneLabel: "Commune de Résidence",
      editQuartierLabel: "Quartier",
      avenueRueLabel: "Avenue / Rue",
      numMaisonLabel: "N° Maison",
      represLabel: "Point de Repère (Indicateur d’adresse)",
      represPlaceholder: "Ex: En face de l'école ou de la pâtisserie...",
      saveModif: "Sauvegarder les modifications",
      identifiantUniqueAccount: "Identifiant unique du compte",
      copierCode: "Copier le code",
      compte: "COMPTE",
      adresseCompleteLabel: "Adresse complète de collecte",
      villeBukavuRdc: "Ville de Bukavu, RDC",
      repereLabelText: "Point de Repère : ",
      nonSpecifie: "Non spécifié",
      citoyenRecommande: "CITOYEN RECOMMANDÉ",
      verifie: "VÉRIFIÉ ✔️",
      monHistoriqueSubtab: "Mon Historique",
      mesInformationsSubtab: "Mes Informations",
      deconnecterProfil: "Déconnecter mon profil"
    },
    sw: {
      langLabel: "SW",
      langToggle: "Français",
      noAlerte: "🔔 Hakuna taarifa ngeni kwa sasa.",
      alertUrgentReq: "⚡ Ombi la haraka limetunwa! EcoCollect wamearifiwa kufika haraka.",
      photoSuppr: "📷 Picha imeondolewa",
      photoSuccessRes: "📷 Picha ya ndoo zilizofurika imewekwa vizuri!",
      photoSuccessPub: "📷 Picha ya takataka barabarani imewekwa vizuri!",
      gpsCaptureMessage: "📍 Kuratibu za GPS zimepatikana: -2.5026, 28.8662 (Ibanda, Bukavu)",
      writeDesc: "⚠️ Tafadhali andika maelezo mafupi ya mahali au anwani.",
      pubReportSuccess: "🚀 Ripoti ya uchafu imetunwa kikamilifu kwa wazoaji wa Bukavu!",
      passageSuccess: "✅ Asante kwa uandishi wako! Uzoaji wa EcoCollect umesajiliwa.",
      nonPassageSent: "🚨 Taarifa ya kutopita kwa gari imetunwa kwa wasimamizi wa wilaya.",
      profileSaved: "💾 ID ya kipekee, aina & anwani vimeboreshwa vyema!",
      copied: "📋 Nambari Imenakiliwa :",
      systemNoticeQuartier: "Uchunguzi wa kutopita kwa gari umeanza kwa ajili ya",
      chatResponseSalongo: "Bila shaka! Salongo ya jumamosi hii itaanza saa moja na nusu (7h30) asubuhi mbele ya ofisi ya mtaa. Mifuko na vifaa vitatolewa kwa watu wote.",
      chatResponseMerci: "Shukurani sana! Ni kwa mchango wenu raia wema ndio tutaweka Bukavu safi daima. 💪🌱",
      chatResponsePoubelle: "Tafadhali tuma ombi la 'Uzoaji wa dharura' kwenye sehemu ya Ripoti!",
      chatResponseDefault: "Tumepokea ujumbe wako vizuri. Vikundi vyetu vya EcoCollect vinafanya juhudi kubwa.",
      chatResponseSupervision: "Uchunguzi unaendelea sasa hivi na shirika letu EcoCollect Bukavu.",

      // Home
      bjour: "Habari",
      pretAgir: "Uko tayari kuchukua hatua kwa ajili ya mtaa wako?",
      bienvenue: "Karibu kwenye EcoTri",
      bienvenueDesc: "Pamoja tunafanya Bukavu kuwa mji safi zaidi. Ripoti madampo ya kiholela na ufuatilie uzoaji wa takataka kwa kubofya mara moja.",
      cardSignalerTitle: "Ripoti Takataka",
      cardSignalerDesc: "Tafuta na uripoti dampo la kiholela kwa sekunde chache.",
      cardSuiviTitle: "Kufuatilia Kampuni Yangu",
      cardSuiviDesc: "Dhibiti uzoaji wako wa sasa na uangalie mchango wako.",
      objComm: "Lengo la Jamii",
      progMens: "Maendeleo ya mwezi",
      ensembleCollect: "Pamoja tumezoa tani 1.2 za takataka",

      // Signaler
      signalerProb: "Ripoti Tatizo la Uchafu",
      signalerProbDesc: "Tusaidie kuweka mji wa Bukavu ukiwa safi na salama kwa afya.",
      maResidence: "NYUMBANI KWANGU",
      poubellesPleines: "Ndoo za takataka zimejaa",
      immeubleDeborde: "Kipipa cha takataka cha ghorofa kimefurika.",
      urgent: "Haraka sana",
      addPhoto: "Weka picha hapa",
      retirerPhoto: "Ondoa Picha",
      ramassageUrgenceBtn: "Omba uzoaji wa haraka sana",
      ramassageUrgenceProgress: "Ombi linashughulikiwa sasa hivi",
      espacePublic: "MAHALI PA UMMA",
      signalerDechetsRoute: "Ripoti takataka barabarani",
      focusCaniveau: "Kipaumbele: mitaro ya maji Bukavu",
      captureGps: "Chukua GPS ya mahali",
      gpsCalcul: "Kupiga hesabu ya GPS...",
      gpsAssoc: "📍 GPS Imehifadhiwa",
      detailsAdresseLabel: "Maelezo & Anwani kamili",
      detailsPlaceholder: "Eleza kwa usahihi kizuizi au mahali penyewe...",
      impactCivique: "📍 Mchango wa moja kwa moja kwa jamii",
      envoyerRapport: "Tuma ripoti sasa",
      envoiEnCours: "Ripoti inatunwa...",
      objectifQuartier: "Lengo la mtaa",
      cinqSignalementsLengo: "Zimesalia ripoti 5 tu ili kufikia lengo la juma hili!",

      // Suivi
      aujourdhui: "Leo hii",
      partenaireCertifie: "Mwenzi Aliyeidhinishwa",
      appelDirect: "Piga simu moja kwa moja",
      contactBrigadier: "Wasiliana na brigedia huko Bukavu:",
      ecoCollectBio: "EcoCollect Bukavu inafanya uzoaji wa nyumba kwa nyumba, kuchambua takataka za nyumbani na kutoa mafunzo kwa jamii ili kuhakikisha mji uwe safi na wa kudumu.",
      collPlastique: "Uzoaji wa Plastiki",
      compostage: "Mbolea ya Samadi",
      programmeCollecte: "Ratiba ya Uzoaji Takataka",
      passageConfirmeTitle: "Uzoaji Umefanyika",
      passageConfirmeDesc: "Kampuni imekuja na kuzoa takataka zangu",
      signalerNonPassageTitle: "Ripoti Gari Kutopita",
      signalerNonPassageDesc: "Gari la takataka halikupita kabisa",
      rapportNonPassageHeader: "Taarifa ya Kutopita kwa Gari",
      motifLabel: "Sababu kubwa",
      reasons: [
        "Gari la EcoCollect halalikuja kabisa",
        "Ndoo zangu za takataka zimesahauliwa barabarani",
        "Uzoaji umechelewa kwa zaidi ya saa 24",
        "Mduara wa barabara au baraka kuu haijasafishwa"
      ],
      reasonsValue: [
        "Camion non venu",
        "Poubelle oubliée",
        "Retard intolérable",
        "Secteur non couvert"
      ],
      avenueRemarquesLabel: "Barabara au maoni mengine ya nyongeza",
      remarquesPlaceholder: "Mfano: Mfuko haukuchukuliwa mbele ya nyumba namba 4",
      envoyerKutokupita: "Tuma malalamiko ya kutopita kwa gari",
      semaineDate: "JUMA LA TAREHE 14 OKTOBA",
      lundi: "Jumatatu",
      mercredi: "Jumatano",
      samedi: "Jumamosi",
      salongoComm: "Salongo ya Jamii",
      collecteHebdo: "Uzoaji wa kila juma",
      impactBukavuTitle: "Matokeo Bukavu",
      tonnesRecyclees: "Tani 12.5 zimefanyiwa marudio mwezi huu",

      // Messages
      messagerieCitoyenne: "Ujumbe wa Raia",
      discuterDesc: "Ongea moja kwa moja na viongozi wa wilaya na wazoaji takataka.",
      ecrivezMsg: "Andika ujumbe wako hapa (Mfano: 'Salongo', 'Ndoo')",
      saisitReponse: "EcoCollect anaandika jibu...",
      suggestionSalongo: "🧹 Habari za Salongo",
      suggestionPlainte: "🚛 Malalamiko ya uzoaji",
      suggestionMerci: "❤️ Kutoa shukrani !",
      vous: "Wewe",

      // Profil
      modifProfil: "HARIRI MAELEZO YANGU YA RAIA",
      nomResponsable: "Jina la Mhusika au Jina la Biashara",
      typeResident: "Aina ya Mkazi au Eneo",
      menage: "🏡 Kaya / Nyumba",
      commerce: "🏪 Biashara / Duka",
      entreprise: "🏢 Kampuni / Shirika",
      telephone: "Nambari ya Simu",
      editCommuneLabel: "Wilaya / Manispaa ya Makazi",
      editQuartierLabel: "Mtaa / Quartier",
      avenueRueLabel: "Barabara kuu / Avenue",
      numMaisonLabel: "Nambari ya Nyumba",
      represLabel: "Alama ya karibu ya mahali (Point de repère)",
      represPlaceholder: "Mfano: Karibu na shule au duka la mikate...",
      saveModif: "Hifadhi mabadiliko ya maelezo",
      identifiantUniqueAccount: "Nambari ya kipekee ya akaunti",
      copierCode: "Copy Code ya akaunti",
      compte: "AKAUNTI",
      adresseCompleteLabel: "Anwani kamili ya uzoaji takataka",
      villeBukavuRdc: "Mji wa Bukavu, Jamhuri ya Kidemokrasia ya Kongo",
      repereLabelText: "Alama ya karibu: ",
      nonSpecifie: "Haijawekwa bado",
      citoyenRecommande: "RAIA MWAMINIFU",
      verifie: "IMETHIBITISHWA ✔️",
      monHistoriqueSubtab: "Kumbukumbu Zangu",
      mesInformationsSubtab: "Maelezo Yangu",
      deconnecterProfil: "Ondoka kwenye akaunti"
    }
  };

  const switchLanguage = (newLang: 'fr' | 'sw') => {
    setLang(newLang);
    try {
      localStorage.setItem('ecoTriLang', newLang);
    } catch (e) {
      console.warn(e);
    }
    triggerToast(newLang === 'sw' ? '🌍 Lugha imebadilishwa kuwa Kiswahili!' : '🌍 Langue changée en Français !');
  };

  // Navigation tabs: 'accueil' | 'signaler' | 'suivi' | 'messages' | 'profil' | 'boutique'
  const [activeTab, setActiveTab] = useState<'accueil' | 'signaler' | 'suivi' | 'messages' | 'profil' | 'boutique'>('accueil');
  const [signalerTarget, setSignalerTarget] = useState<'maison' | 'route' | null>(null);
  
  // Profile nested tab: 'infos' | 'historique'
  const [profileSubTab, setProfileSubTab] = useState<'infos' | 'historique'>('historique');
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [isDischargeConfirmed, setIsDischargeConfirmed] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('ecoTriDechargeConfirmed');
      return saved === 'true';
    } catch {
      return false;
    }
  });

  // Greeting name, fallback to Jean
  const greetingName = profile.responsibleName || 'Jean';

  // Base state of reports
  const [reports, setReports] = useState<any[]>([
    {
      id: 'rep_1',
      title: 'Accumulation de canettes et plastiques',
      type: 'plastique',
      description: 'Gros tas de bouteilles bloquant le caniveau principal de l’avenue.',
      commune: profile.commune || 'Ibanda',
      quartier: profile.quartier || 'Nyalukemba',
      address: 'Avenue Patrice Emery Lumumba',
      location: { lat: -2.5032, lng: 28.8659 },
      status: 'en_cours',
      date: 'Hier à 14:32',
      imageUrl: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: 'rep_2',
      title: 'Dépôt sauvage d’ordures',
      type: 'decharge_sauvage',
      description: 'Déchets non triés déposés sur la chaussée publique.',
      commune: profile.commune || 'Ibanda',
      quartier: 'Panzi',
      address: 'Près du rond-point Major Vangu',
      location: { lat: -2.5185, lng: 28.8612 },
      status: 'resolu',
      date: '14 Juin 2026',
    },
  ]);

  // Messages Center state
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: 'msg_1',
      sender: 'support',
      senderName: 'Centrale EcoTri',
      text: `Bonjour ${greetingName}, nous avons bien reçu votre signalement d'ordures de l'Avenue Lumumba. Une équipe d'EcoCollect passera cet après-midi !`,
      time: '10:14',
    },
    {
      id: 'msg_2',
      sender: 'system',
      senderName: 'Alerte Info',
      text: '🚧 Opération Salongo Communautaire : Grand nettoyage d’assainissement collectif prévu ce samedi matin à Bukavu.',
      time: 'Hier',
    }
  ]);
  const [typedMessage, setTypedMessage] = useState('');
  const [isTypingReply, setIsTypingReply] = useState(false);

  // History Log for user actions (reports, passage confirmations, complaints)
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([
    {
      id: 'hist_1',
      type: 'report',
      title: 'Signalement Debris Caniveau',
      details: 'Signalement d’une accumulation de sachets Avenue Lumumba',
      date: 'Hier, 14:32',
      status: 'en_attente',
    },
    {
      id: 'hist_2',
      type: 'passage_ok',
      title: 'Passage Confirmé',
      details: 'Vous avez confirmé le passage d’EcoCollect',
      date: '12 Juin 2026, 09:15',
      status: 'resolu',
    },
    {
      id: 'hist_3',
      type: 'report',
      title: 'Signalement Dépôt Vangu',
      details: 'Dépôt d’ordures ménagères résolu avec succès',
      date: '14 Juin 2026',
      status: 'resolu',
    }
  ]);

  // Developer Mode / Full-stack Backend States
  const [isDevDrawerOpen, setIsDevDrawerOpen] = useState(false);
  const [devLogs, setDevLogs] = useState<any[]>([]);
  const [redisStats, setRedisStats] = useState<any>({
    activeCacheKeys: 0,
    activeQueuedJobs: 0,
    totalHits: 0,
    totalMisses: 0,
    connectionStatus: 'LOADING'
  });
  const [backendMeta, setBackendMeta] = useState<any>({
    reportsCount: 0,
    registeredAuthCount: 147,
    oneSignalStatus: 'STANDBY_EMULATOR',
    supabaseStatus: 'STANDBY_CORE_MOCK'
  });
  const [supabaseCreds, setSupabaseCreds] = useState({
    url: ((import.meta as any).env?.VITE_SUPABASE_URL as string) || ((import.meta as any).env?.NEXT_PUBLIC_SUPABASE_URL as string) || 'https://dyuentaixnymeygfuxwm.supabase.co',
    key: ((import.meta as any).env?.VITE_SUPABASE_ANON_KEY as string) || ((import.meta as any).env?.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY as string) || 'sb_publishable_CPn49QT9fMJvBiCKjKwAJg_FU_GI03L'
  });
  const [oneSignalCreds, setOneSignalCreds] = useState({
    appId: '8f7a93c7-452a-4632-9a29-e882b52d9a3b',
    restKey: 'N2Q1OTgxMGUtYTZjYS00YTNiLWJiYzUtMTkyNzg0YmEyNGM1'
  });
  const [activeConsoleTab, setActiveConsoleTab] = useState<'rest_redis' | 'supabase_db' | 'onesignal' | 'dashboard' | 'flutter' | 'google_sheets' | 'firebase_observatory'>('rest_redis');
  const [isSendingFirebaseTest, setIsSendingFirebaseTest] = useState(false);
  const [firebaseLastTicketId, setFirebaseLastTicketId] = useState<string | null>(null);
  const [firebaseTestStatus, setFirebaseTestStatus] = useState<string | null>(null);

  // Google Sheets integration state
  const [isGoogleConnected, setIsGoogleConnected] = useState(localStorage.getItem('ecoTriGoogleConnected') === 'true');
  const [googleEmail, setGoogleEmail] = useState(localStorage.getItem('ecoTriGoogleEmail') || '');
  const [spreadsheetId, setSpreadsheetId] = useState(localStorage.getItem('ecoTriSpreadsheetId') || '');
  const [isSyncingSheets, setIsSyncingSheets] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string>('');
  const [syncStats, setSyncStats] = useState<{ reports: number; users: number } | null>(null);

  // Boutique Eco states
  const [playingVideo, setPlayingVideo] = useState<'briquettes' | 'paves' | 'carbokina' | null>(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const [boutiqueSearch, setBoutiqueSearch] = useState('');
  const [activeBoutiqueCategory, setActiveBoutiqueCategory] = useState<'all' | 'energie' | 'construction' | 'recyclage'>('all');
  const [boutiqueCart, setBoutiqueCart] = useState<{[key: string]: number}>({});
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedSupplierForContact, setSelectedSupplierForContact] = useState<any | null>(null);
  const [selectedProductForOrder, setSelectedProductForOrder] = useState<any | null>(null);
  const [activeProductImageTab, setActiveProductImageTab] = useState<Record<string, 'product' | 'factory'>>({});

  // Simulated ticking timeline of the ecological product video
  useEffect(() => {
    let timer: any;
    if (playingVideo) {
      setVideoProgress(0);
      timer = setInterval(() => {
        setVideoProgress((prev) => {
          if (prev >= 100) {
            setPlayingVideo(null);
            return 0;
          }
          return prev + 1; // tick up
        });
      }, 1000);
    } else {
      setVideoProgress(0);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [playingVideo]);

  // Initialize and listen for Google Authentication state
  useEffect(() => {
    const unsubscribe = initGoogleAuth(
      (user, token) => {
        setIsGoogleConnected(true);
        setGoogleEmail(user.email || '');
        localStorage.setItem('ecoTriGoogleConnected', 'true');
        localStorage.setItem('ecoTriGoogleEmail', user.email || '');
      },
      () => {
        // Token session expired or not active
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      setSyncStatus('Connexion à votre compte Google...');
      const result = await signInWithGoogle();
      if (result) {
        setIsGoogleConnected(true);
        setGoogleEmail(result.user.email || '');
        setSyncStatus('Connecté avec succès !');
        triggerToast('Connecté à Google !');
      }
    } catch (err: any) {
      console.error('Failed to login with Google:', err);
      setSyncStatus(`Échec de connexion: ${err.message || err}`);
      triggerToast('Échec de la connexion');
    }
  };

  const handleGoogleSignOut = async () => {
    try {
      await logOutGoogle();
      setIsGoogleConnected(false);
      setGoogleEmail('');
      setSpreadsheetId('');
      localStorage.removeItem('ecoTriSpreadsheetId');
      setSyncStatus('Déconnecté.');
      triggerToast('Déconnecté de Google');
    } catch (err) {
      console.error('Failed to logout of Google:', err);
    }
  };

  const handleCreateSheet = async () => {
    const token = getGoogleAccessToken();
    if (!token) {
      triggerToast('Veuillez d\'abord vous connecter à Google');
      return;
    }
    try {
      setIsSyncingSheets(true);
      setSyncStatus('Création de "EcoTri Bukavu - Base de Données" dans votre Google Drive...');
      const newSheetId = await createEcoTriSpreadsheet(token);
      setSpreadsheetId(newSheetId);
      setSyncStatus('Fichier Google Sheet créé avec succès dans votre Google Drive !');
      triggerToast('Google Sheet créé !');
    } catch (err: any) {
      console.error('Failed to create sheet:', err);
      setSyncStatus(`Erreur de création: ${err.message || err}`);
      triggerToast('Erreur lors de la création');
    } finally {
      setIsSyncingSheets(false);
    }
  };

  const handleSyncSheetsNow = async () => {
    const token = getGoogleAccessToken();
    if (!token) {
      triggerToast('Veuillez vous reconnecter à Google pour renouveler votre session.');
      handleGoogleSignIn();
      return;
    }
    if (!spreadsheetId) {
      triggerToast('Veuillez d\'abord créer ou lier un Google Sheet');
      return;
    }

    try {
      setIsSyncingSheets(true);
      setSyncStatus('Récupération et synchronisation des données...');

      // 1. Fetch reports list from backend
      const repRes = await fetch('/api/reports');
      if (!repRes.ok) throw new Error('Impossible de charger les signalements');
      const repData = await repRes.json();
      const rawReports = repData.reports || [];

      // Map reports
      const mappedReports = rawReports.map((r: any) => ({
        id: r.id,
        type: r.type,
        description: r.description,
        lat: r.lat,
        lng: r.lng,
        status: r.status,
        created_at: r.created_at,
        impact_score: r.impact_score,
        assigned_collector: r.assigned_collector
      }));

      // 2. Fetch users list from backend
      const userRes = await fetch('/api/developer/users');
      if (!userRes.ok) throw new Error('Impossible de charger les utilisateurs');
      const userData = await userRes.json();
      const rawUsers = userData.users || [];

      // Map users
      const mappedUsers = rawUsers.map((u: any) => ({
        uid: u.uid,
        name: u.name,
        email: u.email,
        phone: u.phone,
        role: u.role,
        commune: u.commune,
        quartier: u.quartier,
        address_detail: u.address_detail,
        created_at: u.created_at
      }));

      // 3. Bulk Sync to Google Sheet
      const res = await bulkSyncToGoogleSheet(spreadsheetId, token, mappedReports, mappedUsers);
      
      setSyncStats({
        reports: res.reportsSynced,
        users: res.usersSynced
      });
      setSyncStatus(`Synchronisation terminée ! ${res.reportsSynced} signalements et ${res.usersSynced} utilisateurs sauvegardés.`);
      triggerToast('Données synchronisées !');
    } catch (err: any) {
      console.error('Error during Google Sheets synchronization:', err);
      setSyncStatus(`Échec de la synchronisation: ${err.message || err}`);
      triggerToast('Erreur de synchronisation');
    } finally {
      setIsSyncingSheets(false);
    }
  };

  const handleSendFirebaseTestTicket = async () => {
    setIsSendingFirebaseTest(true);
    setFirebaseTestStatus("Envoi du ticket test vers dispatch_tickets...");
    try {
      const res = await sendDispatchTicketToFirebase({
        title: "Test de Connexion Observatoire",
        type: "Test Système",
        category: "espace_public",
        description: "Ticket de diagnostic envoyé depuis la console EcoTri Bukavu pour valider l'intégration Observatoire de Surveillance.",
        commune: editCommune || "Ibanda",
        quartier: editQuartier || "Nyalukemba",
        address: "Bureau de Supervision EcoTri Bukavu",
        reporterName: editName || "Superviseur EcoTri",
        reporterPhone: editPhone || "+243985619517",
        householdId: profile.householdId || "ET-BK-2024-TEST",
        role: editRole || "menage",
        status: "NOUVEAU",
        priority: "HAUTE",
        source: "EcoTri Bukavu App (Console Test)"
      });
      if (res.success) {
        setFirebaseLastTicketId(res.id);
        setFirebaseTestStatus(`✅ Succès ! Document créé dans dispatch_tickets avec l'ID: ${res.id}`);
        triggerToast(`Firebase: Ticket #${res.id.substring(0, 6)} transmis à l'Observatoire !`);
      } else {
        setFirebaseTestStatus(`❌ Échec: ${res.error || "Erreur de transmission"}`);
      }
    } catch (err: any) {
      setFirebaseTestStatus(`❌ Erreur: ${err.message || err}`);
    } finally {
      setIsSendingFirebaseTest(false);
    }
  };

  const [isPushSubscribed, setIsPushSubscribed] = useState(false);
  const [pushStatusMessage, setPushStatusMessage] = useState('Non configuré');

  // OneSignal Status Checker
  useEffect(() => {
    const checkPushSubscription = async () => {
      try {
        const OneSignal = (window as any).OneSignal;
        if (OneSignal && typeof OneSignal.isPushNotificationsEnabled === 'function') {
          const isSubbed = await OneSignal.isPushNotificationsEnabled();
          setIsPushSubscribed(isSubbed);
          setPushStatusMessage(isSubbed ? 'Activé ✔️' : 'Désactivé 🔔');
        } else {
          setPushStatusMessage('Prêt 🔔');
        }
      } catch (err) {
        setPushStatusMessage('Standby');
      }
    };
    
    const interval = setInterval(checkPushSubscription, 4000);
    checkPushSubscription();
    return () => clearInterval(interval);
  }, []);

  const handleTogglePushSubscription = async () => {
    try {
      const OneSignal = (window as any).OneSignal;
      if (!OneSignal) {
        triggerToast(lang === 'fr' ? "Le service OneSignal est en cours d'initialisation..." : "Huduma ya OneSignal inaanza...");
        return;
      }
      
      // OneSignal v16 API support
      if (OneSignal.Notifications && OneSignal.User) {
        const permission = OneSignal.Notifications.permission;
        if (!permission || permission === 'default') {
          triggerToast(lang === 'fr' ? "Demande d'autorisation de notifications..." : "Inaomba ruhusa ya arifa...");
          await OneSignal.Notifications.requestPermission();
        }
        
        const isOptedIn = OneSignal.User.PushSubscription?.optedIn;
        if (isOptedIn) {
          await OneSignal.User.PushSubscription.optOut();
          setIsPushSubscribed(false);
          setPushStatusMessage('Désactivé 🔔');
          triggerToast(lang === 'fr' ? "Notifications push désactivées." : "Arifa za push zimezimwa.");
        } else {
          await OneSignal.User.PushSubscription.optIn();
          setIsPushSubscribed(true);
          setPushStatusMessage('Activé ✔️');
          triggerToast(lang === 'fr' ? "Félicitations ! Alertes en direct activées ! 🎉" : "Hongera! Arifa za moja kwa moja zimewashwa! 🎉");
        }
      } else {
        // Legacy fallback
        const isCurrentlySubbed = await OneSignal.isPushNotificationsEnabled();
        if (isCurrentlySubbed) {
          await OneSignal.setSubscription(false);
          setIsPushSubscribed(false);
          setPushStatusMessage('Désactivé 🔔');
          triggerToast(lang === 'fr' ? "Notifications push désactivées." : "Arifa za push zimezimwa.");
        } else {
          triggerToast(lang === 'fr' ? "Demande d'autorisation de notifications..." : "Inaomba ruhusa ya arifa...");
          await OneSignal.showSlidedownPrompt();
          setTimeout(async () => {
            const subbed = await OneSignal.isPushNotificationsEnabled();
            setIsPushSubscribed(subbed);
            if (subbed) {
              setPushStatusMessage('Activé ✔️');
              triggerToast(lang === 'fr' ? "Alertes en direct activées avec succès ! 🎉" : "Arifa za moja kwa moja zimewashwa! 🎉");
            }
          }, 3000);
        }
      }
    } catch (err: any) {
      console.error(err);
      triggerToast("OneSignal error: " + (err.message || err));
    }
  };

  const handleTriggerTestPush = async () => {
    try {
      const title = lang === 'fr' ? "♻️ Collecte Réussie - EcoTri" : "♻️ Uzoaji Umekamilika - EcoTri";
      const message = lang === 'fr' 
        ? "Votre signalement d'ordures à Bukavu a été collecté avec succès par l'équipe de salubrité !" 
        : "Takataka ulizoripoti Bukavu zimezolewa kwa mafanikio makubwa na timu ya usafi !";

      triggerToast(lang === 'fr' ? "Envoi du signal de test via le serveur..." : "Inatuma jaribio la arifa...");
      
      const res = await fetch('/api/onesignal/test-push', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, message })
      });

      const data = await res.json();
      if (data.success) {
        triggerToast(lang === 'fr' ? "Alerte de test envoyée ! Attendez l'affichage sur votre écran." : "Jaribio limetumwa! Subiri lione kwenye kioo chako.");
      } else {
        triggerToast(lang === 'fr' ? "Erreur de transmission: " + data.error : "Makosa ya utumaji: " + data.error);
      }
    } catch (err: any) {
      triggerToast(lang === 'fr' ? "Impossible de contacter l'API push" : "Imefeli kuwasiliana na arifa push");
    }
  };

  // Load and poll real backend API info
  useEffect(() => {
    let active = true;

    const fetchBackendState = async () => {
      try {
        const repRes = await fetch('/api/reports');
        if (!repRes.ok) return;
        const repData = await repRes.json();
        
        if (active && repData.reports) {
          // Map backend reports cleanly to client visual statuses
          const formattedReports = repData.reports.map((bRep: any) => {
            let mappedStatus: 'signale' | 'en_cours' | 'resolu' = 'signale';
            if (bRep.status === 'PROCESSING') mappedStatus = 'en_cours';
            if (bRep.status === 'COMPLETED') mappedStatus = 'resolu';
            
            return {
              id: bRep.id,
              title: bRep.type,
              type: 'decharge_sauvage',
              description: bRep.description,
              commune: bRep.commune || profile.commune || 'Ibanda',
              quartier: bRep.quartier || 'Nyalukemba',
              address: 'Signalement GPS Réseau',
              location: { lat: bRep.lat, lng: bRep.lng },
              status: mappedStatus,
              date: new Date(bRep.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              imageUrl: bRep.photo || undefined,
              collector: bRep.assigned_collector
            };
          });

          setReports(formattedReports);
        }

        const logRes = await fetch('/api/developer/logs');
        if (!logRes.ok) return;
        const logData = await logRes.json();

        if (active) {
          setDevLogs(logData.logs || []);
          setRedisStats(logData.redisStats || {});
          setBackendMeta({
            reportsCount: logData.reportsCount || 0,
            registeredAuthCount: logData.registeredAuthCount || 147,
            oneSignalStatus: logData.oneSignalStatus || 'STANDBY_EMULATOR',
            supabaseStatus: logData.supabaseStatus || 'STANDBY_CORE_MOCK'
          });
        }
      } catch (err) {
        console.warn('Backend API standby polling.', err);
      }
    };

    fetchBackendState();
    const interval = setInterval(fetchBackendState, 2500);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [profile.commune]);

  // Form states for "Signaler" (Image 2 design)
  // 1. Residence:
  const [residencePhoto, setResidencePhoto] = useState<string | null>(null);
  const [isUrgentRamassageActive, setIsUrgentRamassageActive] = useState(false);
  
  // 2. Public Espace:
  const [publicDesc, setPublicDesc] = useState('');
  const [publicPhoto, setPublicPhoto] = useState<string | null>(null);

  // Real-time camera states and methods
  const [activeCameraTarget, setActiveCameraTarget] = useState<'residence' | 'public' | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraLoading, setCameraLoading] = useState(false);

  const startCamera = async (target: 'residence' | 'public') => {
    setActiveCameraTarget(target);
    setCameraError(null);
    setCameraLoading(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } }
      });
      setCameraStream(stream);
    } catch (err: any) {
      console.warn("Could not access environment-facing camera, trying generic stream...", err);
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true
        });
        setCameraStream(stream);
      } catch (fallbackErr: any) {
        console.error("Camera access failed:", fallbackErr);
        setCameraError(lang === 'fr' 
          ? "Impossible d'accéder à la caméra. Autorisez l'accès ou importez une photo depuis votre galerie."
          : "Hatuwezi kufikia kamera. Ruhusu ufikiaji au pakia picha kutoka kwenye kifaa chako."
        );
      }
    } finally {
      setCameraLoading(false);
    }
  };

  const captureSnapshot = () => {
    const videoElement = document.getElementById('camera-viewfinder') as HTMLVideoElement;
    if (!videoElement) return;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = videoElement.videoWidth || 640;
      canvas.height = videoElement.videoHeight || 480;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoElement, 0, 0, canvas.width, canvas.height);
        const dataUri = canvas.toDataURL('image/jpeg', 0.85);
        
        if (activeCameraTarget === 'residence') {
          setResidencePhoto(dataUri);
          triggerToast(translations[lang].photoSuccessRes);
        } else if (activeCameraTarget === 'public') {
          setPublicPhoto(dataUri);
          triggerToast(translations[lang].photoSuccessPub);
        }
      }
      closeCamera();
    } catch (e) {
      console.error("Error capturing photo:", e);
    }
  };

  const closeCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
    }
    setCameraStream(null);
    setActiveCameraTarget(null);
    setCameraError(null);
  };

  const handleFileFallbackChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        if (activeCameraTarget === 'residence') {
          setResidencePhoto(base64);
          triggerToast(translations[lang].photoSuccessRes);
        } else {
          setPublicPhoto(base64);
          triggerToast(translations[lang].photoSuccessPub);
        }
        closeCamera();
      };
      reader.readAsDataURL(file);
    }
  };

  // Clean up stream on unmount
  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(t => t.stop());
      }
    };
  }, [cameraStream]);

  // Reset signalerTarget when navigating away from the signaler tab
  useEffect(() => {
    if (activeTab !== 'signaler') {
      setSignalerTarget(null);
    }
  }, [activeTab]);
  const [gpsCoordinates, setGpsCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [isGpsLoading, setIsGpsLoading] = useState(false);

  // Suivi Section States (Image 3 design)
  const [showNonPassageCabinet, setShowNonPassageCabinet] = useState(false);
  const [nonPassageReason, setNonPassageReason] = useState('Camion non venu');
  const [nonPassageComment, setNonPassageComment] = useState('');
  const [hasPassageConfirmed, setHasPassageConfirmed] = useState<boolean | null>(null);

  // Common UI State
  const [notificationsCount, setNotificationsCount] = useState(3);
  const [toastMessage, setToastMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Phone modal simulation
  const [showTelephoneScreener, setShowTelephoneScreener] = useState(false);

  // Edit profile settings
  const [editName, setEditName] = useState(greetingName);
  const [editPhone, setEditPhone] = useState(profile.phone || '+243 994 123 456');
  const [editCommune, setEditCommune] = useState(profile.commune || 'Ibanda');
  const [editQuartier, setEditQuartier] = useState(profile.quartier || 'Nyalukemba');

  // New states requested by user for Account ID generation, full address, and Type selection
  const [editRole, setEditRole] = useState<'menage' | 'organisation' | 'commerce'>(profile.role || 'menage');
  const [editCompanyName, setEditCompanyName] = useState(profile.companyName || profile.commerceName || (profile.role === 'commerce' ? 'Maison Bukavu' : 'Eco-Assainissement'));
  
  const [editAvenue, setEditAvenue] = useState(() => {
    if (profile.addressDetail) {
      const parts = profile.addressDetail.split(', n°');
      return parts[0] || 'Avenue Patrice Emery Lumumba';
    }
    return 'Avenue Patrice Emery Lumumba';
  });

  const [editHouseNumber, setEditHouseNumber] = useState(() => {
    if (profile.addressDetail) {
      const parts = profile.addressDetail.split(', n°');
      return parts[1] || '12';
    }
    return '12';
  });

  const [editLandmark, setEditLandmark] = useState(profile.addressLandmark || 'En face du bureau de quartier');

  // Dynamic Account ID Generator representing ET-COMMUNE-QUARTIER-AVENUE-HOUSENUMBER
  const calculatedAccountId = (() => {
    const com = (editCommune || '').trim().slice(0, 3).toUpperCase().padEnd(3, 'X');
    const qua = (editQuartier || '').trim().slice(0, 3).toUpperCase().padEnd(3, 'X');
    const ave = (editAvenue || '').trim().replace(/^(av\.|avenue)\s+/i, '').slice(0, 3).toUpperCase().padEnd(3, 'X');
    const num = (editHouseNumber || '').trim().replace(/\D/g, '') || '12';
    return `ET-${com}-${qua}-${ave}-${num}`;
  })();

  // Trigger alert toast helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4500);
  };

  // Simulate Photo Uploads
  const handleToggleResidencePhoto = () => {
    if (residencePhoto) {
      setResidencePhoto(null);
      triggerToast(translations[lang].photoSuppr);
    } else {
      startCamera('residence');
    }
  };

  const handleTogglePublicPhoto = () => {
    if (publicPhoto) {
      setPublicPhoto(null);
      triggerToast(translations[lang].photoSuppr);
    } else {
      startCamera('public');
    }
  };

  // Simulate Map GPS capture
  const handleCaptureGPS = () => {
    setIsGpsLoading(true);
    setTimeout(() => {
      setGpsCoordinates({ lat: -2.5026, lng: 28.8662 });
      setIsGpsLoading(false);
      triggerToast(translations[lang].gpsCaptureMessage);
    }, 1200);
  };

  // Submit Emergency Residence Collect Request
  const handleResidenceEmergencyCollectSubmit = () => {
    setIsUrgentRamassageActive(true);
    triggerToast(translations[lang].alertUrgentReq);
    
    // Add to history
    const newItem: HistoryItem = {
      id: `hist_${Date.now()}`,
      type: 'ramassage_urgent',
      title: lang === 'fr' ? 'Ramassage d’Urgence' : 'Uzoaji wa Dharura',
      details: lang === 'fr' ? 'Demande urgente de collecte envoyée.' : 'Ombi la uzoaji wa haraka limetunwa sahihi.',
      date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
      status: 'signale',
    };
    setHistoryItems([newItem, ...historyItems]);

    // Build WhatsApp message for emergency collection
    const entityName = editRole === 'menage' 
      ? (profile.familyName || `Famille ${editName}`) 
      : editCompanyName || editName;
    const addressStr = profile.addressDetail || `${editAvenue}, n° ${editHouseNumber}`;

    // Envoi du document vers Firebase observatoire-de-surveillance (collection dispatch_tickets)
    try {
      sendDispatchTicketToFirebase({
        title: `Demande Urgente de Ramassage - ${entityName}`,
        type: 'Ramassage d’Urgence Domicile',
        category: 'residence_urgence',
        description: `Demande urgente de ramassage de poubelles pleines / débordement soumise par ${entityName}.`,
        photo: residencePhoto || null,
        commune: editCommune,
        quartier: editQuartier,
        address: addressStr,
        landmark: editLandmark || profile.landmark || '',
        reporterName: entityName,
        reporterPhone: editPhone || profile.phone || '',
        householdId: profile.householdId || 'ET-BK-2024-0892',
        role: editRole,
        status: 'NOUVEAU',
        priority: 'URGENT',
        source: 'EcoTri Bukavu App'
      }).then((res) => {
        if (res.success) {
          pushLogToConsole('SUCCESS', `Firebase observatoire-de-surveillance: Document dispatch_tickets créé [ID: ${res.id}]`);
        }
      }).catch((fbErr) => {
        console.warn('Firebase dispatch_tickets error:', fbErr);
      });
    } catch (fbErr) {
      console.warn('Firebase dispatch_tickets error:', fbErr);
    }
    
    const whatsappMsg = `🚨 *URGENT : Demande de Ramassage d'Ordures* 🚨\n\n` +
      `Bonjour EcoTri, je souhaite faire une demande urgente de ramassage de déchets à mon domicile :\n\n` +
      `👤 *Nom / Entité* : ${entityName}\n` +
      `📞 *Téléphone* : ${editPhone || profile.phone}\n` +
      `🏡 *Type* : ${editRole === 'menage' ? 'Ménage' : editRole === 'commerce' ? 'Commerce' : 'Organisation'}\n` +
      `📍 *Adresse* : Commune de ${editCommune}, Quartier ${editQuartier}, Avenue ${addressStr}\n` +
      `🗺️ *Repère* : ${editLandmark || profile.landmark || 'Non spécifié'}\n` +
      `🔑 *ID Unique* : ${profile.householdId || 'ET-BK-2024-0892'}\n\n` +
      `Merci d'envoyer l'équipe de collecte au plus vite !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  };

  // Submit Espace Public Report
  const handleSendPublicReport = async () => {
    if (!publicDesc.trim()) {
      triggerToast(translations[lang].writeDesc);
      return;
    }
    setIsSubmitting(true);
    
    const payload = {
      type: lang === 'fr' ? 'Obstruction route / Caniveaux' : 'Takataka za barabani / Mitaro',
      description: publicDesc,
      photo: publicPhoto || null,
      lat: gpsCoordinates?.lat || -2.5026,
      lng: gpsCoordinates?.lng || 28.8662,
      impactScore: Math.floor(Math.random() * 20) + 10
    };

    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error('API server down or unavailable');
      }
      
      const data = await response.json();
      pushLogToConsole('SUCCESS', `REST API: Report registering complete. Dispatched to emulated Redis queue!`);

      // Try automatic Google Sheets backup in real-time
      const token = getGoogleAccessToken();
      if (isGoogleConnected && spreadsheetId && token && data.report) {
        const r = data.report;
        await appendReportToGoogleSheet(spreadsheetId, token, {
          id: r.id || `rep_${Date.now()}`,
          type: r.type || payload.type,
          description: r.description || payload.description,
          lat: r.lat || payload.lat,
          lng: r.lng || payload.lng,
          status: r.status || 'PENDING',
          created_at: r.created_at || new Date().toISOString(),
          impact_score: r.impact_score || payload.impactScore,
          assigned_collector: r.assigned_collector || null
        });
        pushLogToConsole('SUCCESS', `Real-time backup: Report appended to Google Sheet.`);
      }
    } catch (apiErr) {
      console.warn('Backend offline fallback. Saving locally.', apiErr);
      const newReportId = `rep_${Date.now()}`;
      const newReport = {
        id: newReportId,
        title: payload.type,
        type: 'decharge_sauvage' as WasteType,
        description: publicDesc,
        commune: editCommune,
        quartier: editQuartier,
        address: 'Signalement Public GPS',
        location: { lat: payload.lat, lng: payload.lng },
        status: 'signale' as const,
        date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
        imageUrl: publicPhoto || undefined
      };
      setReports([newReport, ...reports]);
    }

    // Add to action timeline history
    const logItem: HistoryItem = {
      id: `h_rep_${Date.now()}`,
      type: 'report',
      title: lang === 'fr' ? 'Signalement Public Envoyé' : 'Ripoti ya Umma Imetumwa',
      details: publicDesc.length > 50 ? `${publicDesc.substring(0, 55)}...` : publicDesc,
      date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
      status: 'signale',
    };
    setHistoryItems([logItem, ...historyItems]);

    // Set toaster and reset form
    triggerToast(translations[lang].pubReportSuccess);
    const originalPublicDesc = publicDesc;
    const currentGps = gpsCoordinates;
    const currentPhoto = publicPhoto;
    setPublicDesc('');
    setPublicPhoto(null);
    setGpsCoordinates(null);
    setIsSubmitting(false);

    // Build WhatsApp message for public report
    const reporterName = editRole === 'menage' 
      ? (profile.familyName || `Famille ${editName}`) 
      : editCompanyName || editName;
    const gpsLink = currentGps ? `https://www.google.com/maps?q=${currentGps.lat},${currentGps.lng}` : `https://www.google.com/maps?q=-2.5026,28.8662`;

    // Envoi direct du document vers Firebase observatoire-de-surveillance (collection dispatch_tickets)
    try {
      sendDispatchTicketToFirebase({
        title: `Signalement Voie Publique - ${payload.type}`,
        type: payload.type,
        category: 'espace_public',
        description: originalPublicDesc,
        photo: currentPhoto || null,
        lat: payload.lat,
        lng: payload.lng,
        commune: editCommune,
        quartier: editQuartier,
        address: `Coordonnées GPS: ${payload.lat.toFixed(5)}, ${payload.lng.toFixed(5)}`,
        landmark: editLandmark || profile.landmark || '',
        reporterName: reporterName,
        reporterPhone: editPhone || profile.phone || '',
        householdId: profile.householdId || 'ET-BK-2024-0892',
        role: editRole,
        status: 'NOUVEAU',
        priority: 'HAUTE',
        source: 'EcoTri Bukavu App'
      }).then((res) => {
        if (res.success) {
          pushLogToConsole('SUCCESS', `Firebase observatoire-de-surveillance: Signalement public créé dans dispatch_tickets [ID: ${res.id}]`);
        }
      }).catch((fbErr) => {
        console.warn('Firebase dispatch_tickets error:', fbErr);
      });
    } catch (fbErr) {
      console.warn('Firebase dispatch_tickets error:', fbErr);
    }
    
    const whatsappMsg = `📢 *SIGNALEMENT : Déchets dans l'Espace Public* 📢\n\n` +
      `Bonjour EcoTri, je souhaite signaler un dépôt d'ordures sauvage ou caniveau bouché sur la voie publique :\n\n` +
      `👤 *Signalé par* : ${reporterName}\n` +
      `📞 *Téléphone* : ${editPhone || profile.phone}\n` +
      `📝 *Description* : ${originalPublicDesc}\n` +
      `📍 *Coordonnées GPS* : ${payload.lat}, ${payload.lng}\n` +
      `🗺️ *Lien de localisation* : ${gpsLink}\n\n` +
      `Merci d'intervenir pour l'assainissement de notre quartier !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  };

  // Quick helper to safely push local console notification
  const pushLogToConsole = (type: string, message: string) => {
    console.log(`[${type}] ${message}`);
  };

  // Passage Confirmation and Non-Passage Reporting
  const handleConfirmPassageSuccess = () => {
    setHasPassageConfirmed(true);
    triggerToast(translations[lang].passageSuccess);
    
    // Add to history
    const statusItem: HistoryItem = {
      id: `hist_conf_${Date.now()}`,
      type: 'passage_ok',
      title: lang === 'fr' ? 'Passage Confirmé' : 'Uzoaji Umefanyika',
      details: lang === 'fr' ? 'Vous avez attesté le passage des éboueurs d’EcoCollect Bukavu.' : 'Umethibitisha kuokotwa kwa takataka na EcoCollect.',
      date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
      status: 'resolu',
    };
    setHistoryItems([statusItem, ...historyItems]);
  };

  const handleOpenNonPassagePanel = () => {
    setShowNonPassageCabinet(true);
  };

  const handleSubmitNonPassageReport = (e: React.FormEvent) => {
    e.preventDefault();
    setShowNonPassageCabinet(false);
    setHasPassageConfirmed(false);
    triggerToast(translations[lang].nonPassageSent);

    // Add to history
    const errorItem: HistoryItem = {
      id: `hist_err_${Date.now()}`,
      type: 'passage_fail',
      title: lang === 'fr' ? 'Plainte Non-Passage' : 'Malalamiko ya Kutopita',
      details: `${lang === 'fr' ? 'Motif' : 'Sababu'} : ${nonPassageReason}. Comm : ${nonPassageComment || 'Aucun'}`,
      date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
      status: 'transmis',
    };
    setHistoryItems([errorItem, ...historyItems]);

    // Send a support warning notification in messages thread
    const systemNotice: MessageItem = {
      id: `msg_err_${Date.now()}`,
      sender: 'support',
      senderName: lang === 'fr' ? 'Supervision EcoTri' : 'Usimamizi wa EcoTri',
      text: `${translations[lang].systemNoticeQuartier} ${editQuartier}. ${translations[lang].chatResponseSupervision}`,
      time: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
    };
    setMessages([systemNotice, ...messages]);
    
    // Reset fields
    const originalReason = nonPassageReason;
    const originalComment = nonPassageComment;
    setNonPassageComment('');

    // Build WhatsApp message for Non-Passage
    const reporterName = editRole === 'menage' 
      ? (profile.familyName || `Famille ${editName}`) 
      : editCompanyName || editName;
    const addressStr = profile.addressDetail || `${editAvenue}, n° ${editHouseNumber}`;

    // Envoi direct du document vers Firebase observatoire-de-surveillance (collection dispatch_tickets)
    try {
      sendDispatchTicketToFirebase({
        title: `Réclamation Non-Passage - ${reporterName}`,
        type: 'Non-Passage Camion',
        category: 'non_passage',
        description: `Signalement de non-passage du camion de collecte. Motif: ${originalReason}. Remarque: ${originalComment || 'Aucun'}.`,
        commune: editCommune,
        quartier: editQuartier,
        address: addressStr,
        landmark: editLandmark || profile.landmark || '',
        reporterName: reporterName,
        reporterPhone: editPhone || profile.phone || '',
        householdId: profile.householdId || 'ET-BK-2024-0892',
        role: editRole,
        status: 'NOUVEAU',
        priority: 'HAUTE',
        source: 'EcoTri Bukavu App'
      }).then((res) => {
        if (res.success) {
          pushLogToConsole('SUCCESS', `Firebase observatoire-de-surveillance: Réclamation non-passage créée dans dispatch_tickets [ID: ${res.id}]`);
        }
      }).catch((fbErr) => {
        console.warn('Firebase dispatch_tickets error:', fbErr);
      });
    } catch (fbErr) {
      console.warn('Firebase dispatch_tickets error:', fbErr);
    }
    
    const whatsappMsg = `🚨 *RECLAMATION : Non-Passage du camion de collecte* 🚨\n\n` +
      `Bonjour EcoTri, je signale que le camion d'EcoCollect n'est pas passé comme prévu pour mon foyer :\n\n` +
      `👤 *Citoyen* : ${reporterName}\n` +
      `📞 *Téléphone* : ${editPhone || profile.phone}\n` +
      `📍 *Adresse* : Commune de ${editCommune}, Quartier ${editQuartier}, Avenue ${addressStr}\n` +
      `📝 *Motif* : ${originalReason}\n` +
      `💬 *Commentaire additionnel* : ${originalComment || 'Aucun'}\n` +
      `🔑 *ID Unique* : ${profile.householdId || 'ET-BK-2024-0892'}\n\n` +
      `Merci d'en informer le superviseur !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  };

  // Submit Interactive Messages Chat
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    const userMsg: MessageItem = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      senderName: greetingName,
      text: typedMessage.trim(),
      time: new Date().toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'sw-TZ', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMsg]);
    const originalQuery = typedMessage.toLowerCase();
    setTypedMessage('');

    // Trigger cool smart chat simulation responses
    setIsTypingReply(true);
    setTimeout(() => {
      let botText = lang === 'fr'
        ? `Bonjour ${greetingName}, l'équipe d'EcoCollect de votre commune d'${editCommune} a bien reçu votre message. Nous faisons notre possible pour maintenir le mtaa propre !`
        : `Habari ${greetingName}, timu ya EcoCollect ya manispaa yako ya ${editCommune} imepokea ujumbe wako vizuri. Tunafanya bidii kuweka mtaa wetu safi !`;
      
      if (originalQuery.includes('poubelle') || originalQuery.includes('plein') || originalQuery.includes('ndoo') || originalQuery.includes('takataka')) {
        botText = translations[lang].chatResponsePoubelle;
      } else if (originalQuery.includes('vangu') || originalQuery.includes('major')) {
        botText = lang === 'fr'
          ? `Le secteur de Major Vangu possède des collectes régulières le Mercredi après-midi. S'il y a un retard, nous relançons les agents de route !`
          : `Eneo la Major Vangu uzoaji hufanyika jumatano alasiri. Kama kuna kuchelewa, tunawasiliana na madereva wetu wa gari !`;
      } else if (originalQuery.includes('salongo') || originalQuery.includes('samedi') || originalQuery.includes('jumamosi')) {
        botText = translations[lang].chatResponseSalongo;
      } else if (originalQuery.includes('merci') || originalQuery.includes('super') || originalQuery.includes('asante') || originalQuery.includes('shukurani')) {
        botText = translations[lang].chatResponseMerci;
      }

      const botMsg: MessageItem = {
        id: `bot_${Date.now()}`,
        sender: 'support',
        senderName: lang === 'fr' ? 'EcoCollect Bukavu Assist' : 'EcoCollect Bukavu Msaada',
        text: botText,
        time: new Date().toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'sw-TZ', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTypingReply(false);
      setNotificationsCount(prev => prev + 1);
    }, 1600);
  };

  // Save profile modifications
  const handleSaveProfileChanges = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const updatedProfile = {
        ...profile,
        responsibleName: editName,
        chiefName: editRole === 'menage' ? editName : (profile.chiefName || editName),
        familyName: editRole === 'menage' ? (profile.familyName || `Famille ${editName}`) : profile.familyName,
        companyName: editRole !== 'menage' ? editCompanyName : (profile.companyName || ''),
        commerceName: editRole === 'commerce' ? editCompanyName : (profile.commerceName || ''),
        phone: editPhone,
        commune: editCommune,
        quartier: editQuartier,
        role: editRole,
        addressDetail: `${editAvenue}, n° ${editHouseNumber}`,
        addressLandmark: editLandmark,
        landmark: editLandmark,
        avenue: editAvenue,
        accountId: calculatedAccountId,
      };
      localStorage.setItem('ecoTriUserProfile', JSON.stringify(updatedProfile));
    } catch (err) {
      console.warn('Failed to save profile modifications in LocalStorage:', err);
    }

    triggerToast(translations[lang].profileSaved);
    setProfileSubTab('historique'); // Switch back to timeline sub-tab natively

    // Build WhatsApp message for profile update
    const roleName = editRole === 'menage' ? '🏡 Ménage' : editRole === 'commerce' ? '🏪 Commerce' : '🏢 Organisation';
    const entityName = editRole === 'menage' ? (profile.familyName || `Famille ${editName}`) : editCompanyName;
    
    const whatsappMsg = `👤 *MISE À JOUR : Modification de mon Profil EcoTri* 👤\n\n` +
      `Bonjour EcoTri, je viens de mettre à jour mon profil de citoyen :\n\n` +
      `👤 *Nom / Entité* : ${entityName}\n` +
      `📞 *Téléphone* : ${editPhone}\n` +
      `💼 *Type de Profil* : ${roleName}\n` +
      `📍 *Adresse* : Commune de ${editCommune}, Quartier ${editQuartier}, Avenue ${editAvenue}, n° ${editHouseNumber}\n` +
      `🗺️ *Repère* : ${editLandmark || 'Aucun'}\n` +
      `🔑 *ID Unique* : ${profile.householdId || 'ET-BK-2024-0892'}\n\n` +
      `Merci d'enregistrer ces modifications !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24 font-sans text-slate-800 text-left flex flex-col relative animate-fade-in max-w-md mx-auto shadow-xl border-x border-slate-200">
      <header className="bg-white border-b border-neutral-100 px-5 py-4 sticky top-0 z-35 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-2.5">
          <img
            src="/ecotri_logo.jpg"
            alt="EcoTri Logo"
            className="w-9 h-9 rounded-xl object-cover shadow-xs border border-[#1e8a3b]/20"
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="text-xs font-black text-slate-900 tracking-tight leading-none font-sans uppercase">
              EcoTri App
            </h1>
            <span className="text-[9px] font-bold text-[#1e8a3b] font-sans tracking-wide block mt-0.5 leading-none">
              Bukavu Propre
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Globe language picker pill */}
          <button
            onClick={() => switchLanguage(lang === 'fr' ? 'sw' : 'fr')}
            className="px-2.5 py-1 text-[10px] font-black tracking-wider uppercase rounded-full bg-slate-100 text-[#1e8a3b] border border-slate-200 hover:bg-emerald-50 transition-colors flex items-center space-x-1 cursor-pointer"
            title={lang === 'fr' ? 'Kubadili hadi Kiswahili' : 'Passer en Français'}
          >
            <Globe className="w-3.5 h-3.5 shrink-0" />
            <span>{translations[lang].langToggle}</span>
          </button>

          {/* Unified Notifications Bell icon link */}
          <button
            onClick={() => {
              setActiveTab('messages');
              setNotificationsCount(0);
            }}
            className={`p-1.5 rounded-full transition-colors relative cursor-pointer ${
              activeTab === 'messages'
                ? 'bg-emerald-50 text-[#1e8a3b]'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Bell className="w-5 h-5 stroke-[2]" />
            {notificationsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[8px] font-black text-white border-2 border-white animate-pulse">
                {notificationsCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Embedded Actionable Notification alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-20 left-4 right-4 z-50 bg-[#064e3b] text-white p-3.5 rounded-2xl shadow-xl border border-emerald-900/15 text-xs font-semibold flex items-center space-x-2 justify-center max-w-sm mx-auto"
          >
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <span className="flex-1">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Viewport panel container */}
      <main className="px-5 mt-5 flex-1 w-full box-border">
        
        <AnimatePresence mode="wait">
          
          {/* TAB 1: ACCUEIL (Direct mockup corresponding to Image 1) */}
          {activeTab === 'accueil' && (
            <motion.div
              key="tab-home-actualise"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-5"
            >
              {/* Greetings as Image 1 */}
              <motion.div 
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="space-y-1 py-1"
              >
                <h2 className="text-2xl font-black text-slate-900 tracking-tight font-sans">
                  {translations[lang].bjour} {editRole === 'menage' ? editName : `${editCompanyName} (${editName})`},
                </h2>
                <p className="text-slate-600 text-sm font-medium">
                  {translations[lang].pretAgir}
                </p>
              </motion.div>

              {/* Blue Card: Bienvenue sur EcoTri */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-[#e0ecfc] rounded-[22px] p-6 text-slate-900 shadow-3xs border border-[#bfdbfe]/30 flex flex-col space-y-2.5"
              >
                <h3 className="text-lg font-extrabold tracking-tight">
                  {translations[lang].bienvenue}
                </h3>
                <p className="text-sm text-[#334155] leading-relaxed font-normal">
                  {translations[lang].bienvenueDesc}
                </p>
              </motion.div>

              {/* Card 1: Signaler des Déchets */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSignalerTarget(null);
                  setActiveTab('signaler');
                }}
                className="bg-white border border-slate-100 rounded-[22px] p-5 shadow-xs hover:border-[#1e8a3b]/30 transition-all cursor-pointer flex flex-col space-y-3 text-left"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3.5 bg-rose-50 text-rose-600 rounded-2xl border border-rose-100/40">
                    <AlertTriangle className="w-6 h-6 stroke-[2.3] animate-pulse" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-md font-bold text-slate-900 tracking-tight">
                      {translations[lang].cardSignalerTitle}
                    </h3>
                  </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed pr-1 pl-1">
                  {translations[lang].cardSignalerDesc}
                </p>
              </motion.div>

              {/* Card 2: Suivre mon Entreprise */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('suivi')}
                className="bg-white border border-slate-150 rounded-[22px] p-5 shadow-xs hover:border-blue-200 transition-all cursor-pointer flex flex-col space-y-3"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3.5 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100/40">
                    <Truck className="w-6 h-6 stroke-[2.3]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-md font-bold text-slate-900 tracking-tight">
                      {translations[lang].cardSuiviTitle}
                    </h3>
                  </div>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed pr-1 pl-1 text-left">
                  {translations[lang].cardSuiviDesc}
                </p>
              </motion.div>

              {/* Card 3: Objectif Communautaire Card exactly as Image 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.25 }}
                className="bg-gradient-to-br from-[#126e30] to-[#125828] text-white rounded-[22px] p-5 shadow-md flex flex-col space-y-4 text-left relative overflow-hidden"
              >
                <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <Users className="w-5 h-5 text-emerald-300 animate-bounce" />
                    <h4 className="text-sm font-extrabold tracking-wide uppercase text-emerald-100 font-sans">
                      {translations[lang].objComm}
                    </h4>
                  </div>
                  <span className="text-lg font-black text-white px-2 py-0.5 rounded-lg bg-white/10 border border-white/15">
                    78%
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] text-emerald-200 uppercase font-bold tracking-wider">
                    {translations[lang].progMens}
                  </div>
                  <div className="w-full bg-white/15 h-3.5 rounded-full overflow-hidden p-[2px] border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '78%' }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                      className="bg-[#58e08d] h-full rounded-full shadow-inner" 
                    />
                  </div>
                </div>

                <p className="text-sm text-emerald-50 leading-relaxed font-bold font-sans pt-1">
                  {translations[lang].ensembleCollect}
                </p>
              </motion.div>

              {/* Card 4: Boutique Écologique Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab('boutique')}
                className="bg-gradient-to-br from-[#1e8a3b]/5 to-emerald-500/5 border border-emerald-500/15 rounded-[22px] p-5 shadow-xs hover:border-[#1e8a3b]/30 transition-all cursor-pointer flex flex-col space-y-3 text-left"
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-emerald-50 text-[#1e8a3b] rounded-2xl border border-emerald-100">
                    <ShoppingBag className="w-6 h-6 stroke-[2.3]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-md font-bold text-slate-900 tracking-tight">
                      {lang === 'fr' ? 'Boutique Produits Écologiques' : 'Duka la Bidhaa za Kiekologia'}
                    </h3>
                    <p className="text-[10px] text-emerald-700 font-extrabold uppercase tracking-wider mt-0.5">
                      {lang === 'fr' ? 'Énergie, Construction & Recyclage' : 'Nishati, Ujenzi na Urejelezaji'}
                    </p>
                  </div>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed pr-1 pl-1 font-semibold">
                  {lang === 'fr' 
                    ? "Découvrez les briquettes écologiques, pavés en plastique recyclé, Carbokina (écorce de quinquina) et croûtes de bois séchées. Regardez nos vidéos explicatives et contactez les fournisseurs agréés à Bukavu !" 
                    : "Gundua mkaa mbadala, matofali ya plastiki, Carbokina na magome ya miti. Tazama video zetu fupi na uwasiliane na wauzaji walioidhinishwa Bukavu!"}
                </p>
                <div className="pt-1.5 flex items-center text-xs font-black text-[#1e8a3b] space-x-1 pl-1">
                  <span>{lang === 'fr' ? 'Visiter la boutique ➔' : 'Tembelea duka ➔'}</span>
                </div>
              </motion.div>

            </motion.div>
          )}

          {/* TAB 2: SIGNALER (Direct mockup corresponding to Image 2) */}
          {activeTab === 'signaler' && (
            <motion.div
              key="tab-signalement-probleme"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-6 pb-20"
            >
              {/* Header Titles */}
              <motion.div 
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="space-y-1"
              >
                <h2 className="text-2xl font-black text-slate-900 tracking-tight font-sans">
                  {translations[lang].signalerProb}
                </h2>
                <p className="text-slate-600 text-sm font-medium">
                  {translations[lang].signalerProbDesc}
                </p>
              </motion.div>

              {/* SECTION: SELECTION OU FORMULAIRES DE SIGNALEMENT */}
              {signalerTarget === null ? (
                <div className="space-y-5 text-left">
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="bg-emerald-50/40 border border-emerald-100 rounded-[22px] p-4 text-emerald-900 flex items-start space-x-3"
                  >
                    <div className="p-1.5 bg-emerald-100/50 text-[#1e8a3b] rounded-lg shrink-0 mt-0.5">
                      <HelpCircle className="w-4 h-4 stroke-[2.3] animate-bounce" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                        {lang === 'fr' ? 'Où se situent les déchets ?' : 'Takataka ziko wapi?'}
                      </h4>
                      <p className="text-xs font-semibold text-emerald-700/95 mt-1 leading-normal">
                        {lang === 'fr' 
                          ? 'Veuillez choisir une option ci-dessous pour effectuer votre signalement précis d’assainissement.' 
                          : 'Tafadhali chagua moja ya chaguzi hapa chini ili kufanya ripoti yako sahihi.'}
                      </p>
                    </div>
                  </motion.div>

                  <div className="flex flex-col gap-5 pb-8">
                    {/* Card A: Signaler les déchets à la maison */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.15 }}
                      whileHover={{ scale: 1.02, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSignalerTarget('maison')}
                      className="bg-white border-2 border-slate-100 hover:border-[#1e8a3b]/40 rounded-[24px] p-6 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 text-left group"
                    >
                      <div className="flex items-start justify-between space-x-3.5">
                        <div className="flex items-start space-x-3.5">
                          <div className="p-3.5 bg-emerald-50 text-[#1e8a3b] rounded-xl border border-emerald-100 group-hover:bg-[#1e8a3b] group-hover:text-white transition-all duration-300 shrink-0">
                            <Home className="w-6 h-6 stroke-[2.3]" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-md font-extrabold text-slate-900 tracking-tight uppercase group-hover:text-[#1e8a3b] transition-colors">
                              {lang === 'fr' ? 'À ma Maison / Résidence' : 'Nyumbani kwangu'}
                            </h3>
                            <div className="text-[10px] font-black text-emerald-600 tracking-wider font-mono mt-0.5 uppercase">
                              {lang === 'fr' ? 'Poubelle résidentielle' : 'Ndoo za nyumbani'}
                            </div>
                          </div>
                        </div>
                        <span className="text-[9px] bg-red-100 text-red-700 border border-red-200 font-black uppercase px-2 py-0.5 rounded-md shrink-0">
                          {translations[lang].urgent}
                        </span>
                      </div>
                      
                      <p className="text-slate-600 text-xs leading-relaxed font-medium">
                        {lang === 'fr' 
                          ? "Votre poubelle de maison déborde ou l'entreprise de ramassage a manqué son passage ? Signalez-le ici d'urgence."
                          : "Ndoo yako ya nyumbani imejaa au gari la takataka halijapita kabisa? Ripoti hapa kwa usaidizi wa haraka."}
                      </p>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="text-[#1e8a3b] text-xs font-black uppercase tracking-wider group-hover:text-[#135d26]">
                          {lang === 'fr' ? 'Signaler ma poubelle' : 'Ripoti sasa'}
                        </span>
                        <div className="bg-emerald-50 text-[#1e8a3b] group-hover:bg-[#1e8a3b] group-hover:text-white p-1.5 rounded-full transition-all">
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.div>

                    {/* Card B: Signaler les déchets en cours de route */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      whileHover={{ scale: 1.02, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSignalerTarget('route')}
                      className="bg-white border-2 border-slate-100 hover:border-[#1e8a3b]/40 rounded-[24px] p-6 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 text-left group"
                    >
                      <div className="flex items-start justify-between space-x-3.5">
                        <div className="flex items-start space-x-3.5">
                          <div className="p-3.5 bg-emerald-50 text-[#1e8a3b] rounded-xl border border-emerald-100 group-hover:bg-[#1e8a3b] group-hover:text-white transition-all duration-300 shrink-0">
                            <Globe className="w-6 h-6 stroke-[2.3]" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-md font-extrabold text-slate-900 tracking-tight uppercase group-hover:text-[#1e8a3b] transition-colors">
                              {lang === 'fr' ? 'En cours de route / Public' : 'Barabarani / Njiani'}
                            </h3>
                            <div className="text-[10px] font-black text-emerald-600 tracking-wider font-mono mt-0.5 uppercase">
                              {lang === 'fr' ? 'Dépôt sauvage ou caniveau' : 'Mitaro / Dampo'}
                            </div>
                          </div>
                        </div>
                        <span className="text-[9px] bg-red-100 text-red-700 border border-red-200 font-black uppercase px-2 py-0.5 rounded-md shrink-0">
                          {translations[lang].urgent}
                        </span>
                      </div>
                      
                      <p className="text-slate-600 text-xs leading-relaxed font-medium">
                        {lang === 'fr'
                          ? "Vous observez une décharge sauvage, des détritus jetés dans la rue ou un caniveau bouché à Bukavu ? Signalez-le."
                          : "Umeona dampo la kiholela barabarani au mitaro iliyoziba yenye takataka hapa Bukavu? Ripoti hapa."}
                      </p>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="text-[#1e8a3b] text-xs font-black uppercase tracking-wider group-hover:text-[#135d26]">
                          {lang === 'fr' ? 'Signaler sur la voie publique' : 'Ripoti njiani'}
                        </span>
                        <div className="bg-emerald-50 text-[#1e8a3b] group-hover:bg-[#1e8a3b] group-hover:text-white p-1.5 rounded-full transition-all">
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Bottom Tracker section */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.25 }}
                    className="bg-[#e4faf0]/80 rounded-[22px] p-5 shadow-3xs border border-[#a7f3d0]/25 text-left flex flex-col space-y-3 mt-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[#10b981] font-extrabold text-xs animate-pulse">
                        {translations[lang].objectifQuartier}
                      </span>
                      <span className="text-slate-800 font-extrabold text-xs font-mono">
                        78%
                      </span>
                    </div>
                    
                    <div className="w-full bg-[#f1f5f9] h-3 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '78%' }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
                        className="bg-[#10b981] h-full rounded-full" 
                      />
                    </div>

                    <p className="text-xs text-[#065f46] font-semibold leading-relaxed">
                      {translations[lang].cinqSignalementsLengo}
                    </p>
                  </motion.div>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="space-y-5"
                >
                  {/* Back Navigation Bar */}
                  <div className="flex items-center">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setSignalerTarget(null)}
                      className="inline-flex items-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer shadow-3xs"
                    >
                      <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                      <span>{lang === 'fr' ? "Retour aux options" : "Rudi kwenye chaguzi"}</span>
                    </motion.button>
                  </div>

                  {/* FORM 1: MA RÉSIDENCE */}
                  {signalerTarget === 'maison' && (
                    <section id="section-signaler-maison" className="space-y-3 scroll-mt-20 text-left">
                      <div className="flex items-center space-x-2 text-[#1e8a3b] font-black text-xs tracking-wider uppercase font-mono">
                        <Home className="w-4 h-4 text-[#1e8a3b]" />
                        <span>{translations[lang].maResidence}</span>
                      </div>

                      <div className="bg-white border border-[#1e8a3b] ring-2 ring-[#1e8a3b]/10 bg-emerald-50/10 rounded-2xl p-5 shadow-3xs flex flex-col space-y-4 transition-all duration-500">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-md font-bold text-slate-900 leading-tight">
                              {translations[lang].poubellesPleines}
                            </h3>
                            <p className="text-slate-500 text-xs mt-0.5 font-medium">
                              {translations[lang].immeubleDeborde}
                            </p>
                          </div>
                          
                          <span className="text-[10px] bg-red-100 text-red-700 font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                            {translations[lang].urgent}
                          </span>
                        </div>

                        {/* Camera Upload Area */}
                        <div
                          onClick={handleToggleResidencePhoto}
                          className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center space-y-2 hover:bg-slate-50 transition-colors cursor-pointer bg-slate-50/20 relative group min-h-[140px] overflow-hidden"
                        >
                          {residencePhoto ? (
                            <>
                              <img
                                src={residencePhoto}
                                alt="Overflowing container preview"
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-white text-xs font-bold bg-neutral-900/60 px-3 py-1.5 rounded-lg flex items-center space-x-1.5">
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>{translations[lang].retirerPhoto}</span>
                                </span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="p-2.5 bg-emerald-50 text-[#1e8a3b] rounded-full">
                                <Camera className="w-5 h-5 stroke-[2.2]" />
                              </div>
                              <span className="text-xs text-slate-500 font-semibold mb-1 text-center md:px-4">
                                {lang === 'fr' ? 'Prendre une photo des poubelles pleines' : 'Piga picha ya vyombo vya takataka'}
                              </span>
                              <div className="bg-emerald-50 hover:bg-emerald-100 text-[#1e8a3b] border border-emerald-250/30 py-2 px-4 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-3xs cursor-pointer">
                                <Plus className="w-3.5 h-3.5" />
                                <span>{translations[lang].addPhoto}</span>
                              </div>
                            </>
                          )}
                        </div>

                        {/* Primary lightning action button */}
                        <button
                          onClick={handleResidenceEmergencyCollectSubmit}
                          disabled={isUrgentRamassageActive}
                          className="w-full bg-[#1e8a3b] hover:bg-[#135d26] active:scale-98 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm py-3.5 px-4 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2 mt-4 mb-2"
                        >
                          <Zap className="w-4 h-4 fill-white stroke-none" />
                          <span>
                            {isUrgentRamassageActive
                              ? translations[lang].ramassageUrgenceProgress
                              : translations[lang].ramassageUrgenceBtn}
                          </span>
                        </button>
                      </div>
                    </section>
                  )}

                  {/* FORM 2: ESPACE PUBLIC */}
                  {signalerTarget === 'route' && (
                    <section id="section-signaler-route" className="space-y-3 scroll-mt-20 text-left">
                      <div className="flex items-center space-x-2 text-[#1e8a3b] font-black text-xs tracking-wider uppercase font-mono">
                        <Globe className="w-4 h-4 text-[#1e8a3b]" />
                        <span>{translations[lang].espacePublic}</span>
                      </div>

                      <div className="bg-white border border-[#1e8a3b] ring-2 ring-[#1e8a3b]/10 bg-emerald-50/10 rounded-2xl p-5 shadow-3xs flex flex-col space-y-4 transition-all duration-500">
                        <div>
                          <h3 className="text-md font-bold text-slate-900 leading-tight">
                            {translations[lang].signalerDechetsRoute}
                          </h3>
                          <p className="text-slate-500 text-xs font-semibold mt-0.5">
                            {translations[lang].focusCaniveau}
                          </p>
                        </div>

                        {/* Side-by-side location inputs */}
                        <div className="grid grid-cols-5 gap-2.5">
                          <button
                            type="button"
                            onClick={handleCaptureGPS}
                            disabled={isGpsLoading}
                            className="col-span-4 bg-[#76f0a6] hover:bg-[#56df8f] text-[#044a20] font-black text-xs py-3 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-2xs"
                          >
                            {isGpsLoading ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>{translations[lang].gpsCalcul}</span>
                              </>
                            ) : (
                              <>
                                <Navigation className="w-3.5 h-3.5 stroke-[2.5]" />
                                <span>
                                  {gpsCoordinates ? translations[lang].gpsAssoc : translations[lang].captureGps}
                                </span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => triggerToast('🗺️ Carte de Bukavu simulat. (carte active)')}
                            className="col-span-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-3xs"
                          >
                            <Map className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Address feedback */}
                        {gpsCoordinates && (
                          <div className="bg-emerald-50 px-3 py-1.5 rounded-lg text-[10px] text-emerald-800 font-mono font-bold flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                            <span>-2.50260, 28.86620 (Ibanda, Bukavu)</span>
                          </div>
                        )}

                        {/* Details input */}
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-850">
                            {translations[lang].detailsAdresseLabel}
                          </label>
                          <textarea
                            rows={3}
                            value={publicDesc}
                            onChange={(e) => setPublicDesc(e.target.value)}
                            placeholder={translations[lang].detailsPlaceholder}
                            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs rounded-xl p-3 border border-slate-200 focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none text-slate-800 leading-relaxed transition-all"
                          />
                        </div>

                        {/* Camera Upload Area 2 */}
                        <div
                          onClick={handleTogglePublicPhoto}
                          className="border border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center space-y-2 hover:bg-slate-50 transition-colors cursor-pointer bg-slate-50/20 relative group min-h-[140px] overflow-hidden"
                        >
                          {publicPhoto ? (
                            <>
                              <img
                                src={publicPhoto}
                                alt="Public waste preview"
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-white text-xs font-bold bg-neutral-900/60 px-3 py-1.5 rounded-lg flex items-center space-x-1.5">
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>{translations[lang].retirerPhoto}</span>
                                </span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="p-2.5 bg-emerald-50 text-[#1e8a3b] rounded-full">
                                <Camera className="w-5 h-5 stroke-[2.2]" />
                              </div>
                              <span className="text-xs text-slate-500 font-semibold mb-1 text-center md:px-4">
                                {lang === 'fr' ? 'Prendre ou importer une photo de décharge' : 'Piga picha ya takataka barabarani'}
                              </span>
                              <div className="bg-emerald-50 hover:bg-emerald-100 text-[#1e8a3b] border border-emerald-250/30 py-2 px-4 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-3xs cursor-pointer mb-1">
                                <Plus className="w-3.5 h-3.5" />
                                <span>{translations[lang].addPhoto}</span>
                              </div>
                              <span className="text-[9px] text-[#58a06e] font-mono font-extrabold text-center">
                                {translations[lang].impactCivique}
                              </span>
                            </>
                          )}
                        </div>

                        {/* Send report button */}
                        <button
                          onClick={handleSendPublicReport}
                          disabled={isSubmitting}
                          className="w-full bg-[#1e8a3b] hover:bg-[#135d26] active:scale-98 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm py-3.5 px-4 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2 mt-4 mb-2"
                        >
                          <Send className="w-4 h-4" />
                          <span>
                            {isSubmitting ? translations[lang].envoiEnCours : translations[lang].envoyerRapport}
                          </span>
                        </button>
                      </div>
                    </section>
                  )}
                </motion.div>
              )}

            </motion.div>
          )}

          {/* TAB 3: SUIVI (Direct mockup corresponding to Image 3) */}
          {activeTab === 'suivi' && (
            <motion.div
              key="tab-suivi-entreprise"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-6 pb-4"
            >
              {/* Header company detail card */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="bg-white border border-slate-150 rounded-3xl p-5 shadow-xs flex flex-col space-y-3"
              >
                
                {/* Brand row */}
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3.5">
                    {/* EcoCollect custom dark logo card */}
                    <motion.div 
                      whileHover={{ scale: 1.05, rotate: -2 }}
                      className="w-12 h-12 bg-emerald-800 text-white font-extrabold flex flex-col items-center justify-center p-1 rounded-xl text-[9px] uppercase leading-tight shrink-0 select-none border border-emerald-900 shadow-3xs cursor-grab active:cursor-grabbing"
                    >
                      <span>Eco</span>
                      <span>Collect</span>
                    </motion.div>
 
                    <div className="space-y-0.5">
                      <h3 className="font-extrabold text-slate-900 text-md tracking-tight leading-none">
                        EcoCollect Bukavu
                      </h3>
                      <div className="flex items-center space-x-1 text-[11px] text-[#0d6e2c] font-extrabold">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#0d6e2c] shrink-0 animate-pulse" />
                        <span>{translations[lang].partenaireCertifie}</span>
                      </div>
                    </div>
                  </div>
 
                  {/* Phone round green background dialer */}
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowTelephoneScreener(!showTelephoneScreener)}
                    className="p-3 bg-[#0d6e2c] text-white hover:bg-[#128337] rounded-full shadow-md active:scale-90 transition-transform cursor-pointer flex items-center justify-center"
                  >
                    <Phone className="w-5 h-5 fill-white stroke-none" />
                  </motion.button>
                </div>
 
                {/* Telephone dialer overlay */}
                <AnimatePresence>
                  {showTelephoneScreener && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, scale: 0.95 }}
                      animate={{ opacity: 1, height: 'auto', scale: 1 }}
                      exit={{ opacity: 0, height: 0, scale: 0.95 }}
                      transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-center space-y-2 overflow-hidden text-slate-800 flex flex-col items-center"
                    >
                      <p className="text-xs text-slate-600 font-bold leading-tight">
                        {translations[lang].apporterCollectes}
                      </p>
                      <motion.p 
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="text-md font-black text-[#0d6e2c] font-mono select-all cursor-pointer"
                      >
                        +243 994 288 662
                      </motion.p>
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="tel:+243994288662"
                        className="text-[10px] uppercase font-black text-white bg-[#0d6e2c] px-3.5 py-1.5 rounded-lg hover:bg-emerald-700 inline-block text-center shadow-3xs"
                      >
                        {translations[lang].lancerAppel}
                      </motion.a>
                    </motion.div>
                  )}
                </AnimatePresence>
 
                {/* Address details */}
                <div className="flex items-start space-x-2 text-xs text-slate-600 font-semibold pt-1">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <span>Av. de la Résidence, Commune d'Ibanda, Bukavu</span>
                </div>
 
                {/* Description and pills */}
                <p className="text-slate-600 text-xs leading-relaxed font-normal bg-transparent">
                  {translations[lang].ecoCollectBio}
                </p>
 
                <div className="flex items-center space-x-2.5 pt-1">
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className="text-[10px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-full border border-slate-200/40 cursor-default"
                  >
                    {translations[lang].collectePlastique}
                  </motion.span>
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className="text-[10px] font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-full border border-slate-200/40 cursor-default"
                  >
                    {translations[lang].compostage}
                  </motion.span>
                </div>
              </motion.div>
 
              {/* SECTION: PROGRAMME DE COLLECTE */}
              <motion.section 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                className="space-y-3.5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-slate-900 text-md tracking-tight">
                    Programme de Collecte
                  </h4>
                  <motion.span 
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="text-[10px] font-bold bg-[#cdfae0] text-[#0d6e2c] px-3 py-0.5 rounded-full uppercase"
                  >
                    Aujourd'hui
                  </motion.span>
                </div>
 
                {/* TWO PASSAGE CONFIRMATION OPTIONS (Requested specifically by user) */}
                <div className="grid grid-cols-2 gap-3.5">
                  
                  {/* Purple Option: Passage Confirmé */}
                  <motion.div
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleConfirmPassageSuccess}
                    className={`rounded-2xl p-4.5 border transition-all cursor-pointer flex flex-col justify-between text-left space-y-4 shadow-3xs ${
                      hasPassageConfirmed === true
                        ? 'bg-purple-100 border-purple-400 ring-2 ring-purple-300'
                        : 'bg-[#dfdfff]/80 hover:bg-[#d0d0f5] border-indigo-200/40 text-indigo-950'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="p-1.5 bg-white shadow-3xs rounded-xl text-emerald-600">
                        <CheckCircle className="w-5 h-5 opacity-90 text-[#0d6e2c] stroke-[2.5]" />
                      </div>
                      
                      {hasPassageConfirmed === true && (
                        <span className="w-2 h-2 rounded-full bg-[#0d6e2c] animate-ping" />
                      )}
                    </div>
                    
                    <div className="space-y-0.5">
                      <h5 className="font-extrabold text-sm tracking-tight leading-tight">
                        Passage Confirmé
                      </h5>
                      <p className="text-[11px] text-slate-600 leading-normal">
                        L'entreprise a ramassé mes déchets
                      </p>
                    </div>
                  </motion.div>
 
                  {/* Pink/Red Option: Signaler un Non-Passage */}
                  <motion.div
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleOpenNonPassagePanel}
                    className={`rounded-2xl p-4.5 border transition-all cursor-pointer flex flex-col justify-between text-left space-y-4 shadow-3xs ${
                      hasPassageConfirmed === false
                        ? 'bg-red-100 border-red-300 ring-2 ring-red-200'
                        : 'bg-[#ffe4e6] hover:bg-[#fecdd3] border-rose-200/30 text-rose-950'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="p-1.5 bg-white shadow-3xs rounded-xl text-red-600">
                        <AlertCircle className="w-5 h-5 opacity-90 stroke-[2.5]" />
                      </div>
                    </div>
 
                    <div className="space-y-0.5">
                      <h5 className="font-extrabold text-sm tracking-tight leading-tight">
                        Signaler un Non-Passage
                      </h5>
                      <p className="text-[11px] text-slate-600 leading-normal">
                        Le passage prévu n'a pas eu lieu
                      </p>
                    </div>
                  </motion.div>
 
                </div>
 
                {/* Sliding complaint cabinet form for Non-Passage */}
                <AnimatePresence>
                  {showNonPassageCabinet && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, scale: 0.95 }}
                      animate={{ opacity: 1, height: 'auto', scale: 1 }}
                      exit={{ opacity: 0, height: 0, scale: 0.95 }}
                      transition={{ type: "spring", duration: 0.4 }}
                      className="bg-[#fff1f2] border border-rose-200 text-slate-800 rounded-2xl p-4.5 shadow-xs space-y-3 text-left overflow-hidden"
                    >
                      <form onSubmit={handleSubmitNonPassageReport} className="space-y-3">
                        <div className="flex items-center justify-between border-b border-rose-200/50 pb-1.5">
                          <span className="text-xs font-black font-mono uppercase text-red-800 tracking-wider">
                            Rapport de Non-Passage
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowNonPassageCabinet(false)}
                            className="text-slate-500 hover:text-red-700"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
 
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-600 uppercase">
                            Motif principal
                          </label>
                          <select
                            value={nonPassageReason}
                            onChange={(e) => setNonPassageReason(e.target.value)}
                            className="w-full bg-white border border-slate-250 rounded-lg p-2 text-xs focus:outline-none"
                          >
                            <option value="Camion non venu">Le camion d'EcoCollect n'est pas venu</option>
                            <option value="Poubelle oubliée">Mes bacs de tri ont été oubliés</option>
                            <option value="Retard intolérable">Le ramassage a plus de 24h de retard</option>
                            <option value="Secteur non couvert">Rond-point ou avenue non nettoyée</option>
                          </select>
                        </div>
 
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-600 uppercase">
                            Avenue ou remarques additionnelles
                          </label>
                          <input
                            type="text"
                            value={nonPassageComment}
                            onChange={(e) => setNonPassageComment(e.target.value)}
                            placeholder="Ex: Bag n'a pas été pris devant maison n.4"
                            className="w-full bg-white border border-slate-250 rounded-lg p-2 text-xs focus:outline-none text-slate-800"
                          />
                        </div>
 
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="w-full bg-[#be123c] text-white font-extrabold text-xs py-2.5 px-3 rounded-lg hover:bg-red-800 shadow-3xs cursor-pointer text-center"
                        >
                          Envoyer le rapport de non-passage
                        </motion.button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.section>
 
              {/* CALENDRIER LOCAL */}
              <motion.section 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
                className="space-y-3"
              >
                
                {/* Uppercase Header in light green banner */}
                <div className="bg-[#ccfae0] px-4.5 py-3 rounded-xl flex items-center justify-between border border-[#a7f3d0]/30 font-bold text-xs font-mono uppercase text-[#0d6e2c]">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 animate-pulse" />
                    <span>SEMAINE DU 14 OCTOBRE</span>
                  </div>
                </div>
 
                {/* Timelines list */}
                <motion.div 
                  initial="hidden"
                  animate="show"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.08
                      }
                    }
                  }}
                  className="bg-white border border-slate-150 rounded-3xl p-4 shadow-3xs space-y-3.5"
                >
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: { opacity: 1, x: 0 }
                    }}
                    whileHover={{ x: 3 }}
                    className="flex items-start justify-between border-b border-slate-100 pb-3 transition-colors"
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-black text-slate-800">Lundi</span>
                      <p className="text-xs text-slate-500 font-bold leading-normal flex items-center">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-1.5 inline-block shrink-0 animate-ping" />
                        Salongo Communautaire
                      </p>
                    </div>
                    <span className="text-[10px] bg-slate-150 text-slate-700 font-bold font-mono px-2 py-0.5 rounded-md self-center">
                      08:00 - 10:00
                    </span>
                  </motion.div>
 
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: { opacity: 1, x: 0 }
                    }}
                    whileHover={{ x: 3 }}
                    className="flex items-start justify-between border-b border-slate-100 pb-3 transition-colors"
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-black text-slate-800">Mercredi</span>
                      <p className="text-xs text-slate-500 font-semibold leading-normal flex items-center">
                        <Truck className="w-3.5 h-3.5 text-slate-400 mr-1.5 inline-block shrink-0 animate-bounce" />
                        Collecte Hebdomadaire
                      </p>
                    </div>
                    <span className="text-[10px] bg-slate-150 text-slate-700 font-bold font-mono px-2 py-0.5 rounded-md self-center">
                      09:00 - 15:00
                    </span>
                  </motion.div>
 
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      show: { opacity: 1, x: 0 }
                    }}
                    whileHover={{ x: 3 }}
                    className="flex items-start justify-between transition-colors"
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-black text-slate-800">Samedi</span>
                      <p className="text-xs text-slate-500 font-semibold leading-normal flex items-center">
                        <Truck className="w-3.5 h-3.5 text-slate-400 mr-1.5 inline-block shrink-0" />
                        Collecte Hebdomadaire
                      </p>
                    </div>
                    <span className="text-[10px] bg-slate-150 text-slate-700 font-bold font-mono px-2 py-0.5 rounded-md self-center">
                      09:00 - 14:00
                    </span>
                  </motion.div>
                </motion.div>
 
              </motion.section>
 
              {/* IMPACT BUKAVU CARD (Bottom gradient green block) */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
                className="bg-[#126e30] text-white rounded-[22px] p-5 shadow-sm text-left relative overflow-hidden flex flex-col space-y-3"
              >
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-white/5 rounded-full pointer-events-none transform translate-x-12 translate-y-12" />
                
                <h4 className="text-sm font-extrabold tracking-wide uppercase text-emerald-200">
                  Impact de Bukavu
                </h4>
                
                <p className="text-lg font-black tracking-tight leading-tight">
                  12.5 tonnes recyclées ce mois
                </p>
 
                <div className="w-full bg-white/15 h-3.5 rounded-full overflow-hidden p-[2px] mt-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '80%' }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                    className="bg-[#58e08d] h-full rounded-full shadow-inner" 
                  />
                </div>
              </motion.div>

            </motion.div>
          )}

          {/* TAB 4: NOTIFICATIONS (Inspired by requested high-fidelity iOS style mockup layout) */}
          {activeTab === 'messages' && (
            <motion.div
              key="tab-notifications"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: { opacity: 0, y: 15 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    staggerChildren: 0.08,
                    duration: 0.4,
                    ease: "easeOut"
                  }
                },
                exit: { opacity: 0, y: -15, transition: { duration: 0.2 } }
              }}
              className="space-y-6 text-left flex flex-col h-[74vh] overflow-y-auto pb-24 scrollbar-none"
            >
              {/* Header Title styled exactly like the screenshot */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: -15 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.4 } }
                }}
                className="space-y-1"
              >
                <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-[1.1]">
                  EcoTri Administrative<br />
                  <span className="text-[#1e8a3b]">Notifications</span>
                </h1>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  {lang === 'fr' ? 'Canal Communal Officiel de Bukavu' : 'Kituo Rasmi cha Wilaya ya Bukavu'}
                </p>
              </motion.div>

              {/* Group: Aujourd'hui */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
                }}
                className="space-y-3"
              >
                <h3 className="text-lg font-black text-slate-900 tracking-tight pl-1">
                  {lang === 'fr' ? "Aujourd'hui" : "Leo"}
                </h3>
                
                <div className="bg-white border border-slate-150 rounded-2xl shadow-3xs overflow-hidden divide-y divide-slate-100">
                  {/* Item 1: Message de la Mairie (Salongo) */}
                  <motion.div 
                    whileHover={{ scale: 1.01, backgroundColor: "#f8fafc" }}
                    className="p-4 flex items-start space-x-4 transition-colors"
                  >
                    <div className="p-3 bg-emerald-50 rounded-2xl text-[#1e8a3b] shrink-0">
                      <Building className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div className="space-y-1 min-w-0 flex-1">
                      <p className="text-slate-800 text-sm font-semibold leading-snug">
                        {lang === 'fr' 
                          ? "Message de la Mairie : Le salongo est prévu pour ce samedi à 7h30" 
                          : "Ujumbe kutoka Manispaa: Salongo imepangwa Jumamosi hii saa 1:30 Asubuhi"}
                      </p>
                      <span className="text-[10px] text-slate-400 font-bold block">
                        {lang === 'fr' ? "Il y a 2h" : "Masaa 2 yaliyopita"}
                      </span>
                    </div>
                  </motion.div>

                  {/* Item 2: Alerte Changement d'horaire */}
                  <motion.div 
                    whileHover={{ scale: 1.01, backgroundColor: "#f8fafc" }}
                    className="p-4 flex items-start space-x-4 transition-colors"
                  >
                    <div className="p-3 bg-[#1e8a3b]/10 rounded-full text-[#1e8a3b] shrink-0">
                      <Clock className="w-6 h-6 stroke-[2.5]" />
                    </div>
                    <div className="space-y-1 min-w-0 flex-1">
                      <p className="text-slate-800 text-sm font-semibold leading-snug">
                        {lang === 'fr' 
                          ? "Alerte : Changement d'horaire pour la collecte dans votre quartier" 
                          : "Tahadhari: Mabadiliko ya ratiba ya uzoaji takataka katika mtaa wako"}
                      </p>
                      <span className="text-[10px] text-slate-400 font-bold block">
                        {lang === 'fr' ? "Il y a 4h" : "Masaa 4 yaliyopita"}
                      </span>
                    </div>
                  </motion.div>

                  {/* Item 3: Annonce Ramassage Prévu */}
                  <motion.div 
                    whileHover={{ scale: 1.01, backgroundColor: "#f8fafc" }}
                    className="p-4 flex items-start space-x-4 transition-colors"
                  >
                    <div className="p-3 bg-emerald-50 rounded-2xl text-[#1e8a3b] shrink-0">
                      <Truck className="w-6 h-6 stroke-[2]" />
                    </div>
                    <div className="space-y-1 min-w-0 flex-1">
                      <p className="text-slate-800 text-sm font-semibold leading-snug">
                        {lang === 'fr' 
                          ? "Collecte Planifiée : Un ramassage à domicile est prévu d'ici 1 heure. C'est l'entreprise EcoCollect Bukavu qui s'en chargera." 
                          : "Uzoaji Umepangwa: Ukusanyaji wa taka nyumbani kwako umepangwa baada ya saa 1. Kampuni ya EcoCollect Bukavu vitafanya uzoaji huo."}
                      </p>
                      <span className="text-[10px] text-slate-400 font-bold block">
                        {lang === 'fr' ? "À l'instant" : "Sasa hivi"}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Special INTERACTIVE Card: Décharge émise as requested by user */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
                }}
                className="space-y-3"
              >
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-wider pl-1">
                  {lang === 'fr' ? "Documents Administratifs" : "Nyaraka za Serikali"}
                </h3>

                <motion.div 
                  whileHover={{ scale: 1.01 }}
                  className={`bg-white border-2 transition-all duration-300 rounded-3xl p-5 shadow-3xs flex flex-col space-y-3.5 text-left ${isDischargeConfirmed ? 'border-emerald-500/40 bg-emerald-50/10' : 'border-amber-500/40 bg-white'}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2.5">
                      <div className={`p-2.5 rounded-xl shrink-0 ${isDischargeConfirmed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                        <FileText className="w-5 h-5 stroke-[2]" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-slate-900 leading-tight uppercase tracking-wider">
                          {lang === 'fr' ? "Décharge de Collecte" : "Stakabadhi ya Taka"}
                        </h4>
                        <span className="text-[9px] font-mono font-bold text-slate-400 block">
                          Ref: DC-2026-904
                        </span>
                      </div>
                    </div>
                    <span className={`text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider ${isDischargeConfirmed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800 animate-pulse'}`}>
                      {isDischargeConfirmed ? (lang === 'fr' ? 'CONFIRMÉ' : 'IMETHIBITISHWA') : (lang === 'fr' ? 'À CONFIRMER' : 'THIBITISHA')}
                    </span>
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed font-semibold">
                    {lang === 'fr' 
                      ? "L'agent d'EcoCollect Bukavu a émis un bon de déchargement officiel certifiant le ramassage de vos déchets ménagers recyclés à votre adresse ce matin."
                      : "Mhudumu wa EcoCollect Bukavu ametoa stakabadhi rasmi ya uzoaji wa taka zilizochaguliwa asubuhi ya leo nyumbani kwako."}
                  </p>

                  {!isDischargeConfirmed ? (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setIsDischargeConfirmed(true);
                        try {
                          localStorage.setItem('ecoTriDechargeConfirmed', 'true');
                        } catch {}
                        triggerToast(lang === 'fr' ? '🎉 Décharge confirmée ! +50 points civiques ajoutés.' : '🎉 Stakabadhi imethibitishwa! +Pointi 50 za raia.');
                      }}
                      className="w-full bg-[#1e8a3b] hover:bg-emerald-700 text-white font-black text-xs py-3 rounded-xl transition-all shadow-md cursor-pointer text-center flex items-center justify-center space-x-2"
                    >
                      <Check className="w-4 h-4" />
                      <span>{lang === 'fr' ? "Confirmer la réception de la décharge" : "Thibitisha mapokezi ya stakabadhi"}</span>
                    </motion.button>
                  ) : (
                    <div className="bg-emerald-100/40 text-emerald-800 border border-emerald-150 p-3 rounded-xl flex items-center justify-center space-x-2 text-xs font-black">
                      <Check className="w-4.5 h-4.5 text-emerald-600 stroke-[3]" />
                      <span>
                        {lang === 'fr' 
                          ? "Vous avez validé cette décharge officielle" 
                          : "Umethibitisha stakabadhi hii rasmi"}
                      </span>
                    </div>
                  )}
                </motion.div>
              </motion.div>

              {/* Group: Hier */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4 } }
                }}
                className="space-y-3"
              >
                <h3 className="text-lg font-black text-slate-900 tracking-tight pl-1">
                  {lang === 'fr' ? "Hier" : "Jana"}
                </h3>

                <motion.div 
                  whileHover={{ scale: 1.01, backgroundColor: "#f8fafc" }}
                  className="bg-white border border-slate-150 rounded-2xl shadow-3xs p-4 flex items-start space-x-4 transition-colors"
                >
                  <div className="p-3 bg-emerald-50 rounded-2xl text-[#1e8a3b] shrink-0">
                    <Trash2 className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <p className="text-slate-800 text-sm font-semibold leading-snug">
                      {lang === 'fr' 
                        ? "Rappel : Sortez vos poubelles pour la collecte de demain matin" 
                        : "Kikumbusho: Toa ndoo zako za takataka kwa ajili ya uzoaji wa kesho asubuhi"}
                    </p>
                    <span className="text-[10px] text-slate-400 font-bold block">
                      {lang === 'fr' ? "Hier" : "Jana"}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}

          {/* TAB 5: PROFIL / HISTORIQUE (Enhanced according to provided high-fidelity mockup) */}
          {activeTab === 'profil' && (
            <motion.div
              key="tab-profil-extended"
              initial="hidden"
              animate="show"
              exit="exit"
              variants={{
                hidden: { opacity: 0, y: 15 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    staggerChildren: 0.08,
                    duration: 0.4,
                    ease: "easeOut"
                  }
                },
                exit: { opacity: 0, y: -15, transition: { duration: 0.2 } }
              }}
              className="-mx-5 -mt-5 px-5 pt-5 pb-12 bg-[#f4faf7] min-h-[calc(100vh-140px)] space-y-5"
            >
              {/* Local header matching the image title exactly */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: -15 },
                  show: { opacity: 1, x: 0 }
                }}
                className="flex items-center space-x-3 pb-1 pt-1 text-left"
              >
                <div className="w-1.5 h-6 bg-[#1e8a3b] rounded-full" />
                <h2 className="text-xl font-black text-[#0d6e2c] tracking-tight">
                  {editRole === 'menage' 
                    ? (lang === 'fr' ? 'Profil du Ménage' : 'Wasifu wa Familia') 
                    : editRole === 'commerce' 
                    ? (lang === 'fr' ? 'Profil du Commerce' : 'Wasifu wa Biashara') 
                    : (lang === 'fr' ? 'Profil de l\'Organisation' : 'Wasifu wa Shirika')}
                </h2>
              </motion.div>

              {/* Main high-fidelity profile info card */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ scale: 1.005 }}
                className="bg-white border border-slate-150/70 rounded-[28px] p-6 shadow-sm relative overflow-hidden flex flex-col space-y-4"
              >
                {/* Mint background top-right decor curve matching mockup */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#eefcf5] rounded-bl-full -mr-3 -mt-3 z-0" />

                {/* ID & Status Row */}
                <div className="flex justify-between items-center z-10 text-left">
                  <span className="font-mono text-[11px] font-black text-slate-400 tracking-wider">
                    ID: {profile.householdId || 'ET-BK-2024-0892'}
                  </span>
                  <span className="inline-flex items-center space-x-1.5 bg-[#eefcf5] text-[#0d6e2c] border border-emerald-100 px-3 py-1 rounded-full text-xs font-black shadow-4xs">
                    <Check className="w-3.5 h-3.5 text-white bg-[#12b76a] rounded-full p-0.5 shrink-0" />
                    <span>{profile.householdStatus || 'Actif'}</span>
                  </span>
                </div>

                {/* Name & Chef Details */}
                <div className="space-y-1.5 text-left pt-2 z-10">
                  <div className="text-xl font-semibold text-slate-500 tracking-tight leading-none">
                    {editRole === 'menage' 
                      ? (lang === 'fr' ? 'Famille' : 'Familia') 
                      : editRole === 'commerce' 
                      ? (lang === 'fr' ? 'Commerce' : 'Biashara') 
                      : (lang === 'fr' ? 'Organisation' : 'Shirika')}
                  </div>
                  <h2 className="text-3xl font-black uppercase text-slate-900 tracking-tight leading-none break-words max-w-[85%]">
                    {editRole === 'menage' ? (profile.familyName || 'MUKANDIRWA') : editCompanyName}
                  </h2>
                  <p className="text-sm font-semibold text-[#1e8a3b] mt-1.5 block leading-tight">
                    <span className="text-slate-400 font-normal">
                      {lang === 'fr' ? 'Responsable : ' : 'Msimamizi : '}
                    </span>
                    {editName}
                  </p>
                </div>

                {/* Three stacked details rows inside containers */}
                <div className="space-y-2.5 pt-4 z-10">
                  {/* Nom de l'organisation ou de l'établissement si applicable */}
                  {editRole !== 'menage' && (
                    <div className="bg-[#f5f8ff] rounded-2xl p-3 flex items-center space-x-4 text-left border border-[#e2eafc]/40">
                      <div className="p-2 bg-white rounded-xl shadow-4xs text-[#1e8a3b] shrink-0">
                        <Building className="w-5 h-5 stroke-[2.2]" />
                      </div>
                      <div>
                        <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide leading-none">
                          {editRole === 'commerce' 
                            ? (lang === 'fr' ? 'Nom du Commerce' : 'Jina la Biashara') 
                            : (lang === 'fr' ? "Nom de l'Organisation" : "Jina la Shirika")}
                        </div>
                        <div className="text-sm font-black text-slate-800 mt-1 leading-none">
                          {editCompanyName}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Telephone */}
                  <div className="bg-[#f5f8ff] rounded-2xl p-3 flex items-center space-x-4 text-left border border-[#e2eafc]/40">
                    <div className="p-2 bg-white rounded-xl shadow-4xs text-[#1e8a3b] shrink-0">
                      <Phone className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide leading-none">
                        {lang === 'fr' ? 'Téléphone' : 'Simu'}
                      </div>
                      <div className="text-sm font-black text-slate-800 font-mono mt-1 leading-none">
                        {profile.phone || editPhone || '+243 812 345 678'}
                      </div>
                    </div>
                  </div>

                  {/* Registered date */}
                  <div className="bg-[#f5f8ff] rounded-2xl p-3 flex items-center space-x-4 text-left border border-[#e2eafc]/40">
                    <div className="p-2 bg-white rounded-xl shadow-4xs text-[#1e8a3b] shrink-0">
                      <Calendar className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide leading-none">
                        {lang === 'fr' ? 'Enregistré le' : 'Alisajiliwa'}
                      </div>
                      <div className="text-sm font-black text-slate-800 mt-1 leading-none">
                        {(() => {
                          const signupDate = profile.createdAt ? new Date(profile.createdAt) : new Date("2023-10-14");
                          try {
                            if (lang === 'fr') {
                              return signupDate.toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric'
                              });
                            } else {
                              const monthsSw = [
                                "Januari", "Februari", "Machi", "Aprili", "Mei", "Juni",
                                "Julai", "Agosti", "Septemba", "Oktoba", "Novemba", "Desemba"
                              ];
                              return `${signupDate.getDate()} ${monthsSw[signupDate.getMonth()]} ${signupDate.getFullYear()}`;
                            }
                          } catch {
                            return lang === 'fr' ? "14 Octobre 2023" : "14 Oktoba 2023";
                          }
                        })()}
                      </div>
                    </div>
                  </div>

                  {/* Composition */}
                  <div className="bg-[#f5f8ff] rounded-2xl p-3 flex items-center space-x-4 text-left border border-[#e2eafc]/40">
                    <div className="p-2 bg-white rounded-xl shadow-4xs text-[#1e8a3b] shrink-0">
                      <Users className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide leading-none">
                        {editRole === 'menage' ? (lang === 'fr' ? 'Composition' : 'Muundo') : (lang === 'fr' ? 'Type d\'activité' : 'Aina ya kazi')}
                      </div>
                      <div className="text-sm font-black text-slate-800 mt-1 leading-none">
                        {editRole === 'menage' 
                          ? `${profile.memberCount || 6} ${lang === 'fr' ? 'membres au foyer' : 'wanachama nyumbani'}`
                          : editRole === 'commerce' ? (lang === 'fr' ? 'Commerce Local' : 'Biashara ya mtaani') : (lang === 'fr' ? 'Organisation Sociale' : 'Shirika')}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Localisation Détaillée Header */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: -15 },
                  show: { opacity: 1, x: 0 }
                }}
                className="flex items-center space-x-2.5 pt-3 px-1 text-left"
              >
                <MapPin className="w-5 h-5 text-[#1e8a3b] shrink-0" />
                <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none">
                  {lang === 'fr' ? 'Localisation Détaillée' : 'Mahali kwa Kina'}
                </h3>
              </motion.div>

              {/* Localisation details card */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 }
                }}
                whileHover={{ scale: 1.005 }}
                className="bg-white border border-slate-150/70 rounded-[28px] p-6 shadow-sm text-left flex flex-col space-y-4 relative overflow-hidden"
              >
                {/* Thin top border accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500/10" />

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block leading-none mb-1.5">
                      {lang === 'fr' ? 'PROVINCE / VILLE' : 'MKOA / MJI'}
                    </span>
                    <span className="font-extrabold text-slate-800 text-sm leading-tight block">
                      {profile.province || 'Sud-Kivu'}, {profile.city || 'Bukavu'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block leading-none mb-1.5">
                      {lang === 'fr' ? 'COMMUNE / QUARTIER' : 'WILAYA / MTAA'}
                    </span>
                    <span className="font-extrabold text-slate-800 text-sm leading-tight block">
                      {editCommune}, {editQuartier}
                    </span>
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-3.5">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block leading-none mb-1.5">
                    {lang === 'fr' ? 'ADRESSE PHYSIQUE' : 'ANUANI YA NYUMBANI'}
                  </span>
                  <span className="font-extrabold text-slate-800 text-sm leading-tight block">
                    {profile.avenue || editAvenue ? `${profile.avenue || editAvenue}, No. ${editHouseNumber || 45}` : 'Avenue de la Résidence, No. 45'}
                  </span>
                </div>

                {/* Light Green Sub-box for Landmark & GPS */}
                <div className="bg-[#eefcf5] border border-[#dcfce7] rounded-2xl p-4 flex flex-col space-y-2 text-left">
                  <div className="flex items-center space-x-2 text-[#0d6e2c]">
                    <div className="bg-white p-1 rounded-lg text-[#0d6e2c] shadow-4xs">
                      <Navigation className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-wider leading-none">
                      {lang === 'fr' ? 'Point de repère & GPS' : 'Kielelezo na GPS'}
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-[#064e40] leading-snug">
                    {profile.landmark || profile.addressLandmark || editLandmark || (lang === 'fr' ? "Près de l'Institut de Bagira" : "Karibu na Chuo cha Bagira")}
                  </div>
                  <div>
                    <span className="inline-flex items-center bg-white text-slate-600 px-2.5 py-1 rounded-md text-[10px] font-mono border border-slate-150/60 font-bold shadow-4xs mt-1">
                      {profile.location?.lat?.toFixed(4) || '-2.5012'}, {profile.location?.lng?.toFixed(4) || '28.8623'}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Action buttons exactly matching the mockup */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 }
                }}
                className="flex flex-col space-y-3 pt-3"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setIsEditProfileModalOpen(true)}
                  className="w-full border-2 border-[#1e8a3b] text-[#1e8a3b] font-black py-3 rounded-full flex items-center justify-center space-x-2 text-sm hover:bg-[#1e8a3b]/5 transition-all shadow-3xs cursor-pointer"
                >
                  <Edit className="w-4 h-4 text-[#1e8a3b]" />
                  <span>{lang === 'fr' ? "Modifier le profil" : "Hariri wasifu"}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => {
                    triggerToast(lang === 'fr' ? "📞 Service support: +243 999 123 456" : "📞 Huduma ya usaidizi: +243 999 123 456");
                  }}
                  className="flex items-center justify-center space-x-2 text-slate-500 hover:text-slate-800 font-extrabold text-xs py-2 cursor-pointer transition-colors"
                >
                  <Headphones className="w-4 h-4 text-slate-400" />
                  <span>{lang === 'fr' ? "Contacter le support" : "Wasiliana na usaidizi"}</span>
                </motion.button>
              </motion.div>

              {/* Directly render the Chronological Timeline history */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 }
                }}
                className="space-y-3.5 text-xs text-slate-800 pt-3"
              >
                <div className="flex items-center justify-between px-1">
                  <span className="font-black text-slate-900 text-sm uppercase tracking-wide flex items-center space-x-1.5">
                    <History className="w-4 h-4 text-[#1e8a3b]" />
                    <span>{lang === 'fr' ? "Aperçu chronologique" : "Kumbukumbu ya matukio"}</span>
                  </span>
                  <span className="text-[10px] bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-bold">
                    {historyItems.length} {lang === 'fr' ? "Actions" : "Matukio"}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {historyItems.map((item) => {
                    return (
                      <motion.div
                        key={item.id}
                        whileHover={{ scale: 1.01, backgroundColor: "#fafdfb" }}
                        className="bg-white border border-slate-150 rounded-2xl p-4 shadow-3xs flex flex-col space-y-2 text-left transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-slate-900 flex items-center space-x-1.5">
                            {item.type === 'report' ? (
                              <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                            ) : item.type === 'passage_ok' ? (
                              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                            ) : item.type === 'passage_fail' ? (
                              <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                            ) : (
                              <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                            )}
                            <span>
                              {lang === 'fr' ? item.title : (
                                item.title.includes("Poubelles Pleines") ? "Ndoo za Takataka Zimejaa" :
                                item.title.includes("Passage Confirmé") ? "Uzoaji Umethibitishwa" :
                                item.title.includes("Signalement Non-Passage") ? "Ripoti ya Gari Kutopita" :
                                "Ripoti mpya"
                              )}
                            </span>
                          </span>

                          <span className="text-[9px] font-bold font-mono text-slate-400">
                            {item.date}
                          </span>
                        </div>

                        <p className="text-slate-600 text-[11px] leading-relaxed font-semibold">
                          {lang === 'fr' ? item.details : (
                            item.details.includes("EcoCollect") && item.details.includes("ramassé") ? "EcoCollect imefanikiwa kutoa takataka mlangoni kwako." :
                            item.details.includes("Non-Passage") ? "Ombi limetumwa kwa viongozi kulalamikia ucheleweshaji." :
                            item.details.includes("Résidence") ? "Maombi yako yamepata kuratibu za GPS kwa wasimamizi." :
                            item.details
                          )}
                        </p>

                        <div className="flex justify-between items-center pt-2 border-t border-slate-50 text-[10px] font-bold leading-none">
                          <span className="text-slate-400">{lang === 'fr' ? "STATUT" : "HALI"}</span>
                          <span className={`px-2.5 py-0.5 rounded-md font-extrabold uppercase ${
                            item.status === 'resolu'
                              ? 'bg-emerald-50 text-emerald-800'
                              : item.status === 'transmis'
                              ? 'bg-orange-50 text-orange-850'
                              : 'bg-amber-50 text-amber-800'
                          }`}>
                            {item.status === 'resolu' ? (lang === 'fr' ? 'Résolu ✔️' : 'Imeamuliwa ✔️') : item.status === 'transmis' ? (lang === 'fr' ? 'Transmis 📨' : 'Imetunwa 📨') : (lang === 'fr' ? 'En Attente' : 'Inangojea')}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* EDIT PROFILE MODAL */}
              <AnimatePresence>
                {isEditProfileModalOpen && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setIsEditProfileModalOpen(false)}
                      className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                    />

                    {/* Modal Card */}
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0, y: 20 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      exit={{ scale: 0.95, opacity: 0, y: 20 }}
                      className="bg-white rounded-[28px] w-full max-w-md p-6 relative shadow-2xl z-50 overflow-y-auto max-h-[90vh] text-left border border-slate-100"
                    >
                      {/* Close button */}
                      <button
                        onClick={() => setIsEditProfileModalOpen(false)}
                        className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>

                      {/* Header */}
                      <div className="mb-5 flex items-center space-x-2.5">
                        <div className="p-2 bg-emerald-50 rounded-xl text-[#1e8a3b]">
                          <Edit className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-lg font-black text-slate-900 leading-tight">
                            {lang === 'fr' ? 'Modifier le profil' : 'Hariri wasifu'}
                          </h3>
                          <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mt-0.5">
                            {lang === 'fr' ? 'Mettre à jour vos informations' : 'Sasisha habari zako'}
                          </p>
                        </div>
                      </div>

                      <form
                        onSubmit={(e) => {
                          handleSaveProfileChanges(e);
                          setIsEditProfileModalOpen(false);
                        }}
                        className="space-y-4"
                      >
                        {editRole !== 'menage' && (
                          <motion.div 
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="space-y-1.5"
                          >
                            <label className="text-[10px] font-black text-[#1e8a3b] uppercase tracking-wide">
                              {lang === 'fr' ? "Nom de l'Entreprise / Etablissement" : "Jina la Kampuni / Biashara"}
                            </label>
                            <input
                              type="text"
                              required
                              value={editCompanyName}
                              onChange={(e) => setEditCompanyName(e.target.value)}
                              className="w-full bg-emerald-50/20 p-3 rounded-xl border border-[#1e8a3b]/30 text-xs focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all font-black text-slate-800"
                            />
                          </motion.div>
                        )}

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                            {translations[lang].nomResponsable}
                          </label>
                          <input
                            type="text"
                            required
                            value={editName}
                            onChange={(e) => setEditName(e.target.value)}
                            className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all font-bold text-slate-800"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                              {translations[lang].typeResident}
                            </label>
                            <select
                              value={editRole}
                              onChange={(e) => setEditRole(e.target.value as any)}
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all font-bold text-slate-700 cursor-pointer"
                            >
                              <option value="menage">{translations[lang].menage}</option>
                              <option value="commerce">{translations[lang].commerce}</option>
                              <option value="organisation">{translations[lang].entreprise}</option>
                            </select>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                              {translations[lang].telephone}
                            </label>
                            <input
                              type="text"
                              required
                              value={editPhone}
                              onChange={(e) => setEditPhone(e.target.value)}
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all font-mono font-bold text-slate-800"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                              {translations[lang].editCommuneLabel}
                            </label>
                            <select
                              value={editCommune}
                              onChange={(e) => setEditCommune(e.target.value)}
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all font-semibold text-slate-800 cursor-pointer"
                            >
                              <option value="Bagira">Bagira</option>
                              <option value="Ibanda">Ibanda</option>
                              <option value="Kadutu">Kadutu</option>
                            </select>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                              {translations[lang].editQuartierLabel}
                            </label>
                            <input
                              type="text"
                              required
                              value={editQuartier}
                              onChange={(e) => setEditQuartier(e.target.value)}
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all font-semibold text-slate-800"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          <div className="col-span-2 space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                              {translations[lang].avenueRueLabel}
                            </label>
                            <input
                              type="text"
                              required
                              value={editAvenue}
                              onChange={(e) => setEditAvenue(e.target.value)}
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all font-semibold text-slate-800"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                              {translations[lang].numMaisonLabel}
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="Ex: 12"
                              value={editHouseNumber}
                              onChange={(e) => setEditHouseNumber(e.target.value)}
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all font-bold text-slate-900"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                            {translations[lang].represLabel}
                          </label>
                          <input
                            type="text"
                            placeholder={translations[lang].represPlaceholder}
                            value={editLandmark}
                            onChange={(e) => setEditLandmark(e.target.value)}
                            className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all font-semibold text-slate-800"
                          />
                        </div>

                        <div className="flex space-x-2 pt-2">
                          <button
                            type="button"
                            onClick={() => setIsEditProfileModalOpen(false)}
                            className="flex-1 border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs py-3 rounded-xl transition-all cursor-pointer text-center"
                          >
                            {lang === 'fr' ? 'Annuler' : 'Ghairi'}
                          </button>
                          <button
                            type="submit"
                            className="flex-1 bg-[#1e8a3b] hover:bg-emerald-700 text-white font-black text-xs py-3 rounded-xl transition-all shadow-sm cursor-pointer text-center font-sans tracking-wide"
                          >
                            {translations[lang].saveModif}
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {/* TAB 6: BOUTIQUE ÉCOLOGIQUE & VALORISATION DES DÉCHETS */}
          {activeTab === 'boutique' && (
            <motion.div
              key="tab-boutique-eco"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-6 pb-28 text-left"
            >
              {/* Header Title with Back Button */}
              <div className="flex items-center justify-between pb-1">
                <button
                  onClick={() => setActiveTab('accueil')}
                  className="flex items-center space-x-1.5 text-xs font-black text-[#1e8a3b] bg-emerald-50 hover:bg-emerald-100 py-2 px-3 rounded-xl transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{lang === 'fr' ? 'Retour' : 'Rudi'}</span>
                </button>
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-[#e0ecfc] text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-wider">
                    {lang === 'fr' ? 'Eco-Boutique Bukavu' : 'Soko la Eco-Tri'}
                  </div>
                </div>
              </div>

              {/* Title and Intro */}
              <motion.div 
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="space-y-1"
              >
                <div className="flex items-center space-x-2">
                  <div className="p-2.5 bg-emerald-50 text-[#1e8a3b] rounded-2xl">
                    <Store className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-slate-900 tracking-tight font-sans">
                      {lang === 'fr' ? 'Éco-Boutique Bukavu' : 'Soko la Kiekologia'}
                    </h2>
                    <span className="text-[10px] font-black text-[#1e8a3b] uppercase tracking-wider block">
                      {lang === 'fr' ? 'Valorisation & Énergie propre' : 'Nishati Safi & Ujenzi'}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* CIRCULAR ECONOMY MISSION BANNER */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-950 text-white p-5 rounded-[28px] relative overflow-hidden shadow-md border border-emerald-800/20"
              >
                <div className="absolute top-0 right-0 -mt-6 -mr-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl" />
                <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-28 h-28 bg-emerald-400/5 rounded-full blur-2xl" />
                
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center space-x-1.5">
                    <span className="px-2 py-0.5 bg-emerald-500/25 border border-emerald-400/30 rounded-md text-[9px] font-extrabold uppercase tracking-widest text-emerald-300">
                      Circular Economy 🌱
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <h3 className="text-sm font-black tracking-tight leading-snug">
                    {lang === 'fr' 
                      ? 'De nos caniveaux à votre foyer !' 
                      : 'Kutoka mitaroni hadi jikoni kwako!'}
                  </h3>
                  <p className="text-[11px] text-emerald-100/90 leading-relaxed font-semibold">
                    {lang === 'fr'
                      ? "Chaque achat de produit recyclé finance directement le travail d'assainissement d'EcoCollect à Bukavu et préserve les forêts du Kivu en évitant l'usage du charbon de bois."
                      : "Kila ununuzi wa bidhaa zilizorejelezwa unasaidia kazi ya usafi wa EcoCollect huko Bukavu na kulinda misitu dhidi ya ukataji ovyo wa mkaa."}
                  </p>
                </div>
              </motion.div>

              {/* TOP EXPLANATORY VIDEOS SECTION */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="space-y-3 bg-white border border-slate-100 p-4 rounded-[28px] shadow-3xs text-left"
              >
                <div className="flex items-center space-x-1.5 px-1">
                  <Play className="w-4 h-4 text-[#1e8a3b] fill-[#1e8a3b]" />
                  <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider font-sans">
                    {lang === 'fr' ? 'Vidéos explicatives des écoproduits' : 'Video za maelezo ya bidhaa'}
                  </h3>
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                </div>
                <div className="flex space-x-3 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
                  {ECO_PRODUCTS.map((prod) => {
                    const isPlaying = playingVideo === prod.id;
                    return (
                      <div 
                        key={prod.id} 
                        className="min-w-[195px] w-[195px] shrink-0 bg-slate-950 text-white rounded-2xl border border-slate-800 p-3 flex flex-col justify-between relative overflow-hidden shadow-xs"
                      >
                        {isPlaying ? (
                          <div className="space-y-2 flex flex-col justify-between h-full">
                            <div className="h-20 bg-slate-900 rounded-lg flex flex-col justify-between p-2 relative border border-slate-800">
                              <div className="flex items-center justify-between text-[8px] font-mono">
                                <span className="text-[#58e08d] font-bold flex items-center space-x-1">
                                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                  <span>LECTURE...</span>
                                </span>
                                <span>{prod.videoDuration}</span>
                              </div>
                              <div className="flex justify-center space-x-0.5 h-4 my-1">
                                {[1, 2, 3, 4, 5].map((bar) => (
                                  <motion.div
                                    key={bar}
                                    animate={{ height: [4, 16, 4] }}
                                    transition={{ duration: 0.6 + bar * 0.1, repeat: Infinity, ease: "easeInOut" }}
                                    className="w-0.5 bg-[#58e08d]"
                                  />
                                ))}
                              </div>
                              <div className="w-full bg-white/15 h-1 rounded-full overflow-hidden">
                                <div className="bg-[#58e08d] h-full" style={{ width: `${videoProgress}%` }} />
                              </div>
                            </div>
                            <div className="flex items-center justify-between text-[10px] pt-1">
                              <span className="font-bold text-emerald-400 font-mono">{videoProgress}%</span>
                              <button
                                onClick={(e) => { e.stopPropagation(); setPlayingVideo(null); }}
                                className="text-[9px] font-black bg-white/10 hover:bg-white/20 text-white px-2 py-0.5 rounded-md cursor-pointer"
                              >
                                {lang === 'fr' ? 'Arrêter' : 'Simamisha'}
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div 
                            onClick={() => {
                              setPlayingVideo(prod.id);
                              pushLogToConsole('SUCCESS', `Explanatory video started: ${prod.id}`);
                            }}
                            className="cursor-pointer group flex flex-col h-full justify-between space-y-2"
                          >
                            <div className="relative h-20 bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center border border-slate-800">
                              <img src={prod.image} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-300" />
                              <div className="absolute inset-0 bg-slate-950/40" />
                              <div className="w-8 h-8 rounded-full bg-emerald-600/95 text-white flex items-center justify-center shadow-md relative z-10 group-hover:scale-110 transition-transform">
                                <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                              </div>
                              <span className="absolute bottom-1 right-1 bg-black/60 px-1 py-0.5 rounded text-[8px] font-mono text-slate-300">{prod.videoDuration}</span>
                            </div>
                            <div className="text-left">
                              <span className="text-[10px] font-black text-white block truncate leading-tight group-hover:text-emerald-300 transition-colors">
                                {lang === 'fr' ? prod.nameFr : prod.nameSw}
                              </span>
                              <span className="text-[8px] text-slate-400 block truncate leading-none mt-1">
                                {lang === 'fr' ? prod.videoTitleFr : prod.videoTitleSw}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Search Bar & Categories */}
              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    placeholder={lang === 'fr' ? 'Rechercher briquettes, pavés, carbokina...' : 'Tafuta bidhaa hapa...'}
                    value={boutiqueSearch}
                    onChange={(e) => setBoutiqueSearch(e.target.value)}
                    className="w-full bg-slate-50 p-4 pl-11 pr-10 rounded-2xl border border-slate-150 text-xs font-semibold focus:ring-1 focus:ring-[#1e8a3b] focus:outline-none focus:bg-white transition-all text-slate-800"
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-450">
                    <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                  </div>
                  {boutiqueSearch && (
                    <button
                      onClick={() => setBoutiqueSearch('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Categories badges */}
                <div className="flex items-center space-x-1.5 overflow-x-auto pb-1.5 no-scrollbar scroll-smooth">
                  <button
                    onClick={() => setActiveBoutiqueCategory('all')}
                    className={`px-3.5 py-2.5 rounded-xl text-[10px] font-black tracking-wide shrink-0 transition-all uppercase cursor-pointer flex items-center space-x-1.5 ${
                      activeBoutiqueCategory === 'all'
                        ? 'bg-[#1e8a3b] text-white shadow-sm ring-2 ring-emerald-500/20'
                        : 'bg-slate-50 text-slate-500 border border-slate-150 hover:bg-slate-100'
                    }`}
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>{lang === 'fr' ? 'Tout' : 'Zote'}</span>
                  </button>
                  <button
                    onClick={() => setActiveBoutiqueCategory('energie')}
                    className={`px-3.5 py-2.5 rounded-xl text-[10px] font-black tracking-wide shrink-0 transition-all uppercase cursor-pointer flex items-center space-x-1.5 ${
                      activeBoutiqueCategory === 'energie'
                        ? 'bg-[#1e8a3b] text-white shadow-sm ring-2 ring-emerald-500/20'
                        : 'bg-slate-50 text-slate-500 border border-slate-150 hover:bg-slate-100'
                    }`}
                  >
                    <Flame className="w-3.5 h-3.5 text-orange-500" />
                    <span>{lang === 'fr' ? 'Énergie / Cuisson' : 'Nishati'}</span>
                  </button>
                  <button
                    onClick={() => setActiveBoutiqueCategory('construction')}
                    className={`px-3.5 py-2.5 rounded-xl text-[10px] font-black tracking-wide shrink-0 transition-all uppercase cursor-pointer flex items-center space-x-1.5 ${
                      activeBoutiqueCategory === 'construction'
                        ? 'bg-[#1e8a3b] text-white shadow-sm ring-2 ring-emerald-500/20'
                        : 'bg-slate-50 text-slate-500 border border-slate-150 hover:bg-slate-100'
                    }`}
                  >
                    <Building className="w-3.5 h-3.5 text-blue-500" />
                    <span>{lang === 'fr' ? 'Construction' : 'Ujenzi'}</span>
                  </button>
                  <button
                    onClick={() => setActiveBoutiqueCategory('recyclage')}
                    className={`px-3.5 py-2.5 rounded-xl text-[10px] font-black tracking-wide shrink-0 transition-all uppercase cursor-pointer flex items-center space-x-1.5 ${
                      activeBoutiqueCategory === 'recyclage'
                        ? 'bg-[#1e8a3b] text-white shadow-sm ring-2 ring-emerald-500/20'
                        : 'bg-slate-50 text-slate-500 border border-slate-150 hover:bg-slate-100'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{lang === 'fr' ? 'Valorisation' : 'Urejelezaji'}</span>
                  </button>
                </div>
              </div>

              {/* Order Simulator Banner */}
              {Object.keys(boutiqueCart).length > 0 && (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-emerald-900 text-white rounded-3xl p-4 shadow-md flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-emerald-300 block tracking-wider leading-none">
                      {lang === 'fr' ? 'Votre simulateur de commande' : 'Kikokotoo cha Agizo lako'}
                    </span>
                    <span className="text-xs font-black block mt-1">
                      {Object.values(boutiqueCart).reduce((a: number, b: number) => a + b, 0)} {lang === 'fr' ? 'produits sélectionnés' : 'bidhaa zilizochaguliwa'}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOrderModalOpen(true)}
                    className="bg-[#58e08d] text-emerald-950 font-black text-xs px-4 py-2.5 rounded-xl hover:bg-white transition-all cursor-pointer shadow-sm"
                  >
                    {lang === 'fr' ? 'Calculer le coût ➔' : 'Kikokotoo cha Bei ➔'}
                  </button>
                </motion.div>
              )}

              {/* Product Grid */}
              <div className="space-y-6">
                {ECO_PRODUCTS.filter((prod) => {
                  if (activeBoutiqueCategory !== 'all' && prod.category !== activeBoutiqueCategory) {
                    return false;
                  }
                  if (boutiqueSearch) {
                    const searchLower = boutiqueSearch.toLowerCase();
                    const matchFr = prod.nameFr.toLowerCase().includes(searchLower) || prod.descriptionFr.toLowerCase().includes(searchLower);
                    const matchSw = prod.nameSw.toLowerCase().includes(searchLower) || prod.descriptionSw.toLowerCase().includes(searchLower);
                    return matchFr || matchSw;
                  }
                  return true;
                }).map((product) => {
                  const quantityInCart = boutiqueCart[product.id] || 0;
                  return (
                    <motion.div
                      key={product.id}
                      className="bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col relative"
                    >
                      {/* Product image with header overlays */}
                      <div className="relative h-48 w-full bg-slate-100 overflow-hidden group">
                        <img
                          src={(activeProductImageTab[product.id] === 'factory' && product.factoryImage) ? product.factoryImage : product.image}
                          alt={lang === 'fr' ? product.nameFr : product.nameSw}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />

                        {/* Badges on top of image */}
                        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
                          <span className="bg-emerald-600 text-white font-black text-[8px] px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                            {lang === 'fr' ? product.category : product.category}
                          </span>
                          <span className="bg-white/95 text-slate-800 font-extrabold text-[8px] px-2 py-1 rounded-lg shadow-sm flex items-center space-x-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span>{lang === 'fr' ? '100% Bukavu' : '100% Bukavu'}</span>
                          </span>
                        </div>

                        {/* If product has factory image (like Carbokina & Pharmakina), show photo switcher */}
                        {product.factoryImage && (
                          <div className="absolute top-3.5 right-24 flex items-center bg-slate-950/80 backdrop-blur-md p-0.5 rounded-xl border border-white/20">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveProductImageTab(prev => ({ ...prev, [product.id]: 'product' }));
                              }}
                              className={`px-2 py-1 rounded-lg text-[9px] font-black tracking-tight transition-all cursor-pointer ${
                                (activeProductImageTab[product.id] !== 'factory')
                                  ? 'bg-emerald-500 text-slate-950 shadow-xs'
                                  : 'text-slate-300 hover:text-white'
                              }`}
                            >
                              Carbokina
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveProductImageTab(prev => ({ ...prev, [product.id]: 'factory' }));
                              }}
                              className={`px-2 py-1 rounded-lg text-[9px] font-black tracking-tight transition-all cursor-pointer ${
                                activeProductImageTab[product.id] === 'factory'
                                  ? 'bg-emerald-500 text-slate-950 shadow-xs'
                                  : 'text-slate-300 hover:text-white'
                              }`}
                            >
                              Pharmakina
                            </button>
                          </div>
                        )}

                        {/* Title & tag over image */}
                        <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                          <h3 className="text-base font-black tracking-tight leading-snug flex items-center space-x-1.5">
                            <span>{lang === 'fr' ? product.nameFr : product.nameSw}</span>
                            {activeProductImageTab[product.id] === 'factory' && (
                              <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-1.5 py-0.5 rounded-md">
                                Usine Pharmakina
                              </span>
                            )}
                          </h3>
                          <p className="text-[10px] text-emerald-300 font-bold tracking-wide mt-0.5 opacity-95">
                            {lang === 'fr' ? product.tagFr : product.tagSw}
                          </p>
                        </div>

                        {/* Price Tag Overlay */}
                        <div className="absolute top-3.5 right-3.5 bg-slate-900/90 backdrop-blur-md border border-slate-700/50 text-white px-2.5 py-1.5 rounded-xl shadow-md text-right">
                          <span className="block text-[8px] font-extrabold text-emerald-400 uppercase tracking-widest leading-none">Prix</span>
                          <span className="text-xs font-black tracking-tight mt-0.5 block font-mono">
                            {product.price} {product.currency} <span className="text-[9px] font-normal text-slate-300">/{product.unit}</span>
                          </span>
                        </div>
                      </div>

                      {/* Description and Content */}
                      <div className="p-5 space-y-4">
                        {/* Authentic Bukavu Origin Location Tag */}
                        {product.originFr && (
                          <div className="flex items-center space-x-2 text-[10px] text-emerald-800 bg-emerald-50/70 border border-emerald-200/60 px-3 py-2 rounded-xl text-left font-semibold">
                            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{lang === 'fr' ? product.originFr : product.originSw}</span>
                          </div>
                        )}

                        <p className="text-slate-600 text-xs leading-relaxed font-semibold bg-transparent text-left">
                          {lang === 'fr' ? product.descriptionFr : product.descriptionSw}
                        </p>

                        {/* Special Industrial Showcase for Pharmakina Bukavu when viewing Carbokina */}
                        {product.id === 'carbokina' && product.factoryImage && (
                          <div className="bg-slate-950 text-white rounded-2xl overflow-hidden border border-slate-800 shadow-sm text-left">
                            <div className="relative h-32 w-full overflow-hidden">
                              <img
                                src={product.factoryImage}
                                alt="Usine Pharmakina Bukavu"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                              <div className="absolute top-2.5 left-2.5 bg-emerald-600 text-white font-black text-[8px] px-2 py-0.5 rounded-md uppercase tracking-wider">
                                Site Industriel Bukavu
                              </div>
                              <div className="absolute bottom-2 left-2.5 right-2.5">
                                <span className="text-xs font-black text-white block">
                                  🏭 Usine Pharmakina S.A. Bukavu
                                </span>
                                <span className="text-[9px] text-emerald-300 font-medium block">
                                  Avenue d'Uvira, Ibanda - Valorisation énergétique des écorces de quinquina
                                </span>
                              </div>
                            </div>
                            <div className="p-3 text-[10px] text-slate-300 leading-relaxed space-y-1">
                              <p>
                                🌿 <b>Origine pharmaceutique Bukavu :</b> Le <b>Carbokina</b> est le charbon médical actif (400mg) emblématique produit à Bukavu par les laboratoires de la <b>Pharmakina S.A.</b> (Avenue d'Uvira). Il est reconnu pour adsorber efficacement les toxines digestives, apaiser les gastrites, l'aérophagie et les ballonnements.
                              </p>
                            </div>
                          </div>
                        )}

                        {/* WHY USE THIS PRODUCT SECTION */}
                        <div className="bg-emerald-50/40 border border-emerald-100/50 rounded-2xl p-4 text-left">
                          <h4 className="text-[11px] text-[#1e8a3b] font-black uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                            <span>{lang === 'fr' ? "Pourquoi l'utiliser ?" : "Kwa nini uitumie?"}</span>
                          </h4>
                          <ul className="space-y-1.5">
                            {(lang === 'fr' ? product.whyUseFr : product.whyUseSw).map((bullet, idx) => (
                              <li key={idx} className="text-xs font-bold text-slate-700 flex items-start space-x-2 leading-relaxed">
                                <span className="text-emerald-500 select-none shrink-0">•</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* SUPPLIERS (FOURNISSEURS) SECTION */}
                        <div className="space-y-2.5 pt-1.5">
                          <h4 className="text-[11px] text-slate-400 font-black uppercase tracking-wider block text-left">
                            📍 {lang === 'fr' ? 'Points de Production & Distribution Agréés' : 'Vituo vya Uzalishaji na Usambazaji vilivyoidhinishwa'}
                          </h4>
                          <div className="space-y-2">
                            {product.suppliers.map((supplier, sIdx) => (
                              <div
                                key={sIdx}
                                className="p-3 bg-slate-50 border border-slate-150 rounded-2xl flex flex-col space-y-1 text-left"
                              >
                                <div className="flex items-start justify-between">
                                  <div>
                                    <span className="text-xs font-black text-slate-800 block">
                                      {supplier.name}
                                    </span>
                                    <span className="text-[10px] text-slate-500 block leading-normal font-semibold mt-0.5">
                                      🗺️ {lang === 'fr' ? supplier.locationFr : supplier.locationSw}
                                    </span>
                                    <span className="text-[9px] text-slate-400 block font-bold uppercase mt-0.5">
                                      🕒 {lang === 'fr' ? `Heures: ${supplier.hours}` : `Saa: ${supplier.hours}`}
                                    </span>
                                  </div>
                                  <span className="bg-emerald-50 text-[#1e8a3b] border border-emerald-100 text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-md shrink-0">
                                    {lang === 'fr' ? 'Cité' : 'Iliyotajwa'}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* ORDER SIMULATOR CALCULATOR ROW */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                            {lang === 'fr' ? 'Calculer mes besoins' : 'Kikokotoo cha bidhaa'}
                          </span>
                          <div className="flex items-center space-x-2">
                            {quantityInCart > 0 ? (
                              <div className="flex items-center space-x-2 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-xl">
                                <button
                                  onClick={() => {
                                    setBoutiqueCart((prev) => {
                                      const next = { ...prev };
                                      if (next[product.id] <= 1) {
                                        delete next[product.id];
                                      } else {
                                        next[product.id]--;
                                      }
                                      return next;
                                    });
                                  }}
                                  className="w-5 h-5 bg-white rounded-md border border-slate-200 text-[#1e8a3b] font-black flex items-center justify-center text-xs cursor-pointer hover:bg-slate-50"
                                >
                                  -
                                </button>
                                <span className="text-xs font-black text-slate-800 w-4 text-center font-mono">{quantityInCart}</span>
                                <button
                                  onClick={() => {
                                    setBoutiqueCart((prev) => ({
                                      ...prev,
                                      [product.id]: (prev[product.id] || 0) + 1
                                    }));
                                  }}
                                  className="w-5 h-5 bg-white rounded-md border border-slate-200 text-[#1e8a3b] font-black flex items-center justify-center text-xs cursor-pointer hover:bg-slate-50"
                                >
                                  +
                                </button>
                                <span className="text-[10px] text-slate-400 font-extrabold uppercase ml-1">{product.unit}</span>
                              </div>
                            ) : (
                              <button
                                onClick={() => {
                                  setBoutiqueCart((prev) => ({
                                    ...prev,
                                    [product.id]: 1
                                  }));
                                  triggerToast(lang === 'fr' ? 'Produit ajouté au simulateur !' : 'Bidhaa imeongezwa!');
                                }}
                                className="bg-[#1e8a3b]/5 hover:bg-[#1e8a3b]/10 text-[#1e8a3b] font-black text-[10px] py-1.5 px-3 rounded-lg border border-[#1e8a3b]/20 transition-all cursor-pointer"
                              >
                                {lang === 'fr' ? 'Simuler un achat' : 'Hesabu ununuzi'}
                              </button>
                            )}
                          </div>
                        </div>

                        {/* CENTRALIZED ORDER BUTTON */}
                        <div className="pt-2 border-t border-slate-100 flex flex-col space-y-1 text-left">
                          <button
                            onClick={() => {
                              setSelectedProductForOrder(product);
                              pushLogToConsole('SUCCESS', `Initiating EcoTri order for product: ${product.id}`);
                            }}
                            className="w-full bg-[#1e8a3b] hover:bg-emerald-700 text-white font-black text-xs py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer uppercase font-sans tracking-wider"
                          >
                            <ShoppingBag className="w-4 h-4 text-white" />
                            <span>{lang === 'fr' ? 'Commander via EcoTri' : 'Agiza kupitia EcoTri'}</span>
                          </button>
                          <span className="text-[9px] text-slate-400 font-bold text-center mt-1">
                            {lang === 'fr' 
                              ? 'Toutes les commandes sont centralisées et garanties par EcoTri Bukavu'
                              : 'Maagizo yote yanaratibiwa na kuhakikishwa na EcoTri Bukavu'}
                          </span>
                        </div>

                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* WHY RECYCLE & CHOOSE ECO PRODUCTS FAQ CARD */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 }
                }}
                className="bg-white border border-slate-150 rounded-[28px] p-6 shadow-sm text-left flex flex-col space-y-3 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#1e8a3b]" />
                
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-emerald-50 text-[#1e8a3b] rounded-xl">
                    <Info className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="text-md font-black text-slate-900 tracking-tight leading-none">
                      {lang === 'fr' ? 'Lutte contre la déforestation' : 'Ulinzi wa mazingira'}
                    </h3>
                    <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider mt-1">
                      {lang === 'fr' ? 'Sauver les forêts du Kivu' : 'Kulinda misitu ya Kivu'}
                    </p>
                  </div>
                </div>

                <p className="text-slate-600 text-xs leading-relaxed font-semibold">
                  {lang === 'fr'
                    ? "Chaque sac de briquettes ou de Carbokina utilisé à Bukavu évite la coupe d'arbres de montagne essentiels au microclimat local et protège la biodiversité unique du Parc National de Kahuzi-Biega (gorilles de plaine)."
                    : "Kila mfuko wa boflo au Carbokina kunaotumiwa Bukavu unazuia kukatwa kwa miti ya milimani ambayo ni muhimu kwa hali ya hewa ya hapa na kulinda wanyama wa kipekee kama vile sokwe wa Kahuzi-Biega."}
                </p>
              </motion.div>
            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* STICKY BOTTOM TABS - Premium Organic Notch Design matching the uploaded reference image */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 max-w-md mx-auto h-[84px] bg-transparent pointer-events-none select-none">
        {/* Dynamic notched backdrop mimicking the custom notch curve using high-performance SVG with drop shadow */}
        <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-auto">
          <svg 
            viewBox="0 0 448 84" 
            fill="white" 
            className="w-full h-full drop-shadow-[0_-8px_20px_rgba(0,0,0,0.06)] filter"
            preserveAspectRatio="none"
          >
            <path 
              d="M 0 24 
                 C 0 10.7, 10.7 0, 24 0 
                 L 168 0 
                 C 188 0, 188 36, 224 36 
                 C 260 36, 260 0, 280 0 
                 L 424 0 
                 C 437.3 0, 448 10.7, 448 24 
                 L 448 84 
                 L 0 84 
                 Z" 
            />
          </svg>
        </div>

        {/* Active interactive items container */}
        <div className="absolute inset-x-0 bottom-3 top-0 flex items-end pointer-events-auto px-4">
          
          {/* Left Wing Tabs: Home & Track */}
          <div className="flex-1 flex justify-around items-center h-16 pr-8">
            {/* Tab 1: Accueil */}
            <button
              onClick={() => setActiveTab('accueil')}
              className={`flex flex-col items-center justify-center space-y-1.5 py-1.5 flex-1 transition-all duration-200 relative cursor-pointer ${
                activeTab === 'accueil'
                  ? 'text-[#1e8a3b]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home className={`w-5.5 h-5.5 transition-transform duration-200 ${activeTab === 'accueil' ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'}`} />
              <span className={`text-[10px] tracking-tight font-sans transition-all duration-200 ${activeTab === 'accueil' ? 'font-black text-[#1e8a3b]' : 'font-bold text-slate-400/90'}`}>
                {lang === 'fr' ? 'Accueil' : 'Nyumbani'}
              </span>
              {activeTab === 'accueil' && (
                <span className="absolute bottom-[-4px] w-1.5 h-1.5 rounded-full bg-[#1e8a3b]" />
              )}
            </button>

            {/* Tab 2: Suivi */}
            <button
              onClick={() => setActiveTab('suivi')}
              className={`flex flex-col items-center justify-center space-y-1.5 py-1.5 flex-1 transition-all duration-200 relative cursor-pointer ${
                activeTab === 'suivi'
                  ? 'text-[#1e8a3b]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Truck className={`w-5.5 h-5.5 transition-transform duration-200 ${activeTab === 'suivi' ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'}`} />
              <span className={`text-[10px] tracking-tight font-sans transition-all duration-200 ${activeTab === 'suivi' ? 'font-black text-[#1e8a3b]' : 'font-bold text-slate-400/90'}`}>
                {lang === 'fr' ? 'Suivi' : 'Ufuatiliaji'}
              </span>
              {activeTab === 'suivi' && (
                <span className="absolute bottom-[-4px] w-1.5 h-1.5 rounded-full bg-[#1e8a3b]" />
              )}
            </button>
          </div>

          {/* Center Floating Active Action: Signaler (Dipped exquisitely into the notch) */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-5 flex flex-col items-center">
            <button
              onClick={() => setActiveTab('signaler')}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 transform border-4 border-white shadow-xl cursor-pointer ${
                activeTab === 'signaler'
                  ? 'bg-gradient-to-br from-[#1e8a3b] to-[#126e30] text-white scale-110 ring-4 ring-emerald-500/15'
                  : 'bg-slate-900 text-white hover:scale-105 active:scale-95'
              }`}
            >
              <AlertCircle className={`w-[25px] h-[25px] transition-transform duration-300 ${activeTab === 'signaler' ? 'stroke-[2.6] rotate-12' : 'stroke-[2]'}`} />
            </button>
            <span className={`text-[10px] font-sans tracking-tight font-black transition-colors duration-250 mt-1 uppercase ${
              activeTab === 'signaler' ? 'text-[#1e8a3b]' : 'text-slate-450'
            }`}>
              {lang === 'fr' ? 'Signaler' : 'Ripoti'}
            </span>
          </div>

          {/* Right Wing Tabs: Messages & Profil */}
          <div className="flex-1 flex justify-around items-center h-16 pl-8">
            {/* Tab 4: Notifications */}
            <button
              onClick={() => setActiveTab('messages')}
              className={`flex flex-col items-center justify-center space-y-1.5 py-1.5 flex-1 transition-all duration-200 relative cursor-pointer ${
                activeTab === 'messages'
                  ? 'text-[#1e8a3b]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="relative">
                <Bell className={`w-5.5 h-5.5 transition-transform duration-200 ${activeTab === 'messages' ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'}`} />
                {notificationsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                )}
              </div>
              <span className={`text-[10px] tracking-tight font-sans transition-all duration-200 ${activeTab === 'messages' ? 'font-black text-[#1e8a3b]' : 'font-bold text-slate-400/90'}`}>
                {lang === 'fr' ? 'Notifications' : 'Taarifa'}
              </span>
              {activeTab === 'messages' && (
                <span className="absolute bottom-[-4px] w-1.5 h-1.5 rounded-full bg-[#1e8a3b]" />
              )}
            </button>

            {/* Tab 5: Profil */}
            <button
              onClick={() => setActiveTab('profil')}
              className={`flex flex-col items-center justify-center space-y-1.5 py-1.5 flex-1 transition-all duration-200 relative cursor-pointer ${
                activeTab === 'profil'
                  ? 'text-[#1e8a3b]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <User className={`w-5.5 h-5.5 transition-transform duration-200 ${activeTab === 'profil' ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'}`} />
              <span className={`text-[10px] tracking-tight font-sans transition-all duration-200 ${activeTab === 'profil' ? 'font-black text-[#1e8a3b]' : 'font-bold text-slate-400/90'}`}>
                {lang === 'fr' ? 'Profil' : 'Maelezo'}
              </span>
              {activeTab === 'profil' && (
                <span className="absolute bottom-[-4px] w-1.5 h-1.5 rounded-full bg-[#1e8a3b]" />
              )}
            </button>
          </div>

        </div>
      </footer>

      {/* Immersive Camera Interface Modal */}
      <AnimatePresence>
        {activeCameraTarget && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-6 max-w-md mx-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center space-x-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-mono tracking-widest uppercase font-bold text-neutral-300">
                  {lang === 'fr' ? 'Appareil Photo' : 'Kamera'}
                </span>
              </div>
              <button
                onClick={closeCamera}
                className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Viewfinder Area */}
            <div className="relative flex-1 my-4 bg-neutral-900 rounded-3xl overflow-hidden flex items-center justify-center border border-neutral-800 shadow-inner">
              {cameraLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2 text-neutral-450">
                  <Loader2 className="w-8 h-8 animate-spin text-[#1e8a3b]" />
                  <span className="text-xs font-semibold">{lang === 'fr' ? 'Démarrage...' : 'Kuanzisha...'}</span>
                </div>
              )}

              {cameraError ? (
                <div className="p-6 text-center space-y-4">
                  <p className="text-xs text-neutral-300 leading-relaxed">{cameraError}</p>
                  <label
                    htmlFor="camera-file-fallback"
                    className="inline-flex items-center bg-[#1e8a3b] hover:bg-[#135d26] text-white font-extrabold text-xs px-5 py-2.5 rounded-xl cursor-pointer shadow-md transition-colors"
                  >
                    {lang === 'fr' ? 'Sélectionner un fichier' : 'Chagua faili hapa'}
                  </label>
                </div>
              ) : (
                <>
                  <video
                    id="camera-viewfinder"
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                    ref={(el) => {
                      if (el && cameraStream) {
                        el.srcObject = cameraStream;
                      }
                    }}
                  />
                  {/* Viewfinder crosshair overlays to look like an official camera app */}
                  <div className="absolute inset-4 border border-white/10 pointer-events-none rounded-2xl flex items-center justify-center">
                    <div className="w-8 h-[1px] bg-white/20" />
                    <div className="h-8 w-[1px] bg-white/20 absolute" />
                  </div>
                </>
              )}
            </div>

            {/* Bottom Actions Row */}
            <div className="flex items-center justify-between px-2 pb-4 space-x-3">
              {/* Fallback File Select Uploader Button */}
              <div className="flex flex-col items-center">
                <input
                  type="file"
                  id="camera-file-fallback"
                  accept="image/*"
                  onChange={handleFileFallbackChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => document.getElementById('camera-file-fallback')?.click()}
                  className="p-3.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded-full transition-all cursor-pointer shadow-md border border-neutral-700/50"
                  title={lang === 'fr' ? 'Importer un fichier' : 'Pakia faili'}
                >
                  <Plus className="w-5 h-5 stroke-[2.5]" />
                </button>
                <span className="text-[9px] text-neutral-400 font-bold mt-1">
                  {lang === 'fr' ? 'Galerie' : 'Nyaraka'}
                </span>
              </div>

              {/* Shutter button styled as a REAL primary action button as seen in the rest of the application */}
              <button
                type="button"
                disabled={!!cameraError || cameraLoading || !cameraStream}
                onClick={captureSnapshot}
                className="flex-1 bg-gradient-to-r from-[#1e8a3b] to-[#126e30] hover:from-[#135d26] hover:to-[#0f461e] active:scale-95 disabled:opacity-40 disabled:pointer-events-none text-white font-extrabold text-xs py-3.5 px-4 rounded-xl shadow-md border border-emerald-600/20 flex items-center justify-center space-x-2 transition-all cursor-pointer text-center uppercase"
              >
                <Camera className="w-4 h-4 text-emerald-200" />
                <span>{lang === 'fr' ? 'Prendre la photo' : 'Piga Picha'}</span>
              </button>

              {/* Back / Flip / Cancel Indicator styled as an elegant secondary button */}
              <button
                type="button"
                onClick={closeCamera}
                className="px-4 py-3 bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center text-center"
              >
                <span>{lang === 'fr' ? 'Annuler' : 'Ghairi'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DEVELOPER CONSOLE & FLUTTER HUB MODAL */}
      <AnimatePresence>
        {isDevDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 max-w-md mx-auto"
          >
            <motion.div
              initial={{ y: 50, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 50, scale: 0.95 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full h-[90vh] flex flex-col overflow-hidden text-slate-100 shadow-2xl relative"
            >
              {/* Core Banner Header */}
              <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <h2 className="text-sm font-black font-mono uppercase tracking-wider text-emerald-400">
                      EcoTri Cloud Console
                    </h2>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    Bukavu Backend Infrastructure Sandbox (Mode Développeur)
                  </p>
                </div>
                <button
                  onClick={() => setIsDevDrawerOpen(false)}
                  className="p-1.5 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Console Navigation tabs */}
              <div className="flex overflow-x-auto border-b border-slate-800 bg-slate-950/50 px-2 py-1 scrollbar-none">
                <button
                  onClick={() => setActiveConsoleTab('rest_redis')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'rest_redis'
                      ? 'border-emerald-500 text-emerald-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  ⚡ REST APIs & Redis
                </button>
                <button
                  onClick={() => setActiveConsoleTab('supabase_db')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'supabase_db'
                      ? 'border-emerald-500 text-emerald-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  ⚡ Supabase DB
                </button>
                <button
                  onClick={() => setActiveConsoleTab('onesignal')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'onesignal'
                      ? 'border-emerald-500 text-emerald-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  🔔 OneSignal
                </button>
                <button
                  onClick={() => setActiveConsoleTab('dashboard')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'dashboard'
                      ? 'border-emerald-500 text-emerald-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  📊 Netlify Sync
                </button>
                <button
                  onClick={() => setActiveConsoleTab('flutter')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'flutter'
                      ? 'border-blue-400 text-blue-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  💙 Code Flutter
                </button>
                <button
                  onClick={() => setActiveConsoleTab('google_sheets')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'google_sheets'
                      ? 'border-emerald-500 text-emerald-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  🟢 Google Sheets
                </button>
                <button
                  onClick={() => setActiveConsoleTab('firebase_observatory')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'firebase_observatory'
                      ? 'border-amber-500 text-amber-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  🔥 Observatoire
                </button>
              </div>

              {/* TAB PANELS CONTAINER */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-xs">
                
                {activeConsoleTab === 'rest_redis' && (
                  <div className="space-y-4 animate-fade-in">
                    {/* Metrics Cards */}
                    <div className="grid grid-cols-2 gap-2 text-left">
                      <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                        <span className="text-[10px] text-slate-400 font-mono block">Redis Queue Jobs</span>
                        <span className="text-xl font-bold font-mono text-emerald-400 block mt-1">
                          {redisStats.activeQueuedJobs || 0}
                        </span>
                        <span className="text-[9px] text-slate-500 block mt-0.5">reports_queue</span>
                      </div>
                      <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                        <span className="text-[10px] text-slate-400 font-mono block">Redis Cache Keys</span>
                        <span className="text-xl font-bold font-mono text-emerald-400 block mt-1">
                          {redisStats.activeCacheKeys || 0}
                        </span>
                        <span className="text-[9px] text-slate-500 block mt-0.5">TTL Enabled: 15s</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-left">
                      <h3 className="font-mono font-semibold text-slate-300 text-xs font-bold">Redis Client Hits Analytics</h3>
                      <div className="grid grid-cols-2 gap-4 pt-1 border-t border-slate-900 font-mono text-[11px]">
                        <div>Cache Hits: <span className="text-emerald-400 font-black">{redisStats.totalHits || 0}</span></div>
                        <div>Cache Misses: <span className="text-amber-400 font-black">{redisStats.totalMisses || 0}</span></div>
                      </div>
                    </div>

                    {/* REST API Endpoints Status */}
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-left">
                      <h3 className="font-mono font-semibold text-slate-300">Live Express API router</h3>
                      <div className="space-y-1.5 font-mono text-[10px]">
                        <div className="flex items-center justify-between p-1.5 bg-slate-900 rounded-lg">
                          <span className="text-emerald-400 font-bold">GET /api/reports</span>
                          <span className="text-slate-400">Cache proxy [200 OK]</span>
                        </div>
                        <div className="flex items-center justify-between p-1.5 bg-slate-900 rounded-lg">
                          <span className="text-sky-400 font-bold">POST /api/reports</span>
                          <span className="text-slate-400">In-Queue & Netlify dispatch</span>
                        </div>
                        <div className="flex items-center justify-between p-1.5 bg-slate-900 rounded-lg">
                          <span className="text-yellow-400 font-bold">POST /api/auth/signup</span>
                          <span className="text-slate-400">Supabase profile synchronizer</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeConsoleTab === 'supabase_db' && (
                  <div className="space-y-4 animate-fade-in text-left">
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 space-y-2">
                      <span className="text-[10px] text-slate-400 font-mono block">SUPABASE REST URL</span>
                      <input
                        type="text"
                        value={supabaseCreds.url}
                        onChange={(e) => setSupabaseCreds({ ...supabaseCreds, url: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 font-mono"
                      />
                      <span className="text-[10px] text-slate-400 font-mono block mt-2">SUPABASE ANON KEY</span>
                      <input
                        type="password"
                        value={supabaseCreds.key}
                        onChange={(e) => setSupabaseCreds({ ...supabaseCreds, key: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 font-mono"
                      />
                      <button
                        onClick={() => triggerToast("Paramètres Supabase sauvegardés avec succès !")}
                        className="w-full bg-[#1e8a3b] text-white py-2 rounded-xl text-xs font-black cursor-pointer shadow-md mt-2 transition-transform active:scale-98"
                      >
                        Sauvegarder les configurations
                      </button>
                    </div>

                    {/* SQL Bootstrap Migration Table */}
                    <div className="space-y-2 bg-slate-950 border border-slate-800 rounded-2xl p-3">
                      <div className="flex justify-between items-center">
                        <h4 className="font-bold text-slate-200 font-mono">Supabase SQL Migration DDL</h4>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(`-- 1. Create Profiles Table\nCREATE TABLE profiles (\n  id UUID REFERENCES auth.users ON DELETE CASCADE,\n  name TEXT,\n  phone TEXT,\n  commune TEXT,\n  quartier TEXT,\n  role TEXT,\n  is_verified BOOLEAN DEFAULT TRUE,\n  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())\n);\n\n-- 2. Create Reports Table\nCREATE TABLE reports (\n  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n  type TEXT NOT NULL,\n  description TEXT,\n  location_lat FLOAT,\n  location_lng FLOAT,\n  status TEXT DEFAULT 'PENDING',\n  impact_score INT DEFAULT 10,\n  photo_url TEXT,\n  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())\n);`);
                            triggerToast("SQL Copié !");
                          }}
                          className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-emerald-400 font-mono font-bold text-[9px] rounded-sm uppercase cursor-pointer"
                        >
                          Copier SQL
                        </button>
                      </div>
                      <pre className="text-[9px] text-slate-400 font-mono bg-slate-900 p-2.5 rounded-xl border border-slate-950 overflow-x-auto select-all max-h-36">
{`-- 1. Create Profiles Table
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users,
  name TEXT,
  phone TEXT,
  commune TEXT,
  quartier TEXT,
  role TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create Reports Table
CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL,
  description TEXT,
  location_lat FLOAT,
  location_lng FLOAT,
  status TEXT DEFAULT 'PENDING',
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);`}
                      </pre>
                    </div>
                  </div>
                )}

                {activeConsoleTab === 'onesignal' && (
                  <div className="space-y-4 animate-fade-in text-left">
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 space-y-2">
                      <span className="text-[10px] text-slate-400 font-mono block">ONESIGNAL APP ID</span>
                      <input
                        type="text"
                        value={oneSignalCreds.appId}
                        onChange={(e) => setOneSignalCreds({ ...oneSignalCreds, appId: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 font-mono"
                      />
                      <span className="text-[10px] text-slate-400 font-mono block mt-2">REST API KEY</span>
                      <input
                        type="password"
                        value={oneSignalCreds.restKey}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 font-mono font-black"
                        disabled
                      />
                      <button
                        onClick={async () => {
                          triggerToast("Notification test envoyée aux citoyens de Bukavu !");
                          await fetch('/api/developer/logs');
                        }}
                        className="w-full bg-[#1e8a3b] text-white py-2 rounded-xl text-xs font-black cursor-pointer shadow-md mt-2"
                      >
                        Déclencher une push notification de test
                      </button>
                    </div>
                  </div>
                )}

                {activeConsoleTab === 'dashboard' && (
                  <div className="space-y-4 animate-fade-in text-left">
                    <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1">
                      <h4 className="font-bold text-slate-205 font-mono">Lien de synchronisation Dashboard</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed font-sans mt-1">
                        L'application transmet des webhooks REST en temps réel à votre dashboard externe Netlify :
                      </p>
                      <a
                        href="https://elegant-lollipop-71f429.netlify.app/statistiques"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-emerald-400 underline block font-mono bg-slate-900 p-2 rounded-xl truncate"
                      >
                        https://elegant-lollipop-71f429.netlify.app/statistiques
                      </a>
                    </div>
                  </div>
                )}

                {activeConsoleTab === 'flutter' && (
                  <div className="space-y-3 animate-fade-in text-left">
                    <div className="p-3 bg-blue-950/20 border border-blue-900 rounded-2xl space-y-1">
                      <div className="flex items-center space-x-2 text-blue-400 font-bold mb-1">
                        <Activity className="w-5 h-5 shrink-0 animate-pulse text-blue-400" />
                        <h4 className="text-xs font-bold uppercase tracking-wider font-mono">Flutter Exporter Hub</h4>
                      </div>
                      <p className="text-[10px] text-slate-300 leading-relaxed font-sans">
                        Chaque partie de l'UI et des APIs EcoTri traduite en Dart pour Flutter :
                      </p>
                    </div>

                    {/* notched_nav_bar.dart */}
                    <div className="space-y-1 bg-slate-950 border border-slate-800 rounded-2xl p-2.5">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-blue-400 font-mono text-[10px]">curved_notched_nav_bar.dart</span>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(`import 'package:flutter/material.dart';\n\nclass PremiumNotchedBottomNavBar extends StatelessWidget {\n  final int activeIndex;\n  final Function(int) onTap;\n\n  const PremiumNotchedBottomNavBar({Key? key, required this.activeIndex, required this.onTap});\n\n  @override\n  Widget build(BuildContext context) {\n    return CustomPaint(\n      painter: NotchedPainter(),\n      child: Container(\n        height: 84,\n        child: Row(...),\n      ),\n    );\n  }\n}`);
                            triggerToast("notched_nav_bar.dart copié !");
                          }}
                          className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-blue-400 font-mono font-bold text-[9px] rounded-sm uppercase cursor-pointer"
                        >
                          Copier
                        </button>
                      </div>
                      <pre className="text-[9px] text-slate-400 font-mono bg-slate-900 p-2 rounded-xl border border-slate-950 overflow-x-auto select-all max-h-36">
{`import 'package:flutter/material.dart';

// Peintre personnalisé pour la courbe de la barre inférieure (Notch)
class NotchedPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    Paint paint = Paint()
      ..color = Colors.white
      ..style = PaintingStyle.fill;

    Path path = Path()
      ..moveTo(0, 24)
      ..cubicTo(0, 10.7, 10.7, 0, 24, 0)
      ..lineTo(size.width * 0.38, 0)
      ..cubicTo(size.width * 0.42, 0, size.width * 0.42, 36, size.width * 0.5, 36)
      ..cubicTo(size.width * 0.58, 36, size.width * 0.58, 0, size.width * 0.62, 0)
      ..lineTo(size.width - 24, 0)
      ..cubicTo(size.width - 10.7, 0, size.width, 10.7, size.width, 24)
      ..lineTo(size.width, size.height)
      ..lineTo(0, size.height)
      ..close();

    canvas.drawShadow(path, Colors.black.withOpacity(0.1), 8.0, true);
    canvas.drawPath(path, paint);
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}`}
                      </pre>
                    </div>

                    {/* supabase_service.dart */}
                    <div className="space-y-1 bg-slate-950 border border-slate-800 rounded-2xl p-2.5">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-blue-400 font-mono text-[10px]">api_supabase_service.dart</span>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(`import 'package:supabase_flutter/supabase_flutter.dart';\n\nclass SupabaseEcoService {\n  final client = Supabase.instance.client;\n\n  Future<void> submitReport({\n    required String description,\n    required double lat,\n    required double lng,\n    String? photoPath,\n  }) async {\n    final user = client.auth.currentUser;\n    await client.from('reports').insert({\n      'user_id': user?.id,\n      'description': description,\n      'lat': lat,\n      'lng': lng,\n    });\n  }\n}`);
                            triggerToast("supabase_service.dart copié !");
                          }}
                          className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-blue-400 font-mono font-bold text-[9px] rounded-sm uppercase cursor-pointer"
                        >
                          Copier
                        </button>
                      </div>
                      <pre className="text-[9px] text-slate-400 font-mono bg-slate-900 p-2 rounded-xl border border-slate-950 overflow-x-auto select-all max-h-36">
{`import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

class EcoTriBackendService {
  final _supabase = Supabase.instance.client;

  // Supabase Auth Email/Password SignUp 
  Future<AuthResponse> signUpCitizen(String email, String password, Map<String, dynamic> metadata) async {
    final response = await _supabase.auth.signUp(
      email: email, 
      password: password,
      data: metadata
    );
    return response;
  }

  // REST API with Local Redis-Enabled Server integration
  Future<List<dynamic>> fetchReportsFromAPI() async {
    final url = Uri.parse('https://your-express-host.run.app/api/reports');
    final response = await http.get(url);
    if (response.statusCode == 200) {
      final decoded = jsonDecode(response.body);
      return decoded['reports'];
    }
    throw Exception('Failed to pull from backend');
  }
}`}
                      </pre>
                    </div>
                  </div>
                )}

                {activeConsoleTab === 'google_sheets' && (
                  <div className="space-y-4 animate-fade-in text-left">
                    <div className="p-3 bg-emerald-950/20 border border-emerald-900 rounded-2xl space-y-1">
                      <div className="flex items-center space-x-2 text-emerald-400 font-bold mb-1">
                        <Layers className="w-5 h-5 shrink-0 animate-pulse" />
                        <h4 className="text-xs font-bold uppercase tracking-wider font-mono">Synchronisation Google Sheets</h4>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                        Sauvegardez en temps réel ou à la demande tous les signalements d'EcoTri ainsi que les profils citoyens directement dans un classeur Google Sheets de votre compte Google Drive.
                      </p>
                    </div>

                    {/* Connection Panel */}
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                      <h3 className="font-mono font-bold text-slate-200 text-[11px] uppercase tracking-wider">Étape 1 : Connexion Google</h3>
                      {isGoogleConnected ? (
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2.5 p-2 bg-emerald-950/30 border border-emerald-800/50 rounded-xl">
                            <CheckCircle className="w-4 h-4 text-emerald-400" />
                            <div>
                              <p className="text-xs font-bold text-slate-200">Connecté avec succès</p>
                              <p className="text-[10px] text-slate-400 font-mono">{googleEmail || 'nglorykajangu@gmail.com'}</p>
                            </div>
                          </div>
                          <button
                            onClick={handleGoogleSignOut}
                            className="w-full bg-slate-900 hover:bg-slate-850 text-slate-300 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border border-slate-800"
                          >
                            Se déconnecter de Google
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-[10px] text-slate-400">
                            Connectez votre compte pour créer le fichier Google Sheet "EcoTri Bukavu - Base de Données" dans votre Google Drive.
                          </p>
                          <button
                            onClick={handleGoogleSignIn}
                            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
                          >
                            <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.529-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.985 0-.74-.078-1.32-.174-1.885h-10.62z"/>
                            </svg>
                            <span>Se connecter avec Google</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Sheet Selection Panel */}
                    {isGoogleConnected && (
                      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                        <h3 className="font-mono font-bold text-slate-200 text-[11px] uppercase tracking-wider">Étape 2 : Classeur de Destination</h3>
                        {spreadsheetId ? (
                          <div className="space-y-3">
                            <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                              <span className="text-[9px] text-slate-500 font-mono block">ID DU CLASSEUR</span>
                              <span className="text-[10px] font-mono text-emerald-400 block truncate select-all">{spreadsheetId}</span>
                              <a
                                href={`https://docs.google.com/spreadsheets/d/${spreadsheetId}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center space-x-1 text-[10px] text-emerald-400 hover:underline font-bold mt-1"
                              >
                                <span>Ouvrir dans Google Sheets ↗</span>
                              </a>
                            </div>

                            <div className="flex space-x-2">
                              <button
                                onClick={handleCreateSheet}
                                disabled={isSyncingSheets}
                                className="flex-1 bg-slate-900 hover:bg-slate-850 text-slate-300 py-2 rounded-xl text-[10px] font-bold border border-slate-800 cursor-pointer disabled:opacity-50"
                              >
                                Réinitialiser / Créer un nouveau
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-3">
                            <p className="text-[10px] text-slate-400">
                              Aucun classeur lié. Cliquez ci-dessous pour créer automatiquement le fichier Excel de destination.
                            </p>
                            <button
                              onClick={handleCreateSheet}
                              disabled={isSyncingSheets}
                              className="w-full bg-slate-900 hover:bg-slate-800 text-slate-200 py-2.5 px-4 rounded-xl text-xs font-bold border border-slate-800 flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                            >
                              {isSyncingSheets && <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />}
                              <span>Créer "EcoTri Bukavu - Base de Données"</span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Sync Actions Panel */}
                    {isGoogleConnected && spreadsheetId && (
                      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                        <h3 className="font-mono font-bold text-slate-200 text-[11px] uppercase tracking-wider">Étape 3 : Synchronisation</h3>
                        <div className="space-y-1 text-[10px] text-slate-400 list-disc list-inside">
                          <div>♻️ <b>Signalements</b> : exporte tous les signalements de déchets géolocalisés</div>
                          <div>👤 <b>Utilisateurs</b> : exporte les profils des citoyens inscrits</div>
                        </div>

                        <button
                          onClick={handleSyncSheetsNow}
                          disabled={isSyncingSheets}
                          className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-98 text-white py-3 px-4 rounded-xl text-xs font-black flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
                        >
                          {isSyncingSheets ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin text-white" />
                              <span>Synchronisation en cours...</span>
                            </>
                          ) : (
                            <>
                              <Layers className="w-4 h-4 text-white" />
                              <span>Synchroniser maintenant</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}

                    {/* Sync Status console output */}
                    {syncStatus && (
                      <div className="bg-slate-950 border border-slate-900 rounded-2xl p-3 font-mono text-[9px] text-left leading-relaxed">
                        <span className="text-slate-500 font-bold block mb-1">📋 STATUT D'INTÉGRATION</span>
                        <p className="text-slate-300 font-mono break-words">{syncStatus}</p>
                        {syncStats && (
                          <div className="grid grid-cols-2 gap-2 mt-2 pt-1.5 border-t border-slate-900 font-bold text-emerald-400 text-[10px]">
                            <div>📊 Signalements : {syncStats.reports}</div>
                            <div>👥 Utilisateurs : {syncStats.users}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {activeConsoleTab === 'firebase_observatory' && (
                  <div className="space-y-4 animate-fade-in text-left">
                    <div className="p-4 rounded-2xl bg-slate-950 border border-amber-500/30 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                          <h4 className="text-xs font-mono font-bold uppercase text-amber-400">
                            Firebase Observatoire de Surveillance
                          </h4>
                        </div>
                        <span className="text-[9px] bg-amber-950/80 text-amber-300 font-mono px-2 py-0.5 rounded-full border border-amber-800/60 font-bold">
                          CONNECTÉ
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        Tous les signalements citoyen (Voie publique, Ramassage urgent à domicile, Réclamations de non-passage, Nouvelles inscriptions) sont automatiquement enregistrés et transmis en temps réel dans la collection <code className="text-amber-300 font-bold bg-amber-950/40 px-1.5 py-0.5 rounded">dispatch_tickets</code> de votre projet Firebase <code className="text-emerald-400 font-bold">observatoire-de-surveillance</code>.
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px] font-mono">
                        <div className="p-2.5 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
                          <span className="text-slate-500 block text-[9px]">PROJET FIREBASE</span>
                          <span className="text-emerald-400 font-bold">observatoire-de-surveillance</span>
                        </div>
                        <div className="p-2.5 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
                          <span className="text-slate-500 block text-[9px]">COLLECTION CIBLE</span>
                          <span className="text-amber-400 font-bold">dispatch_tickets</span>
                        </div>
                        <div className="p-2.5 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
                          <span className="text-slate-500 block text-[9px]">AUTH DOMAIN</span>
                          <span className="text-slate-300 truncate block">observatoire-de-surveillance.firebaseapp.com</span>
                        </div>
                        <div className="p-2.5 bg-slate-900/90 rounded-xl border border-slate-800 space-y-1">
                          <span className="text-slate-500 block text-[9px]">STORAGE BUCKET</span>
                          <span className="text-slate-300 truncate block">observatoire-de-surveillance.firebasestorage.app</span>
                        </div>
                      </div>

                      {/* Test Action */}
                      <div className="pt-2 border-t border-slate-900 space-y-2">
                        <button
                          onClick={handleSendFirebaseTestTicket}
                          disabled={isSendingFirebaseTest}
                          className="w-full bg-amber-600 hover:bg-amber-500 active:scale-98 text-slate-950 font-black py-2.5 px-3 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
                        >
                          {isSendingFirebaseTest ? (
                            <>
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-slate-950" />
                              <span>Envoi du ticket test en cours...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5 text-slate-950" />
                              <span>Tester l'envoi d'un ticket vers dispatch_tickets</span>
                            </>
                          )}
                        </button>
                        {firebaseTestStatus && (
                          <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-[10px] font-mono text-slate-200">
                            {firebaseTestStatus}
                          </div>
                        )}
                        {firebaseLastTicketId && (
                          <div className="p-2 bg-emerald-950/40 rounded-xl border border-emerald-800/40 text-[10px] font-mono text-emerald-300">
                            Dernier document ID créé : <b>{firebaseLastTicketId}</b>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

              </div>

              {/* LIVE STREAMING SYSTEM LOG TERMINAL */}
              <div className="h-44 bg-slate-950 border-t border-slate-800 flex flex-col p-3 overflow-hidden font-mono text-[10px] text-left">
                <div className="flex items-center justify-between pb-1.5 border-b border-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[9px]">
                  <span>Console & Redis Workers</span>
                  <span className="text-[#1e8a3b]">Live Tracking Stream</span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-1 mt-2 font-mono scrollbar-none">
                  {devLogs.length === 0 ? (
                    <div className="text-slate-600 text-center py-4">No logs yet. Send a report...</div>
                  ) : (
                    devLogs.map((log) => {
                      let typeCol = 'text-sky-400';
                      if (log.type === 'SUCCESS') typeCol = 'text-emerald-400 font-bold';
                      if (log.type === 'REDIS') typeCol = 'text-pink-400';
                      if (log.type === 'SUPABASE') typeCol = 'text-[#a7f3d0]';
                      if (log.type === 'ERROR') typeCol = 'text-red-500 font-black';
                      if (log.type === 'ONESIGNAL') typeCol = 'text-orange-400';
                      if (log.type === 'DASHBOARD_SYNC') typeCol = 'text-purple-400 font-bold';

                      return (
                        <div key={log.id} className="leading-tight break-all border-b border-slate-950 pb-0.5">
                          <span className="text-slate-500 font-black">{new Date(log.timestamp).toLocaleTimeString()}</span>{' '}
                          <span className={`${typeCol} uppercase font-bold`}>[{log.type}]</span>{' '}
                          <span className="text-slate-200">{log.message}</span>
                          {log.durationMs !== undefined && (
                            <span className="text-slate-500 ml-1">({log.durationMs}ms)</span>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOUTIQUE ORDER CALCULATOR MODAL */}
      <AnimatePresence>
        {isOrderModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 max-w-md mx-auto"
          >
            <motion.div
              initial={{ y: 50, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 50, scale: 0.95 }}
              className="bg-white border border-slate-150 rounded-3xl w-full max-h-[85vh] flex flex-col overflow-hidden text-slate-800 shadow-2xl relative p-6 text-left"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-[#1e8a3b]" />
                  <h3 className="text-md font-black text-slate-900 tracking-tight leading-none">
                    {lang === 'fr' ? 'Simulateur de Commande' : 'Kikokotoo cha Bei'}
                  </h3>
                </div>
                <button
                  onClick={() => setIsOrderModalOpen(false)}
                  className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* List of items in cart */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {ECO_PRODUCTS.map((prod) => {
                  const qty = boutiqueCart[prod.id] || 0;
                  if (qty <= 0) return null;
                  const itemTotal = qty * prod.price;

                  return (
                    <div key={prod.id} className="flex items-center justify-between p-3 bg-slate-50 border border-slate-150 rounded-2xl">
                      <div>
                        <span className="text-xs font-black text-slate-900 block">{lang === 'fr' ? prod.nameFr : prod.nameSw}</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5 font-mono">
                          {qty} {prod.unit} x {prod.price} {prod.currency}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-xs font-black font-mono text-slate-800">
                          {itemTotal.toLocaleString()} {prod.currency}
                        </span>
                        <button
                          onClick={() => {
                            setBoutiqueCart((prev) => {
                              const next = { ...prev };
                              delete next[prod.id];
                              return next;
                            });
                          }}
                          className="text-red-500 hover:text-red-700 font-bold text-xs p-1 cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Calculation Summary Table */}
                <div className="border-t border-slate-100 pt-4 space-y-2">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                    {lang === 'fr' ? 'RÉCAPITULATIF DE VOTRE SIMULATION' : 'MUHTASARI WA KIKOKOTOO'}
                  </span>
                  
                  {/* Total Calculations */}
                  <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-600">
                      <span>Total en Francs Congolais (FC)</span>
                      <span className="font-mono text-slate-900">
                        {/* compute total FC (converting USD to FC at 2800 FC per USD) */}
                        {ECO_PRODUCTS.reduce((acc, prod) => {
                          const qty = boutiqueCart[prod.id] || 0;
                          if (qty <= 0) return acc;
                          const priceInFC = prod.currency === 'FC' ? prod.price : prod.price * 2800;
                          return acc + (qty * priceInFC);
                        }, 0).toLocaleString()} FC
                      </span>
                    </div>

                    <div className="flex justify-between text-xs font-bold text-slate-600">
                      <span>Total en Dollars Américains (USD)</span>
                      <span className="font-mono text-slate-900">
                        {/* compute total USD (converting FC to USD at 2800 FC per USD) */}
                        ${ECO_PRODUCTS.reduce((acc, prod) => {
                          const qty = boutiqueCart[prod.id] || 0;
                          if (qty <= 0) return acc;
                          const priceInUSD = prod.currency === 'USD' ? prod.price : prod.price / 2800;
                          return acc + (qty * priceInUSD);
                        }, 0).toFixed(2)}
                      </span>
                    </div>

                    <div className="text-[9px] text-slate-400 font-semibold text-center pt-1 border-t border-emerald-100/40">
                      ℹ️ Taux de conversion simulé : 1 USD = 2800 FC
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Simulator Checkout / EcoTri Centralized Order Access */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <p className="text-[10px] text-slate-500 text-center leading-normal font-semibold">
                  {lang === 'fr' 
                    ? "🌱 Toutes les commandes de produits éco-responsables passent par le service centralisé EcoTri pour garantir la livraison et l'impact local."
                    : "🌱 Maagizo yote ya bidhaa za kiekologia yanapitia huduma kuu ya EcoTri ili kuhakikisha usafirishaji na athari za ndani."}
                </p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setBoutiqueCart({});
                      setIsOrderModalOpen(false);
                      triggerToast(lang === 'fr' ? 'Simulation réinitialisée' : 'Kikokotoo kimesafishwa');
                    }}
                    className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 font-bold text-xs py-3 px-4 rounded-xl transition-all cursor-pointer text-center"
                  >
                    {lang === 'fr' ? 'Vider' : 'Futa'}
                  </button>
                  <button
                    onClick={() => {
                      // Build a nice WhatsApp message with the selected products in boutiqueCart
                      let msg = lang === 'fr' 
                        ? `Bonjour EcoTri, je souhaite passer une commande via l'application :\n\n`
                        : `Habari EcoTri, ningependa kuagiza bidhaa hizi kupitia programu ya simu :\n\n`;
                      
                      let hasItems = false;
                      ECO_PRODUCTS.forEach((prod) => {
                        const qty = boutiqueCart[prod.id] || 0;
                        if (qty > 0) {
                          hasItems = true;
                          msg += `• *${lang === 'fr' ? prod.nameFr : prod.nameSw}* : ${qty} ${prod.unit} (${qty * prod.price} ${prod.currency})\n`;
                        }
                      });

                      if (!hasItems) {
                        triggerToast(lang === 'fr' ? "Votre panier est vide !" : "Kikokotoo chako kiko tupu !");
                        return;
                      }

                      // Calculate total FC
                      const totalFC = ECO_PRODUCTS.reduce((acc, prod) => {
                        const qty = boutiqueCart[prod.id] || 0;
                        if (qty <= 0) return acc;
                        const priceInFC = prod.currency === 'FC' ? prod.price : prod.price * 2800;
                        return acc + (qty * priceInFC);
                      }, 0);

                      // Calculate total USD
                      const totalUSD = ECO_PRODUCTS.reduce((acc, prod) => {
                        const qty = boutiqueCart[prod.id] || 0;
                        if (qty <= 0) return acc;
                        const priceInUSD = prod.currency === 'USD' ? prod.price : prod.price / 2800;
                        return acc + (qty * priceInUSD);
                      }, 0);

                      msg += lang === 'fr' 
                        ? `\n💰 *Total Estimé* : ${totalFC.toLocaleString()} FC (ou $${totalUSD.toFixed(2)})\n\nMerci de traiter ma commande !`
                        : `\n💰 *Jumla ya Makadirio* : ${totalFC.toLocaleString()} FC (au $${totalUSD.toFixed(2)})\n\nAsante kwa kushughulikia agizo langu !`;

                      const encodedText = encodeURIComponent(msg);
                      const whatsappUrl = `https://wa.me/243985619517?text=${encodedText}`;
                      
                      pushLogToConsole('SUCCESS', `EcoTri order WhatsApp message generated for total ${totalFC} FC`);
                      triggerToast(lang === 'fr' ? 'Redirection WhatsApp EcoTri...' : 'Kuelekeza kwenye WhatsApp EcoTri...');
                      setIsOrderModalOpen(false);
                      window.open(whatsappUrl, '_blank');
                    }}
                    className="flex-1 bg-[#1e8a3b] hover:bg-emerald-700 text-white font-black text-xs py-3 rounded-xl transition-all shadow-md cursor-pointer text-center flex items-center justify-center space-x-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-white" />
                    <span>{lang === 'fr' ? 'Envoyer la commande' : 'Tuma agizo'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BOUTIQUE ECOTRI QUICK ORDER MODAL */}
      <AnimatePresence>
        {selectedProductForOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 max-w-md mx-auto"
          >
            <motion.div
              initial={{ y: 50, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 50, scale: 0.95 }}
              className="bg-white border border-slate-150 rounded-3xl w-full max-w-sm flex flex-col overflow-hidden text-slate-800 shadow-2xl relative p-6 text-left"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-[#1e8a3b]" />
                  <h3 className="text-md font-black text-slate-900 tracking-tight leading-none">
                    {lang === 'fr' ? 'Commander via EcoTri' : 'Agiza kupitia EcoTri'}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProductForOrder(null)}
                  className="p-1 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="py-4 space-y-4">
                <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-2xl text-left">
                  <span className="text-[9px] text-emerald-800 font-extrabold uppercase tracking-widest block leading-none">PRODUIT ÉCOLOGIQUE</span>
                  <span className="text-sm font-black text-slate-900 block mt-1">
                    {lang === 'fr' ? selectedProductForOrder.nameFr : selectedProductForOrder.nameSw}
                  </span>
                  <span className="text-xs text-slate-600 block mt-1 leading-relaxed">
                    {lang === 'fr' ? selectedProductForOrder.tagFr : selectedProductForOrder.tagSw}
                  </span>
                  <span className="text-xs font-black text-[#1e8a3b] font-mono block mt-2">
                    {selectedProductForOrder.price} {selectedProductForOrder.currency} / {selectedProductForOrder.unit}
                  </span>
                </div>

                {/* Pre-written message */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-wide">
                    {lang === 'fr' ? 'Message de commande pour EcoTri' : 'Ujumbe wa agizo kwenda EcoTri'}
                  </label>
                  <div className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 leading-normal max-h-24 overflow-y-auto">
                    {lang === 'fr' 
                      ? `Bonjour EcoTri, je vous contacte depuis l'application EcoTri Bukavu. Je souhaite commander le produit "${selectedProductForOrder.nameFr}" (${selectedProductForOrder.price} ${selectedProductForOrder.currency}/${selectedProductForOrder.unit}). Pouvez-vous me recontacter ?`
                      : `Habari EcoTri, nawasiliana nanyi kupitia programu ya EcoTri Bukavu. Ningependa kuagiza bidhaa "${selectedProductForOrder.nameSw}" (${selectedProductForOrder.price} ${selectedProductForOrder.currency}/${selectedProductForOrder.unit}). Tafadhali mwasiliane nami.`}
                  </div>
                </div>

                <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">
                  {lang === 'fr'
                    ? "🌱 En commandant via EcoTri, vous soutenez l'assainissement local de Bukavu. Nous coordonnons la livraison de vos produits."
                    : "🌱 Kwa kuagiza kupitia EcoTri, unasaidia usafi wa mazingira Bukavu. Tunaratibu usafirishaji wa bidhaa zako."}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => {
                    const message = lang === 'fr' 
                      ? `Bonjour EcoTri, je vous contacte depuis l'application EcoTri Bukavu. Je souhaiterais commander le produit : ${selectedProductForOrder.nameFr} (${selectedProductForOrder.price} ${selectedProductForOrder.currency}/${selectedProductForOrder.unit}). Merci !`
                      : `Habari EcoTri, nawasiliana nanyi kupitia programu ya EcoTri Bukavu. Ningependa kuagiza bidhaa : ${selectedProductForOrder.nameSw} (${selectedProductForOrder.price} ${selectedProductForOrder.currency}/${selectedProductForOrder.unit}). Asante !`;
                    const encodedText = encodeURIComponent(message);
                    const whatsappUrl = `https://wa.me/243985619517?text=${encodedText}`;
                    
                    pushLogToConsole('SUCCESS', `WhatsApp order link generated for EcoTri Support regarding ${selectedProductForOrder.id}`);
                    triggerToast(lang === 'fr' ? 'Redirection WhatsApp...' : 'Kuelekeza kwenye WhatsApp...');
                    setSelectedProductForOrder(null);
                    
                    window.open(whatsappUrl, '_blank');
                  }}
                  className="w-full bg-[#1e8a3b] hover:bg-emerald-700 text-white font-black text-xs py-3.5 rounded-xl transition-all shadow-md cursor-pointer text-center flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>{lang === 'fr' ? 'Commander par WhatsApp' : 'Agiza kwa WhatsApp'}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
