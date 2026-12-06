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
  Flame,
  Droplets,
  HeartPulse,
  Stethoscope,
  Waves,
  ShieldAlert,
  Bug,
  Thermometer,
  Filter,
  RefreshCw,
  Leaf,
  BookOpen,
  Search,
  BarChart3,
  ClipboardList,
  ChevronRight,
  UserCheck,
  CalendarDays,
  CheckCheck,
  Radio,
  Megaphone,
  Target,
  Hospital,
  Syringe,
  Pill,
  FileSpreadsheet,
  Download,
  UserX,
  BedDouble
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AccreditationRequest, HealthCenter3DayReport } from '../types';
import { HomeSurveillanceView } from './HomeSurveillanceView';
import {
  signInWithGoogle,
  initGoogleAuth,
  getGoogleAccessToken,
  logOutGoogle,
  createEcoTriSpreadsheet,
  bulkSyncToGoogleSheet,
  appendReportToGoogleSheet
} from '../lib/googleAuth';
import InvestigationFormModal, { InvestigationData } from './InvestigationFormModal';
import { InvestigationPageView } from './InvestigationPageView';
import { SupervisorApplicationView } from './SupervisorApplicationView';
import { SupervisorConsoleView } from './SupervisorConsoleView';
import { MedicalLiaisonApplicationView } from './MedicalLiaisonApplicationView';
import { ClinicalProtocolsView } from './ClinicalProtocolsView';
import { HospitalExportDataView } from './HospitalExportDataView';
import { ECSSLogo } from './ECSSLogo';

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

      // Home (EcosanitaireApp)
      bjour: "Bonjour",
      pretAgir: "Prêt à agir pour votre quartier ?",
      homeIntroText: "Avec notre plateforme aidait la communauté à parler et dir e leurs problèmes aux autorités faites une investigatons quotidiennes pour permettre de rendre notre communauté resisliente",
      cardAlerteTitle: "Declarer une Alerte",
      cardAlerteDesc: "Maladie suspecte ou urgence",
      cardSalubriteTitle: "Salubrité et caniveau",
      cardSalubriteDesc: "eau stagananete,dechets prè du lac et caniveaux bouchés",
      cardDechetsTitle: "Signaler des Déchets",
      cardDechetsDesc: "Localisez et signalez un dépôt sauvage en quelques secondes.",
      cardInvestigationTitle: "Faire une investigation",
      cardInvestigationDesc: "Accepter de faire un suivi et une invetisgation",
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
      signalerCaniveauTitle: "CANIVEAU OBSTRUÉ & CURAGE",
      signalerCaniveauSubtitle: "Signaler un caniveau, collecteur ou buse bouchée",
      caniveauFocus: "Focus : curage d'urgence & prévention d'inondations",
      captureGpsCaniveau: "Capturer GPS du caniveau",
      caniveauDescLabel: "Détails & Adresse de l'obstruction",
      caniveauDescPlaceholder: "Décrivez l'état d'engorgement, l'avenue ou la situation d'écoulement des eaux...",
      photoCaniveauTitle: "Prendre ou importer une photo du caniveau",
      photoCaniveauSample: "Utiliser un exemple de caniveau bouché",
      syntheseLieuHeader: "Synthèse Intelligente de l'Endroit",
      syntheseLieuSubtitle: "Diagnostic automatique de l'obstruction par analyse spatiale",
      genererSyntheseBtn: "Générer la synthèse de l'endroit",
      syntheseEnCours: "Analyse du caniveau et synthèse en cours...",
      insererSyntheseBtn: "Insérer la synthèse dans le rapport",
      envoyerRapportCaniveau: "Envoyer le rapport de caniveau",
      envoiCaniveauEnCours: "Transmission du signalement...",
      caniveauReportSuccess: "🌊 Signalement de caniveau obstrué envoyé avec succès aux services de voirie !",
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
      focusCaniveau: "Focus : décharges et dépôts sauvages",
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
      typeResident: "Type d'Acteur / Profil",
      superviseurZone: "👨‍⚕️ Superviseur de Zone (BCZS / DPS)",
      relaisComm: "🩺 Relais Communautaire (RECO)",
      centreSante: "🏥 Centre Sanitaire (CS)",
      hopital: "🏥 Hôpital (HGR)",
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
      deconnecterProfil: "Déconnecter mon profil",

      // Health & Epidemiological reporting (Relais Communautaires)
      santeRelaisTitle: "Sentinelle Sanitaire & Relais",
      santeRelaisDesc: "Déclaration de cas de maladies (typhoïde, malaria, choléra) par zone de santé",
      santeRelaisBadge: "Relais Communautaire",
      santeFormTitle: "Déclaration Sanitaire Épidémiologique",
      santeFormDesc: "Signalez les foyers de maladies d'origine hydrique et vectorielle à Bukavu.",
      zoneSanteLabel: "Zone de Santé",
      aireSanteLabel: "Aire de Santé / Quartier / Avenue",
      aireSantePlaceholder: "Ex: Aire de santé Muhungu, Av. Kibombo...",
      maladieTypeLabel: "Maladie ou pathologie suspectée",
      maladieTyphoide: "Fièvre Typhoïde (Salmonellose)",
      maladieMalaria: "Malaria / Paludisme (Anophèles)",
      maladieCholera: "Choléra / Diarrhée aiguë aqueuse",
      maladieDiarrhee: "Dysenterie / Diarrhée rouge",
      maladieAutre: "Autre pathologie hydrique",
      nbrCasLabel: "Nombre de cas suspects observés",
      groupeVulnerableLabel: "Groupe le plus touché",
      groupeEnfants: "Enfants de moins de 5 ans",
      groupeFemmes: "Femmes enceintes",
      groupeAdultes: "Adultes",
      groupeTous: "Tous groupes d'âge confondus",
      symptomesLabel: "Symptômes constatés & Origine environnementale",
      symptomesPlaceholder: "Ex: Fièvre continue, maux de ventre. Proximité de caniveau bouché ou consommation d'eau de source non traitée...",
      priseEnChargeLabel: "Statut de prise en charge",
      priseEnChargeRefere: "Référé au Centre de Santé / Hôpital",
      priseEnChargeAttente: "En attente d'intervention sanitaire",
      priseEnChargeDomicile: "Soins à domicile",
      envoyerRapportSante: "Transmettre l'alerte sanitaire",
      envoiSanteEnCours: "Transmission de l'alerte...",
      santeSuccess: "🚨 Alerte sanitaire transmise avec succès aux autorités sanitaires et équipes d'assainissement !",

      // Gutter & Lake Kivu Pollution reporting
      caniveauLacTitle: "Caniveaux Bouchés & Eaux Lacustres",
      caniveauLacDesc: "Obstruction des collecteurs d'eaux et pollution des berges du Lac Kivu",
      caniveauLacBadge: "Urgence Environnementale",
      caniveauLacFormTitle: "Caniveaux & Protection du Lac Kivu",
      caniveauLacFormDesc: "Prévenez les inondations urbaines et la dégradation de l'écosystème du Lac Kivu.",
      typeRisqueLabel: "Type de risque environnemental",
      risqueCaniveau: "Caniveau bouché / Obstruction majeure",
      risqueLac: "Pollution des eaux lacustres (Lac Kivu)",
      risqueErosion: "Érosion / Ravin & Débordement de berge",
      siteNomLabel: "Nom du site / Tronçon / Baie lacustre",
      siteNomPlaceholder: "Ex: Caniveau collecteur Major Vangu, Baie de Bukavu, Port Ihusi...",
      graviteLabel: "Niveau de gravité / Risque d'inondation",
      graviteCritique: "🔴 Critique (Inondation imminente / Forte menace)",
      graviteMoyen: "🟡 Moyen (Obstruction partielle / Eaux stagnantes)",
      graviteFaible: "🟢 Surveillance (Dépôt de détritus à évacuer)",
      volumeEstimeLabel: "Volume estimé des déchets",
      volumeGrand: "Important (> 5 m³ de déchets)",
      volumeMoyen: "Moyen (1 à 5 m³)",
      volumeFaible: "Faible (< 1 m³)",
      descInfraLabel: "Observations détaillées & Conséquences",
      descInfraPlaceholder: "Ex: Bouteilles plastiques et boues obstruant le passage de l'eau vers le lac...",
      envoyerRapportInfra: "Signaler l'obstruction / pollution",
      envoiInfraEnCours: "Envoi du signalement...",
      infraSuccess: "🌊 Signalement enregistré ! Les équipes d'intervention de voirie et salubrité sont alertées."
    },
    sw: {
      langLabel: "SW",
      langToggle: "Français",
      noAlerte: "🔔 Hakuna taarifa ngeni kwa sasa.",
      alertUrgentReq: "⚡ Ombi la haraka limetunwa! EcoCollect wamearifiwa kufika haraka.",
      photoSuppr: "📷 Picha imeondolewa",
      photoSuccessRes: "📷 Picha ya ndoo zilizofurika imewekwa vizuri!",
      photoSuccessPub: "📷 Picha ya takataka barabarani imewekwa vizuri!",
      photoSuccessSante: "📷 Picha ya mazingira ya afya imewekwa vizuri!",
      photoSuccessInfra: "📷 Picha ya mtaro au ziwa imewekwa vizuri!",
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

      // Home (EcosanitaireApp)
      bjour: "Habari",
      pretAgir: "Uko tayari kuchukua hatua kwa ajili ya mtaa wako?",
      homeIntroText: "Kupitia jukwaa letu, saidia jamii kueleza changamoto zao kwa mamlaka. Fanya uchunguzi wa kila siku ili kuifanya jamii yetu kuwa yenye ustahimilivu.",
      cardAlerteTitle: "Tangaza Dharura ya Afya",
      cardAlerteDesc: "Ugonjwa unaoshukiwa au dharura",
      cardSalubriteTitle: "Usafi na Mitaro ya Maji",
      cardSalubriteDesc: "Maji yaliyotuama, takataka karibu na ziwa na mitaro iliyoziba",
      cardDechetsTitle: "Ripoti Takataka",
      cardDechetsDesc: "Tafuta na uripoti dampo la kiholela kwa sekunde chache.",
      cardInvestigationTitle: "Fanya Uchunguzi",
      cardInvestigationDesc: "Kubali kufanya ufuatiliaji na uchunguzi wa eneo",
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
      signalerCaniveauTitle: "MITARO ILIYOZIBA & USAFI",
      signalerCaniveauSubtitle: "Ripoti mtaro, mfereji au kolekta iliyoziba",
      caniveauFocus: "Kipaumbele: kuzuia mafuriko na kusafisha mitaro",
      captureGpsCaniveau: "Chukua GPS ya mtaro",
      caniveauDescLabel: "Maelezo & Anwani ya mtaro ulioziba",
      caniveauDescPlaceholder: "Eleza mahali hasa, kiasi cha matope au chupa za plastiki zilizoziba...",
      photoCaniveauTitle: "Piga au pakia picha ya mtaro ulioziba",
      photoCaniveauSample: "Tumia mfano wa picha ya mtaro ulioziba",
      syntheseLieuHeader: "Muhtasari wa Mahali na Mtaro",
      syntheseLieuSubtitle: "Uchambuzi wa haraka wa kizuizi na hatari za eneo",
      genererSyntheseBtn: "Toa muhtasari wa mahali",
      syntheseEnCours: "Uchambuzi unaendelea...",
      insererSyntheseBtn: "Weka kwenye maelezo",
      envoyerRapportCaniveau: "Tuma ripoti ya mtaro",
      envoiCaniveauEnCours: "Ripoti inatunwa...",
      caniveauReportSuccess: "🌊 Ripoti ya mtaro ulioziba imetumwa kikamilifu kwa wahusika wa usafi!",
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
      focusCaniveau: "Kipaumbele: madampo ya kiholela",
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
      nomResponsable: "Jina la Mhusika au Jina la Kituo",
      typeResident: "Aina ya Mwanachama / Wasifu",
      superviseurZone: "👨‍⚕️ Msimamizi wa Ukanda (Superviseur)",
      relaisComm: "🩺 Mlinzi wa Afya (Relais RECO)",
      centreSante: "🏥 Kituo cha Afya (CS)",
      hopital: "🏥 Hospitali (HGR)",
      menage: "🏡 Kaya / Nyumba",
      commerce: "🏪 Biashara / Duka",
      entreprise: "🏢 Kampuni / Shirika",
      telephone: "Nambari ya Simu",
      editCommuneLabel: "Wilaya / Manispaa ya Makazi",
      editQuartierLabel: "Mtaa / Quartier",
      editAvenueLabel: "Barabara kuu / Avenue",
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
      deconnecterProfil: "Ondoka kwenye akaunti",

      // Health & Epidemiological reporting (Relais Communautaires)
      santeRelaisTitle: "Walinzi wa Afya na Relais",
      santeRelaisDesc: "Kuripoti visa vya magonjwa (homa ya matumbo, malaria) kwa kila ukanda wa afya",
      santeRelaisBadge: "Relais wa Jamii",
      santeFormTitle: "Ripoti ya Dharura ya Afya",
      santeFormDesc: "Ripoti milipuko ya magonjwa yanayosababishwa na maji machafu au mbu Bukavu.",
      zoneSanteLabel: "Ukanda wa Afya (Zone de Santé)",
      aireSanteLabel: "Eneo la Afya / Mtaa / Barabara",
      aireSantePlaceholder: "Mfano: Aire de santé Muhungu, Barabara ya Kibombo...",
      maladieTypeLabel: "Ugonjwa unaoshukiwa",
      maladieTyphoide: "Homa ya Matumbo (Typhoid)",
      maladieMalaria: "Malaria / Paludisme",
      maladieCholera: "Kipindupindu / Kuhara maji",
      maladieDiarrhee: "Kuhara damu / Dysenterie",
      maladieAutre: "Ugonjwa mwingine wa maji machafu",
      nbrCasLabel: "Idadi ya wagonjwa wanaoshukiwa",
      groupeVulnerableLabel: "Kundi lililoathirika zaidi",
      groupeEnfants: "Watoto chini ya miaka 5",
      groupeFemmes: "Wanawake wajawazito",
      groupeAdultes: "Watu wazima",
      groupeTous: "Watu wa umri wote",
      symptomesLabel: "Dalili zilizoonekana & Sababu za mazingira",
      symptomesPlaceholder: "Mfano: Homa kali, maumivu ya tumbo. Mitaro iliyoziba au unywaji wa maji yasiyo safi...",
      priseEnChargeLabel: "Hali ya matibabu",
      priseEnChargeRefere: "Wamepelekwa Kituo cha Afya / Hospitali",
      priseEnChargeAttente: "Wanasubiri msaada wa matibabu",
      priseEnChargeDomicile: "Matibabu ya nyumbani",
      envoyerRapportSante: "Tuma taarifa ya afya",
      envoiSanteEnCours: "Taarifa inatunwa...",
      santeSuccess: "🚨 Taarifa ya afya imetunwa kikamilifu kwa mamlaka za afya na usafi!",

      // Gutter & Lake Kivu Pollution reporting
      caniveauLacTitle: "Mitaro Iliyoziba & Uchafuzi wa Ziwa Kivu",
      caniveauLacDesc: "Kuziba kwa mifereji mikubwa na uchafuzi wa fukwe za Ziwa Kivu",
      caniveauLacBadge: "Dharura ya Mazingira",
      caniveauLacFormTitle: "Mitaro & Kulinda Ziwa Kivu",
      caniveauLacFormDesc: "Zuia mafuriko ya mji na kulinda mazingira na maji ya Ziwa Kivu.",
      typeRisqueLabel: "Aina ya hatari ya mazingira",
      risqueCaniveau: "Mtaro uliyoziba kabisa",
      risqueLac: "Uchafuzi wa maji ya Ziwa Kivu",
      risqueErosion: "Mmomonyoko wa udongo & Kufurika",
      siteNomLabel: "Jina la sehemu / Mtaro / Pwani ya Ziwa",
      siteNomPlaceholder: "Mfano: Mtaro wa Major Vangu, Ghuba ya Bukavu, Port Ihusi...",
      graviteLabel: "Kiwango cha hatari / Mafuriko",
      graviteCritique: "🔴 Hatari kubwa (Mafuriko ya haraka)",
      graviteMoyen: "🟡 Hatari ya wastani (Maji yaliyotuama)",
      graviteFaible: "🟢 Uangalizi (Takataka zinazotakiwa kuondolewa)",
      volumeEstimeLabel: "Kiwango cha takataka",
      volumeGrand: "Kubwa sana (> 5 m³)",
      volumeMoyen: "Wastani (1 hadi 5 m³)",
      volumeFaible: "Kidogo (< 1 m³)",
      descInfraLabel: "Maelezo zaidi na madhara",
      descInfraPlaceholder: "Mfano: Chupa za plastiki zimeziba njia ya maji kuelekea ziwani...",
      envoyerRapportInfra: "Tuma ripoti ya mtaro / ziwa",
      envoiInfraEnCours: "Ripoti inatunwa...",
      infraSuccess: "🌊 Ripoti imesajiliwa! Vikundi vya ukarabati na usafi vimearifiwa."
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

  // Navigation tabs: 'accueil' | 'signaler' | 'mission' | 'messages' | 'profil' | 'boutique'
  const [activeTab, setActiveTab] = useState<'accueil' | 'signaler' | 'mission' | 'messages' | 'profil' | 'boutique'>('accueil');
  const [signalerTarget, setSignalerTarget] = useState<'maison' | 'route' | 'sante' | 'caniveau_lac' | 'caniveau' | 'decharge' | 'rapport_cs' | null>(null);
  
  // Mission sub-tabs: 'a_faire' | 'assignees' | 'planning' | 'carte' | 'en_cours'
  const [missionSubTab, setMissionSubTab] = useState<'a_faire' | 'assignees' | 'planning' | 'carte' | 'en_cours'>('a_faire');
  const [activeInvestigationModal, setActiveInvestigationModal] = useState<InvestigationData | null>(null);
  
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

  // Notification Filter & Selected item for modal
  const [notificationCategoryFilter, setNotificationCategoryFilter] = useState<'all' | 'investigation' | 'reunion' | 'sanitaire' | 'collecte'>('all');
  const [selectedNotificationForModal, setSelectedNotificationForModal] = useState<any | null>(null);

  // SUPERVISOR CONSOLE & DIRECTIVES TO RECOS STATE
  const [supervisorSubTab, setSupervisorSubTab] = useState<'directives_recues' | 'console_superviseur' | 'rapports_centres_sante' | 'approbations' | 'annuaire_relais'>(
    profile.role === 'superviseur_zone' ? 'console_superviseur' : 'directives_recues'
  );
  const [supervisorZoneSelected, setSupervisorZoneSelected] = useState<string>(profile.healthZone || 'Ibanda');
  const [supervisorTargetType, setSupervisorTargetType] = useState<'all_zone' | 'aire_sante' | 'single_reco'>('all_zone');
  const [supervisorTargetAire, setSupervisorTargetAire] = useState<string>('all');
  const [supervisorTargetRecoId, setSupervisorTargetRecoId] = useState<string>('');
  const [supervisorDirectiveType, setSupervisorDirectiveType] = useState<'alerte_sanitaire' | 'campagne_mild' | 'curage_salongo' | 'reunion_zone' | 'investigation'>('alerte_sanitaire');
  const [supervisorDirectiveUrgency, setSupervisorDirectiveUrgency] = useState<'critique' | 'haute' | 'normale'>('haute');
  const [supervisorDirectiveTitle, setSupervisorDirectiveTitle] = useState<string>('🚨 Alerte Sanitaire : Surveillance renforcée des cas de Fièvre Typhoïde');
  const [supervisorDirectiveBody, setSupervisorDirectiveBody] = useState<string>(
    'À tous les Relais Communautaires (RECO) de la Zone : Il est demandé de renforcer immédiatement le porte-à-porte pour le dépistage précoce des cas de fièvre continue, de sensibiliser au bouillage de l\'eau de boisson et de recenser les ménages avec personnes fébriles.'
  );
  const [supervisorDirectiveDeadline, setSupervisorDirectiveDeadline] = useState<string>('Aujourd\'hui avant 18h00');
  const [supervisorSearchReco, setSupervisorSearchReco] = useState<string>('');
  const [recoAckList, setRecoAckList] = useState<Record<string, boolean>>({
    'notif_inv_1': true,
    'dir_sent_1': true
  });

  // Supervisor Application Form & Dedicated Console State
  const [isSupervisorApplicationOpen, setIsSupervisorApplicationOpen] = useState<boolean>(false);
  const [isSupervisorConsoleOpen, setIsSupervisorConsoleOpen] = useState<boolean>(profile.role === 'superviseur_zone');
  
  // Medical Liaison Assignment Application & Clinical Protocols & Hospital Export State
  const [isMedicalLiaisonApplicationOpen, setIsMedicalLiaisonApplicationOpen] = useState<boolean>(false);
  const [isClinicalProtocolsOpen, setIsClinicalProtocolsOpen] = useState<boolean>(false);
  const [isHospitalExportViewOpen, setIsHospitalExportViewOpen] = useState<boolean>(false);
  const [medicalLiaisonApplicationData, setMedicalLiaisonApplicationData] = useState<any | null>(null);

  const handleMedicalLiaisonSubmit = (data: any) => {
    setMedicalLiaisonApplicationData(data);
    const newReq: AccreditationRequest = {
      id: `req_liaison_${Date.now()}`,
      applicantName: profile.name || profile.responsibleName || 'Relais Candidat',
      phone: profile.phone || '+243 985 619 517',
      requestedRole: 'relais_centre_sante',
      healthZone: data.targetZone || 'Ibanda',
      healthCenter: data.targetStructureName || 'Hôpital Provincial Général de Référence de Bukavu (HPGRB)',
      healthArea: data.targetZone || 'Ibanda',
      qualification: 'Relais de Liaison Hôpitaux & Centres de Santé',
      matriculeOrRef: '#RL-HOSP-2026',
      motivation: data.motivation || 'Demande d\'affectation hospitalière pour la coordination clinique',
      status: 'en_attente',
      appliedAt: 'À l’instant'
    };
    setAccreditationRequests(prev => [newReq, ...prev]);

    const liaisonNotif = {
      id: `notif_liaison_${Date.now()}`,
      category: 'candidature',
      type: 'dossier_soumis',
      title: 'Demande d\'Affectation Médicale Transmise',
      titleSw: 'Ombi la Kazi Hospitalini Limetumwa',
      sender: 'DPS Sud-Kivu / Division Médicale',
      senderRole: 'Secrétariat Général DPS',
      senderBadge: 'DPS / Hôpitaux',
      time: 'À l’instant',
      isToday: true,
      urgency: 'critique',
      badgeLabel: '🏥 LIAISON MÉDICALE EN ATTENTE',
      summary: `Votre demande d'affectation pour ${data.targetStructureName || 'la structure médicale'} a été transmise à la direction DPS.`,
      summarySw: 'Maombi yako ya hospitali yametumwa kwa uongozi wa afya.',
      isRead: false,
    };
    setHealthNotifications(prev => [liaisonNotif, ...prev]);
    setNotificationsCount(prev => prev + 1);

    triggerToast(
      lang === 'fr'
        ? "🏥 Demande d'affectation médicale soumise à la DPS Sud-Kivu !"
        : "🏥 Maombi ya kazi ya hospitali yametumwa !"
    );
  };

  const handleOpenSupervisorConsole = () => {
    setIsSupervisorApplicationOpen(false);
    setIsSupervisorConsoleOpen(true);
    triggerToast(
      lang === 'fr'
        ? "🛡️ Console Superviseur de Zone activée !"
        : "🛡️ Dashibodi ya Msimamizi wa Afya imefunguliwa !"
    );
  };

  const handleSupervisorApplicationSubmit = (applicationData: any) => {
    // Add accreditation request
    const newReq: AccreditationRequest = {
      id: applicationData.id || `req_sup_${Date.now()}`,
      applicantName: applicationData.applicantName || profile.name || 'Relais Candidat',
      phone: profile.phone || '+243 847 200 119',
      requestedRole: 'superviseur_zone',
      healthZone: applicationData.requestedZone || 'Ibanda',
      healthCenter: profile.healthCenter || 'Aire de Santé Nyalukemba',
      qualification: 'Relais Communautaire Niveau 2 (142 missions)',
      matriculeOrRef: applicationData.matricule || '#RC-8472-A',
      motivation: applicationData.motivation || 'Candidature formelle au rang de Superviseur',
      status: 'approuve', // Auto-approved for demonstration so user gets instant access
      appliedAt: 'À l’instant'
    };
    setAccreditationRequests(prev => [newReq, ...prev]);

    // Add confirmation notification in healthNotifications
    const confirmNotif = {
      id: `notif_cand_${Date.now()}`,
      category: 'candidature',
      type: 'dossier_soumis',
      title: 'Accréditation Superviseur Accordée & Active',
      titleSw: 'Uidhinishaji wa Msimamizi Umekamilika',
      sender: 'Direction Régionale DPS Sud-Kivu',
      senderRole: 'Secrétariat Général DPS Sud-Kivu',
      senderBadge: 'DPS / BCZS',
      time: 'À l’instant',
      isToday: true,
      urgency: 'critique',
      badgeLabel: '🛡️ CONSOLE SUPERVISEUR ACTIVE',
      summary: `Félicitations ! Votre candidature pour la zone de ${applicationData.requestedZone || 'Bagira'} a été validée. La console superviseur et le centre d'alertes sont disponibles.`,
      summarySw: 'Hongera! Maombi yako yameidhinishwa. Dashibodi ya msimamizi iko tayari.',
      isRead: false,
    };
    setHealthNotifications(prev => [confirmNotif, ...prev]);
    setNotificationsCount(prev => prev + 1);

    triggerToast(
      lang === 'fr' 
        ? "🎉 Candidature validée ! Accès à la Console Superviseur débloqué." 
        : "🎉 Maombi yamekubaliwa! Dashibodi ya Msimamizi inapatikana."
    );
  };

  // ACCREDITATION REQUESTS & APPROVALS STATE (Superviseur de Zone & Relais CS)
  const [accreditationRequests, setAccreditationRequests] = useState<AccreditationRequest[]>([
    {
      id: 'req_sup_1',
      applicantName: 'Dr. Eric Birindwa',
      phone: '+243 998 884 100',
      requestedRole: 'superviseur_zone',
      healthZone: 'Ibanda',
      qualification: 'Médecin Épidémiologiste DPS / Ex-Chef de Division Santé',
      matriculeOrRef: 'DPS-SK/BCZS-IB/2026-94',
      motivation: 'Coordination de la riposte intégrée contre la fièvre typhoïde et surveillance des 5 aires de santé d\'Ibanda.',
      status: 'en_attente',
      appliedAt: 'Aujourd\'hui à 08:30'
    },
    {
      id: 'req_reco_cs_1',
      applicantName: 'Espérance Bahati',
      phone: '+243 854 221 900',
      requestedRole: 'relais_centre_sante',
      healthZone: 'Ibanda',
      healthCenter: 'Centre de Santé de Nyalukemba',
      healthArea: 'Aire de Nyalukemba',
      qualification: 'Relais Sentinelle Communautaire de Données / Diplôme A2 Soins',
      matriculeOrRef: 'RECO-CS-NYA-2026',
      motivation: 'Transmission quotidienne et consolidée des 3 jours sur les cas de typhoïde et paludisme enregistrés au CS Nyalukemba.',
      status: 'en_attente',
      appliedAt: 'Aujourd\'hui à 07:15'
    },
    {
      id: 'req_reco_cs_2',
      applicantName: 'Godefroid Mweze',
      phone: '+243 971 334 556',
      requestedRole: 'relais_centre_sante',
      healthZone: 'Ibanda',
      healthCenter: 'Centre de Santé de Panzi',
      healthArea: 'Aire de Panzi',
      qualification: 'Relais Sentinelle Épidémiologique',
      matriculeOrRef: 'RECO-CS-PAN-02',
      motivation: 'Collecte et remontée continue des cas fébriles et transferts d\'urgence du CS Panzi vers l\'Hôpital Général.',
      status: 'approuve',
      appliedAt: 'Hier',
      approvedAt: 'Hier à 16:00',
      approvedBy: 'BCZS Ibanda / DPS Sud-Kivu'
    },
    {
      id: 'req_sup_2',
      applicantName: 'Dr. Francine Nabintu',
      phone: '+243 997 456 123',
      requestedRole: 'superviseur_zone',
      healthZone: 'Kadutu',
      qualification: 'Coordonnatrice Santé Publique & Hygiène Environnementale',
      matriculeOrRef: 'DPS-SK/BCZS-KDT/2026-12',
      motivation: 'Supervision des relais de Kadutu et cartographie des gîtes larvaires de Nkafu et Cahi.',
      status: 'approuve',
      appliedAt: '28 Août 2026',
      approvedAt: '29 Août 2026',
      approvedBy: 'Administration Centrale'
    }
  ]);

  const [accreditationFilter, setAccreditationFilter] = useState<'all' | 'en_attente' | 'approuve' | 'rejete'>('all');
  const [isApplyAccreditationModalOpen, setIsApplyAccreditationModalOpen] = useState(false);
  const [applyRole, setApplyRole] = useState<'superviseur_zone' | 'relais_centre_sante'>('superviseur_zone');
  const [applyName, setApplyName] = useState(greetingName || 'Jean');
  const [applyPhone, setApplyPhone] = useState(profile.phone || '+243 994 000 111');
  const [applyZone, setApplyZone] = useState(profile.healthZone || 'Ibanda');
  const [applyCenter, setApplyCenter] = useState('Centre de Santé de Nyalukemba');
  const [applyQualification, setApplyQualification] = useState('');
  const [applyMatricule, setApplyMatricule] = useState('');
  const [applyMotivation, setApplyMotivation] = useState('');

  // HEALTH CENTER 3-DAY EPIDEMIOLOGICAL REPORTS STATE
  const [healthCenterReports, setHealthCenterReports] = useState<HealthCenter3DayReport[]>([
    {
      id: 'cs_rep_1',
      healthCenter: 'Centre de Santé de Nyalukemba',
      healthZone: 'Ibanda',
      periodDays: '3 derniers jours (29 - 31 Août 2026)',
      relaisName: 'Espérance Bahati',
      relaisPhone: '+243 854 221 900',
      relaisBadge: 'RECO-CS-NYA-01',
      typhoideCases: 18,
      malariaCases: 42,
      diarrheeCases: 6,
      totalConsultations: 78,
      referredToHospital: 3,
      intrantsStatus: {
        tdrMalaria: 'disponible',
        widalTyphoide: 'limite',
        traitementsLigne1: 'disponible',
        chloreEau: 'disponible'
      },
      priorityAvenues: ['Avenue de la Poste', 'Avenue Saio', 'Avenue Kibombo'],
      notes: 'Pic de cas de fièvre typhoïde identifié chez les enfants scolarisés autour du collecteur de la Poste.',
      transmittedAt: 'Aujourd\'hui à 06:45',
      status: 'valide_bczs'
    },
    {
      id: 'cs_rep_2',
      healthCenter: 'Centre de Santé de Panzi',
      healthZone: 'Ibanda',
      periodDays: '3 derniers jours (28 - 30 Août 2026)',
      relaisName: 'Godefroid Mweze',
      relaisPhone: '+243 971 334 556',
      relaisBadge: 'RECO-CS-PAN-02',
      typhoideCases: 24,
      malariaCases: 56,
      diarrheeCases: 8,
      totalConsultations: 104,
      referredToHospital: 5,
      intrantsStatus: {
        tdrMalaria: 'disponible',
        widalTyphoide: 'disponible',
        traitementsLigne1: 'disponible',
        chloreEau: 'limite'
      },
      priorityAvenues: ['Avenue Major Vangu', 'Avenue Mushununu', 'Panzi Bas'],
      notes: 'Forte augmentation des cas de malaria suite aux eaux stagnantes dans les rigoles non curées.',
      transmittedAt: 'Hier à 17:30',
      status: 'en_cours_riposte'
    },
    {
      id: 'cs_rep_3',
      healthCenter: 'Centre de Santé de Bagira Centre',
      healthZone: 'Bagira',
      periodDays: '3 derniers jours (28 - 30 Août 2026)',
      relaisName: 'Justine Zawadi',
      relaisPhone: '+243 822 667 890',
      relaisBadge: 'RECO-CS-BAG-01',
      typhoideCases: 9,
      malariaCases: 31,
      diarrheeCases: 2,
      totalConsultations: 52,
      referredToHospital: 1,
      intrantsStatus: {
        tdrMalaria: 'disponible',
        widalTyphoide: 'rupture',
        traitementsLigne1: 'disponible',
        chloreEau: 'disponible'
      },
      priorityAvenues: ['Quartier Lumumba', 'Avenue Fariala'],
      notes: 'Rupture momentanée des tests Widal pour la typhoïde, réapprovisionnement demandé auprès du BCZS Bagira.',
      transmittedAt: 'Hier à 11:15',
      status: 'transmis'
    },
    {
      id: 'cs_rep_4',
      healthCenter: 'Centre de Santé de Mukukwe',
      healthZone: 'Ibanda',
      periodDays: '3 derniers jours (27 - 29 Août 2026)',
      relaisName: 'Amani Cikuru',
      relaisPhone: '+243 971 456 789',
      relaisBadge: 'RECO-CS-MUK-03',
      typhoideCases: 7,
      malariaCases: 26,
      diarrheeCases: 3,
      totalConsultations: 46,
      referredToHospital: 0,
      intrantsStatus: {
        tdrMalaria: 'disponible',
        widalTyphoide: 'disponible',
        traitementsLigne1: 'disponible',
        chloreEau: 'disponible'
      },
      priorityAvenues: ['Avenue de la Résidence', 'Avenue Maniema'],
      notes: 'Situation épidémiologique stable sous surveillance communautaire renforcée.',
      transmittedAt: 'Il y a 2 jours',
      status: 'valide_bczs'
    }
  ]);

  const [csReportFilterZone, setCsReportFilterZone] = useState<string>('all');
  const [csReportFilterCenter, setCsReportFilterCenter] = useState<string>('all');

  // FORM STATE: TRANSMISSION DU RAPPORT DE CENTRE DE SANTÉ (3 JOURS)
  const [csFormCenter, setCsFormCenter] = useState<string>('Centre de Santé de Nyalukemba');
  const [csFormZone, setCsFormZone] = useState<string>('Ibanda');
  const [csFormPeriod, setCsFormPeriod] = useState<string>('3 derniers jours (29 - 31 Août 2026)');
  const [csFormTyphoide, setCsFormTyphoide] = useState<number>(14);
  const [csFormMalaria, setCsFormMalaria] = useState<number>(36);
  const [csFormDiarrhee, setCsFormDiarrhee] = useState<number>(4);
  const [csFormConsultations, setCsFormConsultations] = useState<number>(65);
  const [csFormReferred, setCsFormReferred] = useState<number>(2);
  const [csFormTdrMalaria, setCsFormTdrMalaria] = useState<'disponible' | 'limite' | 'rupture'>('disponible');
  const [csFormWidal, setCsFormWidal] = useState<'disponible' | 'limite' | 'rupture'>('disponible');
  const [csFormTraitements, setCsFormTraitements] = useState<'disponible' | 'limite' | 'rupture'>('disponible');
  const [csFormChlore, setCsFormChlore] = useState<'disponible' | 'limite' | 'rupture'>('disponible');
  const [csFormAvenues, setCsFormAvenues] = useState<string>('Avenue de la Poste, Avenue Saio');
  const [csFormNotes, setCsFormNotes] = useState<string>('');
  const [csFormRelaisName, setCsFormRelaisName] = useState<string>(greetingName || 'Relais Sentinelle');
  const [csFormRelaisPhone, setCsFormRelaisPhone] = useState<string>(profile.phone || '+243 854 000 000');
  const [csFormRelaisBadge, setCsFormRelaisBadge] = useState<string>('RECO-CS-01');
  const [isCsFormSubmitting, setIsCsFormSubmitting] = useState<boolean>(false);

  // Directory of RECOs across health zones of Bukavu
  const [recoDirectory, setRecoDirectory] = useState<any[]>([
    {
      id: 'RECO-IBD-01',
      name: 'Patient Mitima',
      phone: '+243 994 123 456',
      zone: 'Ibanda',
      aire: 'Aire de Nyalukemba',
      avenue: 'Avenue Patrice Emery Lumumba',
      households: 62,
      status: 'actif',
      badge: 'RECO-IBD-01',
      lastReport: 'Il y a 2h',
      fievreCases: 14,
      waterPointStatus: 'Surveillé (2 puits)'
    },
    {
      id: 'RECO-IBD-02',
      name: 'Furaha Bahati',
      phone: '+243 850 789 123',
      zone: 'Ibanda',
      aire: 'Aire de Panzi',
      avenue: 'Avenue Major Vangu',
      households: 54,
      status: 'actif',
      badge: 'RECO-IBD-02',
      lastReport: 'Il y a 4h',
      fievreCases: 9,
      waterPointStatus: 'Caniveau curé'
    },
    {
      id: 'RECO-IBD-03',
      name: 'Amani Cikuru',
      phone: '+243 971 456 789',
      zone: 'Ibanda',
      aire: 'Aire de Mukukwe',
      avenue: 'Avenue de la Résidence',
      households: 48,
      status: 'actif',
      badge: 'RECO-IBD-03',
      lastReport: 'Hier',
      fievreCases: 6,
      waterPointStatus: 'Borne fontaine OK'
    },
    {
      id: 'RECO-IBD-04',
      name: 'Neema Mweze',
      phone: '+243 812 345 678',
      zone: 'Ibanda',
      aire: 'Aire de Ndendere',
      avenue: 'Avenue Maniema',
      households: 58,
      status: 'actif',
      badge: 'RECO-IBD-04',
      lastReport: 'Il y a 1j',
      fievreCases: 11,
      waterPointStatus: 'Source protégée'
    },
    {
      id: 'RECO-IBD-05',
      name: 'Baraka Zihalirwa',
      phone: '+243 998 234 567',
      zone: 'Ibanda',
      aire: 'Aire de Muhumba',
      avenue: 'Avenue du Gouverneur',
      households: 45,
      status: 'actif',
      badge: 'RECO-IBD-05',
      lastReport: 'Aujourd\'hui',
      fievreCases: 4,
      waterPointStatus: 'Régulier'
    },
    {
      id: 'RECO-KDT-01',
      name: 'Bienvenu Mugisho',
      phone: '+243 990 112 233',
      zone: 'Kadutu',
      aire: 'Aire de Nkafu',
      avenue: 'Marché Kadutu / Av. Industrielle',
      households: 70,
      status: 'actif',
      badge: 'RECO-KDT-01',
      lastReport: 'Il y a 30 min',
      fievreCases: 22,
      waterPointStatus: 'Foyer sous vigilance'
    },
    {
      id: 'RECO-KDT-02',
      name: 'Espérance Nabintu',
      phone: '+243 821 334 455',
      zone: 'Kadutu',
      aire: 'Aire de Cahi',
      avenue: 'Avenue Cahi Principale',
      households: 65,
      status: 'actif',
      badge: 'RECO-KDT-02',
      lastReport: 'Il y a 3h',
      fievreCases: 17,
      waterPointStatus: 'Chloration en cours'
    },
    {
      id: 'RECO-KDT-03',
      name: 'Justin Birindwa',
      phone: '+243 977 556 677',
      zone: 'Kadutu',
      aire: 'Aire de Mosala',
      avenue: 'Avenue Buholo',
      households: 52,
      status: 'actif',
      badge: 'RECO-KDT-03',
      lastReport: 'Il y a 5h',
      fievreCases: 8,
      waterPointStatus: 'Normal'
    },
    {
      id: 'RECO-BGR-01',
      name: 'Jean-Pierre Kalume',
      phone: '+243 993 445 566',
      zone: 'Bagira',
      aire: 'Aire de Bagira Centre',
      avenue: 'Place Communale Bagira',
      households: 75,
      status: 'actif',
      badge: 'RECO-BGR-01',
      lastReport: 'Il y a 1h',
      fievreCases: 19,
      waterPointStatus: 'Distribution MILD faite'
    },
    {
      id: 'RECO-BGR-02',
      name: 'Solange Zawadi',
      phone: '+243 854 667 788',
      zone: 'Bagira',
      aire: 'Aire de Kasha',
      avenue: 'Avenue Quartier B',
      households: 68,
      status: 'actif',
      badge: 'RECO-BGR-02',
      lastReport: 'Il y a 2h',
      fievreCases: 26,
      waterPointStatus: 'Foyer actif alerté'
    },
  ]);

  // Directives sent by the Supervisor
  const [supervisorSentDirectives, setSupervisorSentDirectives] = useState<any[]>([
    {
      id: 'dir_sent_1',
      title: '🚨 Alerte Riposte : Surveillance active Typhoïde & Eau',
      zone: 'Ibanda',
      target: 'Tous les Relais de la Zone (18 RECOs)',
      urgency: 'haute',
      sentAt: 'Aujourd\'hui à 08:30',
      recoCount: 18,
      readCount: 16,
      body: 'Dépistage précoce des fièvres prolongées, sensibilisation au bouillage et distribution de fiches d\'alerte sanitaire.',
      deadline: 'Aujourd\'hui 18h00',
      status: 'en_cours'
    },
    {
      id: 'dir_sent_2',
      title: '📅 Convocation : Remise fiches surveillance S33 au BCZS',
      zone: 'Ibanda',
      target: 'Aires de Nyalukemba & Panzi (8 RECOs)',
      urgency: 'normale',
      sentAt: 'Hier à 14:15',
      recoCount: 8,
      readCount: 8,
      body: 'Dépôt des fiches épidémiologiques et retrait du lot de moustiquaires MILD pour les ménages vulnérables.',
      deadline: 'Vendredi 11h00',
      status: 'complete'
    }
  ]);

  // Health Agent Multi-Type Notifications (Demandes d'investigation, Réunions sanitaires, Directives DPS, Salongo, Candidatures)
  const [healthNotifications, setHealthNotifications] = useState<any[]>([
    {
      id: 'notif_promo_sup_1',
      category: 'candidature',
      type: 'postuler_superviseur',
      title: 'Appel à Candidature : Promotion au rang de Superviseur',
      titleSw: 'Wito wa Maombi : Kujiendeleza kuwa Msimamizi wa Afya',
      sender: 'Coordination Régionale DPS Sud-Kivu',
      senderRole: 'Dr. Mukwege • Direction Régionale Santé',
      senderBadge: 'DPS / BCZS',
      time: 'Il y a 10 min',
      isToday: true,
      urgency: 'critique',
      badgeLabel: '⭐ CANDIDATURE SUPERVISEUR',
      summary: 'Votre profil (142 missions complétées, ancienneté 3.5 ans) répond aux critères d’éligibilité élevée. Cliquez pour déposer votre dossier de candidature.',
      summarySw: 'Wasifu wako unakidhi vigezo vya juu vya kustahiki nafasi ya msimamizi. Bofya hapa kutuma maombi yako.',
      location: 'Coordination Provinciale • Zone de Santé Bukavu (Ibanda / Bagira / Kadutu)',
      isRead: false,
    },
    {
      id: 'notif_inv_1',
      category: 'investigation',
      type: 'investigation_urgente',
      title: "Demande d'Investigation Terrain : Foyer Bagira (Kasha)",
      titleSw: "Ombi la Uchunguzi wa Dharura : Eneo la Bagira (Kasha)",
      sender: 'Bureau Central de Zone (BCZ)',
      senderRole: 'Dr. Kalume • Médecin Chef de Zone',
      senderBadge: 'DPS Sud-Kivu',
      time: 'Il y a 25 min',
      isToday: true,
      urgency: 'critique',
      badgeLabel: '🔴 INVESTIGATION PRIORITAIRE',
      summary: 'Signal sanitaire prioritaire (82 cas TDR+). Vous êtes mandaté pour réaliser l’enquête épidémiologique auprès des 12 ménages signalés et rechercher les gîtes larvaires associés.',
      summarySw: 'Tahadhari ya afya (kesi 82 za TDR+). Umetumwa kufanya uchunguzi wa kimatibabu kwa kaya 12 zilizoripotiwa.',
      location: 'Zone Bagira • Aire de Santé Kasha (Av. Lumumba & Nyakavogo)',
      stats: {
        cases: '68 cas fébriles actifs',
        positivity: '80.7% TDR+',
        households: '12 ménages déclarés'
      },
      investigationDetails: {
        protocol: 'Recherche active de cas fébriles + TDR de confirmation + Recensement des points d’eau et caniveaux stagnants.',
        targetHouseholds: 12,
        assignedTeam: 'Équipe RECO Sentinelle Bagira #04',
        deadline: 'Aujourd’hui avant 17h00',
        contactPhone: '+243 994 288 662'
      },
      status: 'en_attente',
      isRead: false,
    },
    {
      id: 'notif_reu_1',
      category: 'reunion',
      type: 'reunion_coordination',
      title: 'Convocation : Réunion Extraordinaire de Riposte Épidémiologique',
      titleSw: 'Mwaliko : Mkutano wa Dharura wa Uratibu wa Afya',
      sender: 'Direction Provinciale de la Santé (DPS)',
      senderRole: 'Cellule de Surveillance Épidémiologique & BCZ',
      senderBadge: 'DPS / OMS',
      time: 'Il y a 2h',
      isToday: true,
      urgency: 'urgent',
      badgeLabel: '📅 CONVOCATION RÉUNION',
      summary: 'Réunion d’urgence des acteurs de surveillance sanitaire : analyse du signal Bagira S33, dotation des intrants TDR/CTA et répartition opérationnelle des équipes terrain.',
      summarySw: 'Mkutano wa dharura wa wadau wa afya: kuchambua ongezeko la malaria na homa, kugawa vipimo na dawa.',
      location: 'Salle Polyvalente du BCZ Bagira (Option Visioconférence activée)',
      meetingDetails: {
        date: 'Demain, 30 Août 2026',
        time: '09h00 - 11h30',
        room: 'Salle Polyvalente BCZ Bagira (Face Hôpital Général)',
        virtualLink: 'https://meet.google.com/ecotri-riposte-bagira',
        chairperson: 'Dr. Kalume (MCZ) & Superviseur DPS',
        agenda: [
          '1. Revue critique des tendances épidémiologiques S33 (+74% de cas fébriles)',
          '2. Dotation d’urgence : Distribution de 500 tests rapides TDR et 300 cures CTA',
          '3. Cartographie des gîtes larvaires et des caniveaux obstrués identifiés par EcoTri',
          '4. Déploiement des 18 Relais Communautaires (RECO) pour le porte-à-porte'
        ]
      },
      rsvpStatus: 'pending',
      isRead: false,
    },
    {
      id: 'notif_inv_2',
      category: 'investigation',
      type: 'investigation_environnementale',
      title: 'Demande de Contrôle : Gîte Larvaire & Caniveau Major Vangu',
      titleSw: 'Ombi la Ukaguzi : Mazalio ya Mbu & Mtaro wa Major Vangu',
      sender: 'Service Urbain d’Hygiène & Salubrité',
      senderRole: 'Brigade Sanitaire Communale',
      senderBadge: 'Assainissement',
      time: 'Il y a 4h',
      isToday: true,
      urgency: 'important',
      badgeLabel: '🟡 CONTRÔLE SANITAIRE',
      summary: 'Corrélation identifiée entre le bouchage du collecteur principal et une hausse des cas de paludisme aux alentours. Inspection conjointe demandée.',
      summarySw: 'Ukaguzi wa mtaro uliyoziba na kusababisha maji kutuama na kuongeza mbu.',
      location: 'Kadutu / Ibanda • Rond-point Major Vangu',
      stats: {
        cases: '9 cas fébriles proches',
        positivity: 'Caniveau obstrué > 5m³',
        households: 'Avenue de la Résidence'
      },
      investigationDetails: {
        protocol: 'Évaluation du niveau d’engorgement + pulvérisation larvicide préliminaire + sensibilisation.',
        targetHouseholds: 8,
        assignedTeam: 'Équipe mixte RECO / EcoCollect',
        deadline: 'Demain avant 12h00',
        contactPhone: '+243 812 345 678'
      },
      status: 'en_attente',
      isRead: false,
    },
    {
      id: 'notif_reu_2',
      category: 'reunion',
      type: 'reunion_codesa',
      title: 'Session Mensuelle CODESA : Sensibilisation & Assainissement',
      titleSw: 'Mkutano wa Mwezi wa CODESA : Usafi na Elimu ya Afya',
      sender: 'Comité de Développement de l’Aire de Santé (CODESA)',
      senderRole: 'Bureau Exécutif CODESA Kasha',
      senderBadge: 'CODESA',
      time: 'Hier, 15:30',
      isToday: false,
      urgency: 'normal',
      badgeLabel: '👥 RÉUNION CODESA',
      summary: 'Mobilisation communautaire pour la protection des sources d’eau et l’évacuation des déchets ménagers afin de prévenir les épidémies saisonnières.',
      summarySw: 'Mkutano wa viongozi wa jamii kuhusu usafi wa vyanzo vya maji na uzoaji takataka.',
      location: 'Bureau de Quartier Kasha',
      meetingDetails: {
        date: 'Vendredi 4 Septembre 2026',
        time: '14h30 - 16h30',
        room: 'Bureau du Quartier Kasha',
        chairperson: 'Président CODESA & Infirmier Titulaire',
        agenda: [
          '1. Bilan mensuel des activités de salubrité communautaire',
          '2. Traitement au chlore des points d’eau de quartier',
          '3. Organisation des relais pour la distribution des moustiquaires MILD'
        ]
      },
      rsvpStatus: 'pending',
      isRead: true,
    },
    {
      id: 'notif_san_1',
      category: 'sanitaire',
      type: 'directive_dotation',
      title: 'Dotation Intrants : 500 Tests TDR & Sels SRO Disponibles',
      titleSw: 'Ugawaji wa Vifaa : Vipimo 500 vya TDR & Dawa za SRO Tayari',
      sender: 'Pharmacie Centrale de Zone (PCZ)',
      senderRole: 'Gestionnaire des Stocks Médicaux',
      senderBadge: 'DPS Sud-Kivu',
      time: 'Hier, 11:15',
      isToday: false,
      urgency: 'important',
      badgeLabel: '💊 DOTATION DISPONIBLE',
      summary: 'Le lot de secours sanitaire (TDR Paludisme, CTA pédiatriques, Sels de réhydratation) est prêt pour retrait au dépôt central pour les équipes de riposte.',
      summarySw: 'Vifaa vya matibabu ya dharura viko tayari kuchukuliwa kwa ajili ya timu za afya.',
      location: 'Dépôt Central Pharmacie de Zone, Bagira',
      isRead: true,
    },
    {
      id: 'notif_col_1',
      category: 'collecte',
      type: 'salongo_mairie',
      title: 'Message Mairie : Grand Salongo d’Assainissement Collectif',
      titleSw: 'Ujumbe kutoka Manispaa : Salongo ya Usafi wa Mji',
      sender: 'Mairie de Bukavu',
      senderRole: 'Direction de l’Environnement & Salubrité',
      senderBadge: 'Mairie Bukavu',
      time: 'Hier, 08:00',
      isToday: false,
      urgency: 'normal',
      badgeLabel: '🧹 SALONGO CITOYEN',
      summary: 'Grand nettoyage d’assainissement collectif prévu ce samedi à 7h30 pour le débouchage des caniveaux et le désherbage des servitudes publiques.',
      summarySw: 'Salongo imepangwa Jumamosi hii saa 1:30 Asubuhi kwa usafi wa mitaa na mitaro yote ya Bukavu.',
      location: 'Toutes les communes de Bukavu (Ibanda, Kadutu, Bagira)',
      isRead: true,
    }
  ]);

  // Handle Accept Investigation
  const handleAcceptInvestigation = (notifId: string) => {
    setHealthNotifications(prev => prev.map(item => {
      if (item.id === notifId) {
        return { ...item, status: 'accepte', isRead: true };
      }
      return item;
    }));
    triggerToast(lang === 'fr' 
      ? '🩺 Mission d’investigation acceptée ! Fiche terrain initialisée.' 
      : '🩺 Ujumbe wa uchunguzi umekubaliwa! Fomu ya uwanja imeandaliwa.'
    );
  };

  // Handle Meeting RSVP
  const handleRsvpMeeting = (notifId: string, rsvp: 'confirmed' | 'declined') => {
    setHealthNotifications(prev => prev.map(item => {
      if (item.id === notifId) {
        return { ...item, rsvpStatus: rsvp, isRead: true };
      }
      return item;
    }));
    if (rsvp === 'confirmed') {
      triggerToast(lang === 'fr' 
        ? '📅 Présence confirmée à la réunion sanitaire !' 
        : '📅 Ushiriki umethibitishwa kwa mkutano wa afya !'
      );
    } else {
      triggerToast(lang === 'fr' 
        ? '❌ Indisponibilité signalée au secrétariat du BCZ.' 
        : '❌ Taarifa ya kutokuwepo imetumwa kwa uongozi wa BCZ.'
      );
    }
  };

  // Mark all notifications as read
  const handleMarkAllNotificationsRead = () => {
    setHealthNotifications(prev => prev.map(item => ({ ...item, isRead: true })));
    setNotificationsCount(0);
    triggerToast(lang === 'fr' ? '✔️ Toutes les notifications marquées comme lues' : '✔️ Taarifa zote zimetiwa alama kuwa zimesomwa');
  };

  // Supervisor: Send Directive to RECOs
  const handleSendSupervisorDirective = () => {
    if (!supervisorDirectiveTitle.trim() || !supervisorDirectiveBody.trim()) {
      triggerToast(lang === 'fr' ? '⚠️ Veuillez renseigner l\'objet et les instructions de la directive' : '⚠️ Tafadhali andika kichwa na maagizo ya agizo');
      return;
    }

    const targetLabel = supervisorTargetType === 'all_zone' 
      ? `Tous les Relais de la Zone de Santé de ${supervisorZoneSelected} (18 RECOs)`
      : supervisorTargetType === 'aire_sante'
      ? `${supervisorTargetAire} (${supervisorZoneSelected})`
      : `RECO Spécifique (${recoDirectory.find(r => r.id === supervisorTargetRecoId)?.name || supervisorTargetRecoId})`;

    const targetRecos = recoDirectory.filter(r => {
      if (supervisorTargetType === 'all_zone') return r.zone === supervisorZoneSelected;
      if (supervisorTargetType === 'aire_sante') return r.zone === supervisorZoneSelected && r.aire.includes(supervisorTargetAire);
      if (supervisorTargetType === 'single_reco') return r.id === supervisorTargetRecoId;
      return true;
    });

    const targetCount = targetRecos.length || 18;

    const newDirectiveId = `dir_sent_${Date.now()}`;
    const newDirective = {
      id: newDirectiveId,
      title: supervisorDirectiveTitle.trim(),
      zone: supervisorZoneSelected,
      target: targetLabel,
      urgency: supervisorDirectiveUrgency,
      sentAt: 'À l\'instant',
      recoCount: targetCount,
      readCount: 1,
      body: supervisorDirectiveBody.trim(),
      deadline: supervisorDirectiveDeadline.trim() || 'Immédiat',
      status: 'en_cours',
      badgeLabel: supervisorDirectiveUrgency === 'critique' 
        ? '🔴 DIRECTIVE URGENTE BCZS' 
        : supervisorDirectiveUrgency === 'haute' 
        ? '🟠 DIRECTIVE PRIORITAIRE' 
        : '🔵 DIRECTIVE DE ZONE'
    };

    // 1. Add to supervisor's sent directives log
    setSupervisorSentDirectives(prev => [newDirective, ...prev]);

    // 2. Broadcast as high-priority notification in the health feed
    const newHealthNotif = {
      id: `notif_${newDirectiveId}`,
      category: supervisorDirectiveType === 'investigation' ? 'investigation' : 'sanitaire',
      type: 'directive_superviseur',
      title: supervisorDirectiveTitle.trim(),
      titleSw: supervisorDirectiveTitle.trim(),
      sender: `Superviseur de Zone (BCZS ${supervisorZoneSelected})`,
      senderRole: 'Dr. Kalume • Médecin Chef de Zone / DPS',
      senderBadge: `DPS • Zone ${supervisorZoneSelected}`,
      time: 'À l\'instant',
      isToday: true,
      urgency: supervisorDirectiveUrgency === 'critique' ? 'critique' : supervisorDirectiveUrgency === 'haute' ? 'urgent' : 'important',
      badgeLabel: supervisorDirectiveUrgency === 'critique' ? '🔴 DIRECTIVE OFFICIELLE' : '📢 DIRECTIVE DE ZONE',
      summary: `${supervisorDirectiveBody.trim()} [Cible: ${targetLabel}]`,
      summarySw: supervisorDirectiveBody.trim(),
      location: `Zone de Santé de ${supervisorZoneSelected}`,
      stats: {
        cases: `${targetCount} RECOs mobilisés`,
        positivity: `Urgence: ${supervisorDirectiveUrgency.toUpperCase()}`,
        households: `Délai: ${supervisorDirectiveDeadline}`
      },
      investigationDetails: {
        protocol: supervisorDirectiveBody.trim(),
        targetHouseholds: targetCount * 50,
        assignedTeam: targetLabel,
        deadline: supervisorDirectiveDeadline,
        contactPhone: profile.phone || '+243 994 000 000'
      },
      status: 'en_attente',
      isRead: false,
    };

    setHealthNotifications(prev => [newHealthNotif, ...prev]);
    setNotificationsCount(prev => prev + 1);

    triggerToast(lang === 'fr' 
      ? `📢 Directive transmise avec succès à ${targetCount} Relais Communautaires (${supervisorZoneSelected}) !`
      : `📢 Agizo limetumwa kwa walinzi wa afya ${targetCount} wa ukanda wa ${supervisorZoneSelected}!`
    );
  };

  // Supervisor: Share Directive to WhatsApp Group
  const handleShareDirectiveWhatsApp = (title?: string, body?: string, zone?: string, deadline?: string) => {
    const t = title || supervisorDirectiveTitle;
    const b = body || supervisorDirectiveBody;
    const z = zone || supervisorZoneSelected;
    const d = deadline || supervisorDirectiveDeadline;

    const message = `📋 *DIRECTIVE OFFICIELLE DU SUPERVISEUR DE ZONE (BCZS ${z.toUpperCase()})*\n\n` +
      `*Objet :* ${t}\n` +
      `*Zone de Santé :* ${z}\n` +
      `*Délai d'exécution :* ${d}\n\n` +
      `*Instructions Opérationnelles pour les Relais Communautaires (RECO) :*\n` +
      `${b}\n\n` +
      `_Plateforme ECSS Surveillance & Riposte Sanitaire Bukavu_`;

    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  // Supervisor Template applier
  const applyDirectiveTemplate = (type: string) => {
    if (type === 'typhoide') {
      setSupervisorDirectiveType('alerte_sanitaire');
      setSupervisorDirectiveUrgency('haute');
      setSupervisorDirectiveTitle('🚨 Alerte Sanitaire : Surveillance renforcée Fièvre Typhoïde & Eau');
      setSupervisorDirectiveBody('À tous les Relais Communautaires (RECO) : Hausse significative des cas fébriles signalée. Veuillez procéder à la visite des ménages, inspecter la qualité de l\'eau de consommation, sensibiliser à l\'utilisation du chlore/bouillage et déclarer tout cas suspect sur l\'application.');
      setSupervisorDirectiveDeadline('Aujourd\'hui avant 18h00');
    } else if (type === 'mild') {
      setSupervisorDirectiveType('campagne_mild');
      setSupervisorDirectiveUrgency('normale');
      setSupervisorDirectiveTitle('📢 Campagne Proximité : Vérification Moustiquaires MILD & Paludisme');
      setSupervisorDirectiveBody('Vérification systématique de l\'accrochage effectif des moustiquaires imprégnées (MILD) chez les femmes enceintes et enfants de moins de 5 ans. Sensibiliser à l\'élimination des récipients d\'eau stagnante dans les parcelles.');
      setSupervisorDirectiveDeadline('D\'ici vendredi 16h00');
    } else if (type === 'salongo') {
      setSupervisorDirectiveType('curage_salongo');
      setSupervisorDirectiveUrgency('normale');
      setSupervisorDirectiveTitle('🌊 Salongo & Assainissement : Curage préventif des collecteurs');
      setSupervisorDirectiveBody('Mobilisation communautaire pour le Salongo ce samedi : coordonner avec les chefs d\'avenue le désensablement des caniveaux et l\'évacuation des bouteilles plastiques afin d\'empêcher la formation de gîtes larvaires.');
      setSupervisorDirectiveDeadline('Samedi 10h00');
    } else if (type === 'reunion') {
      setSupervisorDirectiveType('reunion_zone');
      setSupervisorDirectiveUrgency('haute');
      setSupervisorDirectiveTitle('📅 Convocation : Réunion Hebdomadaire de Coordination au BCZS');
      setSupervisorDirectiveBody('Tous les points focaux RECO et chefs d\'équipe de surveillance sont convoqués à la réunion d\'évaluation des fiches épidémiologiques et au réapprovisionnement en kits de tests rapides (TDR).');
      setSupervisorDirectiveDeadline('Demain à 08h30');
    } else if (type === 'investigation') {
      setSupervisorDirectiveType('investigation');
      setSupervisorDirectiveUrgency('critique');
      setSupervisorDirectiveTitle('🔴 Mission Urgente : Investigation Foyer Épidémique Suspect');
      setSupervisorDirectiveBody('Mandat d\'investigation immédiate sur les cas groupés de diarrhée aiguë et fièvre signalés sur l\'axe principal. Recenser les contacts directs, administrer les SRO de première ligne et référer les cas sévères au Centre de Santé.');
      setSupervisorDirectiveDeadline('Dans les 3 prochaines heures');
    }
    triggerToast(lang === 'fr' ? '✨ Modèle officiel de directive chargé !' : '✨ Mfano wa agizo umewekwa!');
  };

  // RECO Acknowledge directive
  const handleAcknowledgeDirective = (id: string) => {
    setRecoAckList(prev => ({ ...prev, [id]: !prev[id] }));
    const isNowAck = !recoAckList[id];
    triggerToast(isNowAck 
      ? (lang === 'fr' ? '✔️ Accusé de réception transmis au Superviseur de Zone !' : '✔️ Taarifa ya kupokea imetumwa kwa msimamizi!')
      : (lang === 'fr' ? 'Accusé de réception annulé.' : 'Uthibitisho umeondolewa.')
    );
  };

  // Handler for approving accreditation request (Superviseur de Zone / Relais CS)
  const handleApproveAccreditation = (id: string) => {
    setAccreditationRequests(prev => prev.map(req => {
      if (req.id === id) {
        return {
          ...req,
          status: 'approuve',
          approvedAt: 'À l\'instant',
          approvedBy: 'Coordination ÉcoTri & BCZS'
        };
      }
      return req;
    }));
    const req = accreditationRequests.find(r => r.id === id);
    if (req) {
      if (req.requestedRole === 'superviseur_zone') {
        triggerToast(`✅ Demande de Superviseur approuvée pour ${req.applicantName} (${req.healthZone}) !`);
      } else {
        triggerToast(`✅ Demande de Relais CS approuvée pour ${req.applicantName} (${req.healthCenter || 'Centre de Santé'}) !`);
      }
    }
  };

  // Handler for rejecting accreditation request
  const handleRejectAccreditation = (id: string) => {
    setAccreditationRequests(prev => prev.map(req => {
      if (req.id === id) {
        return { ...req, status: 'rejete' };
      }
      return req;
    }));
    triggerToast('❌ Demande rejetée / mise en attente de vérification.');
  };

  // Handler for submitting new accreditation request
  const handleSubmitAccreditation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applyName.trim()) {
      triggerToast('⚠️ Veuillez renseigner votre nom complet.');
      return;
    }
    const newReq: AccreditationRequest = {
      id: `req_${Date.now()}`,
      applicantName: applyName,
      phone: applyPhone || '+243 000 000 000',
      requestedRole: applyRole,
      healthZone: applyZone,
      healthCenter: applyRole === 'relais_centre_sante' ? applyCenter : undefined,
      healthArea: applyRole === 'relais_centre_sante' ? `Aire de ${applyCenter.replace('Centre de Santé de ', '')}` : undefined,
      qualification: applyQualification || (applyRole === 'superviseur_zone' ? 'Superviseur Sanitaire Postulant' : 'Relais Sentinelle CS'),
      matriculeOrRef: applyMatricule || `DEM-${Date.now().toString().slice(-4)}`,
      motivation: applyMotivation || 'Engagement pour l\'assainissement et la transmission des données sanitaires.',
      status: 'en_attente',
      appliedAt: 'À l\'instant'
    };
    setAccreditationRequests(prev => [newReq, ...prev]);
    setIsApplyAccreditationModalOpen(false);
    triggerToast('📋 Demande d\'accréditation transmise ! Elle est en attente d\'approbation administrative dans le Dashboard.');
  };

  // Handler for validating a 3-day health center report
  const handleValidateCsReport = (id: string) => {
    setHealthCenterReports(prev => prev.map(rep => {
      if (rep.id === id) {
        return { ...rep, status: 'valide_bczs' };
      }
      return rep;
    }));
    triggerToast('✅ Rapport du Centre de Santé validé par le Bureau Central de Zone (BCZS) !');
  };

  // Handler for submitting 3-day health center report
  const handleSubmitCsReport = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCsFormSubmitting(true);
    setTimeout(() => {
      const newReport: HealthCenter3DayReport = {
        id: `cs_rep_${Date.now()}`,
        healthCenter: csFormCenter,
        healthZone: csFormZone,
        periodDays: csFormPeriod,
        relaisName: csFormRelaisName,
        relaisPhone: csFormRelaisPhone,
        relaisBadge: csFormRelaisBadge,
        typhoideCases: Number(csFormTyphoide) || 0,
        malariaCases: Number(csFormMalaria) || 0,
        diarrheeCases: Number(csFormDiarrhee) || 0,
        totalConsultations: Number(csFormConsultations) || 0,
        referredToHospital: Number(csFormReferred) || 0,
        intrantsStatus: {
          tdrMalaria: csFormTdrMalaria,
          widalTyphoide: csFormWidal,
          traitementsLigne1: csFormTraitements,
          chloreEau: csFormChlore
        },
        priorityAvenues: csFormAvenues ? csFormAvenues.split(',').map(s => s.trim()).filter(Boolean) : ['Avenue Principale'],
        notes: csFormNotes || 'Rapport épidémiologique consolidé des 3 derniers jours.',
        transmittedAt: 'À l\'instant',
        status: 'transmis'
      };

      setHealthCenterReports(prev => [newReport, ...prev]);
      setIsCsFormSubmitting(false);
      setSignalerTarget(null);
      setSupervisorSubTab('rapports_centres_sante');
      triggerToast(`🏥 Rapport des 3 jours du ${csFormCenter} transmis avec succès au BCZS !`);
    }, 500);
  };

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
  const [isBulletinModalOpen, setIsBulletinModalOpen] = useState(false);
  const [isGuideReflexeModalOpen, setIsGuideReflexeModalOpen] = useState(false);
  const [isAiresSanteModalOpen, setIsAiresSanteModalOpen] = useState(false);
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
  const [activeConsoleTab, setActiveConsoleTab] = useState<'rest_redis' | 'supabase_db' | 'onesignal' | 'dashboard' | 'flutter' | 'google_sheets'>('rest_redis');

  // Google Sheets integration state
  const [isGoogleConnected, setIsGoogleConnected] = useState(localStorage.getItem('ecoTriGoogleConnected') === 'true');
  const [googleEmail, setGoogleEmail] = useState(localStorage.getItem('ecoTriGoogleEmail') || '');
  const [spreadsheetId, setSpreadsheetId] = useState(localStorage.getItem('ecoTriSpreadsheetId') || '');
  const [isSyncingSheets, setIsSyncingSheets] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string>('');
  const [syncStats, setSyncStats] = useState<{ reports: number; users: number } | null>(null);

  // Boutique Eco states
  const [playingVideo, setPlayingVideo] = useState<'briquettes' | 'paves' | 'carbokina' | 'croutes' | null>(null);
  const [videoProgress, setVideoProgress] = useState(0);
  const [boutiqueSearch, setBoutiqueSearch] = useState('');
  const [activeBoutiqueCategory, setActiveBoutiqueCategory] = useState<'all' | 'energie' | 'construction' | 'recyclage'>('all');
  const [boutiqueCart, setBoutiqueCart] = useState<{[key: string]: number}>({});
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedSupplierForContact, setSelectedSupplierForContact] = useState<any | null>(null);
  const [selectedProductForOrder, setSelectedProductForOrder] = useState<any | null>(null);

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
  // 1. Caniveau Obstrué (replacing Déchets à la maison as requested):
  const [caniveauPhoto, setCaniveauPhoto] = useState<string | null>(null);
  const [caniveauDesc, setCaniveauDesc] = useState('');
  const [caniveauSite, setCaniveauSite] = useState('Avenue Patrice Emery Lumumba, Ibanda');
  const [caniveauSeverity, setCaniveauSeverity] = useState<'critique' | 'eleve' | 'moyen'>('critique');
  const [caniveauGps, setCaniveauGps] = useState<{ lat: number; lng: number } | null>(null);
  const [isCaniveauGpsLoading, setIsCaniveauGpsLoading] = useState(false);
  const [isCaniveauSubmitting, setIsCaniveauSubmitting] = useState(false);
  const [isGeneratingSynthesis, setIsGeneratingSynthesis] = useState(false);
  const [caniveauSynthesis, setCaniveauSynthesis] = useState<{
    site: string;
    cloggingPercent: number;
    debrisType: string;
    flowRisk: string;
    healthImpact: string;
    recommendation: string;
  } | null>(null);

  // Residence fallback (preserved for internal backward-compatibility)
  const [residencePhoto, setResidencePhoto] = useState<string | null>(null);
  const [isUrgentRamassageActive, setIsUrgentRamassageActive] = useState(false);
  
  // 2. Public Espace:
  const [publicDesc, setPublicDesc] = useState('');
  const [publicPhoto, setPublicPhoto] = useState<string | null>(null);

  // Real-time camera states and methods
  const [activeCameraTarget, setActiveCameraTarget] = useState<'caniveau' | 'residence' | 'public' | 'sante' | 'infra' | null>(null);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraLoading, setCameraLoading] = useState(false);

  // 3. Health & Epidemic (Relais Communautaires / Sentinelle Sanitaire):
  const [healthDisease, setHealthDisease] = useState<'typhoide' | 'malaria' | 'cholera' | 'diarrhee' | 'autre'>('typhoide');
  const [healthZone, setHealthZone] = useState<string>('Ibanda');
  const [healthArea, setHealthArea] = useState('');
  const [healthCaseCount, setHealthCaseCount] = useState<number>(1);
  const [healthAgeGroup, setHealthAgeGroup] = useState<string>('enfants');
  const [healthSymptoms, setHealthSymptoms] = useState('');
  const [healthStatusAction, setHealthStatusAction] = useState<string>('refere');
  const [healthPhoto, setHealthPhoto] = useState<string | null>(null);
  const [healthGps, setHealthGps] = useState<{ lat: number; lng: number } | null>(null);
  const [isHealthGpsLoading, setIsHealthGpsLoading] = useState(false);
  const [isHealthSubmitting, setIsHealthSubmitting] = useState(false);

  // 4. Gutter Obstruction & Lake Kivu Waters Pollution:
  const [infraIssueType, setInfraIssueType] = useState<'caniveau_bouche' | 'pollution_lac' | 'erosion_ravin'>('caniveau_bouche');
  const [infraSiteName, setInfraSiteName] = useState('');
  const [infraSeverity, setInfraSeverity] = useState<'critique' | 'moyen' | 'faible'>('critique');
  const [infraDesc, setInfraDesc] = useState('');
  const [infraVolume, setInfraVolume] = useState<string>('grand');
  const [infraFloodingRisk, setInfraFloodingRisk] = useState<boolean>(true);
  const [infraPhoto, setInfraPhoto] = useState<string | null>(null);
  const [infraGps, setInfraGps] = useState<{ lat: number; lng: number } | null>(null);
  const [isInfraGpsLoading, setIsInfraGpsLoading] = useState(false);
  const [isInfraSubmitting, setIsInfraSubmitting] = useState(false);

  const startCamera = async (target: 'caniveau' | 'residence' | 'public' | 'sante' | 'infra') => {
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

  const generateCaniveauSynthesis = (targetPhoto?: string | null, customSite?: string) => {
    setIsGeneratingSynthesis(true);
    setTimeout(() => {
      const siteName = customSite || caniveauSite || 'Collecteur Principal Avenue Patrice Emery Lumumba (Ibanda)';
      const synth = {
        site: siteName,
        cloggingPercent: 85,
        debrisType: lang === 'fr' 
          ? "Boues sédimentaires denses, bouteilles plastiques PET, gravats et résidus ménagers bloquant l'écoulement"
          : "Matope mazito, chupa za plastiki, changarawe na takataka za nyumbani zinazozuia maji",
        flowRisk: lang === 'fr'
          ? "Refoulement d'eaux pluviales immédiat vers la chaussée lors des averses et risque d'inondation des habitations riveraines"
          : "Mafuriko ya haraka barabarani wakati wa mvua na hatari kwa nyumba za jirani",
        healthImpact: lang === 'fr'
          ? "Stagnation prolongée d'eaux usées constituant un gîte larvaire d'anophèles (vecteur du paludisme/malaria) et odeurs nauséabondes"
          : "Maji machafu yaliyotuama yanayoleta mazalia ya mbu wa malaria na harufu mbaya",
        recommendation: lang === 'fr'
          ? "Curage mécanique et manuel d'urgence sous 24h par la brigade municipale de voirie avec évacuation immédiate des sédiments"
          : "Usafishaji wa haraka wa mtaro ndani ya masaa 24 na kuondoa matope yote"
      };
      setCaniveauSynthesis(synth);
      setIsGeneratingSynthesis(false);
      triggerToast(lang === 'fr' ? '✨ Synthèse du lieu générée avec succès !' : '✨ Muhtasari wa mahali umezalishwa kikamilifu !');
    }, 850);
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
        
        if (activeCameraTarget === 'caniveau') {
          setCaniveauPhoto(dataUri);
          generateCaniveauSynthesis(dataUri);
          triggerToast(lang === 'fr' ? "📷 Photo du caniveau obstrué enregistrée !" : "📷 Picha ya mtaro ulioziba imehifadhiwa !");
        } else if (activeCameraTarget === 'residence') {
          setResidencePhoto(dataUri);
          triggerToast(translations[lang].photoSuccessRes);
        } else if (activeCameraTarget === 'public') {
          setPublicPhoto(dataUri);
          triggerToast(translations[lang].photoSuccessPub);
        } else if (activeCameraTarget === 'sante') {
          setHealthPhoto(dataUri);
          triggerToast(lang === 'fr' ? "📷 Photo du foyer sanitaire enregistrée !" : "📷 Picha ya mazingira ya afya imehifadhiwa !");
        } else if (activeCameraTarget === 'infra') {
          setInfraPhoto(dataUri);
          triggerToast(lang === 'fr' ? "📷 Photo du caniveau / pollution lacustre enregistrée !" : "📷 Picha ya mtaro / ziwa imehifadhiwa !");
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
        if (activeCameraTarget === 'caniveau') {
          setCaniveauPhoto(base64);
          generateCaniveauSynthesis(base64);
          triggerToast(lang === 'fr' ? "📷 Photo du caniveau obstrué ajoutée !" : "📷 Picha ya mtaro ulioziba imeongezwa !");
        } else if (activeCameraTarget === 'residence') {
          setResidencePhoto(base64);
          triggerToast(translations[lang].photoSuccessRes);
        } else if (activeCameraTarget === 'public') {
          setPublicPhoto(base64);
          triggerToast(translations[lang].photoSuccessPub);
        } else if (activeCameraTarget === 'sante') {
          setHealthPhoto(base64);
          triggerToast(lang === 'fr' ? "📷 Photo sanitaire ajoutée !" : "📷 Picha ya afya imeongezwa !");
        } else if (activeCameraTarget === 'infra') {
          setInfraPhoto(base64);
          triggerToast(lang === 'fr' ? "📷 Photo du caniveau / lac ajoutée !" : "📷 Picha ya mtaro / ziwa imeongezwa !");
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
  const [editRole, setEditRole] = useState<'superviseur_zone' | 'relais_communautaire' | 'centre_sante' | 'hopital' | 'menage' | 'organisation' | 'commerce'>(profile.role || 'relais_communautaire');
  const [editCompanyName, setEditCompanyName] = useState(
    profile.supervisorName ||
    profile.centreName || 
    profile.hopitalName || 
    profile.companyName || 
    profile.commerceName || 
    (profile.role === 'superviseur_zone' ? (profile.supervisorName || 'Dr. Kalume Jean-Luc') :
     profile.role === 'relais_communautaire' ? (profile.recoName || profile.responsibleName || 'Relais Bukavu') :
     profile.role === 'centre_sante' ? (profile.centreName || 'Centre de Santé') :
     profile.role === 'hopital' ? (profile.hopitalName || 'Hôpital Général') :
     profile.role === 'commerce' ? 'Maison Bukavu' : 'Eco-Assainissement')
  );
  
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
  const handleToggleCaniveauPhoto = () => {
    if (caniveauPhoto) {
      setCaniveauPhoto(null);
      setCaniveauSynthesis(null);
      triggerToast(translations[lang].photoSuppr);
    } else {
      startCamera('caniveau');
    }
  };

  const handleUseSampleCaniveauPhoto = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const sampleUrl = 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=800';
    setCaniveauPhoto(sampleUrl);
    triggerToast(lang === 'fr' ? '📷 Photo de caniveau obstrué chargée !' : '📷 Picha ya mtaro ulioziba imewekwa !');
    generateCaniveauSynthesis(sampleUrl);
  };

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

  const handleToggleHealthPhoto = () => {
    if (healthPhoto) {
      setHealthPhoto(null);
      triggerToast(translations[lang].photoSuppr);
    } else {
      startCamera('sante');
    }
  };

  const handleToggleInfraPhoto = () => {
    if (infraPhoto) {
      setInfraPhoto(null);
      triggerToast(translations[lang].photoSuppr);
    } else {
      startCamera('infra');
    }
  };

  // Simulate Map GPS capture
  const handleCaptureCaniveauGPS = () => {
    setIsCaniveauGpsLoading(true);
    setTimeout(() => {
      setCaniveauGps({ lat: -2.5026, lng: 28.8662 });
      setIsCaniveauGpsLoading(false);
      triggerToast(translations[lang].gpsCaptureMessage);
    }, 1000);
  };

  const handleCaptureGPS = () => {
    setIsGpsLoading(true);
    setTimeout(() => {
      setGpsCoordinates({ lat: -2.5026, lng: 28.8662 });
      setIsGpsLoading(false);
      triggerToast(translations[lang].gpsCaptureMessage);
    }, 1200);
  };

  const handleCaptureHealthGPS = () => {
    setIsHealthGpsLoading(true);
    setTimeout(() => {
      let coord = { lat: -2.5088, lng: 28.8594 };
      if (healthZone === 'Kadutu') coord = { lat: -2.4932, lng: 28.8412 };
      else if (healthZone === 'Bagira') coord = { lat: -2.4645, lng: 28.8256 };
      else if (healthZone === 'Katana') coord = { lat: -2.2214, lng: 28.8315 };
      else if (healthZone === 'Nyantende') coord = { lat: -2.5512, lng: 28.8710 };
      setHealthGps(coord);
      setIsHealthGpsLoading(false);
      triggerToast(translations[lang].gpsCaptureMessage);
    }, 1100);
  };

  const handleCaptureInfraGPS = () => {
    setIsInfraGpsLoading(true);
    setTimeout(() => {
      const coord = infraIssueType === 'pollution_lac' 
        ? { lat: -2.4988, lng: 28.8715 }
        : { lat: -2.5124, lng: 28.8540 };
      setInfraGps(coord);
      setIsInfraGpsLoading(false);
      triggerToast(translations[lang].gpsCaptureMessage);
    }, 1100);
  };

  // Submit Caniveau Obstrué Report with Synthesis & WhatsApp dispatch
  const handleSendCaniveauReport = async () => {
    if (!caniveauDesc.trim() && !caniveauSynthesis) {
      triggerToast(translations[lang].writeDesc);
      return;
    }
    setIsCaniveauSubmitting(true);

    const fullDesc = caniveauDesc.trim() || (caniveauSynthesis 
      ? `[SYNTHÈSE DU SITE : ${caniveauSynthesis.site}] Obstruction ${caniveauSynthesis.cloggingPercent}% (${caniveauSynthesis.debrisType}). Menace : ${caniveauSynthesis.flowRisk}. Action : ${caniveauSynthesis.recommendation}`
      : `Caniveau obstrué - ${caniveauSite}`);

    const payload = {
      type: lang === 'fr' ? 'Caniveau obstrué & Curage' : 'Mtaro ulioziba & Usafi',
      description: fullDesc,
      photo: caniveauPhoto || null,
      lat: caniveauGps?.lat || -2.5026,
      lng: caniveauGps?.lng || 28.8662,
      impactScore: 35
    };

    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error('API down');
      const data = await response.json();
      pushLogToConsole('SUCCESS', `REST API: Clogged ditch report registered and dispatched to municipal hygiene brigade.`);

      const token = getGoogleAccessToken();
      if (isGoogleConnected && spreadsheetId && token && data.report) {
        const r = data.report;
        await appendReportToGoogleSheet(spreadsheetId, token, {
          id: r.id || `rep_${Date.now()}`,
          type: r.type || payload.type,
          description: r.description || payload.description,
          lat: r.lat || payload.lat,
          lng: r.lng || payload.lng,
          status: 'PENDING',
          created_at: new Date().toISOString(),
          impact_score: 35,
          assigned_collector: 'Brigade Assainissement & Voirie Bukavu'
        });
      }
    } catch (err) {
      console.warn('Fallback local storage', err);
      const newReport = {
        id: `rep_caniveau_${Date.now()}`,
        title: payload.type,
        type: 'decharge_sauvage' as WasteType,
        description: fullDesc,
        commune: editCommune,
        quartier: editQuartier,
        address: caniveauSite || 'Caniveau Bukavu',
        location: { lat: payload.lat, lng: payload.lng },
        status: 'signale' as const,
        date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
        imageUrl: caniveauPhoto || undefined
      };
      setReports([newReport, ...reports]);
    }

    const logItem: HistoryItem = {
      id: `h_can_${Date.now()}`,
      type: 'report',
      title: lang === 'fr' ? 'Caniveau Obstrué Signalé' : 'Mtaro Ulioziba Umeripotiwa',
      details: fullDesc.length > 60 ? `${fullDesc.substring(0, 60)}...` : fullDesc,
      date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
      status: 'signale',
    };
    setHistoryItems([logItem, ...historyItems]);

    setIsCaniveauSubmitting(false);
    triggerToast(translations[lang].caniveauReportSuccess || '🌊 Signalement de caniveau envoyé avec succès aux services de voirie !');

    // Dispatch WhatsApp alert to brigade
    const whatsappMsg = `🚨 *SIGNALEMENT : Caniveau Obstrué / Curage d'Urgence* 🚨\n\n` +
      `Bonjour EcoTri & Brigade de Voirie Urbaine de Bukavu,\n\n` +
      `🌊 *Type* : Caniveau ou Collecteur Bouché\n` +
      `📍 *Site / Adresse* : ${caniveauSite || 'Avenue Patrice Emery Lumumba, Ibanda'}\n` +
      `🗺️ *Coordonnées GPS* : ${caniveauGps ? `${caniveauGps.lat}, ${caniveauGps.lng}` : '-2.5026, 28.8662'}\n` +
      `⚠️ *Niveau d'Urgence* : ${caniveauSeverity.toUpperCase()} (Engorgement ~${caniveauSynthesis?.cloggingPercent || '85'}%)\n` +
      `📝 *Constat & Synthèse* : ${fullDesc}\n\n` +
      `Merci d'ordonner le curage immédiat afin de prévenir les inondations et d'assurer l'écoulement des eaux pluviales !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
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
    setPublicDesc('');
    setPublicPhoto(null);
    setGpsCoordinates(null);
    setIsSubmitting(false);

    // Build WhatsApp message for public report
    const reporterName = editRole === 'menage' 
      ? (profile.familyName || `Famille ${editName}`) 
      : editCompanyName || editName;
    const gpsLink = gpsCoordinates ? `https://www.google.com/maps?q=${gpsCoordinates.lat},${gpsCoordinates.lng}` : `https://www.google.com/maps?q=-2.5026,28.8662`;
    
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

  // Submit Health & Epidemiological Report (Relais Communautaires / Zone de Santé)
  const handleSendHealthReport = async () => {
    if (!healthSymptoms.trim() && !healthArea.trim()) {
      triggerToast(lang === 'fr' ? '⚠️ Veuillez préciser l\'aire de santé ou les symptômes observés.' : '⚠️ Tafadhali taja eneo la afya au dalili zilizoonwa.');
      return;
    }
    setIsHealthSubmitting(true);

    const diseaseLabels: Record<string, string> = {
      typhoide: 'Fièvre Typhoïde (Salmonellose)',
      malaria: 'Malaria / Paludisme',
      cholera: 'Choléra / Diarrhée aqueuse',
      diarrhee: 'Dysenterie / Diarrhée',
      autre: 'Pathologie Hydrique suspecte'
    };

    const diseaseName = diseaseLabels[healthDisease] || healthDisease;
    const title = `Alerte Sanitaire : ${diseaseName} (${healthZone})`;

    const description = `[ZONE DE SANTÉ : ${healthZone.toUpperCase()}] Aire/Avenue : ${healthArea || 'Non spécifiée'}. Cas suspects : ${healthCaseCount}. Groupe : ${healthAgeGroup}. Statut prise en charge : ${healthStatusAction}. Observations : ${healthSymptoms || 'Cas signalés par le relais communautaire.'}`;

    const latVal = healthGps?.lat || (healthZone === 'Kadutu' ? -2.4932 : healthZone === 'Bagira' ? -2.4645 : -2.5088);
    const lngVal = healthGps?.lng || (healthZone === 'Kadutu' ? 28.8412 : healthZone === 'Bagira' ? 28.8256 : 28.8594);

    const payload = {
      type: 'sante_maladie',
      description: `${title} - ${description}`,
      photo: healthPhoto || null,
      lat: latVal,
      lng: lngVal,
      impactScore: 25 + (healthCaseCount * 5)
    };

    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        pushLogToConsole('SUCCESS', `REST API: Health epidemic report registered for Zone de Santé ${healthZone}`);
      }
    } catch (apiErr) {
      console.warn('Backend offline fallback for health report.', apiErr);
    }

    const newReportId = `rep_sante_${Date.now()}`;
    const newReport = {
      id: newReportId,
      title: title,
      type: 'sante_maladie' as WasteType,
      description: description,
      commune: editCommune,
      quartier: editQuartier,
      address: `Zone de Santé ${healthZone} - ${healthArea || editAvenue}`,
      location: { lat: latVal, lng: lngVal },
      status: 'signale' as const,
      date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
      imageUrl: healthPhoto || undefined,
      healthZone: healthZone,
      diseaseType: healthDisease,
      suspectedCases: healthCaseCount
    };
    setReports(prev => [newReport, ...prev]);

    // Add to timeline
    const logItem: HistoryItem = {
      id: `h_sante_${Date.now()}`,
      type: 'report',
      title: lang === 'fr' ? `Alerte Épidémique : ${diseaseName}` : `Ripoti ya Afya: ${diseaseName}`,
      details: `${healthCaseCount} cas suspects (${healthZone}, ${healthArea || editQuartier}). ${healthSymptoms.slice(0, 40)}`,
      date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
      status: 'signale',
    };
    setHistoryItems(prev => [logItem, ...prev]);

    triggerToast(translations[lang].santeSuccess);

    const reporterName = editRole === 'menage' 
      ? (profile.familyName || `Famille ${editName}`) 
      : editCompanyName || editName;
    const gpsLink = `https://www.google.com/maps?q=${latVal},${lngVal}`;

    const whatsappMsg = `🏥 *ALERTE SANITAIRE ÉPIDÉMIOLOGIQUE - RELAIS BUKAVU* 🏥\n\n` +
      `Bonjour à la Coordination Sanitaire & Hygiène Publique de Bukavu,\n` +
      `Un signalement de maladie a été déclaré :\n\n` +
      `🩺 *Pathologie suspectée* : ${diseaseName.toUpperCase()}\n` +
      `🏥 *Zone de Santé* : ${healthZone}\n` +
      `📍 *Aire de Santé / Quartier / Avenue* : ${healthArea || `${editQuartier}, ${editAvenue}`}\n` +
      `🔢 *Nombre de cas suspects* : ${healthCaseCount} personne(s)\n` +
      `👥 *Groupe vulnérable touché* : ${healthAgeGroup}\n` +
      `🚑 *Prise en charge* : ${healthStatusAction}\n` +
      `⚠️ *Symptômes & Origine observés* : ${healthSymptoms || 'Eau stagnante / Dépôt d\'ordures à proximité'}\n` +
      `👤 *Signalé par (Relais)* : ${reporterName} (${editPhone || profile.phone})\n` +
      `🗺️ *Localisation GPS* : ${gpsLink}\n\n` +
      `Merci d'accélérer l'assainissement et la riposte sanitaire !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');

    // Reset form
    setHealthSymptoms('');
    setHealthArea('');
    setHealthCaseCount(1);
    setHealthPhoto(null);
    setHealthGps(null);
    setIsHealthSubmitting(false);
    setSignalerTarget(null);
  };

  // Submit Gutter Obstruction & Lake Kivu Pollution Report
  const handleSendInfraReport = async () => {
    if (!infraDesc.trim() && !infraSiteName.trim()) {
      triggerToast(lang === 'fr' ? '⚠️ Veuillez renseigner le nom du site ou décrire le problème.' : '⚠️ Tafadhali taja sehemu au eleza tatizo la mtaro.');
      return;
    }
    setIsInfraSubmitting(true);

    const issueLabels: Record<string, string> = {
      caniveau_bouche: 'Caniveau Bouché / Collecteur Obstrué',
      pollution_lac: 'Pollution des Eaux du Lac Kivu',
      erosion_ravin: 'Érosion / Ravin et Berges Menacées'
    };

    const issueName = issueLabels[infraIssueType] || 'Caniveau / Eaux Lacustres';
    const siteTitle = infraSiteName ? `${issueName} (${infraSiteName})` : issueName;

    const description = `[RISQUE : ${infraSeverity.toUpperCase()}] Site : ${infraSiteName || 'Bukavu voirie'}. Volume estimé : ${infraVolume}. Risque d'inondation : ${infraFloodingRisk ? 'OUI (Élevé)' : 'Non'}. Description : ${infraDesc}`;

    const latVal = infraGps?.lat || (infraIssueType === 'pollution_lac' ? -2.4988 : -2.5124);
    const lngVal = infraGps?.lng || (infraIssueType === 'pollution_lac' ? 28.8715 : 28.8540);

    const payload = {
      type: infraIssueType === 'pollution_lac' ? 'pollution_lac' : 'caniveau_bouche',
      description: `${siteTitle} - ${description}`,
      photo: infraPhoto || null,
      lat: latVal,
      lng: lngVal,
      impactScore: infraSeverity === 'critique' ? 30 : 20
    };

    try {
      const response = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        pushLogToConsole('SUCCESS', `REST API: Infra report registered for ${siteTitle}`);
      }
    } catch (apiErr) {
      console.warn('Backend offline fallback for infra report.', apiErr);
    }

    const newReportId = `rep_infra_${Date.now()}`;
    const newReport = {
      id: newReportId,
      title: siteTitle,
      type: (infraIssueType === 'pollution_lac' ? 'pollution_lac' : 'caniveau_bouche') as WasteType,
      description: description,
      commune: editCommune,
      quartier: editQuartier,
      address: infraSiteName || `${editQuartier}, Bukavu`,
      location: { lat: latVal, lng: lngVal },
      status: 'signale' as const,
      date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
      imageUrl: infraPhoto || undefined,
      severity: infraSeverity
    };
    setReports(prev => [newReport, ...prev]);

    // Add to timeline
    const logItem: HistoryItem = {
      id: `h_infra_${Date.now()}`,
      type: 'report',
      title: lang === 'fr' ? siteTitle : `Ripoti ya Mtaro: ${siteTitle}`,
      details: `${infraDesc.slice(0, 50)} (Gravité : ${infraSeverity})`,
      date: lang === 'fr' ? 'À l’instant' : 'Sasa hivi',
      status: 'signale',
    };
    setHistoryItems(prev => [logItem, ...prev]);

    triggerToast(translations[lang].infraSuccess);

    const reporterName = editRole === 'menage' 
      ? (profile.familyName || `Famille ${editName}`) 
      : editCompanyName || editName;
    const gpsLink = `https://www.google.com/maps?q=${latVal},${lngVal}`;

    const whatsappMsg = `🌊 *URGENCE VOIRIE & PROTECTION LAC KIVU* 🌊\n\n` +
      `Bonjour aux Services d'Assainissement Urbain & Protection du Lac Kivu,\n` +
      `Une obstruction critique ou pollution des eaux a été signalée :\n\n` +
      `⚠️ *Type d'incident* : ${issueName.toUpperCase()}\n` +
      `📍 *Nom du Site / Tronçon* : ${infraSiteName || `${editQuartier}, ${editAvenue}`}\n` +
      `🔴 *Niveau d'Urgence* : ${infraSeverity.toUpperCase()}\n` +
      `📦 *Volume estimé* : ${infraVolume}\n` +
      `🌊 *Risque d'Inondation* : ${infraFloodingRisk ? 'OUI - Inondation imminente des riverains' : 'Sous contrôle'}\n` +
      `📝 *Constatations* : ${infraDesc || 'Déchets plastiques et sédiments empêchant l\'écoulement naturel'}\n` +
      `👤 *Citoyen / Sentinelle* : ${reporterName} (${editPhone || profile.phone})\n` +
      `🗺️ *Lien GPS* : ${gpsLink}\n\n` +
      `Intervention de curage / dépollution requise d'urgence !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');

    // Reset form
    setInfraDesc('');
    setInfraSiteName('');
    setInfraPhoto(null);
    setInfraGps(null);
    setIsInfraSubmitting(false);
    setSignalerTarget(null);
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
    let roleName = 'Acteur Sanitaire / Citoyen';
    if (editRole === 'relais_communautaire') roleName = '🩺 Relais Communautaire (RECO)';
    else if (editRole === 'centre_sante') roleName = '🏥 Centre Sanitaire (CS)';
    else if (editRole === 'hopital') roleName = '🏥 Hôpital (HGR)';
    else if (editRole === 'menage') roleName = '🏡 Ménage';
    else if (editRole === 'commerce') roleName = '🏪 Commerce';
    else if (editRole === 'organisation') roleName = '🏢 Organisation';

    const entityName = editRole === 'menage' ? (profile.familyName || `Famille ${editName}`) : editCompanyName || editName;
    
    const whatsappMsg = `👤 *MISE À JOUR : Modification de mon Profil EcoTri Santé* 👤\n\n` +
      `Bonjour EcoTri, je viens de mettre à jour mon profil :\n\n` +
      `👤 *Nom / Entité* : ${entityName}\n` +
      `📞 *Téléphone* : ${editPhone}\n` +
      `💼 *Rôle* : ${roleName}\n` +
      `📍 *Adresse* : Commune de ${editCommune}, Quartier ${editQuartier}, Avenue ${editAvenue}, n° ${editHouseNumber}\n` +
      `🗺️ *Repère* : ${editLandmark || 'Aucun'}\n` +
      `🔑 *ID Unique* : ${profile.householdId || 'ET-BK-2024-0892'}\n\n` +
      `Merci d'enregistrer ces modifications !`;

    const encodedMsg = encodeURIComponent(whatsappMsg);
    const whatsappUrl = `https://wa.me/243985619517?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  };

  // When an investigation is active, render it directly as a full page
  if (activeInvestigationModal) {
    return (
      <InvestigationPageView
        type={activeInvestigationModal.type}
        onBack={() => setActiveInvestigationModal(null)}
        onNavigateTab={(tab) => {
          setActiveInvestigationModal(null);
          if (tab === 'mission' || tab === 'messages' || tab === 'accueil' || tab === 'signaler' || tab === 'profil' || tab === 'boutique') {
            setActiveTab(tab as any);
          }
        }}
        lang={lang}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24 font-sans text-slate-800 text-left flex flex-col relative animate-fade-in max-w-md mx-auto shadow-xl border-x border-slate-200">
      <header className="bg-white border-b border-neutral-150/70 px-4 py-3 sticky top-0 z-35 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200/80 flex items-center justify-center text-red-600 shadow-2xs">
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-red-600">
              <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z" />
            </svg>
          </div>
          
          <div>
            <h1 className="text-base sm:text-lg font-black text-red-700 tracking-tight font-sans leading-none flex items-center space-x-1">
              <span>ONEC</span>
              <span className="text-slate-900 font-extrabold">Surveillance</span>
            </h1>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider leading-none mt-0.5">
              Sud-Kivu • Bukavu
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Globe language picker pill */}
          <button
            onClick={() => switchLanguage(lang === 'fr' ? 'sw' : 'fr')}
            className="px-2.5 py-1 text-[10px] font-black tracking-wider uppercase rounded-full bg-slate-100 text-[#ef4444] border border-slate-200 hover:bg-red-50 transition-colors flex items-center space-x-1 cursor-pointer"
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
                ? 'bg-red-50 text-[#ef4444]'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Bell className="w-4.5 h-4.5 stroke-[2]" />
            {notificationsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-red-500 rounded-full flex items-center justify-center text-[7px] font-black text-white border border-white animate-pulse">
                {notificationsCount}
              </span>
            )}
          </button>

          {/* User Profile Avatar button */}
          <button
            onClick={() => setActiveTab('profil')}
            className={`p-1.5 rounded-full border transition-colors cursor-pointer ${
              activeTab === 'profil'
                ? 'border-red-500 bg-red-50 text-red-600'
                : 'border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
            title="Mon Profil"
          >
            <User className="w-4.5 h-4.5 stroke-[2.2]" />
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
            className="fixed top-20 left-4 right-4 z-50 bg-[#991b1b] text-white p-3.5 rounded-2xl shadow-xl border border-red-900/15 text-xs font-semibold flex items-center space-x-2 justify-center max-w-sm mx-auto"
          >
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <span className="flex-1">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Viewport panel container */}
      <main className={`flex-1 w-full box-border ${isSupervisorConsoleOpen || isClinicalProtocolsOpen || isHospitalExportViewOpen ? 'p-0 m-0' : 'px-5 mt-5'}`}>
        
        <AnimatePresence mode="wait">
          {/* VIEW: EXPORT DATA - RELAIS AFFECTÉ À UN HÔPITAL */}
          {isHospitalExportViewOpen ? (
            <motion.div
              key="view-hospital-export-data-active"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <HospitalExportDataView
                lang={lang}
                profile={profile}
                currentHospitalName={medicalLiaisonApplicationData?.targetStructureName || profile.healthCenter || 'Central District Hospital'}
                onBack={() => setIsHospitalExportViewOpen(false)}
                onRequestZoneAssignment={() => {
                  setIsHospitalExportViewOpen(false);
                  setIsMedicalLiaisonApplicationOpen(true);
                }}
                onTransmissionComplete={(info) => {
                  triggerToast(
                    lang === 'fr' 
                      ? `📄 Rapport ${info.filename} transmis à ${info.destination} !` 
                      : `📄 Ripoti imetumwa hospitalini !`
                  );
                }}
              />
            </motion.div>
          ) : isClinicalProtocolsOpen ? (
            <motion.div
              key="view-clinical-protocols-active"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <ClinicalProtocolsView
                lang={lang}
                onBack={() => setIsClinicalProtocolsOpen(false)}
                onOpenInvestigation={() => {
                  setIsClinicalProtocolsOpen(false);
                  setActiveTab('signaler');
                  setSignalerTarget('sante');
                }}
              />
            </motion.div>
          ) : isMedicalLiaisonApplicationOpen ? (
            <motion.div
              key="view-candidature-liaison-medicale"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <MedicalLiaisonApplicationView
                profile={profile}
                lang={lang}
                onBack={() => setIsMedicalLiaisonApplicationOpen(false)}
                onSubmitSuccess={(data) => {
                  handleMedicalLiaisonSubmit(data);
                }}
                onOpenDirectLiaison={() => {
                  setIsMedicalLiaisonApplicationOpen(false);
                  setIsHospitalExportViewOpen(true);
                }}
              />
            </motion.div>
          ) : isSupervisorConsoleOpen ? (
            <motion.div
              key="view-console-superviseur-active"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <SupervisorConsoleView
                profile={profile}
                lang={lang}
                onBack={() => setIsSupervisorConsoleOpen(false)}
                onSwitchToReco={() => setIsSupervisorConsoleOpen(false)}
                onOpenSettings={() => {
                  setIsSupervisorConsoleOpen(false);
                  setActiveTab('profil');
                }}
              />
            </motion.div>
          ) : isSupervisorApplicationOpen ? (
            <motion.div
              key="view-candidature-superviseur"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <SupervisorApplicationView
                profile={profile}
                lang={lang}
                onBack={() => setIsSupervisorApplicationOpen(false)}
                onSubmitSuccess={(data) => {
                  handleSupervisorApplicationSubmit(data);
                }}
                onOpenSupervisorConsole={() => {
                  handleOpenSupervisorConsole();
                }}
              />
            </motion.div>
          ) : (
            <>
          {/* TAB 1: ACCUEIL (Redesigned ONEC Surveillance View) */}
          {activeTab === 'accueil' && (
            <motion.div
              key="tab-home-actualise"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <HomeSurveillanceView
                profile={profile}
                lang={lang}
                onNavigateTab={(tab, target) => {
                  if (target) {
                    setSignalerTarget(target);
                  }
                  setActiveTab(tab as any);
                }}
                onOpenProtocols={() => setIsClinicalProtocolsOpen(true)}
              />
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
                    className="bg-red-50/40 border border-red-100 rounded-[22px] p-4 text-red-900 flex items-start space-x-3"
                  >
                    <div className="p-1.5 bg-red-100/50 text-[#ef4444] rounded-lg shrink-0 mt-0.5">
                      <HelpCircle className="w-4 h-4 stroke-[2.3] animate-bounce" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-red-800">
                        {lang === 'fr' ? 'Où se situent les déchets ?' : 'Takataka ziko wapi?'}
                      </h4>
                      <p className="text-xs font-semibold text-red-700/95 mt-1 leading-normal">
                        {lang === 'fr' 
                          ? 'Veuillez choisir une option ci-dessous pour effectuer votre signalement précis d’assainissement.' 
                          : 'Tafadhali chagua moja ya chaguzi hapa chini ili kufanya ripoti yako sahihi.'}
                      </p>
                    </div>
                  </motion.div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
                    {/* Card A: Signaler les caniveaux obstrués */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.12 }}
                      whileHover={{ scale: 1.02, y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSignalerTarget('caniveau')}
                      className="bg-white border-2 border-slate-100 hover:border-[#ef4444]/40 rounded-[24px] p-5 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3.5 text-left group"
                    >
                      <div className="flex items-start justify-between space-x-3">
                        <div className="flex items-start space-x-3">
                          <div className="p-3 bg-red-50 text-[#ef4444] rounded-xl border border-red-100 group-hover:bg-[#ef4444] group-hover:text-white transition-all duration-300 shrink-0">
                            <Waves className="w-5 h-5 stroke-[2.3]" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm font-extrabold text-slate-900 tracking-tight uppercase group-hover:text-[#ef4444] transition-colors">
                              {lang === 'fr' ? 'Caniveau Obstrué & Curage' : 'Mitaro Iliyoziba & Usafi'}
                            </h3>
                            <div className="text-[10px] font-black text-red-600 tracking-wider font-mono mt-0.5 uppercase">
                              {lang === 'fr' ? 'Curage d\'urgence & Synthèse' : 'Kuziba mitaro & Usafishaji'}
                            </div>
                          </div>
                        </div>
                        <span className="text-[9px] bg-red-100 text-red-700 border border-red-200 font-black uppercase px-2 py-0.5 rounded-md shrink-0">
                          {translations[lang].urgent}
                        </span>
                      </div>
                      
                      <p className="text-slate-600 text-xs leading-relaxed font-medium">
                        {lang === 'fr' 
                          ? "Prenez une photo d'un caniveau bouché pour générer automatiquement la synthèse du lieu, diagnostiquer l'obstruction et demander le curage."
                          : "Piga picha ya mtaro ulioziba ili kutoa muhtasari wa mahali, kuchambua kizuizi na kuomba usafishaji wa haraka."}
                      </p>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="text-[#ef4444] text-xs font-black uppercase tracking-wider group-hover:text-[#dc2626]">
                          {lang === 'fr' ? 'Signaler le caniveau' : 'Ripoti mtaro sasa'}
                        </span>
                        <div className="bg-red-50 text-[#ef4444] group-hover:bg-[#ef4444] group-hover:text-white p-1.5 rounded-full transition-all">
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.div>

                    {/* Card B: Signaler les déchets en cours de route */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.16 }}
                      whileHover={{ scale: 1.02, y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSignalerTarget('route')}
                      className="bg-white border-2 border-slate-100 hover:border-[#ef4444]/40 rounded-[24px] p-5 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3.5 text-left group"
                    >
                      <div className="flex items-start justify-between space-x-3">
                        <div className="flex items-start space-x-3">
                          <div className="p-3 bg-red-50 text-[#ef4444] rounded-xl border border-red-100 group-hover:bg-[#ef4444] group-hover:text-white transition-all duration-300 shrink-0">
                            <Globe className="w-5 h-5 stroke-[2.3]" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm font-extrabold text-slate-900 tracking-tight uppercase group-hover:text-[#ef4444] transition-colors">
                              {lang === 'fr' ? 'En cours de route / Public' : 'Barabarani / Njiani'}
                            </h3>
                            <div className="text-[10px] font-black text-red-600 tracking-wider font-mono mt-0.5 uppercase">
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
                          ? "Vous observez une décharge sauvage ou des détritus jetés dans la rue à Bukavu ? Signalez-le aux services urbains."
                          : "Umeona dampo la kiholela barabarani au takataka zilizotupwa njiani hapa Bukavu? Ripoti hapa."}
                      </p>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="text-[#ef4444] text-xs font-black uppercase tracking-wider group-hover:text-[#dc2626]">
                          {lang === 'fr' ? 'Signaler sur la voie publique' : 'Ripoti njiani'}
                        </span>
                        <div className="bg-red-50 text-[#ef4444] group-hover:bg-[#ef4444] group-hover:text-white p-1.5 rounded-full transition-all">
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.div>

                    {/* Card C: Sentinelle Sanitaire & Relais (Maladies: Typhoïde, Malaria, Choléra par Zone de Santé) */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      whileHover={{ scale: 1.02, y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSignalerTarget('sante')}
                      className="bg-white border-2 border-rose-200 hover:border-rose-500 rounded-[24px] p-5 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3.5 text-left group bg-gradient-to-br from-white via-rose-50/30 to-rose-100/20"
                    >
                      <div className="flex items-start justify-between space-x-3">
                        <div className="flex items-start space-x-3">
                          <div className="p-3 bg-rose-100 text-rose-700 rounded-xl border border-rose-200 group-hover:bg-rose-600 group-hover:text-white transition-all duration-300 shrink-0">
                            <HeartPulse className="w-5 h-5 stroke-[2.3] animate-pulse" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm font-black text-slate-900 tracking-tight uppercase group-hover:text-rose-700 transition-colors">
                              {lang === 'fr' ? 'Sentinelle Sanitaire & Maladies' : 'Uangalizi wa Afya & Magonjwa'}
                            </h3>
                            <div className="text-[11px] font-black text-rose-700 tracking-wider font-mono mt-0.5 uppercase">
                              {lang === 'fr' ? 'Typhoïde • Malaria • Choléra' : 'Homa ya Matumbo • Malaria'}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] bg-rose-100 text-rose-900 border border-rose-300 font-black uppercase px-2.5 py-0.5 rounded-md shrink-0">
                          {lang === 'fr' ? 'Relais' : 'Afya'}
                        </span>
                      </div>
                      
                      <p className="text-slate-700 text-xs leading-relaxed font-semibold">
                        {lang === 'fr'
                          ? "Déclarez des cas de typhoïde, malaria ou maladies d'origine hydrique par Zone de Santé (Ibanda, Kadutu, Bagira...) pour la riposte sanitaire."
                          : "Ripoti visa vya homa ya matumbo, malaria na magonjwa ya maji kwa Kanda ya Afya ili kuwezesha huduma ya haraka."}
                      </p>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-rose-200">
                        <span className="text-rose-700 text-xs font-black uppercase tracking-wider group-hover:text-rose-900">
                          {lang === 'fr' ? 'Déclarer une maladie / Alerte' : 'Ripoti ugonjwa'}
                        </span>
                        <div className="bg-rose-100 text-rose-700 group-hover:bg-rose-600 group-hover:text-white p-1.5 rounded-full transition-all">
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </motion.div>

                    {/* Card D: Caniveaux Bouchés & Protection des Eaux du Lac Kivu */}
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.24 }}
                      whileHover={{ scale: 1.02, y: -3 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSignalerTarget('caniveau_lac')}
                      className="bg-white border-2 border-cyan-200 hover:border-cyan-500 rounded-[24px] p-5 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3.5 text-left group bg-gradient-to-br from-white via-cyan-50/30 to-cyan-100/20"
                    >
                      <div className="flex items-start justify-between space-x-3">
                        <div className="flex items-start space-x-3">
                          <div className="p-3 bg-cyan-100 text-cyan-800 rounded-xl border border-cyan-200 group-hover:bg-cyan-700 group-hover:text-white transition-all duration-300 shrink-0">
                            <Waves className="w-5 h-5 stroke-[2.3]" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-sm font-black text-slate-900 tracking-tight uppercase group-hover:text-cyan-800 transition-colors">
                              {lang === 'fr' ? 'Caniveaux & Protection du Lac Kivu' : 'Mitaro & Maji ya Ziwa Kivu'}
                            </h3>
                            <div className="text-[11px] font-black text-cyan-800 tracking-wider font-mono mt-0.5 uppercase">
                              {lang === 'fr' ? 'Collecteurs • Eaux Lacustres' : 'Mifereji • Ziwa Kivu'}
                            </div>
                          </div>
                        </div>
                        <span className="text-[10px] bg-cyan-100 text-cyan-900 border border-cyan-300 font-black uppercase px-2.5 py-0.5 rounded-md shrink-0">
                          {lang === 'fr' ? 'Inondation' : 'Mafuriko'}
                        </span>
                      </div>
                      
                      <p className="text-slate-700 text-xs leading-relaxed font-semibold">
                        {lang === 'fr'
                          ? "Alertez sur les caniveaux collecteurs obstrués par des plastiques, risques de débordement ou pollution directe des eaux du Lac Kivu."
                          : "Toa tahadhari kuhusu mitaro iliyoziba plastiki, hatari ya mafuriko au uchafuzi wa maji ya Ziwa Kivu."}
                      </p>
                      
                      <div className="flex items-center justify-between pt-2 border-t border-cyan-200">
                        <span className="text-cyan-800 text-xs font-black uppercase tracking-wider group-hover:text-cyan-950">
                          {lang === 'fr' ? 'Signaler caniveau / Lac' : 'Ripoti mtaro / ziwa'}
                        </span>
                        <div className="bg-cyan-100 text-cyan-800 group-hover:bg-cyan-700 group-hover:text-white p-1.5 rounded-full transition-all">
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
                      <span className="text-[#ef4444] font-extrabold text-xs animate-pulse">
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
                        className="bg-[#ef4444] h-full rounded-full" 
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

                  {/* FORM 1: CANIVEAUX OBSTRUÉS & CURAGE (Replacing Maison) */}
                  {(signalerTarget === 'caniveau' || signalerTarget === 'maison') && (
                    <section id="section-signaler-caniveau" className="space-y-3 scroll-mt-20 text-left">
                      <div className="flex items-center space-x-2 text-[#ef4444] font-black text-xs tracking-wider uppercase font-mono">
                        <Waves className="w-4 h-4 text-[#ef4444]" />
                        <span>{translations[lang].signalerCaniveauTitle}</span>
                      </div>

                      <div className="bg-white border border-[#ef4444] ring-2 ring-[#ef4444]/10 bg-red-50/10 rounded-2xl p-5 shadow-3xs flex flex-col space-y-4 transition-all duration-500">
                        <div>
                          <h3 className="text-md font-bold text-slate-900 leading-tight">
                            {translations[lang].signalerCaniveauSubtitle}
                          </h3>
                          <p className="text-slate-500 text-xs font-semibold mt-0.5">
                            {translations[lang].caniveauFocus}
                          </p>
                        </div>

                        {/* Side-by-side location inputs */}
                        <div className="grid grid-cols-5 gap-2.5">
                          <button
                            type="button"
                            onClick={handleCaptureCaniveauGPS}
                            disabled={isCaniveauGpsLoading}
                            className="col-span-4 bg-[#76f0a6] hover:bg-[#56df8f] text-[#044a20] font-black text-xs py-3 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-2xs"
                          >
                            {isCaniveauGpsLoading ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>{translations[lang].gpsCalcul}</span>
                              </>
                            ) : (
                              <>
                                <Navigation className="w-3.5 h-3.5 stroke-[2.5]" />
                                <span>
                                  {caniveauGps ? translations[lang].gpsAssoc : translations[lang].captureGpsCaniveau}
                                </span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => triggerToast('🗺️ Carte du réseau hydrographique de Bukavu')}
                            className="col-span-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-3xs"
                          >
                            <Map className="w-5 h-5" />
                          </button>
                        </div>

                        {/* Address feedback */}
                        {caniveauGps && (
                          <div className="bg-red-50 px-3 py-1.5 rounded-lg text-[10px] text-red-800 font-mono font-bold flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                            <span>-2.50260, 28.86620 (Ibanda, Bukavu)</span>
                          </div>
                        )}

                        {/* Details and address of clogged ditch */}
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-850 flex items-center justify-between">
                            <span>{translations[lang].caniveauDescLabel}</span>
                            <span className="text-[10px] text-red-600 font-bold uppercase">Bukavu</span>
                          </label>

                          {/* Quick selection chips for known critical avenues */}
                          <div className="flex flex-wrap gap-1.5">
                            {[
                              'Av. Patrice Emery Lumumba',
                              'Caniveau Major Vangu',
                              'Collecteur Nyawera',
                              'Place de l’Indépendance',
                              'Collecteur Essence',
                              'Caniveau Bagira Centre'
                            ].map((site) => (
                              <button
                                key={site}
                                type="button"
                                onClick={() => {
                                  setCaniveauSite(site);
                                  if (caniveauSynthesis) {
                                    generateCaniveauSynthesis(caniveauPhoto, site);
                                  }
                                }}
                                className={`text-[10.5px] px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer border ${
                                  caniveauSite === site
                                    ? 'bg-red-50 text-red-700 border-red-200 shadow-3xs'
                                    : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                                }`}
                              >
                                {site}
                              </button>
                            ))}
                          </div>

                          <textarea
                            rows={3}
                            value={caniveauDesc}
                            onChange={(e) => setCaniveauDesc(e.target.value)}
                            placeholder={translations[lang].caniveauDescPlaceholder}
                            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs rounded-xl p-3 border border-slate-200 focus:ring-1 focus:ring-[#ef4444] focus:outline-none text-slate-800 leading-relaxed transition-all"
                          />
                        </div>

                        {/* Camera Upload Area for Clogged Ditch */}
                        <div
                          onClick={handleToggleCaniveauPhoto}
                          className="border border-dashed border-slate-200 rounded-xl p-5 flex flex-col items-center justify-center space-y-2 hover:bg-slate-50 transition-colors cursor-pointer bg-slate-50/20 relative group min-h-[140px] overflow-hidden"
                        >
                          {caniveauPhoto ? (
                            <>
                              <img
                                src={caniveauPhoto}
                                alt="Clogged gutter preview"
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
                              <div className="p-2.5 bg-red-50 text-[#ef4444] rounded-full">
                                <Camera className="w-5 h-5 stroke-[2.2]" />
                              </div>
                              <span className="text-xs text-slate-600 font-semibold mb-0.5 text-center md:px-4">
                                {translations[lang].photoCaniveauTitle}
                              </span>
                              
                              <div className="flex items-center space-x-2">
                                <div className="bg-red-50 hover:bg-red-100 text-[#ef4444] border border-red-250/30 py-1.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-3xs cursor-pointer">
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>{translations[lang].addPhoto}</span>
                                </div>

                                <button
                                  type="button"
                                  onClick={handleUseSampleCaniveauPhoto}
                                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-xl font-bold text-xs transition-all shadow-3xs cursor-pointer flex items-center space-x-1"
                                >
                                  <Sparkles className="w-3 h-3 text-amber-500" />
                                  <span>{translations[lang].photoCaniveauSample}</span>
                                </button>
                              </div>

                              <span className="text-[9px] text-[#065f46] font-mono font-extrabold text-center pt-1">
                                {translations[lang].impactCivique}
                              </span>
                            </>
                          )}
                        </div>

                        {/* Location Synthesis & Obstruction Assessment Card */}
                        {isGeneratingSynthesis ? (
                          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 flex items-center space-x-3 text-emerald-900 animate-pulse">
                            <Loader2 className="w-5 h-5 text-emerald-600 animate-spin shrink-0" />
                            <div className="text-xs font-semibold">
                              {translations[lang].syntheseEnCours}
                            </div>
                          </div>
                        ) : caniveauSynthesis ? (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-white border border-emerald-200 rounded-2xl p-4.5 text-left space-y-3 shadow-xs"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <div className="p-1 bg-emerald-100 text-emerald-700 rounded-lg">
                                  <Sparkles className="w-4 h-4" />
                                </div>
                                <h4 className="text-xs font-extrabold text-emerald-950 uppercase tracking-tight">
                                  {translations[lang].syntheseLieuHeader}
                                </h4>
                              </div>
                              <span className="text-[9.5px] font-mono font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                                IA SPATIALE
                              </span>
                            </div>

                            <p className="text-[11px] text-emerald-800 font-medium">
                              {translations[lang].syntheseLieuSubtitle}
                            </p>

                            <div className="space-y-2 bg-white/80 border border-emerald-100 rounded-xl p-3 text-xs">
                              <div className="flex items-start justify-between">
                                <span className="text-slate-500 font-bold">📍 Site analysé :</span>
                                <span className="font-extrabold text-slate-800 text-right">{caniveauSynthesis.site}</span>
                              </div>

                              <div>
                                <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 mb-1">
                                  <span>🌊 Taux d'engorgement estimé :</span>
                                  <span className="text-red-600 font-mono font-black">{caniveauSynthesis.cloggingPercent}% (Élevé)</span>
                                </div>
                                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                  <div 
                                    className="bg-red-500 h-full rounded-full transition-all duration-1000"
                                    style={{ width: `${caniveauSynthesis.cloggingPercent}%` }}
                                  />
                                </div>
                              </div>

                              <div className="pt-1">
                                <span className="text-slate-500 font-bold block text-[11px]">🗑️ Débris identifiés :</span>
                                <p className="text-slate-800 font-medium text-[11.5px] mt-0.5 leading-snug">
                                  {caniveauSynthesis.debrisType}
                                </p>
                              </div>

                              <div className="pt-1">
                                <span className="text-amber-700 font-bold block text-[11px]">⚠️ Risque hydraulique :</span>
                                <p className="text-slate-700 font-medium text-[11.5px] mt-0.5 leading-snug">
                                  {caniveauSynthesis.flowRisk}
                                </p>
                              </div>

                              <div className="pt-1">
                                <span className="text-rose-700 font-bold block text-[11px]">🦠 Impact sanitaire :</span>
                                <p className="text-slate-700 font-medium text-[11.5px] mt-0.5 leading-snug">
                                  {caniveauSynthesis.healthImpact}
                                </p>
                              </div>

                              <div className="pt-1">
                                <span className="text-emerald-700 font-bold block text-[11px]">💡 Recommandation de curage :</span>
                                <p className="text-emerald-900 font-semibold text-[11.5px] mt-0.5 leading-snug">
                                  {caniveauSynthesis.recommendation}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setCaniveauDesc(
                                  `[SYNTHÈSE DU SITE : ${caniveauSynthesis.site}]\n• Obstruction : ${caniveauSynthesis.cloggingPercent}%\n• Débris : ${caniveauSynthesis.debrisType}\n• Risque : ${caniveauSynthesis.flowRisk}\n• Impact sanitaire : ${caniveauSynthesis.healthImpact}\n• Action requise : ${caniveauSynthesis.recommendation}`
                                );
                                triggerToast('📋 Synthèse insérée dans la description !');
                              }}
                              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5 shadow-3xs"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>{translations[lang].insererSyntheseBtn}</span>
                            </button>
                          </motion.div>
                        ) : caniveauPhoto ? (
                          <button
                            type="button"
                            onClick={() => generateCaniveauSynthesis(caniveauPhoto)}
                            className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-extrabold text-xs py-2.5 px-3 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2"
                          >
                            <Sparkles className="w-4 h-4 text-emerald-600" />
                            <span>{translations[lang].genererSyntheseBtn}</span>
                          </button>
                        ) : null}

                        {/* Severity level */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-800">
                            {lang === 'fr' ? "Niveau d'urgence du curage :" : "Kiwango cha dharura :"}
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {[
                              { id: 'critique', label: lang === 'fr' ? '🔴 Critique' : '🔴 Haraka sana' },
                              { id: 'eleve', label: lang === 'fr' ? '🟡 Élevé' : '🟡 Kubwa' },
                              { id: 'moyen', label: lang === 'fr' ? '🟢 Modéré' : '🟢 Wastani' },
                            ].map((item) => (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setCaniveauSeverity(item.id as any)}
                                className={`py-2 px-2 rounded-xl text-xs font-extrabold transition-all border text-center cursor-pointer ${
                                  caniveauSeverity === item.id
                                    ? 'bg-slate-900 text-white border-slate-900 shadow-3xs'
                                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                                }`}
                              >
                                {item.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Send report button */}
                        <button
                          onClick={handleSendCaniveauReport}
                          disabled={isCaniveauSubmitting}
                          className="w-full bg-[#ef4444] hover:bg-[#dc2626] active:scale-98 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm py-3.5 px-4 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2 mt-4 mb-2"
                        >
                          {isCaniveauSubmitting ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>{translations[lang].envoiCaniveauEnCours}</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4" />
                              <span>{translations[lang].envoyerRapportCaniveau}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </section>
                  )}

                  {/* FORM 2: ESPACE PUBLIC */}
                  {signalerTarget === 'route' && (
                    <section id="section-signaler-route" className="space-y-3 scroll-mt-20 text-left">
                      <div className="flex items-center space-x-2 text-[#ef4444] font-black text-xs tracking-wider uppercase font-mono">
                        <Globe className="w-4 h-4 text-[#ef4444]" />
                        <span>{translations[lang].espacePublic}</span>
                      </div>

                      <div className="bg-white border border-[#ef4444] ring-2 ring-[#ef4444]/10 bg-red-50/10 rounded-2xl p-5 shadow-3xs flex flex-col space-y-4 transition-all duration-500">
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
                          <div className="bg-red-50 px-3 py-1.5 rounded-lg text-[10px] text-red-800 font-mono font-bold flex items-center space-x-1.5">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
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
                            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs rounded-xl p-3 border border-slate-200 focus:ring-1 focus:ring-[#ef4444] focus:outline-none text-slate-800 leading-relaxed transition-all"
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
                              <div className="p-2.5 bg-red-50 text-[#ef4444] rounded-full">
                                <Camera className="w-5 h-5 stroke-[2.2]" />
                              </div>
                              <span className="text-xs text-slate-500 font-semibold mb-1 text-center md:px-4">
                                {lang === 'fr' ? 'Prendre ou importer une photo de décharge' : 'Piga picha ya takataka barabarani'}
                              </span>
                              <div className="bg-red-50 hover:bg-red-100 text-[#ef4444] border border-red-250/30 py-2 px-4 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all shadow-3xs cursor-pointer mb-1">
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
                          className="w-full bg-[#ef4444] hover:bg-[#dc2626] active:scale-98 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-extrabold text-sm py-3.5 px-4 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2 mt-4 mb-2"
                        >
                          <Send className="w-4 h-4" />
                          <span>
                            {isSubmitting ? translations[lang].envoiEnCours : translations[lang].envoyerRapport}
                          </span>
                        </button>
                      </div>
                    </section>
                  )}

                  {/* FORM 3: SENTINELLE SANITAIRE & RELAIS COMMUNAUTAIRES (Typhoïde, Malaria, etc.) */}
                  {signalerTarget === 'sante' && (
                    <section id="section-signaler-sante" className="space-y-4 scroll-mt-20 text-left">
                      {/* Section Title */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-rose-600 font-black text-xs tracking-wider uppercase font-mono">
                          <HeartPulse className="w-4 h-4 text-rose-600 animate-pulse" />
                          <span>{translations[lang].santeTitle}</span>
                        </div>
                        <span className="text-[10px] bg-rose-100 text-rose-800 font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-rose-200">
                          {translations[lang].santeBadge}
                        </span>
                      </div>

                      <div className="bg-white border-2 border-rose-150 rounded-2xl p-5 shadow-xs flex flex-col space-y-4.5 transition-all">
                        {/* Header description banner */}
                        <div className="bg-rose-50/70 border border-rose-150 rounded-xl p-3.5 flex items-start space-x-3 text-rose-950">
                          <Stethoscope className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                          <div className="text-xs leading-relaxed">
                            <p className="font-bold">{translations[lang].santeDesc}</p>
                            <p className="text-[11px] text-rose-800/90 mt-1 font-medium">
                              {lang === 'fr' 
                                ? "Cette déclaration permet aux autorités sanitaires et aux équipes d'assainissement de coordonner la riposte et d'éliminer les foyers vectoriels."
                                : "Ripoti hii inaruhusu vituo vya afya na watoza takataka kusafisha vyanzo vya mbu na maji machafu."}
                            </p>
                          </div>
                        </div>

                        {/* Zone de Santé Selection */}
                        <div className="space-y-2">
                          <label className="text-xs font-extrabold text-slate-800 flex items-center justify-between">
                            <span>{translations[lang].santeZoneLabel}</span>
                            <span className="text-[10px] text-rose-600 font-bold uppercase">{healthZone}</span>
                          </label>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {['Ibanda', 'Kadutu', 'Bagira', 'Katana', 'Nyantende', 'Miti-Murhesa', 'Walungu', 'Autre'].map((zone) => (
                              <button
                                key={zone}
                                type="button"
                                onClick={() => setHealthZone(zone)}
                                className={`py-2 px-2.5 rounded-xl text-xs font-extrabold transition-all border text-center cursor-pointer ${
                                  healthZone === zone
                                    ? 'bg-rose-600 text-white border-rose-600 shadow-3xs'
                                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                                }`}
                              >
                                {zone}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Aire de santé / Quartier / Avenue */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-extrabold text-slate-800">
                            {translations[lang].santeAireLabel}
                          </label>
                          <input
                            type="text"
                            value={healthArea}
                            onChange={(e) => setHealthArea(e.target.value)}
                            placeholder={translations[lang].santeAirePlaceholder}
                            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs rounded-xl p-3 border border-slate-200 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 focus:outline-none text-slate-800 font-medium transition-all"
                          />
                        </div>

                        {/* Disease Selection */}
                        <div className="space-y-2">
                          <label className="text-xs font-extrabold text-slate-800">
                            {translations[lang].santeDiseaseLabel}
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {/* Typhoide */}
                            <div
                              onClick={() => setHealthDisease('typhoide')}
                              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start space-x-3 ${
                                healthDisease === 'typhoide'
                                  ? 'border-rose-500 bg-rose-50/50 shadow-3xs ring-2 ring-rose-500/10'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className={`p-2 rounded-lg shrink-0 ${healthDisease === 'typhoide' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                <Thermometer className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-slate-900">{translations[lang].diseaseTyphoide}</h4>
                                <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{translations[lang].diseaseTyphoideDesc}</p>
                              </div>
                            </div>

                            {/* Malaria */}
                            <div
                              onClick={() => setHealthDisease('malaria')}
                              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start space-x-3 ${
                                healthDisease === 'malaria'
                                  ? 'border-rose-500 bg-rose-50/50 shadow-3xs ring-2 ring-rose-500/10'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className={`p-2 rounded-lg shrink-0 ${healthDisease === 'malaria' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                <Bug className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-slate-900">{translations[lang].diseaseMalaria}</h4>
                                <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{translations[lang].diseaseMalariaDesc}</p>
                              </div>
                            </div>

                            {/* Cholera */}
                            <div
                              onClick={() => setHealthDisease('cholera')}
                              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start space-x-3 ${
                                healthDisease === 'cholera'
                                  ? 'border-rose-500 bg-rose-50/50 shadow-3xs ring-2 ring-rose-500/10'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className={`p-2 rounded-lg shrink-0 ${healthDisease === 'cholera' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                <Droplets className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-slate-900">{translations[lang].diseaseCholera}</h4>
                                <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{translations[lang].diseaseCholeraDesc}</p>
                              </div>
                            </div>

                            {/* Autre */}
                            <div
                              onClick={() => setHealthDisease('autre')}
                              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start space-x-3 ${
                                healthDisease === 'autre'
                                  ? 'border-rose-500 bg-rose-50/50 shadow-3xs ring-2 ring-rose-500/10'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className={`p-2 rounded-lg shrink-0 ${healthDisease === 'autre' ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                <ShieldAlert className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-slate-900">{translations[lang].diseaseAutre}</h4>
                                <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{translations[lang].diseaseAutreDesc}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Number of cases counter & Quick badges */}
                        <div className="space-y-2">
                          <label className="text-xs font-extrabold text-slate-800">
                            {translations[lang].santeCasesLabel}
                          </label>
                          <div className="flex items-center space-x-3">
                            <div className="flex items-center bg-slate-100 rounded-xl p-1 border border-slate-200">
                              <button
                                type="button"
                                onClick={() => setHealthCaseCount(Math.max(1, healthCaseCount - 1))}
                                className="w-9 h-9 rounded-lg bg-white shadow-3xs flex items-center justify-center font-bold text-slate-700 hover:bg-slate-50 text-sm cursor-pointer"
                              >
                                -
                              </button>
                              <span className="w-12 text-center font-extrabold text-sm text-slate-900 font-mono">
                                {healthCaseCount}
                              </span>
                              <button
                                type="button"
                                onClick={() => setHealthCaseCount(healthCaseCount + 1)}
                                className="w-9 h-9 rounded-lg bg-rose-600 shadow-3xs flex items-center justify-center font-bold text-white hover:bg-rose-700 text-sm cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                            <div className="flex items-center space-x-1.5 overflow-x-auto">
                              {[1, 3, 5, 10, 20].map(num => (
                                <button
                                  key={num}
                                  type="button"
                                  onClick={() => setHealthCaseCount(num)}
                                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer ${
                                    healthCaseCount === num 
                                      ? 'bg-rose-100 text-rose-800 border border-rose-300 font-black' 
                                      : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                                  }`}
                                >
                                  +{num}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Vulnerable Age Groups & Care Status */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {/* Age group */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-800">
                              {translations[lang].santeAgeGroupLabel}
                            </label>
                            <select
                              value={healthAgeGroup}
                              onChange={(e) => setHealthAgeGroup(e.target.value)}
                              className="w-full bg-slate-50 text-xs rounded-xl p-2.5 border border-slate-200 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 focus:outline-none text-slate-800 font-semibold"
                            >
                              <option value="enfants">{translations[lang].ageEnfants}</option>
                              <option value="femmes_enceintes">{translations[lang].ageFemmes}</option>
                              <option value="adultes">{translations[lang].ageAdultes}</option>
                              <option value="tous">{translations[lang].ageTous}</option>
                            </select>
                          </div>

                          {/* Status */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-800">
                              {translations[lang].santeCareStatusLabel}
                            </label>
                            <select
                              value={healthStatusAction}
                              onChange={(e) => setHealthStatusAction(e.target.value)}
                              className="w-full bg-slate-50 text-xs rounded-xl p-2.5 border border-slate-200 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 focus:outline-none text-slate-800 font-semibold"
                            >
                              <option value="refere">{translations[lang].careRefere}</option>
                              <option value="en_attente">{translations[lang].careAttente}</option>
                              <option value="domicile">{translations[lang].careDomicile}</option>
                            </select>
                          </div>
                        </div>

                        {/* Symptoms and environmental notes */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-extrabold text-slate-800">
                            {translations[lang].santeSymptomsLabel}
                          </label>
                          <textarea
                            rows={3}
                            value={healthSymptoms}
                            onChange={(e) => setHealthSymptoms(e.target.value)}
                            placeholder={translations[lang].santeSymptomsPlaceholder}
                            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs rounded-xl p-3 border border-slate-200 focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 focus:outline-none text-slate-800 leading-relaxed font-medium transition-all"
                          />
                        </div>

                        {/* GPS Location & Photo Capture */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          {/* GPS Button */}
                          <button
                            type="button"
                            onClick={handleCaptureHealthGPS}
                            disabled={isHealthGpsLoading}
                            className={`py-3 px-3.5 rounded-xl border text-xs font-extrabold flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-3xs ${
                              healthGps 
                                ? 'bg-rose-50 border-rose-300 text-rose-800' 
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            {isHealthGpsLoading ? (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin text-rose-600" />
                                <span>{translations[lang].gpsLocalisation}</span>
                              </>
                            ) : (
                              <>
                                <Navigation className="w-4 h-4 text-rose-600" />
                                <span>
                                  {healthGps 
                                    ? `GPS: ${healthGps.lat.toFixed(4)}, ${healthGps.lng.toFixed(4)}` 
                                    : (lang === 'fr' ? 'Géolocaliser l’Aire' : 'Pata Eneo kwa GPS')}
                                </span>
                              </>
                            )}
                          </button>

                          {/* Photo button */}
                          <button
                            type="button"
                            onClick={handleToggleHealthPhoto}
                            className={`py-3 px-3.5 rounded-xl border text-xs font-extrabold flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-3xs ${
                              healthPhoto 
                                ? 'bg-rose-50 border-rose-300 text-rose-800' 
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            <Camera className="w-4 h-4 text-rose-600" />
                            <span>
                              {healthPhoto 
                                ? (lang === 'fr' ? 'Photo jointe (cliquer pour supprimer)' : 'Picha imeambatanishwa') 
                                : (lang === 'fr' ? 'Photo du Milieu / Foyer' : 'Piga Picha ya Mazingira')}
                            </span>
                          </button>
                        </div>

                        {/* Photo preview thumbnail if attached */}
                        {healthPhoto && (
                          <div className="relative rounded-xl overflow-hidden h-36 border border-rose-200">
                            <img src={healthPhoto} alt="Preuve sanitaire" className="w-full h-full object-cover" />
                            <button
                              onClick={() => setHealthPhoto(null)}
                              className="absolute top-2 right-2 bg-neutral-900/80 text-white text-xs font-bold py-1 px-2.5 rounded-lg flex items-center space-x-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{translations[lang].retirerPhoto}</span>
                            </button>
                          </div>
                        )}

                        {/* Submit Button */}
                        <button
                          type="button"
                          onClick={handleSendHealthReport}
                          disabled={isHealthSubmitting}
                          className="w-full bg-rose-600 hover:bg-rose-700 active:scale-98 disabled:bg-slate-300 text-white font-extrabold text-sm py-3.5 px-4 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2 mt-2"
                        >
                          <Send className="w-4 h-4" />
                          <span>
                            {isHealthSubmitting 
                              ? translations[lang].envoiEnCours 
                              : translations[lang].santeSubmitBtn}
                          </span>
                        </button>
                      </div>
                    </section>
                  )}

                  {/* FORM 4: CANIVEAUX BOUCHÉS & PROTECTION DU LAC KIVU */}
                  {signalerTarget === 'caniveau_lac' && (
                    <section id="section-signaler-infra" className="space-y-4 scroll-mt-20 text-left">
                      {/* Section Title */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-cyan-700 font-black text-xs tracking-wider uppercase font-mono">
                          <Waves className="w-4 h-4 text-cyan-700" />
                          <span>{translations[lang].infraTitle}</span>
                        </div>
                        <span className="text-[10px] bg-cyan-100 text-cyan-800 font-extrabold uppercase px-2.5 py-0.5 rounded-full border border-cyan-200">
                          {translations[lang].infraBadge}
                        </span>
                      </div>

                      <div className="bg-white border-2 border-cyan-150 rounded-2xl p-5 shadow-xs flex flex-col space-y-4.5 transition-all">
                        {/* Header description banner */}
                        <div className="bg-cyan-50/70 border border-cyan-150 rounded-xl p-3.5 flex items-start space-x-3 text-cyan-950">
                          <Droplets className="w-5 h-5 text-cyan-700 shrink-0 mt-0.5" />
                          <div className="text-xs leading-relaxed">
                            <p className="font-bold">{translations[lang].infraDesc}</p>
                            <p className="text-[11px] text-cyan-800/90 mt-1 font-medium">
                              {lang === 'fr' 
                                ? "Empêchons les inondations mortelles et la pollution plastique du Lac Kivu en signalant les collecteurs à curer d'urgence."
                                : "Tuzuie mafuriko na uchafuzi wa plastiki kwenye Ziwa Kivu kwa kuripoti mitaro iliyoziba haraka."}
                            </p>
                          </div>
                        </div>

                        {/* Issue Type Selector */}
                        <div className="space-y-2">
                          <label className="text-xs font-extrabold text-slate-800">
                            {translations[lang].infraTypeLabel}
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {/* Caniveau bouché */}
                            <div
                              onClick={() => setInfraIssueType('caniveau_bouche')}
                              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start space-x-2.5 ${
                                infraIssueType === 'caniveau_bouche'
                                  ? 'border-cyan-600 bg-cyan-50/50 shadow-3xs ring-2 ring-cyan-600/10'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className={`p-1.5 rounded-lg shrink-0 ${infraIssueType === 'caniveau_bouche' ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                <Filter className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-slate-900">{translations[lang].typeCaniveau}</h4>
                                <p className="text-[9px] text-slate-500 leading-tight mt-0.5">{translations[lang].typeCaniveauDesc}</p>
                              </div>
                            </div>

                            {/* Pollution Lac */}
                            <div
                              onClick={() => setInfraIssueType('pollution_lac')}
                              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start space-x-2.5 ${
                                infraIssueType === 'pollution_lac'
                                  ? 'border-cyan-600 bg-cyan-50/50 shadow-3xs ring-2 ring-cyan-600/10'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className={`p-1.5 rounded-lg shrink-0 ${infraIssueType === 'pollution_lac' ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                <Waves className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-slate-900">{translations[lang].typePollutionLac}</h4>
                                <p className="text-[9px] text-slate-500 leading-tight mt-0.5">{translations[lang].typePollutionLacDesc}</p>
                              </div>
                            </div>

                            {/* Erosion */}
                            <div
                              onClick={() => setInfraIssueType('erosion_ravin')}
                              className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-start space-x-2.5 ${
                                infraIssueType === 'erosion_ravin'
                                  ? 'border-cyan-600 bg-cyan-50/50 shadow-3xs ring-2 ring-cyan-600/10'
                                  : 'border-slate-200 bg-white hover:border-slate-300'
                              }`}
                            >
                              <div className={`p-1.5 rounded-lg shrink-0 ${infraIssueType === 'erosion_ravin' ? 'bg-cyan-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                                <AlertTriangle className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-slate-900">{translations[lang].typeErosion}</h4>
                                <p className="text-[9px] text-slate-500 leading-tight mt-0.5">{translations[lang].typeErosionDesc}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Site Name & Quick autocompletion chips */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-extrabold text-slate-800">
                            {translations[lang].infraSiteLabel}
                          </label>
                          <input
                            type="text"
                            value={infraSiteName}
                            onChange={(e) => setInfraSiteName(e.target.value)}
                            placeholder={translations[lang].infraSitePlaceholder}
                            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs rounded-xl p-3 border border-slate-200 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 focus:outline-none text-slate-800 font-medium transition-all"
                          />
                          {/* Auto chips */}
                          <div className="flex items-center space-x-1.5 overflow-x-auto pt-1 pb-0.5">
                            {[
                              'Caniveau Major Vangu',
                              'Baie de Bukavu / Port',
                              'Collecteur Nyawera',
                              'Plage du Peuple',
                              'Rivière Kawa / Marché',
                              'Collecteur Essence'
                            ].map((site) => (
                              <button
                                key={site}
                                type="button"
                                onClick={() => setInfraSiteName(site)}
                                className="text-[10px] bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-200 py-1 px-2 rounded-lg font-bold shrink-0 cursor-pointer transition-colors"
                              >
                                + {site}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Severity & Volume estimation */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {/* Severity */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-800">
                              {translations[lang].infraSeverityLabel}
                            </label>
                            <div className="grid grid-cols-3 gap-1.5">
                              {[
                                { val: 'faible', label: translations[lang].sevFaible, cls: 'bg-emerald-100 text-emerald-900 border-emerald-400' },
                                { val: 'moyen', label: translations[lang].sevMoyen, cls: 'bg-amber-100 text-amber-900 border-amber-400' },
                                { val: 'critique', label: translations[lang].sevCritique, cls: 'bg-rose-100 text-rose-900 border-rose-400' },
                              ].map((item) => (
                                <button
                                  key={item.val}
                                  type="button"
                                  onClick={() => setInfraSeverity(item.val as any)}
                                  className={`py-2 px-1 text-[11px] font-extrabold rounded-xl border text-center transition-all cursor-pointer ${
                                    infraSeverity === item.val
                                      ? `${item.cls} font-black shadow-3xs ring-2 ring-cyan-600/30`
                                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 font-bold'
                                  }`}
                                >
                                  {item.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Volume */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-800">
                              {translations[lang].infraVolumeLabel}
                            </label>
                            <select
                              value={infraVolume}
                              onChange={(e) => setInfraVolume(e.target.value)}
                              className="w-full bg-slate-50 text-xs rounded-xl p-2.5 border border-slate-200 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 focus:outline-none text-slate-800 font-semibold"
                            >
                              <option value="petit">{translations[lang].volPetit}</option>
                              <option value="moyen">{translations[lang].volMoyen}</option>
                              <option value="grand">{translations[lang].volGrand}</option>
                            </select>
                          </div>
                        </div>

                        {/* Flooding risk toggle checkbox */}
                        <div
                          onClick={() => setInfraFloodingRisk(!infraFloodingRisk)}
                          className="bg-amber-50/70 border border-amber-200 rounded-xl p-3 flex items-center justify-between cursor-pointer"
                        >
                          <div className="flex items-center space-x-2.5">
                            <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                              infraFloodingRisk ? 'bg-amber-600 border-amber-600 text-white' : 'bg-white border-slate-300'
                            }`}>
                              {infraFloodingRisk && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                            </div>
                            <span className="text-xs font-bold text-amber-950">
                              {translations[lang].infraFloodRisk}
                            </span>
                          </div>
                          <span className="text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                            {infraFloodingRisk ? (lang === 'fr' ? 'Risque Majeur' : 'Hatari') : 'Non'}
                          </span>
                        </div>

                        {/* Description */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-extrabold text-slate-800">
                            {translations[lang].infraDescLabel}
                          </label>
                          <textarea
                            rows={3}
                            value={infraDesc}
                            onChange={(e) => setInfraDesc(e.target.value)}
                            placeholder={translations[lang].infraDescPlaceholder}
                            className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs rounded-xl p-3 border border-slate-200 focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-600 focus:outline-none text-slate-800 leading-relaxed font-medium transition-all"
                          />
                        </div>

                        {/* GPS Location & Photo Capture */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                          {/* GPS Button */}
                          <button
                            type="button"
                            onClick={handleCaptureInfraGPS}
                            disabled={isInfraGpsLoading}
                            className={`py-3 px-3.5 rounded-xl border text-xs font-extrabold flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-3xs ${
                              infraGps 
                                ? 'bg-cyan-50 border-cyan-300 text-cyan-800' 
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            {isInfraGpsLoading ? (
                              <>
                                <RefreshCw className="w-4 h-4 animate-spin text-cyan-700" />
                                <span>{translations[lang].gpsLocalisation}</span>
                              </>
                            ) : (
                              <>
                                <Navigation className="w-4 h-4 text-cyan-700" />
                                <span>
                                  {infraGps 
                                    ? `GPS: ${infraGps.lat.toFixed(4)}, ${infraGps.lng.toFixed(4)}` 
                                    : (lang === 'fr' ? 'Géolocaliser le caniveau / lac' : 'Pata Eneo kwa GPS')}
                                </span>
                              </>
                            )}
                          </button>

                          {/* Photo button */}
                          <button
                            type="button"
                            onClick={handleToggleInfraPhoto}
                            className={`py-3 px-3.5 rounded-xl border text-xs font-extrabold flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-3xs ${
                              infraPhoto 
                                ? 'bg-cyan-50 border-cyan-300 text-cyan-800' 
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            <Camera className="w-4 h-4 text-cyan-700" />
                            <span>
                              {infraPhoto 
                                ? (lang === 'fr' ? 'Photo jointe (cliquer pour supprimer)' : 'Picha imeambatanishwa') 
                                : (lang === 'fr' ? 'Photo du Caniveau / Lac' : 'Piga Picha ya Mtaro')}
                            </span>
                          </button>
                        </div>

                        {/* Photo preview thumbnail if attached */}
                        {infraPhoto && (
                          <div className="relative rounded-xl overflow-hidden h-36 border border-cyan-200">
                            <img src={infraPhoto} alt="Preuve caniveau ou lac" className="w-full h-full object-cover" />
                            <button
                              onClick={() => setInfraPhoto(null)}
                              className="absolute top-2 right-2 bg-neutral-900/80 text-white text-xs font-bold py-1 px-2.5 rounded-lg flex items-center space-x-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{translations[lang].retirerPhoto}</span>
                            </button>
                          </div>
                        )}

                        {/* Submit Button */}
                        <button
                          type="button"
                          onClick={handleSendInfraReport}
                          disabled={isInfraSubmitting}
                          className="w-full bg-cyan-700 hover:bg-cyan-800 active:scale-98 disabled:bg-slate-300 text-white font-extrabold text-sm py-3.5 px-4 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2 mt-2"
                        >
                          <Send className="w-4 h-4" />
                          <span>
                            {isInfraSubmitting 
                              ? translations[lang].envoiEnCours 
                              : translations[lang].infraSubmitBtn}
                          </span>
                        </button>
                      </div>
                    </section>
                  )}
                </motion.div>
              )}

            </motion.div>
          )}

          {/* TAB 3: MISSION (Surveillance Épidémiologique & Missions d'Investigation) */}
          {activeTab === 'mission' && (
            <motion.div
              key="tab-mission-surveillance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="space-y-4 pb-6 text-left"
            >
              {/* Header: Identity Bar (Health Surveillance + Location Pin) */}
              <div className="flex items-center justify-between pt-1 pb-1">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#dc2626] text-white flex items-center justify-center font-bold text-xl shadow-xs">
                    N
                  </div>
                  <h2 className="text-xl font-extrabold text-[#b91c1c] tracking-tight font-sans">
                    Health Surveillance
                  </h2>
                </div>
                <button
                  onClick={() => {
                    setMissionSubTab('carte');
                    triggerToast(lang === 'fr' ? '📍 Carte des foyers & investigations' : '📍 Ramani ya vitovu na uchunguzi');
                  }}
                  className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-center text-[#b91c1c] hover:bg-red-50 transition-colors cursor-pointer"
                  title="Carte des missions"
                >
                  <MapPin className="w-5 h-5 stroke-[2.2]" />
                </button>
              </div>

              {/* Greeting Section */}
              <div className="space-y-1 pt-1 text-left">
                <h1 className="text-[26px] font-black text-slate-900 tracking-tight flex items-center space-x-2">
                  <span>Bonjour, Nemir</span>
                  <span>👋</span>
                </h1>
                <p className="text-slate-600 text-sm font-medium">
                  {lang === 'fr' ? "Voici ce que vous devez accomplir aujourd'hui." : "Hapa kuna kile unachopaswa kutimiza leo."}
                </p>
              </div>

              {/* CARD 1: Aujourd'hui */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="bg-white border border-slate-200/90 rounded-[22px] p-4.5 shadow-xs space-y-3 text-left"
              >
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-[#ef4444] stroke-[2.4]" />
                  <h3 className="font-bold text-slate-900 text-base">
                    {lang === 'fr' ? "Aujourd'hui" : "Leo"}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {/* 2 Urgentes */}
                  <div className="bg-[#fee2e2]/70 rounded-xl p-3.5 text-center border border-red-200/50 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-[#991b1b] leading-tight">2</span>
                    <span className="text-xs font-bold text-[#991b1b]/90 mt-0.5">
                      {lang === 'fr' ? "Urgentes" : "Za haraka"}
                    </span>
                  </div>

                  {/* 3 À réaliser */}
                  <div className="bg-[#fef3c7]/80 rounded-xl p-3.5 text-center border border-amber-200/50 flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-[#d97706] leading-tight">3</span>
                    <span className="text-xs font-bold text-[#b45309] mt-0.5">
                      {lang === 'fr' ? "À réaliser" : "Kutekeleza"}
                    </span>
                  </div>

                  {/* 5 Lieux */}
                  <div className="bg-white border border-slate-200 rounded-xl p-3.5 text-center flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-slate-900 leading-tight">5</span>
                    <span className="text-xs font-bold text-slate-500 mt-0.5">
                      {lang === 'fr' ? "Lieux" : "Maeneo"}
                    </span>
                  </div>

                  {/* 2 Tâches */}
                  <div className="bg-white border border-slate-200 rounded-xl p-3.5 text-center flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-slate-900 leading-tight">2</span>
                    <span className="text-xs font-bold text-slate-500 mt-0.5">
                      {lang === 'fr' ? "Tâches" : "Kazi"}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* CARD 2: Cette semaine */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.1 }}
                className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3.5 text-left"
              >
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-[#ef4444] stroke-[2.4]" />
                  <h3 className="font-bold text-slate-900 text-base">
                    {lang === 'fr' ? "Cette semaine" : "Juma hili"}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-1">
                  {/* Left stats */}
                  <div>
                    <div className="text-4xl font-black text-[#b91c1c] leading-none">14</div>
                    <div className="text-xs font-bold text-slate-600 mt-1">
                      {lang === 'fr' ? "Missions totales" : "Misheni zote"}
                    </div>
                  </div>

                  {/* Right bullet list */}
                  <div className="space-y-1.5 text-left">
                    <div className="flex items-center space-x-2 text-xs font-bold text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] flex-shrink-0" />
                      <span>{lang === 'fr' ? "9 Terminées" : "9 Zimekamilika"}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs font-bold text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6] flex-shrink-0" />
                      <span>{lang === 'fr' ? "3 En cours" : "3 Zinaendelea"}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs font-bold text-slate-700">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#fca5a5] flex-shrink-0" />
                      <span>{lang === 'fr' ? "2 À venir" : "2 Zijazo"}</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* SUB-TABS NAVIGATION: À faire | Assignées | Planning | Carte | En cours */}
              <div className="flex items-center space-x-5 border-b border-slate-200 pt-2 pb-0.5 overflow-x-auto scrollbar-none">
                {[
                  { id: 'a_faire', label: lang === 'fr' ? 'À faire' : 'Kufanya' },
                  { id: 'assignees', label: lang === 'fr' ? 'Assignées' : 'Zilizopewa' },
                  { id: 'planning', label: lang === 'fr' ? 'Planning' : 'Ratiba' },
                  { id: 'carte', label: lang === 'fr' ? 'Carte' : 'Ramani' },
                  { id: 'en_cours', label: lang === 'fr' ? 'En cours' : 'Zinazoendelea' },
                ].map((subTab) => (
                  <button
                    key={subTab.id}
                    onClick={() => setMissionSubTab(subTab.id as any)}
                    className={`pb-2.5 text-sm whitespace-nowrap transition-all relative cursor-pointer font-sans ${
                      missionSubTab === subTab.id
                        ? 'text-[#b91c1c] font-black'
                        : 'text-slate-500 font-bold hover:text-slate-800'
                    }`}
                  >
                    {subTab.label}
                    {missionSubTab === subTab.id && (
                      <motion.div
                        layoutId="missionSubTabIndicator"
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#dc2626] rounded-full"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* SECTION: À faire (Prioritaire) */}
              {missionSubTab === 'a_faire' && (
                <div className="space-y-3.5 pt-1">
                  <div className="flex items-center space-x-2 text-left">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#dc2626] inline-block flex-shrink-0" />
                    <h3 className="text-lg font-black text-slate-900 tracking-tight font-sans">
                      {lang === 'fr' ? 'À faire (Prioritaire)' : 'Kufanya (Kipaumbele)'}
                    </h3>
                  </div>

                  {/* CARD 1: Investigation : Caniveau bouché (Exact Mockup Match) */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3.5 text-left"
                  >
                    {/* Tags row */}
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-bold bg-[#fee2e2]/70 text-[#b91c1c] border border-red-200/60">
                        <AlertTriangle className="w-3.5 h-3.5 text-[#b91c1c] flex-shrink-0" />
                        <span>{lang === 'fr' ? 'Priorité Élevée' : 'Kipaumbele Kikubwa'}</span>
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200">
                        #INV-0248
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-[20px] font-black text-slate-900 tracking-tight leading-snug">
                      Investigation : Caniveau bouché
                    </h3>

                    {/* Meta info */}
                    <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>Kadutu</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>Signalé le 29 août</span>
                      </div>
                    </div>

                    {/* Button */}
                    <button
                      onClick={() => {
                        setActiveInvestigationModal({
                          id: 'INV-0248',
                          type: 'caniveau',
                          title: 'Investigation : Caniveau bouché',
                          titleSw: 'Uchunguzi : Mtaro ulioziba',
                          subtitle: 'Kadutu • Avenue Marché Central & Boulevard Lumumba',
                          code: '#INV-0248',
                          priority: 'critique',
                          location: 'Kadutu • Avenue Marché Central',
                          commune: 'Kadutu',
                          dateReported: '29 août 2026',
                          investigatorName: profile?.nom || 'Nemir (RECO)',
                          investigatorRole: 'Agent Sentinelle Salubrité'
                        });
                      }}
                      className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 text-sm shadow-sm transition-all cursor-pointer mt-1"
                    >
                      <UserCheck className="w-4.5 h-4.5 stroke-[2.4]" />
                      <span>{lang === 'fr' ? "Commencer l'investigation" : "Anza uchunguzi"}</span>
                    </button>
                  </motion.div>

                  {/* CARD 2: Investigation Foyer Fébrile Bagira (Enquête Ménage) */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.08 }}
                    className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3.5 text-left"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-bold bg-[#fee2e2]/70 text-[#b91c1c] border border-red-200/60">
                        <AlertTriangle className="w-3.5 h-3.5 text-[#b91c1c] flex-shrink-0" />
                        <span>{lang === 'fr' ? 'Priorité Élevée' : 'Kipaumbele Kikubwa'}</span>
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200">
                        #INV-0249
                      </span>
                    </div>

                    <h3 className="text-[20px] font-black text-slate-900 tracking-tight leading-snug">
                      Investigation : Foyer fébrile (Enquête Ménage)
                    </h3>

                    <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>Bagira • Aire de Santé Kasha</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>Signalé le 28 août</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setActiveInvestigationModal({
                          id: 'INV-0249',
                          type: 'menage',
                          title: 'Fiche d\'investigation : Enquête Ménage',
                          titleSw: 'Uchunguzi wa Kaya na Afya',
                          subtitle: 'Bagira • Aire de Santé Kasha • Porte-à-porte',
                          code: '#INV-0249',
                          priority: 'elevee',
                          location: 'Bagira • Kasha',
                          commune: 'Bagira',
                          dateReported: '28 août 2026',
                          investigatorName: profile?.nom || 'Jean Dupont',
                          investigatorRole: 'Relais Communautaire'
                        });
                      }}
                      className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 text-sm shadow-sm transition-all cursor-pointer mt-1"
                    >
                      <UserCheck className="w-4.5 h-4.5 stroke-[2.4]" />
                      <span>{lang === 'fr' ? "Commencer l'investigation" : "Anza uchunguzi"}</span>
                    </button>
                  </motion.div>

                  {/* CARD 3: Décharge sauvage & Eaux stagnantes */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.12 }}
                    className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3.5 text-left"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200/60">
                        <span>{lang === 'fr' ? 'Priorité Moyenne' : 'Kipaumbele cha Kati'}</span>
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200">
                        #INV-0250
                      </span>
                    </div>

                    <h3 className="text-[20px] font-black text-slate-900 tracking-tight leading-snug">
                      Investigation : Décharge sauvage riveraine
                    </h3>

                    <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>Ibanda • Quartier Muhumba</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>Signalé le 27 août</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setActiveInvestigationModal({
                          id: 'INV-0250',
                          type: 'decharge',
                          title: 'Investigation : Décharge Sauvage',
                          titleSw: 'Uchunguzi : Dampo Haramu',
                          subtitle: 'Ibanda • Quartier Muhumba bordure Lac Kivu',
                          code: '#INV-0250',
                          priority: 'moyenne',
                          location: 'Ibanda • Muhumba',
                          commune: 'Ibanda',
                          dateReported: '27 août 2026',
                          investigatorName: profile?.nom || 'Brigade Ibanda',
                          investigatorRole: 'Agent Environnement'
                        });
                      }}
                      className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 text-sm shadow-sm transition-all cursor-pointer mt-1"
                    >
                      <UserCheck className="w-4.5 h-4.5 stroke-[2.4]" />
                      <span>{lang === 'fr' ? "Commencer l'investigation" : "Anza uchunguzi"}</span>
                    </button>
                  </motion.div>

                  {/* CARD 4: Surveillance Lac Kivu */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.16 }}
                    className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3.5 text-left"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-md text-xs font-bold bg-blue-50 text-blue-800 border border-blue-200/60">
                        <Waves className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <span>{lang === 'fr' ? 'Surveillance Littorale' : 'Ukaguzi wa Ziwa'}</span>
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-50 text-slate-700 border border-slate-200">
                        #INV-0251
                      </span>
                    </div>

                    <h3 className="text-[20px] font-black text-slate-900 tracking-tight leading-snug">
                      Surveillance : Lac Kivu (Qualité de l'eau)
                    </h3>

                    <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>Secteur Nord • Berges du Lac Kivu</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <span>Relevé périodique 24 Oct</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setActiveInvestigationModal({
                          id: 'INV-0251',
                          type: 'lac_kivu',
                          title: 'Fiche de surveillance : Lac Kivu',
                          titleSw: 'Fomu ya Ukaguzi : Ziwa Kivu',
                          subtitle: 'Agent : Jean Dupont | Zone : Secteur Nord | Date : 24 Oct 2023',
                          code: '#INV-0251',
                          priority: 'elevee',
                          location: 'Secteur Nord • Lac Kivu',
                          commune: 'Ibanda / Kadutu',
                          dateReported: '24 Oct 2023',
                          investigatorName: 'Jean Dupont',
                          investigatorRole: 'Agent Health Surveillance'
                        });
                      }}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 text-sm shadow-sm transition-all cursor-pointer mt-1"
                    >
                      <Waves className="w-4.5 h-4.5 stroke-[2.4]" />
                      <span>{lang === 'fr' ? "Ouvrir la fiche de surveillance" : "Fungua fomu ya ziwa"}</span>
                    </button>
                  </motion.div>
                </div>
              )}

              {/* SUBTAB: Assignées */}
              {missionSubTab === 'assignees' && (
                <div className="space-y-3.5 pt-1">
                  <div className="flex items-center space-x-2 text-left">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6] inline-block flex-shrink-0" />
                    <h3 className="text-lg font-black text-slate-900 tracking-tight font-sans">
                      {lang === 'fr' ? 'Missions Assignées' : 'Misheni Zilizopewa'}
                    </h3>
                  </div>

                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200/60">
                        #INV-0248 • Kadutu
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        {lang === 'fr' ? 'Assignée à : Nemir' : 'Amepewa : Nemir'}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900">Caniveau Marché Central Kadutu</h4>
                    <p className="text-xs text-slate-600">Statut : En attente de démarrage de l'enquête terrain.</p>
                    <button
                      onClick={() => {
                        setSelectedNotificationForModal({
                          id: 'INV-0248',
                          title: 'Investigation : Caniveau bouché',
                          category: 'investigation',
                          urgency: 'critique',
                          sender: 'Cellule Assainissement Kadutu',
                          time: 'Aujourd’hui',
                          location: 'Kadutu',
                          summary: 'Investigation assignée directement sur votre profil sentinelle.',
                          status: 'en_attente'
                        });
                      }}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <span>{lang === 'fr' ? 'Consulter la fiche mission' : 'Angalia maelezo ya kazi'}</span>
                    </button>
                  </div>

                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200/60">
                        #INV-0244 • Bagira
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        {lang === 'fr' ? 'Assignée à : Relais Bahati' : 'Amepewa : Bahati'}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900">Enquête porte-à-porte paludisme</h4>
                    <p className="text-xs text-slate-600">Statut : 9 ménages visités sur 12.</p>
                  </div>
                </div>
              )}

              {/* SUBTAB: Planning */}
              {missionSubTab === 'planning' && (
                <div className="space-y-3.5 pt-1 text-left">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6] inline-block flex-shrink-0" />
                    <h3 className="text-lg font-black text-slate-900 tracking-tight font-sans">
                      {lang === 'fr' ? 'Planning des Investigations' : 'Ratiba ya Uchunguzi'}
                    </h3>
                  </div>

                  <div className="space-y-2.5">
                    <div className="bg-white border border-slate-200/90 rounded-[20px] p-4 shadow-xs flex items-start space-x-3.5">
                      <div className="w-12 h-12 rounded-xl bg-red-50 text-[#b91c1c] font-black text-xs flex flex-col items-center justify-center flex-shrink-0 border border-red-100">
                        <span>29</span>
                        <span className="text-[9px] uppercase font-bold text-slate-500">AOÛT</span>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-[#b91c1c]">09:00 - 11:30</div>
                        <h4 className="text-sm font-bold text-slate-900">Investigation terrain : Caniveau Kadutu</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Équipe Sentinelle Nemir & Brigade Salubrité</p>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200/90 rounded-[20px] p-4 shadow-xs flex items-start space-x-3.5">
                      <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 font-black text-xs flex flex-col items-center justify-center flex-shrink-0 border border-amber-100">
                        <span>29</span>
                        <span className="text-[9px] uppercase font-bold text-slate-500">AOÛT</span>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-amber-700">14:00 - 15:30</div>
                        <h4 className="text-sm font-bold text-slate-900">Point épidémiologique BCZ Bagira</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Synthèse S33 avec Dr. Kalume</p>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200/90 rounded-[20px] p-4 shadow-xs flex items-start space-x-3.5">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 font-black text-xs flex flex-col items-center justify-center flex-shrink-0 border border-slate-200">
                        <span>30</span>
                        <span className="text-[9px] uppercase font-bold text-slate-500">AOÛT</span>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-bold text-slate-600">08:30 - 12:00</div>
                        <h4 className="text-sm font-bold text-slate-900">Salongo Communautaire & Curage Muhumba</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Évacuation des dépôts riverains du lac</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBTAB: Carte */}
              {missionSubTab === 'carte' && (
                <div className="space-y-3.5 pt-1 text-left">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-[#b91c1c]" />
                      <h3 className="text-lg font-black text-slate-900 tracking-tight font-sans">
                        {lang === 'fr' ? 'Localisation des Missions' : 'Mahali pa Misheni'}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#b91c1c] bg-red-50 px-2 py-0.5 rounded-full">
                      Bukavu • 3 Zones
                    </span>
                  </div>

                  <div className="bg-slate-100 rounded-[22px] border border-slate-200 overflow-hidden relative p-4 space-y-3">
                    <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-xl border border-slate-200/70 shadow-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#b91c1c]">📍 Kadutu (Caniveau bouché)</span>
                        <span className="text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded">Urgente</span>
                      </div>
                      <p className="text-xs text-slate-600">Av. Marché Central • #INV-0248</p>
                    </div>

                    <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-xl border border-slate-200/70 shadow-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#d97706]">📍 Bagira Kasha (Foyer Fébrile)</span>
                        <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">Enquête</span>
                      </div>
                      <p className="text-xs text-slate-600">Av. Nyakavogo • #INV-0249</p>
                    </div>

                    <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-xl border border-slate-200/70 shadow-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-800">📍 Ibanda Muhumba (Décharge)</span>
                        <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">Salubrité</span>
                      </div>
                      <p className="text-xs text-slate-600">Bordure Lac Kivu • #INV-0250</p>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBTAB: En cours */}
              {missionSubTab === 'en_cours' && (
                <div className="space-y-3.5 pt-1 text-left">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6] inline-block flex-shrink-0" />
                    <h3 className="text-lg font-black text-slate-900 tracking-tight font-sans">
                      {lang === 'fr' ? 'Enquêtes en Cours (3)' : 'Uchunguzi Unaofanyika (3)'}
                    </h3>
                  </div>

                  <div className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-700">Enquête Bagira Kasha</span>
                      <span className="text-xs font-black text-slate-800">75%</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: '75%' }} />
                    </div>
                    <p className="text-xs text-slate-600">9 fiches ménages complétées sur 12 prévues.</p>
                  </div>
                </div>
              )}

            </motion.div>
          )}

          {/* TAB 4: NOTIFICATIONS (Enhanced for Health Agents: Investigations, Meetings, Directives, Municipal) */}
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
                    staggerChildren: 0.06,
                    duration: 0.35,
                    ease: "easeOut"
                  }
                },
                exit: { opacity: 0, y: -15, transition: { duration: 0.2 } }
              }}
              className="space-y-5 text-left flex flex-col h-[74vh] overflow-y-auto pb-28 scrollbar-none"
            >
              {/* Header Title & Top Controls */}
              <motion.div 
                variants={{
                  hidden: { opacity: 0, x: -15 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.35 } }
                }}
                className="flex items-start justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#b91c1c] animate-pulse"></span>
                    <p className="text-[#b91c1c] text-[11px] font-black uppercase tracking-widest">
                      {lang === 'fr' ? 'Centre de Notification & Directives' : 'Kituo cha Taarifa na Maagizo'}
                    </p>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-[1.15]">
                    {lang === 'fr' ? 'Alertes & Transmissions' : 'Tahadhari na Uratibu'}<br />
                    <span className="text-[#b91c1c]">
                      {profile.role === 'relais_communautaire' 
                        ? (lang === 'fr' ? 'Relais Communautaire' : 'Mhudumu wa Jamii') 
                        : (lang === 'fr' ? 'Agent Sanitaire' : 'Mhudumu wa Afya')}
                    </span>
                  </h1>
                </div>

                {/* Mark All Read button */}
                <button
                  onClick={handleMarkAllNotificationsRead}
                  className="px-3 py-1.5 rounded-xl bg-slate-150 hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center space-x-1.5 transition-all cursor-pointer flex-shrink-0 mt-1"
                  title={lang === 'fr' ? 'Marquer tout comme lu' : 'Tia alama kuwa zimesomwa'}
                >
                  <CheckCheck className="w-3.5 h-3.5 text-slate-600" />
                  <span className="hidden sm:inline">{lang === 'fr' ? 'Tout marquer lu' : 'Soma zote'}</span>
                </button>
              </motion.div>

              {/* THREE-WAY SUB-TAB NAVIGATION: Reçues | Console Superviseur | Annuaire Relais */}
              <div className="bg-slate-200/80 p-1 rounded-2xl flex items-center gap-1 shadow-inner text-xs font-black">
                <button
                  onClick={() => setSupervisorSubTab('directives_recues')}
                  className={`flex-1 py-2.5 px-2 rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    supervisorSubTab === 'directives_recues'
                      ? 'bg-white text-red-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span className="truncate">{lang === 'fr' ? 'Directives Reçues' : 'Zilizopokelewa'}</span>
                  {notificationsCount > 0 && (
                    <span className="w-4 h-4 rounded-full bg-red-600 text-white text-[9px] flex items-center justify-center font-bold">
                      {notificationsCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setSupervisorSubTab('console_superviseur')}
                  className={`flex-1 py-2.5 px-2 rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    supervisorSubTab === 'console_superviseur'
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Megaphone className="w-3.5 h-3.5" />
                  <span className="truncate">{lang === 'fr' ? 'Console Superviseur' : 'Jukwaa la Msimamizi'}</span>
                  <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-amber-300 animate-pulse"></span>
                </button>

                <button
                  onClick={() => setSupervisorSubTab('annuaire_relais')}
                  className={`flex-1 py-2.5 px-2 rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                    supervisorSubTab === 'annuaire_relais'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Users className="w-3.5 h-3.5 text-slate-700" />
                  <span className="truncate">{lang === 'fr' ? 'Réseau RECO' : 'Mtandao RECO'}</span>
                  <span className="text-[10px] bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded-full font-bold">
                    {recoDirectory.filter(r => r.zone === supervisorZoneSelected).length}
                  </span>
                </button>
              </div>

              {/* SUBTAB 2: CONSOLE DU SUPERVISEUR DE ZONE (ENVOI DIRECTIVES) */}
              {supervisorSubTab === 'console_superviseur' && (
                <div className="space-y-4 text-left">
                  {/* Supervisor Header Banner with Zone Selector */}
                  <div className="bg-slate-900 text-white p-4.5 rounded-[24px] shadow-sm relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
                      <div className="flex items-center space-x-3">
                        <div className="w-11 h-11 rounded-2xl bg-red-600 flex items-center justify-center text-white font-black shadow-md flex-shrink-0">
                          <ShieldCheck className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-black uppercase tracking-widest text-red-400">
                              Bureau Central de Zone (BCZS)
                            </span>
                            <span className="text-[9px] bg-red-950 text-red-300 px-2 py-0.5 rounded-full border border-red-800 font-bold">
                              DPS SUD-KIVU
                            </span>
                          </div>
                          <h3 className="text-base font-black text-white tracking-tight">
                            {lang === 'fr' ? 'Diffusion de Directives aux Relais Communautaires' : 'Kusambaza Maagizo kwa Walinzi wa Afya'}
                          </h3>
                        </div>
                      </div>

                      {/* Zone Selector & Full Console Button */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleOpenSupervisorConsole()}
                          className="bg-red-600 hover:bg-red-700 active:scale-95 text-white px-3 py-1.5 rounded-xl text-xs font-black shadow-sm transition-all flex items-center space-x-1.5 cursor-pointer whitespace-nowrap"
                        >
                          <span>🚀 {lang === 'fr' ? 'Console Plein Écran' : 'Dashibodi Kamili'}</span>
                        </button>
                        <div className="bg-slate-800 p-1.5 rounded-xl border border-slate-700 flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-red-400 ml-1 flex-shrink-0" />
                          <select
                            value={supervisorZoneSelected}
                            onChange={(e) => setSupervisorZoneSelected(e.target.value)}
                            className="bg-transparent text-white text-xs font-bold focus:outline-none cursor-pointer pr-2"
                          >
                            <option value="Ibanda" className="bg-slate-900 text-white">Zone de Santé d'Ibanda</option>
                            <option value="Kadutu" className="bg-slate-900 text-white">Zone de Santé de Kadutu</option>
                            <option value="Bagira" className="bg-slate-900 text-white">Zone de Santé de Bagira</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Zone Quick Metrics */}
                    <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-3 gap-2 text-center text-xs">
                      <div className="bg-slate-800/80 p-2 rounded-xl">
                        <span className="text-[10px] text-slate-400 font-bold block uppercase">{lang === 'fr' ? 'Relais Actifs' : 'Walinzi'}</span>
                        <span className="text-sm font-black text-red-400">
                          {recoDirectory.filter(r => r.zone === supervisorZoneSelected).length} RECOs
                        </span>
                      </div>
                      <div className="bg-slate-800/80 p-2 rounded-xl">
                        <span className="text-[10px] text-slate-400 font-bold block uppercase">{lang === 'fr' ? 'Aires Couvertes' : 'Maeneo'}</span>
                        <span className="text-sm font-black text-white">5 Aires de Santé</span>
                      </div>
                      <div className="bg-slate-800/80 p-2 rounded-xl">
                        <span className="text-[10px] text-slate-400 font-bold block uppercase">{lang === 'fr' ? 'Ménages Suivis' : 'Kaya'}</span>
                        <span className="text-sm font-black text-emerald-400">1 120 ménages</span>
                      </div>
                    </div>
                  </div>

                  {/* 1-CLICK QUICK TEMPLATES */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-black uppercase tracking-wider text-slate-600 flex items-center space-x-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-red-600" />
                      <span>{lang === 'fr' ? 'Modèles Rapides de Directives Officielles :' : 'Mifano ya Haraka ya Maagizo :'}</span>
                    </span>
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                      <button
                        onClick={() => applyDirectiveTemplate('typhoide')}
                        className="px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-900 border border-red-200 text-xs font-black whitespace-nowrap transition-all flex items-center space-x-1.5 cursor-pointer shadow-3xs"
                      >
                        <span>🚨 Fièvre Typhoïde & Eau</span>
                      </button>
                      <button
                        onClick={() => applyDirectiveTemplate('mild')}
                        className="px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 text-xs font-black whitespace-nowrap transition-all flex items-center space-x-1.5 cursor-pointer shadow-3xs"
                      >
                        <span>📢 Moustiquaires MILD</span>
                      </button>
                      <button
                        onClick={() => applyDirectiveTemplate('salongo')}
                        className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-black whitespace-nowrap transition-all flex items-center space-x-1.5 cursor-pointer shadow-3xs"
                      >
                        <span>🌊 Curage & Salongo</span>
                      </button>
                      <button
                        onClick={() => applyDirectiveTemplate('reunion')}
                        className="px-3 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 text-xs font-black whitespace-nowrap transition-all flex items-center space-x-1.5 cursor-pointer shadow-3xs"
                      >
                        <span>📅 Réunion BCZS</span>
                      </button>
                      <button
                        onClick={() => applyDirectiveTemplate('investigation')}
                        className="px-3 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 text-xs font-black whitespace-nowrap transition-all flex items-center space-x-1.5 cursor-pointer shadow-3xs"
                      >
                        <span>🔴 Investigation Foyer</span>
                      </button>
                    </div>
                  </div>

                  {/* FORM: COMPOSER LA DIRECTIVE */}
                  <div className="bg-white border border-slate-200/90 rounded-[24px] p-5 shadow-xs space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div className="flex items-center space-x-2">
                        <Megaphone className="w-5 h-5 text-red-600" />
                        <h4 className="text-sm font-black text-slate-900">
                          {lang === 'fr' ? 'Rédiger une Directive Opérationnelle' : 'Andika Agizo Rasmi'}
                        </h4>
                      </div>
                      <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                        Zone : {supervisorZoneSelected}
                      </span>
                    </div>

                    {/* Target Selector */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
                        {lang === 'fr' ? 'Destinataires Cibles *' : 'Walengwa wa Agizo *'}
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => setSupervisorTargetType('all_zone')}
                          className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                            supervisorTargetType === 'all_zone'
                              ? 'bg-red-50 text-red-800 border-red-300 ring-1 ring-red-400 font-black'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          📡 Toute la Zone
                        </button>
                        <button
                          type="button"
                          onClick={() => setSupervisorTargetType('aire_sante')}
                          className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                            supervisorTargetType === 'aire_sante'
                              ? 'bg-red-50 text-red-800 border-red-300 ring-1 ring-red-400 font-black'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          🏥 Par Aire
                        </button>
                        <button
                          type="button"
                          onClick={() => setSupervisorTargetType('single_reco')}
                          className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer text-center ${
                            supervisorTargetType === 'single_reco'
                              ? 'bg-red-50 text-red-800 border-red-300 ring-1 ring-red-400 font-black'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          👤 RECO Unique
                        </button>
                      </div>

                      {/* Sub-select if by Aire */}
                      {supervisorTargetType === 'aire_sante' && (
                        <select
                          value={supervisorTargetAire}
                          onChange={(e) => setSupervisorTargetAire(e.target.value)}
                          className="w-full mt-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-red-500"
                        >
                          <option value="all">Toutes les Aires de Santé de {supervisorZoneSelected}</option>
                          <option value="Nyalukemba">Aire de Santé de Nyalukemba</option>
                          <option value="Panzi">Aire de Santé de Panzi</option>
                          <option value="Mukukwe">Aire de Santé de Mukukwe</option>
                          <option value="Ndendere">Aire de Santé de Ndendere</option>
                          <option value="Muhumba">Aire de Santé de Muhumba</option>
                          <option value="Nkafu">Aire de Santé de Nkafu</option>
                          <option value="Cahi">Aire de Santé de Cahi</option>
                          <option value="Bagira Centre">Aire de Santé de Bagira Centre</option>
                          <option value="Kasha">Aire de Santé de Kasha</option>
                        </select>
                      )}

                      {/* Sub-select if single RECO */}
                      {supervisorTargetType === 'single_reco' && (
                        <select
                          value={supervisorTargetRecoId}
                          onChange={(e) => setSupervisorTargetRecoId(e.target.value)}
                          className="w-full mt-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-red-500"
                        >
                          <option value="">Sélectionner le Relais Communautaire...</option>
                          {recoDirectory.filter(r => r.zone === supervisorZoneSelected).map(reco => (
                            <option key={reco.id} value={reco.id}>
                              {reco.name} ({reco.badge} • {reco.aire} - {reco.avenue})
                            </option>
                          ))}
                        </select>
                      )}
                    </div>

                    {/* Urgency & Type */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
                          Niveau d'Urgence *
                        </label>
                        <select
                          value={supervisorDirectiveUrgency}
                          onChange={(e: any) => setSupervisorDirectiveUrgency(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-red-500"
                        >
                          <option value="critique">🔴 Critique (Immédiat)</option>
                          <option value="haute">🟠 Prioritaire (24h)</option>
                          <option value="normale">🔵 Standard</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
                          Délai Limite *
                        </label>
                        <input
                          type="text"
                          value={supervisorDirectiveDeadline}
                          onChange={(e) => setSupervisorDirectiveDeadline(e.target.value)}
                          placeholder="Ex: Aujourd'hui avant 18h00"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-medium text-slate-800 focus:outline-red-500"
                        />
                      </div>
                    </div>

                    {/* Title */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
                        Objet de la Directive *
                      </label>
                      <input
                        type="text"
                        value={supervisorDirectiveTitle}
                        onChange={(e) => setSupervisorDirectiveTitle(e.target.value)}
                        placeholder="Ex: Alerte sanitaire, campagne de sensibilisation..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900 focus:outline-red-500"
                      />
                    </div>

                    {/* Body */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 block">
                        Instructions & Consignes Opérationnelles pour les RECOs *
                      </label>
                      <textarea
                        rows={4}
                        value={supervisorDirectiveBody}
                        onChange={(e) => setSupervisorDirectiveBody(e.target.value)}
                        placeholder="Détaillez les actions à mener sur le terrain (recherche active, chloration, fiches d'enquête, distribution)..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-medium text-slate-800 focus:outline-red-500 leading-relaxed"
                      />
                    </div>

                    {/* Broadcast Actions */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-2">
                      <button
                        onClick={handleSendSupervisorDirective}
                        className="flex-1 bg-red-600 hover:bg-red-700 active:scale-98 text-white font-black text-xs sm:text-sm py-3.5 px-4 rounded-xl shadow-md flex items-center justify-center space-x-2 transition-all cursor-pointer"
                      >
                        <Send className="w-4 h-4 stroke-[2.5]" />
                        <span>{lang === 'fr' ? 'Diffuser la Directive aux Relais (In-App)' : 'Sambaza Agizo kwa RECO'}</span>
                      </button>

                      <button
                        onClick={() => handleShareDirectiveWhatsApp()}
                        className="bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-black text-xs py-3.5 px-4 rounded-xl shadow-md flex items-center justify-center space-x-2 transition-all cursor-pointer"
                        title="Partager sur le groupe WhatsApp des Relais"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Groupe WhatsApp</span>
                      </button>
                    </div>
                  </div>

                  {/* DIRECTIVES RÉCENTES ÉMISES PAR LE SUPERVISEUR */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between px-1">
                      <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                        <span>{lang === 'fr' ? 'Directives Émises par le Superviseur' : 'Maagizo Yaliyotumwa'}</span>
                        <span className="text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded-full font-bold border border-red-200">
                          {supervisorSentDirectives.length}
                        </span>
                      </h4>
                    </div>

                    <div className="space-y-3">
                      {supervisorSentDirectives.map((dir) => (
                        <div
                          key={dir.id}
                          className="bg-white border border-slate-200/90 rounded-[22px] p-4.5 shadow-3xs space-y-3 text-left"
                        >
                          <div className="flex items-start justify-between">
                            <div className="space-y-0.5">
                              <div className="flex items-center space-x-2">
                                <span className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${
                                  dir.urgency === 'critique' ? 'bg-red-100 text-red-800' :
                                  dir.urgency === 'haute' ? 'bg-amber-100 text-amber-900' : 'bg-blue-100 text-blue-900'
                                }`}>
                                  {dir.urgency === 'critique' ? '🔴 Critique' : dir.urgency === 'haute' ? '🟠 Prioritaire' : '🔵 Standard'}
                                </span>
                                <span className="text-[10px] font-bold text-slate-400">
                                  {dir.sentAt}
                                </span>
                              </div>
                              <h5 className="text-sm font-black text-slate-900 leading-snug pt-1">
                                {dir.title}
                              </h5>
                            </div>
                            <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-1 rounded-md">
                              Zone {dir.zone}
                            </span>
                          </div>

                          <p className="text-xs text-slate-600 leading-relaxed font-medium">
                            {dir.body}
                          </p>

                          {/* Delivery metrics */}
                          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 flex items-center justify-between text-xs font-bold">
                            <div className="flex items-center space-x-1.5 text-slate-600">
                              <Users className="w-3.5 h-3.5 text-red-600" />
                              <span>Cible : {dir.target}</span>
                            </div>
                            <div className="flex items-center space-x-1 text-emerald-700">
                              <CheckCheck className="w-3.5 h-3.5" />
                              <span>{dir.readCount}/{dir.recoCount} notifiés</span>
                            </div>
                          </div>

                          {/* Quick Reminder button */}
                          <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-100">
                            <button
                              onClick={() => handleShareDirectiveWhatsApp(dir.title, dir.body, dir.zone, dir.deadline)}
                              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>Relance WhatsApp</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SUBTAB 3: ANNUAIRE & RÉSEAU DES RELAIS COMMUNAUTAIRES */}
              {supervisorSubTab === 'annuaire_relais' && (
                <div className="space-y-4 text-left">
                  {/* Search and filter bar */}
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-red-600" />
                        <h3 className="text-sm font-black text-slate-900">
                          {lang === 'fr' ? 'Réseau Sentinelle des Relais (RECO)' : 'Walinzi wa Afya wa Jamii'}
                        </h3>
                      </div>
                      <span className="text-[10px] font-black bg-red-50 text-red-700 px-2 py-0.5 rounded-full border border-red-200">
                        {recoDirectory.filter(r => r.zone === supervisorZoneSelected).length} Relais actifs
                      </span>
                    </div>

                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        placeholder="Rechercher par nom, aire de santé, avenue..."
                        value={supervisorSearchReco}
                        onChange={(e) => setSupervisorSearchReco(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-medium focus:outline-red-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* RECO Cards List */}
                  <div className="space-y-3">
                    {recoDirectory
                      .filter(r => r.zone === supervisorZoneSelected)
                      .filter(r => 
                        supervisorSearchReco === '' ||
                        r.name.toLowerCase().includes(supervisorSearchReco.toLowerCase()) ||
                        r.aire.toLowerCase().includes(supervisorSearchReco.toLowerCase()) ||
                        r.avenue.toLowerCase().includes(supervisorSearchReco.toLowerCase())
                      )
                      .map((reco) => (
                        <div
                          key={reco.id}
                          className="bg-white border border-slate-200/90 rounded-[22px] p-4.5 shadow-3xs space-y-3 text-left hover:border-red-200 transition-all"
                        >
                          <div className="flex items-start justify-between">
                            <div className="space-y-0.5">
                              <div className="flex items-center space-x-2">
                                <span className="text-[10px] font-mono font-black text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded-md">
                                  {reco.badge}
                                </span>
                                <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                  <span>Actif</span>
                                </span>
                              </div>
                              <h4 className="text-base font-black text-slate-900 pt-1">
                                {reco.name}
                              </h4>
                              <p className="text-xs text-slate-500 font-medium">
                                📍 {reco.aire} • {reco.avenue}
                              </p>
                            </div>
                            <span className="text-xs font-bold text-slate-400 font-mono">
                              {reco.phone}
                            </span>
                          </div>

                          {/* RECO Indicators */}
                          <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-center">
                            <div>
                              <span className="text-[9px] text-slate-400 font-bold block uppercase">Ménages</span>
                              <span className="text-xs font-black text-slate-800">{reco.households} suivis</span>
                            </div>
                            <div>
                              <span className="text-[9px] text-slate-400 font-bold block uppercase">Fièvres</span>
                              <span className="text-xs font-black text-red-600">{reco.fievreCases} cas</span>
                            </div>
                            <div>
                              <span className="text-[9px] text-slate-400 font-bold block uppercase">Dernier rapport</span>
                              <span className="text-xs font-black text-slate-700">{reco.lastReport}</span>
                            </div>
                          </div>

                          {/* Actions: WhatsApp / Call / Direct Directive */}
                          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                            <a
                              href={`tel:${reco.phone}`}
                              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center space-x-1 transition-all"
                            >
                              <Phone className="w-3.5 h-3.5 text-slate-600" />
                              <span>Appeler</span>
                            </a>
                            <button
                              onClick={() => {
                                const msg = `Bonjour ${reco.name} (${reco.badge}), ici le Superviseur de la Zone de Santé de ${supervisorZoneSelected}.`;
                                window.open(`https://wa.me/${reco.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(msg)}`, '_blank');
                              }}
                              className="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-black flex items-center space-x-1.5 transition-all cursor-pointer border border-emerald-200"
                            >
                              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                              <span>WhatsApp</span>
                            </button>
                            <button
                              onClick={() => {
                                setSupervisorTargetType('single_reco');
                                setSupervisorTargetRecoId(reco.id);
                                setSupervisorSubTab('console_superviseur');
                                triggerToast(`📝 Cible définie sur ${reco.name} (${reco.badge})`);
                              }}
                              className="px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black flex items-center space-x-1.5 transition-all cursor-pointer shadow-3xs"
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>Assigner</span>
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              {/* SUBTAB 1: DIRECTIVES & NOTIFICATIONS REÇUES */}
              {supervisorSubTab === 'directives_recues' && (
                <div className="space-y-4">
                  {/* Supervisor Application / Career Promotion Card */}
                  <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-red-950 text-white p-4 rounded-2xl shadow-sm flex items-center justify-between gap-3 text-left border border-red-900/40">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-xs">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <span className="text-[9px] bg-red-500/30 text-red-300 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                            {lang === 'fr' ? 'Éligibilité Élevée' : 'Ustahiki wa Juu'}
                          </span>
                          <span className="text-[10px] text-slate-300 font-semibold">142 missions</span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-black text-white mt-0.5">
                          {lang === 'fr' ? 'Postuler au rang de Superviseur' : 'Omba Nafasi ya Msimamizi'}
                        </h4>
                        <p className="text-[10px] text-slate-300 font-medium line-clamp-1">
                          {lang === 'fr' ? 'Rejoignez la coordination régionale et supervisez les aires de santé.' : 'Jiunge na uratibu wa afya wa mkoa.'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsSupervisorApplicationOpen(true)}
                      className="bg-red-600 hover:bg-red-700 active:scale-95 text-white px-3.5 py-2 rounded-xl text-xs font-black shadow-sm whitespace-nowrap cursor-pointer transition-all shrink-0"
                    >
                      {lang === 'fr' ? 'Postuler →' : 'Omba →'}
                    </button>
                  </div>

                  {/* Shortcut banner to open Supervisor console */}
                  <div className="bg-gradient-to-r from-red-600 to-red-800 text-white p-3.5 rounded-2xl shadow-sm flex items-center justify-between gap-3 text-left">
                    <div className="flex items-center space-x-2.5">
                      <div className="p-2 bg-white/20 rounded-xl">
                        <Megaphone className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black">
                          {lang === 'fr' ? 'Vous êtes Superviseur ou Point Focal ?' : 'Wewe ni Msimamizi wa Afya ?'}
                        </h4>
                        <p className="text-[10px] text-red-100 font-medium">
                          {lang === 'fr' ? 'Diffusez des consignes urgentes à vos 18 relais communautaires.' : 'Tuma maagizo ya haraka kwa walinzi wako.'}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSupervisorSubTab('console_superviseur')}
                      className="bg-white text-red-800 hover:bg-red-50 px-3 py-1.5 rounded-xl text-xs font-black shadow-xs whitespace-nowrap cursor-pointer transition-all shrink-0"
                    >
                      {lang === 'fr' ? 'Ouvrir Console →' : 'Fungua →'}
                    </button>
                  </div>

              {/* Group: AUJOURD'HUI */}
              {(() => {
                const todayItems = healthNotifications.filter(n => 
                  n.isToday && (notificationCategoryFilter === 'all' || n.category === notificationCategoryFilter)
                );
                if (todayItems.length === 0 && notificationCategoryFilter !== 'all') return null;

                return (
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.35 } }
                    }}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between px-1">
                      <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
                        <span>{lang === 'fr' ? "Aujourd'hui" : "Leo"}</span>
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                      </h3>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {todayItems.length} {lang === 'fr' ? 'reçue(s)' : 'zilizopokelewa'}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {todayItems.map((item) => (
                        <motion.div
                          key={item.id}
                          whileHover={{ scale: 1.008 }}
                          onClick={() => {
                            if (item.type === 'postuler_superviseur' || item.category === 'candidature') {
                              setIsSupervisorApplicationOpen(true);
                            } else {
                              setSelectedNotificationForModal(item);
                            }
                          }}
                          className={`bg-white border rounded-[22px] p-4.5 shadow-3xs text-left cursor-pointer transition-all duration-200 relative overflow-hidden ${
                            item.urgency === 'critique' 
                              ? 'border-red-400/90 ring-1 ring-red-300/40 bg-gradient-to-br from-white to-red-50/20' 
                              : item.category === 'reunion'
                              ? 'border-red-200/90 bg-gradient-to-br from-white to-red-50/15'
                              : 'border-slate-200/90 hover:border-slate-300'
                          }`}
                        >
                          {/* Left urgency colored stripe indicator */}
                          <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${
                            item.urgency === 'critique' ? 'bg-[#991b1b]' :
                            item.category === 'reunion' ? 'bg-[#ef4444]' :
                            item.category === 'investigation' ? 'bg-[#b91c1c]' : 'bg-[#dc2626]'
                          }`} />

                          {/* Top Tag & Time */}
                          <div className="flex items-center justify-between pl-1 mb-2.5">
                            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                              <span className={`text-[9.5px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${
                                item.urgency === 'critique' ? 'bg-red-100 text-[#991b1b]' :
                                item.category === 'reunion' ? 'bg-red-100 text-red-900' :
                                item.category === 'investigation' ? 'bg-amber-100 text-amber-900' : 'bg-slate-100 text-slate-700'
                              }`}>
                                {item.badgeLabel}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400">
                                {item.senderBadge}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                              {item.time}
                            </span>
                          </div>

                          {/* Main Title */}
                          <div className="pl-1 space-y-1">
                            <h4 className="text-[15px] font-black text-slate-900 leading-snug tracking-tight">
                              {lang === 'fr' ? item.title : item.titleSw || item.title}
                            </h4>
                            <p className="text-[11px] font-bold text-[#b91c1c] flex items-center space-x-1.5">
                              <UserCheck className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>{item.senderRole || item.sender}</span>
                            </p>
                          </div>

                          {/* Body summary */}
                          <p className="text-xs text-slate-600 font-medium leading-relaxed mt-2 pl-1 line-clamp-2">
                            {lang === 'fr' ? item.summary : item.summarySw || item.summary}
                          </p>

                          {/* Specific metadata snippet (Location / Stats / Meeting date) */}
                          {item.location && (
                            <div className="mt-2.5 pl-1 flex items-center space-x-1.5 text-[11px] font-semibold text-slate-500 bg-slate-50 p-2 rounded-xl border border-slate-100">
                              <MapPin className="w-3.5 h-3.5 text-[#b91c1c] flex-shrink-0" />
                              <span className="truncate">{item.location}</span>
                            </div>
                          )}

                          {/* Stats badge row for Investigation requests */}
                          {item.category === 'investigation' && item.stats && (
                            <div className="mt-2.5 pl-1 grid grid-cols-2 sm:grid-cols-3 gap-2">
                              <div className="bg-red-50/80 border border-red-200/60 rounded-xl p-2 text-center">
                                <span className="block text-[10px] font-bold text-slate-500 uppercase">{lang === 'fr' ? 'Syndromes' : 'Homa'}</span>
                                <span className="text-xs font-black text-[#b91c1c]">{item.stats.cases}</span>
                              </div>
                              <div className="bg-rose-50/80 border border-rose-200/60 rounded-xl p-2 text-center">
                                <span className="block text-[10px] font-bold text-slate-500 uppercase">{lang === 'fr' ? 'Positivité' : 'Kipimo +'}</span>
                                <span className="text-xs font-black text-[#991b1b]">{item.stats.positivity}</span>
                              </div>
                              <div className="hidden sm:block bg-slate-50 border border-slate-200/80 rounded-xl p-2 text-center">
                                <span className="block text-[10px] font-bold text-slate-500 uppercase">{lang === 'fr' ? 'Cibles' : 'Kaya'}</span>
                                <span className="text-xs font-black text-slate-800">{item.stats.households}</span>
                              </div>
                            </div>
                          )}

                          {/* Meeting Schedule Preview for Meeting cards */}
                          {item.category === 'reunion' && item.meetingDetails && (
                            <div className="mt-2.5 pl-1 bg-red-50/80 border border-red-200/60 rounded-xl p-2.5 space-y-1">
                              <div className="flex items-center justify-between text-xs font-bold text-red-950">
                                <div className="flex items-center space-x-1.5">
                                  <CalendarDays className="w-3.5 h-3.5 text-red-600" />
                                  <span>{item.meetingDetails.date}</span>
                                </div>
                                <span className="text-[11px] text-red-800 bg-red-100/80 px-2 py-0.5 rounded-md font-black">
                                  {item.meetingDetails.time}
                                </span>
                              </div>
                              <p className="text-[11px] text-red-900 font-medium truncate">
                                📍 {item.meetingDetails.room}
                              </p>
                            </div>
                          )}

                          {/* Interactive Action Buttons per category */}
                          <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2" onClick={e => e.stopPropagation()}>
                            {item.category === 'investigation' ? (
                              <>
                                {item.status === 'accepte' ? (
                                  <div className="flex-1 bg-red-50 text-red-900 border border-red-200 px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5">
                                    <Check className="w-4 h-4 text-red-600 stroke-[3]" />
                                    <span>{lang === 'fr' ? 'Mission Acceptée (En cours)' : 'Ujumbe Umekubaliwa'}</span>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => handleAcceptInvestigation(item.id)}
                                    className="flex-1 bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-black py-2.5 px-3 rounded-xl transition-all shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                                  >
                                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                                    <span>{lang === 'fr' ? 'Accepter la Mission' : 'Kubali Ujumbe'}</span>
                                  </button>
                                )}
                                <button
                                  onClick={() => {
                                    setActiveTab('mission');
                                    triggerToast(lang === 'fr' ? '🔍 Fiche d’investigation ouverte' : '🔍 Fomu ya uchunguzi imefunguliwa');
                                  }}
                                  className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer flex-shrink-0"
                                >
                                  <span>{lang === 'fr' ? 'Ouvrir Fiche' : 'Fungua Fomu'}</span>
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : item.category === 'reunion' ? (
                              <>
                                {item.rsvpStatus === 'confirmed' ? (
                                  <div className="flex-1 bg-red-50 text-red-900 border border-red-200 px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5">
                                    <Check className="w-4 h-4 text-red-600 stroke-[3]" />
                                    <span>{lang === 'fr' ? 'Présence Confirmée ✔️' : 'Ushiriki Umethibitishwa'}</span>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => handleRsvpMeeting(item.id, 'confirmed')}
                                    className="flex-1 bg-[#991b1b] hover:bg-[#7f1d1d] text-white text-xs font-black py-2.5 px-3 rounded-xl transition-all shadow-xs flex items-center justify-center space-x-1.5 cursor-pointer"
                                  >
                                    <CalendarDays className="w-3.5 h-3.5" />
                                    <span>{lang === 'fr' ? 'Confirmer Présence' : 'Thibitisha Kushiriki'}</span>
                                  </button>
                                )}
                                <button
                                  onClick={() => setSelectedNotificationForModal(item)}
                                  className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer flex-shrink-0"
                                >
                                  <span>{lang === 'fr' ? 'Ordre du jour' : 'Ajenda'}</span>
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : (
                              <button
                                onClick={() => setSelectedNotificationForModal(item)}
                                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 px-3 rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                              >
                                <span>{lang === 'fr' ? 'Consulter les instructions complètes' : 'Soma maagizo yote'}</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              })()}

              {/* Special INTERACTIVE Card: Décharge émise & Documents officiels */}
              {(notificationCategoryFilter === 'all' || notificationCategoryFilter === 'collecte') && (
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, y: 10 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.35 } }
                  }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between px-1">
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      {lang === 'fr' ? "Documents Administratifs" : "Nyaraka za Serikali"}
                    </h3>
                    <span className="text-[11px] font-bold text-slate-400 font-mono">
                      Ref: DC-2026-904
                    </span>
                  </div>

                  <motion.div 
                    whileHover={{ scale: 1.008 }}
                    className={`bg-white border transition-all duration-200 rounded-[22px] p-4.5 shadow-3xs flex flex-col space-y-3.5 text-left ${
                      isDischargeConfirmed ? 'border-red-200 bg-red-50/10' : 'border-amber-400/80 ring-1 ring-amber-300/40 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div className={`p-2.5 rounded-xl shrink-0 ${isDischargeConfirmed ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                          <FileText className="w-5 h-5 stroke-[2]" />
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-slate-900 leading-tight uppercase tracking-wider">
                            {lang === 'fr' ? "Décharge de Collecte & Salubrité" : "Stakabadhi ya Taka na Usafi"}
                          </h4>
                          <span className="text-[10px] text-slate-500 font-medium block">
                            {lang === 'fr' ? "Émise par Brigade d'assainissement EcoTri" : "Imetolewa na timu ya usafi EcoTri"}
                          </span>
                        </div>
                      </div>
                      <span className={`text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-wider ${
                        isDischargeConfirmed ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800 animate-pulse'
                      }`}>
                        {isDischargeConfirmed ? (lang === 'fr' ? 'CONFIRMÉ' : 'IMETHIBITISHWA') : (lang === 'fr' ? 'À CONFIRMER' : 'THIBITISHA')}
                      </span>
                    </div>

                    <p className="text-slate-600 text-xs leading-relaxed font-medium">
                      {lang === 'fr' 
                        ? "L'équipe d'intervention EcoCollect a certifié l'évacuation des déchets ménagers et le curage de la servitude à votre adresse de rattachement ce matin."
                        : "Timu ya uzoaji wa EcoCollect imethibitisha uzoaji wa taka na usafi wa mtaro nyumbani kwako asubuhi ya leo."}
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
                        className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-black text-xs py-3 rounded-xl transition-all shadow-sm cursor-pointer text-center flex items-center justify-center space-x-2"
                      >
                        <Check className="w-4 h-4" />
                        <span>{lang === 'fr' ? "Confirmer la réception de la décharge" : "Thibitisha mapokezi ya stakabadhi"}</span>
                      </motion.button>
                    ) : (
                      <div className="bg-red-100/40 text-red-800 border border-red-200 p-2.5 rounded-xl flex items-center justify-center space-x-2 text-xs font-black">
                        <Check className="w-4 h-4 text-red-600 stroke-[3]" />
                        <span>
                          {lang === 'fr' 
                            ? "Vous avez validé cette décharge officielle" 
                            : "Umethibitisha stakabadhi hii rasmi"}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}

              {/* Group: ARCHIVES / PRÉCÉDENTES NOTIFICATIONS */}
              {(() => {
                const pastItems = healthNotifications.filter(n => 
                  !n.isToday && (notificationCategoryFilter === 'all' || n.category === notificationCategoryFilter)
                );
                if (pastItems.length === 0) return null;

                return (
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.35 } }
                    }}
                    className="space-y-3"
                  >
                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider pl-1">
                      {lang === 'fr' ? "Précédemment (Cette semaine)" : "Siku Zilizopita"}
                    </h3>

                    <div className="space-y-2.5">
                      {pastItems.map((item) => (
                        <motion.div
                          key={item.id}
                          whileHover={{ scale: 1.008 }}
                          onClick={() => {
                            if (item.type === 'postuler_superviseur' || item.category === 'candidature') {
                              setIsSupervisorApplicationOpen(true);
                            } else {
                              setSelectedNotificationForModal(item);
                            }
                          }}
                          className="bg-white border border-slate-200/90 rounded-[20px] p-4 text-left shadow-3xs cursor-pointer hover:border-slate-300 transition-all flex items-start space-x-3.5"
                        >
                          <div className={`p-2.5 rounded-xl shrink-0 mt-0.5 ${
                            item.category === 'sanitaire' ? 'bg-red-50 text-red-700' :
                            item.category === 'reunion' ? 'bg-red-100 text-red-900' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {item.category === 'sanitaire' ? <Stethoscope className="w-5 h-5 stroke-[2.2]" /> :
                             item.category === 'reunion' ? <Users className="w-5 h-5 stroke-[2.2]" /> :
                             <Building className="w-5 h-5 stroke-[2.2]" />}
                          </div>

                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                                {item.badgeLabel}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400">
                                {item.time}
                              </span>
                            </div>
                            <h4 className="text-sm font-bold text-slate-900 leading-snug">
                              {lang === 'fr' ? item.title : item.titleSw || item.title}
                            </h4>
                            <p className="text-xs text-slate-500 font-medium line-clamp-1">
                              {lang === 'fr' ? item.summary : item.summarySw || item.summary}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              })()}
                </div>
              )}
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
                <div className="w-1.5 h-6 bg-[#ef4444] rounded-full" />
                <h2 className="text-xl font-black text-[#b91c1c] tracking-tight">
                  {editRole === 'relais_communautaire'
                    ? (lang === 'fr' ? 'Profil Relais Communautaire (RECO)' : 'Wasifu wa Mlinzi wa Afya (RECO)')
                    : editRole === 'centre_sante'
                    ? (lang === 'fr' ? 'Profil Centre Sanitaire (CS)' : 'Wasifu wa Kituo cha Afya (CS)')
                    : editRole === 'hopital'
                    ? (lang === 'fr' ? 'Profil Hôpital (HGR)' : 'Wasifu wa Hospitali (HGR)')
                    : editRole === 'menage' 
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
                  <span className="inline-flex items-center space-x-1.5 bg-[#eefcf5] text-[#b91c1c] border border-red-100 px-3 py-1 rounded-full text-xs font-black shadow-4xs">
                    <Check className="w-3.5 h-3.5 text-white bg-[#12b76a] rounded-full p-0.5 shrink-0" />
                    <span>{profile.householdStatus || 'Actif'}</span>
                  </span>
                </div>

                {/* Name & Chef Details */}
                <div className="space-y-1.5 text-left pt-2 z-10">
                  <div className="text-xl font-semibold text-slate-500 tracking-tight leading-none">
                    {editRole === 'relais_communautaire'
                      ? (lang === 'fr' ? 'Relais Communautaire' : 'Mlinzi wa Afya')
                      : editRole === 'centre_sante'
                      ? (lang === 'fr' ? 'Centre Sanitaire' : 'Kituo cha Afya')
                      : editRole === 'hopital'
                      ? (lang === 'fr' ? 'Hôpital de Référence' : 'Hospitali Kuu')
                      : editRole === 'menage' 
                      ? (lang === 'fr' ? 'Famille' : 'Familia') 
                      : editRole === 'commerce' 
                      ? (lang === 'fr' ? 'Commerce' : 'Biashara') 
                      : (lang === 'fr' ? 'Organisation' : 'Shirika')}
                  </div>
                  <h2 className="text-3xl font-black uppercase text-slate-900 tracking-tight leading-none break-words max-w-[85%]">
                    {editRole === 'menage' 
                      ? (profile.familyName || 'MUKANDIRWA') 
                      : editRole === 'relais_communautaire'
                      ? (profile.recoName || editName)
                      : editCompanyName}
                  </h2>
                  <p className="text-sm font-semibold text-[#ef4444] mt-1.5 block leading-tight">
                    <span className="text-slate-400 font-normal">
                      {lang === 'fr' ? 'Responsable : ' : 'Msimamizi : '}
                    </span>
                    {editName}
                  </p>
                </div>

                {/* Three stacked details rows inside containers */}
                <div className="space-y-2.5 pt-4 z-10">
                  {/* Nom de l'organisation ou de l'établissement si applicable */}
                  {editRole !== 'menage' && editRole !== 'relais_communautaire' && (
                    <div className="bg-[#f5f8ff] rounded-2xl p-3 flex items-center space-x-4 text-left border border-[#e2eafc]/40">
                      <div className="p-2 bg-white rounded-xl shadow-4xs text-[#ef4444] shrink-0">
                        <Building className="w-5 h-5 stroke-[2.2]" />
                      </div>
                      <div>
                        <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide leading-none">
                          {editRole === 'centre_sante'
                            ? (lang === 'fr' ? 'Nom du Centre de Santé' : 'Jina la Kituo cha Afya')
                            : editRole === 'hopital'
                            ? (lang === 'fr' ? 'Nom de l\'Hôpital' : 'Jina la Hospitali')
                            : editRole === 'commerce' 
                            ? (lang === 'fr' ? 'Nom du Commerce' : 'Jina la Biashara') 
                            : (lang === 'fr' ? "Nom de l'Organisation" : "Jina la Shirika")}
                        </div>
                        <div className="text-sm font-black text-slate-800 mt-1 leading-none">
                          {editCompanyName}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Zone de Santé if applicable */}
                  {(editRole === 'relais_communautaire' || editRole === 'centre_sante' || editRole === 'hopital') && (
                    <div className="bg-red-50/50 rounded-2xl p-3 flex items-center space-x-4 text-left border border-red-100">
                      <div className="p-2 bg-white rounded-xl shadow-4xs text-[#ef4444] shrink-0">
                        <HeartPulse className="w-5 h-5 stroke-[2.2]" />
                      </div>
                      <div>
                        <div className="text-[10px] font-extrabold text-[#ef4444] uppercase tracking-wide leading-none">
                          {lang === 'fr' ? 'Zone de Santé d\'Attache' : 'Ukanda wa Afya'}
                        </div>
                        <div className="text-sm font-black text-slate-900 mt-1 leading-none">
                          Zone de {profile.healthZone || 'Ibanda'} • {profile.healthArea || 'Aire de santé locale'}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Telephone */}
                  <div className="bg-[#f5f8ff] rounded-2xl p-3 flex items-center space-x-4 text-left border border-[#e2eafc]/40">
                    <div className="p-2 bg-white rounded-xl shadow-4xs text-[#ef4444] shrink-0">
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
                    <div className="p-2 bg-white rounded-xl shadow-4xs text-[#ef4444] shrink-0">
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

                  {/* Composition / Structure */}
                  <div className="bg-[#f5f8ff] rounded-2xl p-3 flex items-center space-x-4 text-left border border-[#e2eafc]/40">
                    <div className="p-2 bg-white rounded-xl shadow-4xs text-[#ef4444] shrink-0">
                      <Users className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wide leading-none">
                        {editRole === 'relais_communautaire' 
                          ? (lang === 'fr' ? 'Couverture Sanitaire' : 'Wigo wa Huduma')
                          : editRole === 'centre_sante' || editRole === 'hopital'
                          ? (lang === 'fr' ? 'Capacité d\'Accueil' : 'Uwezo wa Vitanda')
                          : editRole === 'menage' 
                          ? (lang === 'fr' ? 'Composition' : 'Muundo') 
                          : (lang === 'fr' ? 'Type d\'activité' : 'Aina ya kazi')}
                      </div>
                      <div className="text-sm font-black text-slate-800 mt-1 leading-none">
                        {editRole === 'relais_communautaire'
                          ? `${profile.supervisedHouseholds || 85} ${lang === 'fr' ? 'ménages supervisés (Badge: ' + (profile.recoBadgeNumber || 'RECO-042') + ')' : 'kaya zinazosimamiwa'}`
                          : editRole === 'centre_sante'
                          ? `${profile.bedCapacity || 25} ${lang === 'fr' ? 'lits d\'hospitalisation (IT: ' + (profile.responsibleIT || 'Infirmier Titulaire') + ')' : 'vitanda vya wagonjwa'}`
                          : editRole === 'hopital'
                          ? `${profile.bedCapacity || 120} ${lang === 'fr' ? 'lits (Dir. Médical: ' + (profile.directorName || 'Médecin Directeur') + ')' : 'vitanda'}`
                          : editRole === 'menage' 
                          ? `${profile.memberCount || 6} ${lang === 'fr' ? 'membres au foyer' : 'wanachama nyumbani'}`
                          : editRole === 'commerce' ? (lang === 'fr' ? 'Commerce Local' : 'Biashara ya mtaani') : (lang === 'fr' ? 'Organisation Sociale' : 'Shirika')}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* PROMOTION CAREER BANNER (Superviseur de Zone) */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 }
                }}
                className="bg-gradient-to-r from-slate-950 via-slate-900 to-red-950 text-white rounded-[24px] p-5 shadow-sm text-left flex items-center justify-between gap-3 border border-red-900/40 relative overflow-hidden"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-sm">
                    <Award className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[9px] bg-red-500/30 text-red-300 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        {lang === 'fr' ? 'Éligible au rang de Superviseur' : 'Ustahiki wa Msimamizi'}
                      </span>
                      <span className="text-[10px] text-slate-300 font-semibold">142 missions</span>
                    </div>
                    <h3 className="text-sm font-black text-white mt-1">
                      {lang === 'fr' ? 'Postuler comme Superviseur de Zone' : 'Omba Nafasi ya Msimamizi wa Afya'}
                    </h3>
                    <p className="text-xs text-slate-300 font-medium mt-0.5">
                      {lang === 'fr' ? 'Rejoignez la coordination DPS & BCZS pour piloter les alertes.' : 'Jiunge na uratibu wa afya wa mkoa.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleOpenSupervisorConsole()}
                    className="bg-slate-800 hover:bg-slate-700 active:scale-95 text-red-300 border border-red-500/30 px-3 py-2.5 rounded-xl text-xs font-bold shadow-sm whitespace-nowrap cursor-pointer transition-all flex items-center space-x-1.5"
                    title={lang === 'fr' ? 'Accéder à la console superviseur' : 'Fungua dashibodi ya msimamizi'}
                  >
                    <span>🛡️ Console</span>
                  </button>
                  <button
                    onClick={() => setIsSupervisorApplicationOpen(true)}
                    className="bg-red-600 hover:bg-red-700 active:scale-95 text-white px-4 py-2.5 rounded-xl text-xs font-black shadow-md whitespace-nowrap cursor-pointer transition-all"
                  >
                    {lang === 'fr' ? 'Postuler →' : 'Omba →'}
                  </button>
                </div>
              </motion.div>

              {/* DEMANDE D'AFFECTATION - LIAISON MÉDICALE BANNER */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 }
                }}
                className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white rounded-[24px] p-5 shadow-sm text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-blue-800/40 relative overflow-hidden"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-sm">
                    <Hospital className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[9px] bg-blue-500/30 text-blue-300 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        {lang === 'fr' ? 'Affectation Structure Médicale' : 'Ombi la Kazi Hospitalini'}
                      </span>
                      {medicalLiaisonApplicationData && (
                        <span className="text-[9px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                          {lang === 'fr' ? '✓ Dossier Transmis' : '✓ Limetumwa'}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-black text-white mt-1">
                      {lang === 'fr' ? 'Relais Hospitalier • Liaison Médicale' : 'Relais wa Hospitali • Liaison Médicale'}
                    </h3>
                    <p className="text-xs text-slate-300 font-medium mt-0.5">
                      {lang === 'fr' 
                        ? 'Export & transmission des rapports épidémiologiques vers les hôpitaux (HPGRB, Panzi, Ciriri...).' 
                        : 'Ripoti za epidemiolojia na kupewa kazi hospitalini.'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => setIsHospitalExportViewOpen(true)}
                    className="bg-blue-600 hover:bg-blue-500 active:scale-95 text-white px-3.5 py-2.5 rounded-xl text-xs font-black shadow-md whitespace-nowrap cursor-pointer transition-all flex items-center space-x-1.5"
                  >
                    <span>📄 Export Data</span>
                  </button>
                  <button
                    onClick={() => setIsMedicalLiaisonApplicationOpen(true)}
                    className="bg-slate-800 hover:bg-slate-700 active:scale-95 text-blue-200 border border-blue-600/40 px-3 py-2.5 rounded-xl text-xs font-bold shadow-sm whitespace-nowrap cursor-pointer transition-all"
                  >
                    {lang === 'fr' ? 'Affectation' : 'Omba'}
                  </button>
                </div>
              </motion.div>

              {/* GUIDE PRATIQUE & PROTOCOLES CLINIQUES BANNER */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0 }
                }}
                className="bg-white border-2 border-red-150 hover:border-red-500/40 rounded-[24px] p-5 shadow-xs text-left flex items-center justify-between gap-3 transition-all group cursor-pointer"
                onClick={() => setIsClinicalProtocolsOpen(true)}
              >
                <div className="flex items-center space-x-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-700 flex items-center justify-center shrink-0 border border-red-200 group-hover:bg-red-600 group-hover:text-white transition-colors">
                    <BookOpen className="w-6 h-6 stroke-[2.2]" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-[9px] bg-red-100 text-red-800 px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                        {lang === 'fr' ? 'Directives Sanitaires & Environnement' : 'Miongozo ya Matibabu'}
                      </span>
                      <span className="text-[10px] text-slate-400 font-bold">DPS Sud-Kivu</span>
                    </div>
                    <h3 className="text-sm font-black text-slate-900 mt-1 group-hover:text-red-700 transition-colors">
                      {lang === 'fr' ? 'Guide Pratique & Protocoles Cliniques' : 'Miongozo ya Matibabu & Mazingira'}
                    </h3>
                    <p className="text-xs text-slate-600 font-medium mt-0.5">
                      {lang === 'fr' 
                        ? 'Malaria, Fièvre Typhoïde, Maladies Hydriques, Caniveaux & Surveillance Lac Kivu.' 
                        : 'Tazama miongozo kamili ya matibabu na hatua za haraka.'}
                    </p>
                  </div>
                </div>
                <div className="shrink-0">
                  <div className="bg-red-50 text-red-700 group-hover:bg-red-600 group-hover:text-white p-2.5 rounded-xl transition-all shadow-3xs">
                    <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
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
                <MapPin className="w-5 h-5 text-[#ef4444] shrink-0" />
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
                <div className="absolute top-0 left-0 right-0 h-1 bg-red-500/20" />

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
                  <div className="flex items-center space-x-2 text-[#b91c1c]">
                    <div className="bg-white p-1 rounded-lg text-[#b91c1c] shadow-4xs">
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
                  className="w-full border-2 border-[#ef4444] text-[#ef4444] font-black py-3 rounded-full flex items-center justify-center space-x-2 text-sm hover:bg-[#ef4444]/5 transition-all shadow-3xs cursor-pointer"
                >
                  <Edit className="w-4 h-4 text-[#ef4444]" />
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
                    <History className="w-4 h-4 text-[#ef4444]" />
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
                              <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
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
                              ? 'bg-red-50 text-red-800'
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
                        <div className="p-2 bg-red-50 rounded-xl text-[#ef4444]">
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
                            <label className="text-[10px] font-black text-[#ef4444] uppercase tracking-wide">
                              {lang === 'fr' ? "Nom de l'Entreprise / Etablissement" : "Jina la Kampuni / Biashara"}
                            </label>
                            <input
                              type="text"
                              required
                              value={editCompanyName}
                              onChange={(e) => setEditCompanyName(e.target.value)}
                              className="w-full bg-red-50/20 p-3 rounded-xl border border-[#ef4444]/30 text-xs focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all font-black text-slate-800"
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
                            className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all font-bold text-slate-800"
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
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all font-bold text-slate-700 cursor-pointer"
                            >
                              <option value="superviseur_zone">{lang === 'fr' ? 'Superviseur de Zone (BCZS)' : 'Msimamizi wa Ukanda (BCZS)'}</option>
                              <option value="relais_communautaire">{translations[lang].relaisComm}</option>
                              <option value="centre_sante">{translations[lang].centreSante}</option>
                              <option value="hopital">{translations[lang].hopital}</option>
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
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all font-mono font-bold text-slate-800"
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
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all font-semibold text-slate-800 cursor-pointer"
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
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all font-semibold text-slate-800"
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
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all font-semibold text-slate-800"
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
                              className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all font-bold text-slate-900"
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
                            className="w-full bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all font-semibold text-slate-800"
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
                            className="flex-1 bg-[#ef4444] hover:bg-red-700 text-white font-black text-xs py-3 rounded-xl transition-all shadow-sm cursor-pointer text-center font-sans tracking-wide"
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
                  className="flex items-center space-x-1.5 text-xs font-black text-[#ef4444] bg-red-50 hover:bg-red-100 py-2 px-3 rounded-xl transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{lang === 'fr' ? 'Retour' : 'Rudi'}</span>
                </button>
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-red-50 text-red-600 rounded-lg text-[10px] font-black uppercase tracking-wider">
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
                  <div className="p-2.5 bg-red-50 text-[#ef4444] rounded-2xl">
                    <Store className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-slate-900 tracking-tight font-sans">
                      {lang === 'fr' ? 'Éco-Boutique Bukavu' : 'Soko la Kiekologia'}
                    </h2>
                    <span className="text-[10px] font-black text-[#ef4444] uppercase tracking-wider block">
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
                className="bg-gradient-to-br from-red-950 via-red-900 to-slate-950 text-white p-5 rounded-[28px] relative overflow-hidden shadow-md border border-red-800/20"
              >
                <div className="absolute top-0 right-0 -mt-6 -mr-6 w-24 h-24 bg-red-500/10 rounded-full blur-xl" />
                <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-28 h-28 bg-red-400/5 rounded-full blur-2xl" />
                
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center space-x-1.5">
                    <span className="px-2 py-0.5 bg-red-500/25 border border-red-400/30 rounded-md text-[9px] font-extrabold uppercase tracking-widest text-red-300">
                      Circular Economy 🌱
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  </div>
                  <h3 className="text-sm font-black tracking-tight leading-snug">
                    {lang === 'fr' 
                      ? 'De nos caniveaux à votre foyer !' 
                      : 'Kutoka mitaroni hadi jikoni kwako!'}
                  </h3>
                  <p className="text-[11px] text-red-100/90 leading-relaxed font-semibold">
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
                  <Play className="w-4 h-4 text-[#ef4444] fill-[#ef4444]" />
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
                              <span className="font-bold text-red-400 font-mono">{videoProgress}%</span>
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
                              <div className="w-8 h-8 rounded-full bg-red-600/95 text-white flex items-center justify-center shadow-md relative z-10 group-hover:scale-110 transition-transform">
                                <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                              </div>
                              <span className="absolute bottom-1 right-1 bg-black/60 px-1 py-0.5 rounded text-[8px] font-mono text-slate-300">{prod.videoDuration}</span>
                            </div>
                            <div className="text-left">
                              <span className="text-[10px] font-black text-white block truncate leading-tight group-hover:text-red-300 transition-colors">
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
                    className="w-full bg-slate-50 p-4 pl-11 pr-10 rounded-2xl border border-slate-150 text-xs font-semibold focus:ring-1 focus:ring-[#ef4444] focus:outline-none focus:bg-white transition-all text-slate-800"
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
                        ? 'bg-[#ef4444] text-white shadow-sm ring-2 ring-red-500/20'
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
                        ? 'bg-[#ef4444] text-white shadow-sm ring-2 ring-red-500/20'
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
                        ? 'bg-[#ef4444] text-white shadow-sm ring-2 ring-red-500/20'
                        : 'bg-slate-50 text-slate-500 border border-slate-150 hover:bg-slate-100'
                    }`}
                  >
                    <Building className="w-3.5 h-3.5 text-red-500" />
                    <span>{lang === 'fr' ? 'Construction' : 'Ujenzi'}</span>
                  </button>
                  <button
                    onClick={() => setActiveBoutiqueCategory('recyclage')}
                    className={`px-3.5 py-2.5 rounded-xl text-[10px] font-black tracking-wide shrink-0 transition-all uppercase cursor-pointer flex items-center space-x-1.5 ${
                      activeBoutiqueCategory === 'recyclage'
                        ? 'bg-[#ef4444] text-white shadow-sm ring-2 ring-red-500/20'
                        : 'bg-slate-50 text-slate-500 border border-slate-150 hover:bg-slate-100'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 text-red-700" />
                    <span>{lang === 'fr' ? 'Valorisation' : 'Urejelezaji'}</span>
                  </button>
                </div>
              </div>

              {/* Order Simulator Banner */}
              {Object.keys(boutiqueCart).length > 0 && (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-red-900 text-white rounded-3xl p-4 shadow-md flex items-center justify-between"
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-red-300 block tracking-wider leading-none">
                      {lang === 'fr' ? 'Votre simulateur de commande' : 'Kikokotoo cha Agizo lako'}
                    </span>
                    <span className="text-xs font-black block mt-1">
                      {Object.values(boutiqueCart).reduce((a: number, b: number) => a + b, 0)} {lang === 'fr' ? 'produits sélectionnés' : 'bidhaa zilizochaguliwa'}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOrderModalOpen(true)}
                    className="bg-[#58e08d] text-red-950 font-black text-xs px-4 py-2.5 rounded-xl hover:bg-white transition-all cursor-pointer shadow-sm"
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
                      <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                        <img
                          src={product.image}
                          alt={lang === 'fr' ? product.nameFr : product.nameSw}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

                        {/* Badges on top of image */}
                        <div className="absolute top-3.5 left-3.5 flex items-center space-x-1.5">
                          <span className="bg-red-600 text-white font-black text-[8px] px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                            {lang === 'fr' ? product.category : product.category}
                          </span>
                          <span className="bg-white/95 text-slate-800 font-extrabold text-[8px] px-2 py-1 rounded-lg shadow-sm flex items-center space-x-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                            <span>{lang === 'fr' ? 'Disponible' : 'Iko'}</span>
                          </span>
                        </div>

                        {/* Title & tag over image */}
                        <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                          <h3 className="text-base font-black tracking-tight leading-snug">
                            {lang === 'fr' ? product.nameFr : product.nameSw}
                          </h3>
                          <p className="text-[10px] text-red-300 font-bold tracking-wide mt-0.5 opacity-90">
                            {lang === 'fr' ? product.tagFr : product.tagSw}
                          </p>
                        </div>

                        {/* Price Tag Overlay */}
                        <div className="absolute top-3.5 right-3.5 bg-slate-900/90 backdrop-blur-md border border-slate-700/50 text-white px-2.5 py-1.5 rounded-xl shadow-md text-right">
                          <span className="block text-[8px] font-extrabold text-red-400 uppercase tracking-widest leading-none">Prix</span>
                          <span className="text-xs font-black tracking-tight mt-0.5 block font-mono">
                            {product.price} {product.currency} <span className="text-[9px] font-normal text-slate-300">/{product.unit}</span>
                          </span>
                        </div>
                      </div>

                      {/* Description and Content */}
                      <div className="p-5 space-y-4">
                        <p className="text-slate-600 text-xs leading-relaxed font-semibold bg-transparent">
                          {lang === 'fr' ? product.descriptionFr : product.descriptionSw}
                        </p>

                        {/* WHY USE THIS PRODUCT SECTION */}
                        <div className="bg-red-50/40 border border-red-100/50 rounded-2xl p-4 text-left">
                          <h4 className="text-[11px] text-[#ef4444] font-black uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-red-600" />
                            <span>{lang === 'fr' ? "Pourquoi l'utiliser ?" : "Kwa nini uitumie?"}</span>
                          </h4>
                          <ul className="space-y-1.5">
                            {(lang === 'fr' ? product.whyUseFr : product.whyUseSw).map((bullet, idx) => (
                              <li key={idx} className="text-xs font-bold text-slate-700 flex items-start space-x-2 leading-relaxed">
                                <span className="text-red-500 select-none shrink-0">•</span>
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
                                  <span className="bg-red-50 text-[#ef4444] border border-red-100 text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-md shrink-0">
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
                              <div className="flex items-center space-x-2 bg-red-50 border border-red-100 px-2 py-1 rounded-xl">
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
                                  className="w-5 h-5 bg-white rounded-md border border-slate-200 text-[#ef4444] font-black flex items-center justify-center text-xs cursor-pointer hover:bg-slate-50"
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
                                  className="w-5 h-5 bg-white rounded-md border border-slate-200 text-[#ef4444] font-black flex items-center justify-center text-xs cursor-pointer hover:bg-slate-50"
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
                                className="bg-[#ef4444]/5 hover:bg-[#ef4444]/10 text-[#ef4444] font-black text-[10px] py-1.5 px-3 rounded-lg border border-[#ef4444]/20 transition-all cursor-pointer"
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
                            className="w-full bg-[#ef4444] hover:bg-red-700 text-white font-black text-xs py-3 rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer uppercase font-sans tracking-wider"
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
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#ef4444]" />
                
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 bg-red-50 text-[#ef4444] rounded-xl">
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

          </>
        )}
        </AnimatePresence>

      </main>

      {/* STICKY BOTTOM TABS - Premium Organic Notch Design - Persistent across all pages */}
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
              onClick={() => {
                setIsSupervisorConsoleOpen(false);
                setIsSupervisorApplicationOpen(false);
                setIsMedicalLiaisonApplicationOpen(false);
                setIsClinicalProtocolsOpen(false);
                setIsHospitalExportViewOpen(false);
                setActiveTab('accueil');
              }}
              className={`flex flex-col items-center justify-center space-y-1.5 py-1.5 flex-1 transition-all duration-200 relative cursor-pointer ${
                activeTab === 'accueil' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen
                  ? 'text-[#ef4444]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home className={`w-5.5 h-5.5 transition-transform duration-200 ${activeTab === 'accueil' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'}`} />
              <span className={`text-[10px] tracking-tight font-sans transition-all duration-200 ${activeTab === 'accueil' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'font-black text-[#ef4444]' : 'font-bold text-slate-400/90'}`}>
                {lang === 'fr' ? 'Accueil' : 'Nyumbani'}
              </span>
              {activeTab === 'accueil' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen && (
                <span className="absolute bottom-[-4px] w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
              )}
            </button>

            {/* Tab 2: Mission */}
            <button
              onClick={() => {
                setIsSupervisorConsoleOpen(false);
                setIsSupervisorApplicationOpen(false);
                setIsMedicalLiaisonApplicationOpen(false);
                setIsClinicalProtocolsOpen(false);
                setIsHospitalExportViewOpen(false);
                setActiveTab('mission');
              }}
              className={`flex flex-col items-center justify-center space-y-1.5 py-1.5 flex-1 transition-all duration-200 relative cursor-pointer ${
                activeTab === 'mission' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen
                  ? 'text-[#ef4444]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Target className={`w-5.5 h-5.5 transition-transform duration-200 ${activeTab === 'mission' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'}`} />
              <span className={`text-[10px] tracking-tight font-sans transition-all duration-200 ${activeTab === 'mission' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'font-black text-[#ef4444]' : 'font-bold text-slate-400/90'}`}>
                {lang === 'fr' ? 'Mission' : 'Misheni'}
              </span>
              {activeTab === 'mission' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen && (
                <span className="absolute bottom-[-4px] w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
              )}
            </button>
          </div>

          {/* Center Floating Active Action: Signaler (Dipped exquisitely into the notch) */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-5 flex flex-col items-center">
            <button
              onClick={() => {
                setIsSupervisorConsoleOpen(false);
                setIsSupervisorApplicationOpen(false);
                setIsMedicalLiaisonApplicationOpen(false);
                setIsClinicalProtocolsOpen(false);
                setIsHospitalExportViewOpen(false);
                setActiveTab('signaler');
              }}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 transform border-4 border-white shadow-xl cursor-pointer ${
                activeTab === 'signaler' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen
                  ? 'bg-gradient-to-br from-[#ef4444] to-[#dc2626] text-white scale-110 ring-4 ring-red-500/15'
                  : 'bg-slate-900 text-white hover:scale-105 active:scale-95'
              }`}
            >
              <AlertCircle className={`w-[25px] h-[25px] transition-transform duration-300 ${activeTab === 'signaler' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'stroke-[2.6] rotate-12' : 'stroke-[2]'}`} />
            </button>
            <span className={`text-[10px] font-sans tracking-tight font-black transition-colors duration-250 mt-1 uppercase ${
              activeTab === 'signaler' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'text-[#ef4444]' : 'text-slate-450'
            }`}>
              {lang === 'fr' ? 'Signaler' : 'Ripoti'}
            </span>
          </div>

          {/* Right Wing Tabs: Messages & Profil */}
          <div className="flex-1 flex justify-around items-center h-16 pl-8">
            {/* Tab 4: Notifications */}
            <button
              onClick={() => {
                setIsSupervisorConsoleOpen(false);
                setIsSupervisorApplicationOpen(false);
                setIsMedicalLiaisonApplicationOpen(false);
                setIsClinicalProtocolsOpen(false);
                setIsHospitalExportViewOpen(false);
                setActiveTab('messages');
              }}
              className={`flex flex-col items-center justify-center space-y-1.5 py-1.5 flex-1 transition-all duration-200 relative cursor-pointer ${
                activeTab === 'messages' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen
                  ? 'text-[#ef4444]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <div className="relative">
                <Bell className={`w-5.5 h-5.5 transition-transform duration-200 ${activeTab === 'messages' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'}`} />
                {notificationsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-ping" />
                )}
              </div>
              <span className={`text-[10px] tracking-tight font-sans transition-all duration-200 ${activeTab === 'messages' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'font-black text-[#ef4444]' : 'font-bold text-slate-400/90'}`}>
                {lang === 'fr' ? 'Notifications' : 'Taarifa'}
              </span>
              {activeTab === 'messages' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen && (
                <span className="absolute bottom-[-4px] w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
              )}
            </button>

            {/* Tab 5: Profil */}
            <button
              onClick={() => {
                setIsSupervisorConsoleOpen(false);
                setIsSupervisorApplicationOpen(false);
                setIsMedicalLiaisonApplicationOpen(false);
                setIsClinicalProtocolsOpen(false);
                setIsHospitalExportViewOpen(false);
                setActiveTab('profil');
              }}
              className={`flex flex-col items-center justify-center space-y-1.5 py-1.5 flex-1 transition-all duration-200 relative cursor-pointer ${
                activeTab === 'profil' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen
                  ? 'text-[#ef4444]'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <User className={`w-5.5 h-5.5 transition-transform duration-200 ${activeTab === 'profil' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'stroke-[2.5] scale-110' : 'stroke-[1.8]'}`} />
              <span className={`text-[10px] tracking-tight font-sans transition-all duration-200 ${activeTab === 'profil' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen ? 'font-black text-[#ef4444]' : 'font-bold text-slate-400/90'}`}>
                {lang === 'fr' ? 'Profil' : 'Maelezo'}
              </span>
              {activeTab === 'profil' && !isSupervisorConsoleOpen && !isSupervisorApplicationOpen && !isMedicalLiaisonApplicationOpen && !isClinicalProtocolsOpen && !isHospitalExportViewOpen && (
                <span className="absolute bottom-[-4px] w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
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
                  <Loader2 className="w-8 h-8 animate-spin text-[#ef4444]" />
                  <span className="text-xs font-semibold">{lang === 'fr' ? 'Démarrage...' : 'Kuanzisha...'}</span>
                </div>
              )}

              {cameraError ? (
                <div className="p-6 text-center space-y-4">
                  <p className="text-xs text-neutral-300 leading-relaxed">{cameraError}</p>
                  <label
                    htmlFor="camera-file-fallback"
                    className="inline-flex items-center bg-[#ef4444] hover:bg-[#dc2626] text-white font-extrabold text-xs px-5 py-2.5 rounded-xl cursor-pointer shadow-md transition-colors"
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
                className="flex-1 bg-gradient-to-r from-[#ef4444] to-[#dc2626] hover:from-[#dc2626] hover:to-[#991b1b] active:scale-95 disabled:opacity-40 disabled:pointer-events-none text-white font-extrabold text-xs py-3.5 px-4 rounded-xl shadow-md border border-red-600/20 flex items-center justify-center space-x-2 transition-all cursor-pointer text-center uppercase"
              >
                <Camera className="w-4 h-4 text-red-200" />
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
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    <h2 className="text-sm font-black font-mono uppercase tracking-wider text-red-400">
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
                      ? 'border-red-500 text-red-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  ⚡ REST APIs & Redis
                </button>
                <button
                  onClick={() => setActiveConsoleTab('supabase_db')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'supabase_db'
                      ? 'border-red-500 text-red-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  ⚡ Supabase DB
                </button>
                <button
                  onClick={() => setActiveConsoleTab('onesignal')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'onesignal'
                      ? 'border-red-500 text-red-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  🔔 OneSignal
                </button>
                <button
                  onClick={() => setActiveConsoleTab('dashboard')}
                  className={`px-3 py-2 text-xs font-mono font-bold shrink-0 border-b-2 transition-colors ${
                    activeConsoleTab === 'dashboard'
                      ? 'border-red-500 text-red-400'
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
                      ? 'border-red-500 text-red-400'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  🟢 Google Sheets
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
                        <span className="text-xl font-bold font-mono text-red-400 block mt-1">
                          {redisStats.activeQueuedJobs || 0}
                        </span>
                        <span className="text-[9px] text-slate-500 block mt-0.5">reports_queue</span>
                      </div>
                      <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                        <span className="text-[10px] text-slate-400 font-mono block">Redis Cache Keys</span>
                        <span className="text-xl font-bold font-mono text-red-400 block mt-1">
                          {redisStats.activeCacheKeys || 0}
                        </span>
                        <span className="text-[9px] text-slate-500 block mt-0.5">TTL Enabled: 15s</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-left">
                      <h3 className="font-mono font-semibold text-slate-300 text-xs font-bold">Redis Client Hits Analytics</h3>
                      <div className="grid grid-cols-2 gap-4 pt-1 border-t border-slate-900 font-mono text-[11px]">
                        <div>Cache Hits: <span className="text-red-400 font-black">{redisStats.totalHits || 0}</span></div>
                        <div>Cache Misses: <span className="text-amber-400 font-black">{redisStats.totalMisses || 0}</span></div>
                      </div>
                    </div>

                    {/* REST API Endpoints Status */}
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-left">
                      <h3 className="font-mono font-semibold text-slate-300">Live Express API router</h3>
                      <div className="space-y-1.5 font-mono text-[10px]">
                        <div className="flex items-center justify-between p-1.5 bg-slate-900 rounded-lg">
                          <span className="text-red-400 font-bold">GET /api/reports</span>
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
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-red-500 font-mono"
                      />
                      <span className="text-[10px] text-slate-400 font-mono block mt-2">SUPABASE ANON KEY</span>
                      <input
                        type="password"
                        value={supabaseCreds.key}
                        onChange={(e) => setSupabaseCreds({ ...supabaseCreds, key: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-red-500 font-mono"
                      />
                      <button
                        onClick={() => triggerToast("Paramètres Supabase sauvegardés avec succès !")}
                        className="w-full bg-[#ef4444] text-white py-2 rounded-xl text-xs font-black cursor-pointer shadow-md mt-2 transition-transform active:scale-98"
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
                          className="px-2 py-1 bg-slate-900 hover:bg-slate-800 text-red-400 font-mono font-bold text-[9px] rounded-sm uppercase cursor-pointer"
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
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-red-500 font-mono"
                      />
                      <span className="text-[10px] text-slate-400 font-mono block mt-2">REST API KEY</span>
                      <input
                        type="password"
                        value={oneSignalCreds.restKey}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-hidden focus:ring-1 focus:ring-red-500 font-mono font-black"
                        disabled
                      />
                      <button
                        onClick={async () => {
                          triggerToast("Notification test envoyée aux citoyens de Bukavu !");
                          await fetch('/api/developer/logs');
                        }}
                        className="w-full bg-[#ef4444] text-white py-2 rounded-xl text-xs font-black cursor-pointer shadow-md mt-2"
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
                        className="text-xs font-semibold text-red-400 underline block font-mono bg-slate-900 p-2 rounded-xl truncate"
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
                    <div className="p-3 bg-red-950/20 border border-red-900 rounded-2xl space-y-1">
                      <div className="flex items-center space-x-2 text-red-400 font-bold mb-1">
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
                          <div className="flex items-center space-x-2.5 p-2 bg-red-950/30 border border-red-800/50 rounded-xl">
                            <CheckCircle className="w-4 h-4 text-red-400" />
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
                            className="w-full bg-red-600 hover:bg-red-500 text-white py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md"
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
                              <span className="text-[10px] font-mono text-red-400 block truncate select-all">{spreadsheetId}</span>
                              <a
                                href={`https://docs.google.com/spreadsheets/d/${spreadsheetId}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center space-x-1 text-[10px] text-red-400 hover:underline font-bold mt-1"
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
                              {isSyncingSheets && <Loader2 className="w-3.5 h-3.5 animate-spin text-red-400" />}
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
                          className="w-full bg-red-600 hover:bg-red-500 active:scale-98 text-white py-3 px-4 rounded-xl text-xs font-black flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md disabled:opacity-50"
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
                          <div className="grid grid-cols-2 gap-2 mt-2 pt-1.5 border-t border-slate-900 font-bold text-red-400 text-[10px]">
                            <div>📊 Signalements : {syncStats.reports}</div>
                            <div>👥 Utilisateurs : {syncStats.users}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

              </div>

              {/* LIVE STREAMING SYSTEM LOG TERMINAL */}
              <div className="h-44 bg-slate-950 border-t border-slate-800 flex flex-col p-3 overflow-hidden font-mono text-[10px] text-left">
                <div className="flex items-center justify-between pb-1.5 border-b border-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[9px]">
                  <span>Console & Redis Workers</span>
                  <span className="text-[#ef4444]">Live Tracking Stream</span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-1 mt-2 font-mono scrollbar-none">
                  {devLogs.length === 0 ? (
                    <div className="text-slate-600 text-center py-4">No logs yet. Send a report...</div>
                  ) : (
                    devLogs.map((log) => {
                      let typeCol = 'text-sky-400';
                      if (log.type === 'SUCCESS') typeCol = 'text-red-400 font-bold';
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
                  <ShoppingBag className="w-5 h-5 text-[#ef4444]" />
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
                  <div className="p-4 bg-red-50/50 border border-red-100 rounded-2xl space-y-2">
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

                    <div className="text-[9px] text-slate-400 font-semibold text-center pt-1 border-t border-red-100/40">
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
                    className="flex-1 bg-[#ef4444] hover:bg-red-700 text-white font-black text-xs py-3 rounded-xl transition-all shadow-md cursor-pointer text-center flex items-center justify-center space-x-1.5"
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
                  <ShoppingBag className="w-5 h-5 text-[#ef4444]" />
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
                <div className="p-3 bg-red-50 border border-red-100 rounded-2xl text-left">
                  <span className="text-[9px] text-red-800 font-extrabold uppercase tracking-widest block leading-none">PRODUIT ÉCOLOGIQUE</span>
                  <span className="text-sm font-black text-slate-900 block mt-1">
                    {lang === 'fr' ? selectedProductForOrder.nameFr : selectedProductForOrder.nameSw}
                  </span>
                  <span className="text-xs text-slate-600 block mt-1 leading-relaxed">
                    {lang === 'fr' ? selectedProductForOrder.tagFr : selectedProductForOrder.tagSw}
                  </span>
                  <span className="text-xs font-black text-[#ef4444] font-mono block mt-2">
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
                  className="w-full bg-[#ef4444] hover:bg-red-700 text-white font-black text-xs py-3.5 rounded-xl transition-all shadow-md cursor-pointer text-center flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>{lang === 'fr' ? 'Commander par WhatsApp' : 'Agiza kwa WhatsApp'}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* MODAL: BULLETIN S33 */}
        {isBulletinModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[24px] p-6 text-left shadow-2xl border border-slate-200/90 space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                    <FileText className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 leading-tight">Bulletin S33</h3>
                    <p className="text-xs text-slate-500 font-medium">Synthèse Hebdo Épidémiologique</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsBulletinModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-700">
                <div className="bg-rose-50 border border-rose-200 rounded-xl p-3.5 space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-[#b91c1c] font-black text-xs">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Point d'attention majeur : Semaine 33</span>
                  </div>
                  <p className="leading-relaxed">
                    Augmentation brutale des syndromes fébriles à Bagira (68 cas déclarés contre une moyenne de 39 les 3 semaines précédentes). Positivité TDR Paludisme enregistrée à 80.7%.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-slate-900 text-xs">Résumé des indicateurs clés :</h4>
                  <ul className="space-y-1.5 pl-3 list-disc text-slate-600 font-medium">
                    <li><strong>Cas fébriles totaux :</strong> 146 déclarés sur la zone grand Bukavu (+74%)</li>
                    <li><strong>Paludisme TDR+ :</strong> 82 cas confirmés positifs</li>
                    <li><strong>Maladies Diarrhéiques :</strong> 28 cas recensés (Alerte eau Kadutu)</li>
                    <li><strong>Décharges à risque :</strong> 12 décharges sauvages actives identifiées</li>
                    <li><strong>Surveillance Lac Kivu :</strong> Situation stable, niveau d'alerte bas</li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => setIsBulletinModalOpen(false)}
                className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-slate-800 cursor-pointer"
              >
                Fermer la synthèse
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* MODAL: GUIDE RÉFLEXE */}
        {isGuideReflexeModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[24px] p-6 text-left shadow-2xl border border-slate-200/90 space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-[#b91c1c] flex items-center justify-center">
                    <BookOpen className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-[#b91c1c] leading-tight">Guide Réflexe</h3>
                    <p className="text-xs text-slate-500 font-medium">Signes de danger & Directives RECO</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsGuideReflexeModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs text-slate-700">
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl space-y-1">
                  <span className="font-bold text-red-900 text-xs">🔴 Signes de danger immédiat (Transfert urgent) :</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-red-800">
                    <li>Fièvre élevée continue (&gt; 39°C) avec convulsions</li>
                    <li>Incapacité de boire ou de téter chez l'enfant</li>
                    <li>Vomissements incoercibles ou léthargie sévère</li>
                    <li>Déshydratation sévère suite à diarrhée aqueuse aiguë</li>
                  </ul>
                </div>

                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl space-y-1">
                  <span className="font-bold text-amber-900 text-xs">🟡 Conduite à tenir par le RECO :</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-amber-800">
                    <li>Réaliser le TDR Paludisme et notifier l'aire de santé</li>
                    <li>Administrer les SRO en cas de diarrhée modérée</li>
                    <li>Notifier immédiatement l'alerte sur EcosanitaireApp</li>
                  </ul>
                </div>
              </div>

              <button
                onClick={() => setIsGuideReflexeModalOpen(false)}
                className="w-full py-3 bg-[#991b1b] text-white rounded-xl font-bold text-xs hover:bg-[#7f1d1d] cursor-pointer"
              >
                Compris
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* MODAL: AIRES DE SANTÉ SOUS SURVEILLANCE */}
        {isAiresSanteModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white w-full max-w-md rounded-[24px] p-6 text-left shadow-2xl border border-slate-200/90 space-y-4 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                    <Map className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 leading-tight">Aires de Santé</h3>
                    <p className="text-xs text-slate-500 font-medium">Zone de Santé Bukavu (Surveillance)</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAiresSanteModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2.5">
                {[
                  { name: 'Bagira', cas: '68 cas fébriles actifs', pos: '80.7%', badge: 'Forte concentration', badgeColor: 'bg-rose-100 text-rose-700' },
                  { name: 'Kadutu (Cimpunda)', cas: '42 cas fébriles actifs', pos: '65.2%', badge: 'Surveillance active', badgeColor: 'bg-amber-100 text-amber-700' },
                  { name: 'Ibanda (Muhumba)', cas: '21 cas fébriles actifs', pos: '34.0%', badge: 'Modéré', badgeColor: 'bg-red-50 text-red-700' },
                  { name: 'Panzi', cas: '15 cas fébriles actifs', pos: '28.5%', badge: 'Normal', badgeColor: 'bg-red-50 text-red-600' }
                ].map((item, i) => (
                  <div key={i} className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                      <p className="text-xs text-slate-500 font-medium">{item.cas} • Positivité: {item.pos}</p>
                    </div>
                    <span className={`text-[10.5px] font-bold px-2.5 py-1 rounded-full ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setIsAiresSanteModalOpen(false)}
                className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-xs hover:bg-slate-800 cursor-pointer"
              >
                Fermer
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* MODAL: NOTIFICATION DÉTAILLÉE (RÉUNIONS, INVESTIGATIONS, DIRECTIVES) */}
        {selectedNotificationForModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white w-full max-w-lg rounded-[26px] p-6 text-left shadow-2xl border border-slate-200/90 space-y-4 max-h-[88vh] overflow-y-auto"
            >
              {/* Modal Top Header */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-3.5">
                <div className="flex items-center space-x-3">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                    selectedNotificationForModal.urgency === 'critique' ? 'bg-red-100 text-[#b91c1c]' :
                    selectedNotificationForModal.category === 'reunion' ? 'bg-red-100 text-red-700' :
                    selectedNotificationForModal.category === 'investigation' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {selectedNotificationForModal.category === 'investigation' ? <Search className="w-5 h-5 stroke-[2.4]" /> :
                     selectedNotificationForModal.category === 'reunion' ? <CalendarDays className="w-5 h-5 stroke-[2.4]" /> :
                     selectedNotificationForModal.category === 'sanitaire' ? <Stethoscope className="w-5 h-5 stroke-[2.4]" /> :
                     <Bell className="w-5 h-5 stroke-[2.4]" />}
                  </div>
                  <div>
                    <span className={`text-[9.5px] font-black px-2 py-0.5 rounded uppercase tracking-wider ${
                      selectedNotificationForModal.urgency === 'critique' ? 'bg-red-100 text-[#b91c1c]' :
                      selectedNotificationForModal.category === 'reunion' ? 'bg-red-100 text-red-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {selectedNotificationForModal.badgeLabel}
                    </span>
                    <h3 className="text-base font-black text-slate-900 leading-snug mt-1">
                      {lang === 'fr' ? selectedNotificationForModal.title : selectedNotificationForModal.titleSw || selectedNotificationForModal.title}
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedNotificationForModal(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:text-slate-800 flex items-center justify-center cursor-pointer flex-shrink-0 ml-2"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Sender & Timestamp Info */}
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">{lang === 'fr' ? 'Émetteur officiel' : 'Mtoa taarifa'}</span>
                  <span className="font-bold text-slate-900">{selectedNotificationForModal.senderRole || selectedNotificationForModal.sender}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">{lang === 'fr' ? 'Heure d’envoi' : 'Muda'}</span>
                  <span className="font-semibold text-slate-600">{selectedNotificationForModal.time}</span>
                </div>
              </div>

              {/* Summary Description */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">{lang === 'fr' ? 'Détails de la transmission' : 'Maelezo ya ujumbe'}</h4>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">
                  {lang === 'fr' ? selectedNotificationForModal.summary : selectedNotificationForModal.summarySw || selectedNotificationForModal.summary}
                </p>
              </div>

              {/* Location Badge */}
              {selectedNotificationForModal.location && (
                <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700 bg-red-50/50 p-2.5 rounded-xl border border-red-100">
                  <MapPin className="w-4 h-4 text-[#b91c1c] flex-shrink-0" />
                  <span>{selectedNotificationForModal.location}</span>
                </div>
              )}

              {/* Specific Content: INVESTIGATION REQUEST */}
              {selectedNotificationForModal.category === 'investigation' && (
                <div className="space-y-3 pt-1">
                  {/* Target Stats */}
                  {selectedNotificationForModal.stats && (
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-red-50 border border-red-200/70 p-2.5 rounded-xl text-center">
                        <span className="text-[10px] font-bold text-slate-500 uppercase block">{lang === 'fr' ? 'Cas Déclarés' : 'Wagonjwa'}</span>
                        <span className="text-xs font-black text-[#b91c1c]">{selectedNotificationForModal.stats.cases}</span>
                      </div>
                      <div className="bg-rose-50 border border-rose-200/70 p-2.5 rounded-xl text-center">
                        <span className="text-[10px] font-bold text-slate-500 uppercase block">{lang === 'fr' ? 'Positivité' : 'Kipimo +'}</span>
                        <span className="text-xs font-black text-[#991b1b]">{selectedNotificationForModal.stats.positivity}</span>
                      </div>
                      <div className="bg-amber-50 border border-amber-200/70 p-2.5 rounded-xl text-center">
                        <span className="text-[10px] font-bold text-slate-500 uppercase block">{lang === 'fr' ? 'Ménages Cibles' : 'Kaya'}</span>
                        <span className="text-xs font-black text-amber-900">{selectedNotificationForModal.stats.households}</span>
                      </div>
                    </div>
                  )}

                  {/* Investigation Protocol Guide */}
                  {selectedNotificationForModal.investigationDetails && (
                    <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-3.5 space-y-2">
                      <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-900">
                        <ClipboardList className="w-4 h-4 text-[#b91c1c]" />
                        <span>{lang === 'fr' ? 'Protocole d’investigation recommandé' : 'Muelekezo wa uchunguzi'}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium">
                        {selectedNotificationForModal.investigationDetails.protocol}
                      </p>
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 pt-1 border-t border-slate-200/60">
                        <span>Échéance : <strong className="text-slate-800">{selectedNotificationForModal.investigationDetails.deadline}</strong></span>
                        <span>Contact : <strong className="text-[#b91c1c]">{selectedNotificationForModal.investigationDetails.contactPhone}</strong></span>
                      </div>
                    </div>
                  )}

                  {/* Investigation Action Buttons */}
                  <div className="space-y-2 pt-2">
                    {selectedNotificationForModal.status !== 'accepte' ? (
                      <button
                        onClick={() => {
                          const notif = selectedNotificationForModal;
                          handleAcceptInvestigation(notif.id);
                          setSelectedNotificationForModal(null);
                          // Determine type
                          let invType: 'caniveau' | 'menage' | 'decharge' | 'lac_kivu' = 'caniveau';
                          if (notif.title.toLowerCase().includes('kivu') || notif.title.toLowerCase().includes('lac')) invType = 'lac_kivu';
                          else if (notif.title.toLowerCase().includes('ménage') || notif.title.toLowerCase().includes('fébrile') || notif.title.toLowerCase().includes('foyer')) invType = 'menage';
                          else if (notif.title.toLowerCase().includes('décharge') || notif.title.toLowerCase().includes('salubrité')) invType = 'decharge';
                          
                          setActiveInvestigationModal({
                            id: notif.id,
                            type: invType,
                            title: notif.title,
                            titleSw: notif.titleSw,
                            subtitle: notif.location,
                            code: notif.id.startsWith('#') ? notif.id : `#${notif.id}`,
                            priority: notif.urgency === 'critique' ? 'critique' : notif.urgency === 'urgent' ? 'elevee' : 'moyenne',
                            location: notif.location,
                            commune: 'Kadutu / Bagira / Ibanda',
                            dateReported: '29 août 2026',
                            investigatorName: profile?.nom || 'Nemir (Agent)',
                            investigatorRole: profile?.role || 'Agent Sentinelle'
                          });
                        }}
                        className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 text-xs shadow-sm cursor-pointer"
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                        <span>{lang === 'fr' ? 'Accepter la Mission & Lancer l’Investigation' : 'Kubali na Anza Uchunguzi'}</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          const notif = selectedNotificationForModal;
                          setSelectedNotificationForModal(null);
                          let invType: 'caniveau' | 'menage' | 'decharge' | 'lac_kivu' = 'caniveau';
                          if (notif.title.toLowerCase().includes('kivu') || notif.title.toLowerCase().includes('lac')) invType = 'lac_kivu';
                          else if (notif.title.toLowerCase().includes('ménage') || notif.title.toLowerCase().includes('fébrile') || notif.title.toLowerCase().includes('foyer')) invType = 'menage';
                          else if (notif.title.toLowerCase().includes('décharge') || notif.title.toLowerCase().includes('salubrité')) invType = 'decharge';

                          setActiveInvestigationModal({
                            id: notif.id,
                            type: invType,
                            title: notif.title,
                            titleSw: notif.titleSw,
                            subtitle: notif.location,
                            code: notif.id.startsWith('#') ? notif.id : `#${notif.id}`,
                            priority: notif.urgency === 'critique' ? 'critique' : notif.urgency === 'urgent' ? 'elevee' : 'moyenne',
                            location: notif.location,
                            commune: 'Kadutu / Bagira / Ibanda',
                            dateReported: '29 août 2026',
                            investigatorName: profile?.nom || 'Nemir (Agent)',
                            investigatorRole: profile?.role || 'Agent Sentinelle'
                          });
                        }}
                        className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center space-x-2 text-xs shadow-sm cursor-pointer"
                      >
                        <Search className="w-4 h-4" />
                        <span>{lang === 'fr' ? 'Accéder à la Fiche d’Investigation Active' : 'Fungua Fomu ya Uchunguzi'}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Specific Content: MEETING / RÉUNION */}
              {selectedNotificationForModal.category === 'reunion' && selectedNotificationForModal.meetingDetails && (
                <div className="space-y-3 pt-1">
                  {/* Date & Location schedule banner */}
                  <div className="bg-red-50 border border-red-200/80 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs font-black text-red-950">
                        <CalendarDays className="w-4 h-4 text-red-600" />
                        <span>{selectedNotificationForModal.meetingDetails.date}</span>
                      </div>
                      <span className="text-xs font-black px-2.5 py-0.5 bg-red-200/80 text-red-900 rounded-md">
                        {selectedNotificationForModal.meetingDetails.time}
                      </span>
                    </div>

                    <div className="text-xs text-red-900 font-medium space-y-1">
                      <p>📍 <strong>Lieu :</strong> {selectedNotificationForModal.meetingDetails.room}</p>
                      <p>👤 <strong>Présidence :</strong> {selectedNotificationForModal.meetingDetails.chairperson}</p>
                    </div>

                    {selectedNotificationForModal.meetingDetails.virtualLink && (
                      <div className="pt-2 border-t border-red-200/60 flex items-center justify-between">
                        <span className="text-[11px] font-bold text-red-800">Option Visioconférence disponible</span>
                        <a
                          href={selectedNotificationForModal.meetingDetails.virtualLink}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold rounded-lg flex items-center space-x-1"
                        >
                          <span>Lien Visio</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Agenda points */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide flex items-center space-x-1.5">
                      <ClipboardList className="w-4 h-4 text-red-600" />
                      <span>{lang === 'fr' ? 'Ordre du Jour & Points de Riposte' : 'Ajenda ya Mkutano'}</span>
                    </h4>
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
                      {selectedNotificationForModal.meetingDetails.agenda.map((point: string, idx: number) => (
                        <p key={idx} className="text-xs text-slate-700 font-medium leading-relaxed">
                          {point}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Meeting RSVP Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => {
                        handleRsvpMeeting(selectedNotificationForModal.id, 'confirmed');
                        setSelectedNotificationForModal(null);
                      }}
                      className={`py-3 px-3 rounded-xl font-black text-xs flex items-center justify-center space-x-1.5 transition-all cursor-pointer ${
                        selectedNotificationForModal.rsvpStatus === 'confirmed'
                          ? 'bg-red-700 text-white'
                          : 'bg-[#991b1b] hover:bg-[#7f1d1d] text-white shadow-xs'
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>{selectedNotificationForModal.rsvpStatus === 'confirmed' ? (lang === 'fr' ? 'Confirmé ✔️' : 'Imethibitishwa') : (lang === 'fr' ? 'Confirmer Présence' : 'Ndio Nitashiriki')}</span>
                    </button>

                    <button
                      onClick={() => {
                        handleRsvpMeeting(selectedNotificationForModal.id, 'declined');
                        setSelectedNotificationForModal(null);
                      }}
                      className="py-3 px-3 rounded-xl font-bold text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all cursor-pointer text-center"
                    >
                      {lang === 'fr' ? 'Indisponible' : 'Sitoweza Kushiriki'}
                    </button>
                  </div>
                </div>
              )}

              {/* Specific Content: CANDIDATURE SUPERVISEUR */}
              {(selectedNotificationForModal.category === 'candidature' || selectedNotificationForModal.type === 'postuler_superviseur') && (
                <div className="space-y-3 pt-1">
                  <div className="bg-red-50 border border-red-200/80 rounded-xl p-3.5 space-y-2 text-xs">
                    <p className="text-red-950 font-bold">
                      {lang === 'fr' 
                        ? 'Vous remplissez les conditions requises (142 missions et 3.5 années d\'ancienneté).' 
                        : 'Unakidhi vigezo vyote vinavyohitajika (kazi 142 na miaka 3.5 ya utumishi).'}
                    </p>
                    <p className="text-red-800 font-medium">
                      {lang === 'fr'
                        ? 'La coordination provinciale DPS Sud-Kivu recrute des Superviseurs de Zone épidémiologique.'
                        : 'DPS Sud-Kivu inatafuta Wasimamizi wa Maeneo ya Afya.'}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedNotificationForModal(null);
                      setIsSupervisorApplicationOpen(true);
                    }}
                    className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold py-3.5 px-4 rounded-xl flex items-center justify-center space-x-2 text-xs shadow-md cursor-pointer transition-all active:scale-98"
                  >
                    <Send className="w-4 h-4" />
                    <span>{lang === 'fr' ? 'Remplir le Dossier de Candidature →' : 'Jaza Fomu ya Maombi →'}</span>
                  </button>
                </div>
              )}

              {/* Close Button */}
              <button
                onClick={() => setSelectedNotificationForModal(null)}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold text-xs cursor-pointer transition-all mt-2"
              >
                {lang === 'fr' ? 'Fermer' : 'Funga'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Investigation Form Modal for Caniveau, Lac Kivu, Ménage, Décharge */}
      <InvestigationFormModal
        isOpen={!!activeInvestigationModal}
        onClose={() => setActiveInvestigationModal(null)}
        investigation={activeInvestigationModal}
        lang={lang}
        onComplete={(result) => {
          console.log('Investigation completed:', result);
          // Mark investigation as done or show confirmation feedback
          setActiveInvestigationModal(null);
        }}
      />

    </div>
  );
}
