export type ScreenView = 'splash' | 'pin' | 'validation' | 'dashboard';

export type UserRole = 'collecteur' | 'superviseur';

// Perspective switch: test the app as the waste collection Enterprise (ABC Collecte) OR the Mairie / NOVA
export type PortalPerspective = 'entreprise' | 'mairie';

// The 6 tabs of the Enterprise app specified by the user
export type EnterpriseTab =
  | 'accueil'        // ① 🏠 Résumé des demandes et urgences
  | 'demandes'       // ② 📥 Plaintes/directives reçues de la mairie (Accepter / Refuser avec motif)
  | 'ordre_du_jour'  // ③ 📅 Missions acceptées et interventions planifiées
  | 'interventions'  // ④ 🚛 Missions en cours et terminées (GPS, Photos avant/après, Rapport, Validation Mairie)
  | 'historique_rapports' // 📋 Historique des rapports d'interventions et bordereaux
  | 'signalements'   // ⑤ ⚠️ Difficultés ou problèmes remontés à la mairie
  | 'entreprise';    // ⑥ 🏢 Profil, équipes, véhicules, contact régulation

export type AppModuleTab =
  | EnterpriseTab
  | 'planning'
  | 'menages'
  | 'missions'
  | 'equipes'
  | 'plaintes'
  | 'pesee'
  | 'profil';

// Priority levels
export type PrioriteDemande = 'urgent' | 'prioritaire' | 'normal';

// Type of demand/complaint
export type TypeDemande =
  | 'depot_sauvage'
  | 'plainte_collecte'
  | 'verification_menage'
  | 'directive_speciale'
  | 'collecte_reguliere';

// Overall status of a demand in the operational loop
export type StatutDemande =
  | 'en_attente'       // Reçue de la Mairie, non encore traitée
  | 'acceptee'         // Acceptée par l'entreprise avec date & heure de passage
  | 'refusee'          // Refusée avec motif obligatoire et justification
  | 'en_cours'         // Agent sur le terrain, intervention démarrée
  | 'terminee'         // Rapport envoyé avec photos avant/après, en attente validation Mairie
  | 'validee_mairie'   // Validée par la Mairie/NOVA
  | 'reintervention';  // Mairie demande une nouvelle intervention

// Motifs de refus obligatoires
export type MotifRefus =
  | 'vehicule_indisponible'
  | 'equipe_indisponible'
  | 'zone_inaccessible'
  | 'probleme_technique'
  | 'autre';

// Types de difficultés terrain remontées à la mairie
export type TypeDifficulte =
  | 'menage_absent'
  | 'acces_impossible'
  | 'refus_collecte'
  | 'adresse_incorrecte'
  | 'quantite_inhabituelle'
  | 'probleme_paiement'
  | 'danger'
  | 'panne_materiel'
  | 'dechets_dangereux'
  | 'intemperies'
  | 'autre';

// Décision de la mairie suite à un signalement
export type DecisionMairieDifficulte =
  | 'en_attente'
  | 'reprogrammee'
  | 'cloturee'
  | 'menage_contacte';

// 📥 Demande émise par la Mairie / NOVA reçue par l'Entreprise
export interface DemandeMairie {
  id: string; // e.g. '#2458'
  titre: string; // e.g. 'Dépôt sauvage — Avenue Tanganyika'
  descriptionCitoyen: string; // e.g. 'Les déchets sont présents depuis 4 jours.'
  type: TypeDemande;
  priorite: PrioriteDemande;
  localisation: string; // e.g. 'Avenue Tanganyika, Kadutu'
  coordonneesGPS?: string;
  echeance: string; // e.g. 'Aujourd\'hui', 'Demain', '15 septembre'
  dateReception: string; // e.g. '11/09/2026 • 07h45'
  emetteur: string; // 'Mairie de Bukavu / NOVA'
  photoCitoyen?: string;
  entrepriseAssignee: string; // 'ABC Collecte'
  statut: StatutDemande;

  // Réponse d'acceptation par l'entreprise
  datePrevue?: string; // e.g. '11 septembre'
  heurePrevue?: string; // e.g. '14h00'
  equipeAssignee?: string; // e.g. 'Équipe 02'
  vehiculeAssigne?: string; // e.g. 'Camion #04'
  noteAcceptation?: string;

  // Réponse de refus obligatoire
  motifRefus?: MotifRefus;
  justificationRefus?: string; // e.g. 'Notre camion est actuellement en panne...'
  dateRefus?: string;

  // Exécution terrain & rapport
  dateDebutIntervention?: string;
  dateFinIntervention?: string;
  gpsConfirme?: boolean;
  photoAvant?: string;
  photoApres?: string;
  commentaireRapport?: string; // e.g. 'Déchets entièrement évacués.'
  poidsEstimeKg?: number;
  statutValidation?: 'succes' | 'avec_difficulte' | 'bloquee';
  difficulteRencontree?: string;
  typeDifficulte?: TypeDifficulte;

