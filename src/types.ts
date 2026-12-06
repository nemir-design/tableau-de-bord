export type NavigationPage =
  | 'overview'
  | 'dispatch'
  | 'decision-support'
  | 'communes'
  | 'entreprises'
  | 'city-registry'
  | 'nyumba-kumi'
  | 'statistiques'
  | 'ai-insights'
  | 'sanitary'
  | 'settings'
  | 'patch-data';

export type PoleId = 'dechets' | 'sante' | 'gouvernance';

export type UserRole =
  | 'super_admin'             // Tout voir (Les 3 pôles + Décision + Paramètres)
  | 'dechets_operator'        // Pôle 1 uniquement (Déchets & Assainissement)
  | 'sante_agent'             // Pôle 2 uniquement (Santé & RECOs)
  | 'gouvernance_analyst'     // Pôle 3 uniquement (Gouvernance & Métrologie)
  | 'entreprise_rep';         // Prestataire Entreprise (Flotte & Registre)

export interface RoleConfig {
  id: UserRole;
  label: string;
  description: string;
  badgeColor: string;
  allowedPoles: PoleId[];
  allowedPages: NavigationPage[];
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  zone: string;
  status: 'Actif' | 'En attente' | 'Suspendu';
  lastActive?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  title: string;
  department: string;
  role: UserRole;
  zone: string;
  avatarColor: string;
  bio?: string;
  status: 'Actif' | 'En attente' | 'Suspendu';
  lastActive?: string;
  matricule?: string;
  notificationsEnabled?: boolean;
}

export type DispatchTicketStatus =
  | 'nouveau'
  | 'en_attente'
  | 'affecte'
  | 'en_cours'
  | 'preuve_soumise'
  | 'valide';

export interface DispatchTicket {
  id: string;
  code: string;
  source: string;
  contact: string;
  commune: 'Ibanda' | 'Kadutu' | 'Bagira';
  quartier: string;
  locationDetails: string;
  incidentType: 'Dépôt sauvage d’ordures' | 'Caniveau/Égout obstrué' | 'Débordement marché' | 'Conteneur plein' | 'Déchets biomédicaux/dangereux';
  description: string;
  estimatedVolume: string;
  urgency: 'Critique' | 'Haute' | 'Moyenne';
  createdAt: string;
  status: DispatchTicketStatus;
  beforePhoto: string;
  afterPhoto?: string;
  // AI Triage & Recommendation
  aiTriage?: {
    recommendedCompany: string;
    confidence: number;
    reasoning: string;
    suggestedDirective: string;
    suggestedDeadlineHours: number;
    requiredFleet: string;
  };
  // Human Decision & Directive
  assignedCompany?: string;
  officialDirective?: string;
  deadline?: string;
  assignedBy?: string;
  assignedAt?: string;
  directiveRefCode?: string;
  // Proof & AI Control
  proofAudit?: {
    auditedAt: string;
    cleanlinessScore: number;
    aiVerdict: 'Conforme' | 'Non Conforme' | 'Audit Requis';
    notes: string;
    residualWasteDetected: boolean;
  };
}

export interface DecisionReport {
  id: string;
  title: string;
  category: 'Stratégique' | 'Urgence' | 'Audit' | 'Écologique' | 'Financier';
  date: string;
  author: string;
  role: string;
  urgencyLevel: 'Critique' | 'Élevé' | 'Moyen';
  communes: string[];
  summary: string;
  findings: string[];
  recommendations: string[];
  projectedCost: string;
  expectedRoi: string;
  impactMetrics: {
    label: string;
    before: string;
    after: string;
    gain: string;
  }[];
}

export interface ActionPlanItem {
  id: string;
  title: string;
  description: string;
  horizon: '24h-72h' | '30-jours' | 'Trimestriel';
  priority: 'Critique' | 'Haute' | 'Moyenne';
  commune: string;
  responsible: string;
  budgetEstime: number; // in USD
  budgetFC?: number;
  status: 'A_Valider' | 'En_Cours' | 'Valide' | 'Termine';
  progress: number;
  impactAttendu: string;
  deadline: string;
}

export interface StrategicRecommendation {
  id: string;
  domain: 'Logistique' | 'Sanitaire' | 'Lac Kivu' | 'Finances' | 'Environnement';
  title: string;
  diagnostic: string;
  recommendation: string;
  priority: 'Immédiate' | 'Forte' | 'Moyenne';
  confidenceScore: number;
  actionableStep: string;
  estimatedBudget: string;
}

export interface Quartier {
  name: string;
  abonnes: number;
  freqReelle: string;
  freqTheorie: string;
  score: 'high' | 'medium' | 'low';
}