  // Contrôle Mairie
  decisionMairie?: 'validee' | 'nouvelle_intervention';
  dateValidationMairie?: string;
  commentaireMairie?: string;
}

// ⚠️ Signalement de difficulté terrain remonté à la Mairie
export interface SignalementDifficulte {
  id: string; // e.g. 'SIG-042'
  demandeId?: string; // Référence à la mission si applicable
  missionTitre?: string;
  menageRef?: string; // e.g. 'Ménage #458'
  type: TypeDifficulte;
  typeLabel: string;
  heurePassage: string; // e.g. '10h15'
  date: string; // e.g. '11/09/2026'
  localisation: string;
  gps: string;
  description: string; // e.g. 'Nous sommes passés à 10h15 mais personne n\'était présent.'
  photoPreuve?: string;
  entreprise: string;
  equipe: string;
  agentNom: string;
  statutMairie: DecisionMairieDifficulte;
  decisionCommentaire?: string;
  decisionDate?: string;
}

// 🏢 Profil de l'entreprise pour la mission publique
export interface EntreprisePubliqueInfo {
  nom: string;
  sigle: string;
  numeroAgrement: string;
  directeur: string;
  telephoneAstreinte: string;
  canalRadioNOVA: string;
  zonesConcession: string[];
  equipes: Array<{
    id: string;
    nom: string;
    chefEquipe: string;
    effectif: number;
    vehicule: string;
    statut: 'Disponible' | 'En mission' | 'En maintenance';
  }>;
  vehicules: Array<{
    immat: string;
    type: string;
    capaciteTonne: number;
    statut: 'Opérationnel' | 'En mission' | 'En panne';
  }>;
  statistiques: {
    tauxAcceptation: number;
    delaiMoyenReponseMin: number;
    interventionsMois: number;
    conformitePreuves: number;
  };
}

// 1. Planning Module
export interface PlanningItem {
  id: string;
  jour: string; // e.g., 'Lundi 7 septembre'
  heure: string; // e.g., '08h00'
  zone: string; // e.g., 'Kadutu — Nyamugo'
  equipe: string; // e.g., 'Équipe A' ou 'Équipe 03'
  nombreMenages: number; // e.g., 85
  vehicule: string; // e.g., 'CAM-04'
  superviseur: string; // e.g., 'Jean'
  statut: 'En cours' | 'Prévue' | 'En retard' | 'Terminée';
  typeCollecte: string; // e.g., 'Porte-à-porte résidentiel'
  notes?: string;
}

// 2. Ménages Module
export interface MenageItem {
  id: string;
  nom: string; // Nom / identifiant
  codeBac: string;
  adresse: string;
  commune: string;
  quartier: string;
  coordonneesGPS: {
    lat: number;
    lng: number;
    label?: string;
  } | string;
  frequenceCollecte: '2x par semaine' | 'Hebdomadaire' | 'Quotidienne' | 'Bi-mensuelle';
  derniereCollecte: string;
  prochaineCollecte: string;
  statut: 'actif' | 'suspendu' | 'absent' | 'en_attente' | string;
  historiqueCollectes: Array<{
    date: string;
    poidsKg: number;
    statut: string;
    typeDechet: string;
  }>;
  quantiteCollecteeDerniereKg: number;
  totalCollecteKg: number;
  bacs: number;
  telephone?: string;
  statutCollecte?: 'Collecté' | 'Non Collecté' | 'En attente' | string;
  rue?: string;
  statutPaiement?: string;
  typeAbonnement?: string;
}

// 3. Entreprise Module
export interface EntrepriseProfil {
  nom: string;
  logo: string;
  identifiantONEC: string;
  responsable: string;
  zonesIntervention: string[];
  services: string[];
  contratsMissions: Array<{
    id: string;
    titre: string;
    type: string;
    dateDebut: string;
    dateFin: string;
    statut: 'Actif' | 'Renouvelé' | 'En attente';
  }>;
  menagesPrisEnCharge: number;
  equipesCount: number;
  personnelCount: number;
  vehiculesCount: number;
  performance: {
    tauxRealisation: number;
    ponctualite: number;
    satisfactionPlaintes: number;
    tonnageMoisKg: number;
  };
}

// 4. Affectation des équipes
export interface AffectationItem {
  id: string;
  missionCode: string; // e.g. '#0248'
  zone: string; // e.g. 'Bagira — Quartier X'
  equipeNom: string; // e.g. 'Équipe 03'
  superviseur: string; // e.g. '1 superviseur (Jean)'
  agentsCount: number; // e.g. 4 agents
  agentsNoms: string[];
  vehicule: string; // e.g. 'CAM-07'
  horaire: string; // e.g. '08h00–12h00'
  statut: 'Affectée' | 'En cours' | 'Prête' | 'Terminée';
  notificationEnvoyee: boolean;
}