export interface ProviderZone {
  name: string;
  status: 'active' | 'standby' | 'maintenance';
  zones: string[];
  collecte: number;
  taux: number;
  trucks: number;
}

export interface Decharge {
  name: string;
  signalements: number;
  date: string;
  lat?: number;
  lng?: number;
  commune?: string;
  photo?: string;
}

export interface CommuneData {
  name: string;
  lat: number;
  lng: number;
  total: number;
  taux: string;
  weekly: number;
  urgent: number;
  quartiers: Quartier[];
  providers: ProviderZone[];
  decharges: Decharge[];
  aiPrediction: string;
  aiAction: string;
}

export interface Household {
  nom: string;
  quartier: string;
  statut: 'active' | 'inactive';
}

export interface Issue {
  title: string;
  quartier: string;
  priority: 'Haute' | 'Moyenne' | 'Basse';
  date: string;
}

export interface EnterpriseData {
  name: string;
  contractId: string;
  status: 'active' | 'standby' | 'maintenance';
  zones: string[];
  quartiers: string[];
  stats: {
    totalMenages: number;
    tauxExecution: number;
    tonnageJour: number;
    tonnageSemaine: number;
    tonnageMois: number;
    tonnageAn: number;
  };
  logistics: {
    vehicles: number;
    equipeTerrain: number;
    pointsNonResolus: number;
  };
  performance: {
    tauxExecution: number;
    menagesVisites: number;
    totalMenages: number;
  };
  aiAction: string;
  aiPerformance: string;
  issues: Issue[];
  menages: Household[];
}

export interface AlertItem {
  id?: string;
  title: string;
  desc?: string;
  description?: string;
  type: 'warning' | 'danger' | 'info' | 'success' | string;
  time?: string;
  commune?: string;
  lieu?: string;
  date?: string;
  status?: string;
  lat?: number | null;
  lng?: number | null;
  photo?: string;
}

export interface DrainItem {
  name: string;
  quartier: string;
  priority: string;
  risk: string;
}

export interface WeatherDay {
  day: string;
  temp: string;
  rain: string;
  precipitation: number;
  risk: 'Élevé' | 'Moyen' | 'Faible' | string;
  note: string;
}

export interface WeatherForecastData {
  city: string;
  condition: string;
  risk: string;
  precipitation: string;
  summary: string;
  action: string;
  drains: DrainItem[];
}

export interface WeatherWeekData {
  city: string;
  summary: string;
  currentRisk: string;
  currentRain: string;
  exposedHouseholds: number;
  atRiskNeighborhoods: string[];
  priorityDrains: number;
  healthRisk: string;
  week: WeatherDay[];
  recommendations: {
    environment: string[];
    health: string[];
    households: string[];
  };
}

export interface Subscriber {
  nom: string;
  type: string;
  adresse: string;
  localisation: string;
  commune: string;
  statut: 'active' | 'inactive';
}

export interface CitizenReport {
  description: string;
  date: string;
}

export interface SanitaryReport {
  center: string;
  cases: number;
  disease: string;
  demographics: string;
  neighborhood: string;
  date: string;
}

export interface EnvironmentInspection {
  canalState: string;
  stagnantWater: string;
  waste: string;
  floodRisk: string;
  photos: string;
}

export interface ProviderFollowup {
  provider: string;
  zone: string;
  collected: string;
  time: string;
  notes: string;
}

export interface Tree {
  id: number;
  name: string;
  species: string;
  plantingDate: string;
  planterName: string;
  organization: string;
  zone: string;
  lat: number;
  lng: number;
  photo: string;
  initialState: 'vivant' | 'malade' | 'mort';
  followups: Array<{
    date: string;
    height: string;
    health: string;
    comments: string;
    reporter: string;
  }>;
}

export interface TreeLossReport {
  id: number;
  treeName: string;
  type: string;
  reporter: string;
  date: string;
}

export interface LogisticsItem {
  company: string;
  commune: string;
  zone: string;
  freq: string;
  score: string;
  level: 'high' | 'medium' | 'low';
}

export interface SystemSettings {
  criticalThreshold: number;
  warningThreshold: number;
  criticalDelay: number;
  tempThreshold: number;
  aiSensitivity: string;
  marketDays: number;
  learningPeriod: number;
  recalcInterval: number;
  criticalResponse: number;
  normalResponse: number;
  escalationDelay: number;
  autoReminders: number;
  mainProvider: string;
  providerZone: string;
  contractType: string;
  contractEnd: string;
  ecoPointRate: number;
  ecoPointValue: number;
  ecoPointMin: number;
  ecoPointLocations: number;
  mmMainNumber: string;
  mmAccountName: string;
  mmFees: number;
  mmMinPayment: number;
  exportFormat: string;
  notifications: {
    dashboard: boolean;
    sms: boolean;
    email: boolean;
    push: boolean;
  };
}