// 5. Missions ONEC
export interface MissionItem {
  id: string;
  code: string;
  lieu: string;
  zone: string;
  typeCollecte: 'Ménager' | 'Plastique' | 'Organique' | 'Carton & Papier' | 'Verre' | 'Déchets Dangereux' | 'Dépôt sauvage';
  nombreMenages: number;
  priorite: 'Normale' | 'Haute' | 'Urgente';
  dateHeure: string;
  equipe: string;
  vehicule: string;
  quantitePrevueKg: number;
  quantiteReellementCollecteeKg?: number;
  statut: 'Nouvelle' | 'Acceptée' | 'Affectée' | 'En cours' | 'Terminée' | 'Vérifiée';
  preuves: string[];
  observations: string;
  contact?: string;
  client?: string;
  typeDechet?: string;
  volumeEstime?: string;
  poidsReel?: number;
  adresse?: string;
  heurePrevue?: string;
}

// 6. Plaintes & Signalements
export interface PlainteItem {
  id: string;
  numero: string; // e.g. 'PL-2026-042'
  type: 
    | 'ménage non collecté'
    | 'collecte en retard'
    | 'déchets non évacués'
    | 'dépôt sauvage'
    | 'problème avec un agent'
    | 'véhicule en panne'
    | 'accès impossible'
    | 'autre problème opérationnel'
    | string;
  titre: string;
  zone: string;
  adresse: string;
  coordonneesGPS?: string;
  description: string;
  dateHeure: string;
  signalePar: string;
  telephone?: string;
  statutWorkflow: 'Plainte' | 'Analyse' | 'Affectation' | 'Intervention' | 'Preuve' | 'Résolution';
  missionInterventionId?: string;
  equipeAssignee?: string;
  preuvePhotoUrl?: string;
  solutionObservation?: string;
  // Workflow support fields
  statut?: string;
  demandeur?: string;
  lieu?: string;
  urgence?: 'Normale' | 'Haute' | 'Urgente' | string;
  dateSignalement?: string;
  missionAssociee?: string;
  dateResolution?: string;
}

// 7. Pesée & Traçabilité
export interface PeseeItem {
  id: string;
  codeCollecte: string; // e.g. '#00482'
  date: string; // e.g. '04/09/2026'
  heure: string; // e.g. '10:45'
  lieu: string; // e.g. 'Station Pesée Sud Kadutu'
  pointCollecte: string; // e.g. 'Kadutu — Circuit Nord'
  equipe: string; // e.g. 'Équipe 03'
  vehicule: string; // e.g. 'CAM-07'
  detailsDechets: Array<{
    type: string; // 'Plastiques', 'Organiques', etc.
    poidsKg: number;
  }>;
  poidsTotalKg: number; // e.g. 604 kg
  destination: string; // e.g. 'Centre de tri Kadutu'
  operateur: string; // e.g. 'M. Baraka Justin'
  preuvePhoto?: string;
  certificatNumero?: string;
}

// 8. Profil Utilisateur & Entreprise
export interface UserProfile {
  nom: string;
  prenom: string;
  fonction: string;
  photo: string;
  telephone: string;
  identifiantONEC: string;
  role: 'Directeur des opérations' | 'Superviseur de zone' | 'Chauffeur collecteur';
  entreprise: string;
  zoneIntervention: string;
  email: string;
}

// Backwards compatibility legacy types
export type Mission = MissionItem;
export type MenageClient = MenageItem;
export interface PlainteSignalement {
  id: string;
  titre: string;
  type: string;
  zone: string;
  localisation: string;
  description: string;
  statut: string;
  signalePar: string;
  date: string;
}
export interface PeseeRecord {
  id: string;
  date: string;
  heure: string;
  camionId: string;
  depot: string;
  categorie: string;
  poidsBrutKg: number;
  tareKg: number;
  poidsNetKg: number;
  agentNom: string;
  destination: string;
}
export interface IncidentTechnique {
  id: string;
  vehiculeId: string;
  gravite: string;
  type: string;
  description: string;
  heure: string;
  statut: string;
}
export interface PaiementRecord {
  id: string;
  refClient: string;
  nomClient: string;
  montant: number;
  devise: string;
  mode: string;
  date: string;
  recuNumero: string;
  statut: string;
}
export interface EquipeAffectation {
  id: string;
  nom: string;
  vehicule: string;
  chauffeur: string;
  eboueurs: string[];
  zoneAffectee: string;
  depot: string;
  statut: string;
}