export interface DashboardStore {
  dashboard: {
    tonnageJour: number;
    tonnageSemaine: number;
    tonnageMois: number;
    tonnageAn: number;
    abonnes: number;
    tauxActif: number;
    nouveauxMois: number;
    dechetsCollectes: number;
    ecoPoints: number;
    arbresPlantes: number;
    signalements: number;
    marches: number;
    commercants: number;
    prestataires: number;
    communes: number;
    weatherAlert: WeatherForecastData;
    weatherWeek: WeatherWeekData;
  };
  communes: Record<string, CommuneData>;
  entreprises: Record<string, EnterpriseData>;
  logistics: LogisticsItem[];
  alerts: AlertItem[];
  subscribers: Subscriber[];
  trees: Tree[];
  treeLossReports: TreeLossReport[];
  settings: SystemSettings;
  manual: {
    reports: CitizenReport[];
    sanitarySurveillance: SanitaryReport[];
    environmentInspections: EnvironmentInspection[];
    providerFollowups: ProviderFollowup[];
  };
  sanitaryReports?: Array<{
    id: string;
    date: string;
    commune: string;
    quartier: string;
    maladie: string;
    casConfirmes: number;
    sourceEau: string;
    statut: string;
  }>;
}

// === Registre Urbain de la Ville (Recensement des Ménages & Entreprises) ===

export interface HouseholdCensusRecord {
  id: string;
  code: string; // Ex: REC-MEN-IBD-2026-001
  chefDeMenage: string;
  telephone: string;
  commune: 'Ibanda' | 'Kadutu' | 'Bagira';
  quartier: string;
  avenue: string;
  numeroParcelle: string;
  tailleMenage: number; // Nombre d'habitants
  typeLogement: 'Maison unifamiliale' | 'Immeuble / Appartement' | 'Parcelle collective' | 'Mixte Résidentiel & Commerce';
  statutAbonnement: 'Abonné régulier' | 'Non-abonné' | 'En cours d’adhésion' | 'Exempté / Social';
  prestataire: string;
  frequenceCollecte: '2x / semaine' | '3x / semaine' | 'Hebdomadaire' | 'Quotidienne';
  modeEvacuation: 'Porte-à-porte' | 'Point d’apport volontaire' | 'Poubelle collective';
  triSelectif: boolean;
  typeContenant: 'Poubelle normalisée' | 'Fût métallique' | 'Sacs plastiques / Raphia' | 'Bac de fortune';
  rejetsEstimesKgSemaine: number;
  coordonneesGps?: { lat: number; lng: number };
  statutRecensement: 'Vérifié' | 'En attente' | 'À re-visiter';
  dateRecensement: string;
  agentRecenseur: string;
  notes?: string;
}

export interface BusinessCensusRecord {
  id: string;
  code: string; // Ex: REC-ENT-KDT-2026-015
  raisonSociale: string;
  secteurActivite:
    | 'Commerce & Grande distribution'
    | 'Hôtellerie & Restauration'
    | 'Santé, Clinique & Pharmacie'
    | 'Industrie, Dépôt & Atelier'
    | 'Éducation, École & Université'
    | 'Banque, Agence & Services'
    | 'Marché / Étalage permanent';
  rccmOuIdNat: string;
  responsable: string;
  telephone: string;
  email?: string;
  commune: 'Ibanda' | 'Kadutu' | 'Bagira';
  quartier: string;
  avenue: string;
  numero: string;
  nombreEmployes: number;
  volumeDechetsM3Mois: number;
  typesDechets: string[];
  typeContrat:
    | 'Concessionnaire officiel NOVA'
    | 'Opérateur privé agréé'
    | 'Autogestion / Incinérateur propre'
    | 'Sans contrat officiel (Infraction)';
  prestataire: string;
  statutConformite:
    | 'Conforme (Taxe & Contrat à jour)'
    | 'Sous réserve (En régularisation)'
    | 'Non conforme (Avertissement émis)'
    | 'Infraction majeure';
  taxeAssainissementPayee: boolean;
  coordonneesGps?: { lat: number; lng: number };
  dateRecensement: string;
  agentRecenseur: string;
  notes?: string;
}

export interface CityRegistryData {
  households: HouseholdCensusRecord[];
  businesses: BusinessCensusRecord[];
}

export interface UnifiedRegistryEntry {
  id: string;
  matriculeId: string;
  nomEntite: string;
  contactOrRc: string;
  subDetail?: string;
  typeCategory: 'menage' | 'commerce' | 'structure_critique';
  typeUsagers: string;
  commune: 'Ibanda' | 'Kadutu' | 'Bagira';
  quartier: string;
  avenue: string;
  numeroParcelle: string;
  prestataire: string;
  prestataireEquipe: string;
  frequence: string;
  dernierPassage: string;
  statutRedevance: 'actif_mpesa' | 'actif_airtel' | 'actif_orange' | 'contrat_municipal' | 'taxe_journaliere' | 'en_retard';
  statutRedevanceLabel: string;
  soldeRedevance: string;
  conformiteTri: 'conforme' | 'exemplaire' | 'attention_surcharge' | 'relance_sms' | 'conforme_special';
  conformiteTriLabel: string;
  dateRecensement?: string;
  agentRecenseur?: string;
  gps?: { lat: number; lng: number };
  notes?: string;
}

// === Nyumba Kumi (Chefs de 10 Ménages), Réseaux Professionnels & Pesées ===

export interface NyumbaKumiHouseholdSlot {
  parcelle: string;
  chefMenage: string;
  membres: number;
  capaciteKgSemaine: number;
  triActif: boolean;
}

export interface NyumbaKumiUnit {
  id: string;
  code: string; // ex: NK-IBD-NDR-01
  chefNom: string;
  telephone: string;
  email?: string;
  commune: 'Ibanda' | 'Kadutu' | 'Bagira';
  quartier: string;
  avenue: string;
  nombreMenages: number; // standard 10 ménages
  menagesList: NyumbaKumiHouseholdSlot[];
  reseauProfessionnelId: string;
  reseauProfessionnelNom: string;
  entrepriseAssignee: string;
  capacitePeseeMenagesKgSemaine: number; // Capacité de pesée cumulée des 10 ménages
  peseeMenagesDeclareeKgSemaine: number; // Pesée déclarée par le Nyumba Kumi
  peseeEntrepriseKgSemaine: number; // Pesée effective collectée par l'entreprise
  tauxEnlevementPct: number;
  statut: 'Actif' | 'Vigilance' | 'En vérification';
  dateInvestiture: string;
  notes?: string;
}

export interface ProfessionalNetwork {
  id: string;
  code: string;
  nom: string;
  categorie:
    | 'Réseau Chefs Nyumba Kumi'
    | 'Collectif Salubrité & Tri'
    | 'Partenariat Concessionnaires'
    | 'Comité Hygiène & RECO';
  commune: 'Ibanda' | 'Kadutu' | 'Bagira' | 'Ville de Bukavu';
  coordinateur: string;
  telephone: string;
  entreprisesPartenaires: string[];
  membresAffilies: number;
  statut: 'Actif' | 'En structuration';
  description: string;
}

export interface NyumbaKumiRequest {
  id: string;
  code: string;
  nyumbaKumiId: string;
  nyumbaKumiNom: string;
  commune: 'Ibanda' | 'Kadutu' | 'Bagira';
  quartier: string;
  avenue: string;
  categorie:
    | 'Dotation bacs / sacs'
    | 'Passage benne urgent'
    | 'Matériel Salongo (EPI/outils)'
    | 'Arbitrage retard entreprise'
    | 'Sensibilisation tri';
  titre: string;
  description: string;
  priorite: 'Critique' | 'Haute' | 'Normale';
  statut: 'En attente' | 'Approuvée' | 'En cours' | 'Traitée';
  dateCreation: string;
}

export interface NyumbaKumiIntervention {
  id: string;
  code: string;
  nyumbaKumiId: string;
  nyumbaKumiNom: string;
  commune: 'Ibanda' | 'Kadutu' | 'Bagira';
  quartier: string;
  avenue: string;
  type:
    | 'Salongo communautaire'
    | 'Pré-collecte & Pesée 10 ménages'
    | 'Sensibilisation porte-à-porte'
    | 'Curage caniveau local'
    | 'Accompagnement benne';
  titre: string;
  participants: number;
  volumeEvacueKg: number;
  date: string;
  statut: 'Planifiée' | 'En cours' | 'Clôturée';
  observations?: string;
}

export interface WeighingComparisonRecord {
  id: string;
  nyumbaKumiId: string;
  nyumbaKumiNom: string;
  commune: 'Ibanda' | 'Kadutu' | 'Bagira';
  quartier: string;
  avenue: string;
  periode: string;
  capaciteMenagesKg: number;
  peseeMenagesKg: number;
  entrepriseNom: string;
  peseeEntrepriseKg: number;
  bordereauRef: string;
  date: string;
  statut: 'Conforme' | 'Déficit collecte' | 'Surplus constaté';
}


