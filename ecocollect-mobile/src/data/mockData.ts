import {
  PlanningItem,
  MenageItem,
  EntrepriseProfil,
  AffectationItem,
  MissionItem,
  PlainteItem,
  PeseeItem,
  UserProfile,
  IncidentTechnique,
  PaiementRecord
} from '../types';

export const USER_PROFILE_MOCK: UserProfile = {
  nom: 'Dupont',
  prenom: 'Jean',
  fonction: 'Directeur des opérations',
  photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  telephone: '+243 998 123 456',
  email: 'j.dupont@abccollect.cd',
  identifiantONEC: 'ONEC-DIR-042',
  role: 'Directeur des opérations',
  entreprise: 'ABC Collect Sarl',
  zoneIntervention: 'Grand Bukavu (Kadutu, Bagira, Ibanda, Nguba)'
};

export const ENTREPRISE_MOCK: EntrepriseProfil = {
  nom: 'ABC Collect Sarl',
  logo: '🌿',
  identifiantONEC: 'AGR-ONEC-SK-2026-088',
  responsable: 'Jean Dupont',
  zonesIntervention: [
    'Commune de Kadutu (Nyamugo, Kasali, Cimpunda)',
    'Commune de Bagira (Lumumba, Quartier A & B, Kasha)',
    'Commune d’Ibanda (Ndosho, Maniema, Panzi)',
    'Colline de Nguba & Rive Lac Kivu'
  ],
  services: [
    'Collecte sélective en porte-à-porte des ménages',
    'Évacuation des dépôts sauvages & berges sensibles',
    'Collecte spécialisée pour hôtels, supermarchés et cliniques',
    'Acheminement vers centres de tri et plateformes de compostage'
  ],
  contratsMissions: [
    {
      id: 'CTR-01',
      titre: 'Convention Opérationnelle ONEC Sud-Kivu',
      type: 'Marché Public Régulé',
      dateDebut: '01/01/2026',
      dateFin: '31/12/2028',
      statut: 'Actif'
    },
    {
      id: 'CTR-02',
      titre: 'Fédération Hôtelière du Lac Kivu (12 établissements)',
      type: 'Commercial B2B',
      dateDebut: '15/02/2026',
      dateFin: '14/02/2027',
      statut: 'Actif'
    },
    {
      id: 'CTR-03',
      titre: 'Marché Central de Kadutu & Sous-marchés',
      type: 'Collecte Municipale',
      dateDebut: '01/06/2025',
      dateFin: '31/05/2027',
      statut: 'Renouvelé'
    }
  ],
  menagesPrisEnCharge: 1284,
  equipesCount: 5,
  personnelCount: 28,
  vehiculesCount: 8,
  performance: {
    tauxRealisation: 94.8,
    ponctualite: 92.4,
    satisfactionPlaintes: 96.0,
    tonnageMoisKg: 48520
  }
};

export const INITIAL_PLANNING: PlanningItem[] = [
  {
    id: 'PLN-01',
    jour: 'Lundi 7 septembre',
    heure: '08h00',
    zone: 'Kadutu — Nyamugo',
    equipe: 'Équipe A',
    nombreMenages: 85,
    vehicule: 'CAM-04',
    superviseur: 'Jean',
    statut: 'En cours',
    typeCollecte: 'Porte-à-porte résidentiel',
    notes: 'Tournée prioritaire. Rue principale bitumée, ruelles à pieds avec brouettes.'
  },
  {
    id: 'PLN-02',
    jour: 'Lundi 7 septembre',
    heure: '08h00',
    zone: 'Bagira — Quartier X',
    equipe: 'Équipe 03',
    nombreMenages: 110,
    vehicule: 'CAM-07',
    superviseur: 'Jean',
    statut: 'En cours',
    typeCollecte: 'Collecte mixte ménages & petits commerces',
    notes: 'Passage régulier bi-hebdomadaire.'
  },
  {
    id: 'PLN-03',
    jour: 'Lundi 7 septembre',
    heure: '10h30',
    zone: 'Ibanda — Avenue Maniema',
    equipe: 'Équipe B',
    nombreMenages: 64,
    vehicule: 'CAM-02',
    superviseur: 'Alain',
    statut: 'Prévue',
    typeCollecte: 'Résidentiel haut standing & immeubles',
    notes: 'Bacs individuels pucés RFID ONEC.'
  },
  {
    id: 'PLN-04',
    jour: 'Lundi 7 septembre',
    heure: '13h00',
    zone: 'Nguba — Colline & Hôpitaux',
    equipe: 'Équipe C',
    nombreMenages: 42,
    vehicule: 'CAM-01',
    superviseur: 'Justin',
    statut: 'Prévue',
    typeCollecte: 'Tri sélectif (Cartons, Plastiques)',
    notes: 'Pesée séparée demandée pour la clinique.'
  },
  {
    id: 'PLN-05',
    jour: 'Lundi 7 septembre',
    heure: '06h30',
    zone: 'Marché Central Kadutu',
    equipe: 'Équipe D',
    nombreMenages: 120,
    vehicule: 'Benne #05',
    superviseur: 'Eric',
    statut: 'Terminée',
    typeCollecte: 'Évacuation benne amovible marché',
    notes: 'Collecte achevée à 07h45 sans encombre. Déchargement fait.'
  },
  {
    id: 'PLN-06',
    jour: 'Lundi 7 septembre',
    heure: '07h00',
    zone: 'Kadutu — Ruelle Marché',
    equipe: 'Équipe A',
    nombreMenages: 50,
    vehicule: 'CAM-04',
    superviseur: 'Jean',
    statut: 'En retard',
    typeCollecte: 'Ménages ruelle escarpée',
    notes: 'Camionnette de livraison bloquait le passage à 07h15. En cours de rattrapage.'
  },
  {
    id: 'PLN-07',
    jour: 'Mardi 8 septembre',
    heure: '08h00',
    zone: 'Bagira — Kasha',
    equipe: 'Équipe 03',
    nombreMenages: 95,
    vehicule: 'CAM-07',
    superviseur: 'Jean',
    statut: 'Prévue',
    typeCollecte: 'Porte-à-porte résidentiel'
  },
  {
    id: 'PLN-08',
    jour: 'Mardi 8 septembre',
    heure: '14h00',
    zone: 'Ibanda — Ndosho',
    equipe: 'Équipe B',
    nombreMenages: 78,
    vehicule: 'CAM-02',
    superviseur: 'Alain',
    statut: 'Prévue',
    typeCollecte: 'Ménages et résidences'
  }
];

export const INITIAL_MENAGES: MenageItem[] = [
  {
    id: 'MEN-001',
    codeBac: 'BAC-KAD-8841',
    nom: 'Famille Bahati Joseph',
    adresse: 'Avenue de la Paix #12',
    commune: 'Kadutu',
    quartier: 'Nyamugo',
    coordonneesGPS: { lat: -2.4981, lng: 28.8475, label: 'Kadutu Nyamugo' },
    frequenceCollecte: '2x par semaine',
    derniereCollecte: '04/09/2026 07:42',
    prochaineCollecte: '07/09/2026 08:00',
    statut: 'actif',
    bacs: 1,
    telephone: '+243 971 220 114',
    quantiteCollecteeDerniereKg: 18.5,
    totalCollecteKg: 342,
    historiqueCollectes: [
      { date: '04/09/2026', poidsKg: 18.5, statut: 'Effectuée', typeDechet: 'Organique' },
      { date: '01/09/2026', poidsKg: 16.0, statut: 'Effectuée', typeDechet: 'Mixte' },
      { date: '28/08/2026', poidsKg: 19.2, statut: 'Effectuée', typeDechet: 'Organique' }
    ]
  },
  {
    id: 'MEN-002',
    codeBac: 'BAC-KAD-8842',
    nom: 'Résidence Mukwege',
    adresse: 'Rue Kahuzi-Biega #05',
    commune: 'Kadutu',
    quartier: 'Kasali',
    coordonneesGPS: { lat: -2.4990, lng: 28.8492, label: 'Kadutu Kasali' },
    frequenceCollecte: '2x par semaine',
    derniereCollecte: '04/09/2026 07:58',
    prochaineCollecte: '07/09/2026 08:15',
    statut: 'actif',
    bacs: 2,
    telephone: '+243 850 334 112',
    quantiteCollecteeDerniereKg: 24.0,
    totalCollecteKg: 520,
    historiqueCollectes: [
      { date: '04/09/2026', poidsKg: 24.0, statut: 'Effectuée', typeDechet: 'Mixte' },
      { date: '01/09/2026', poidsKg: 22.5, statut: 'Effectuée', typeDechet: 'Organique' }
    ]
  },
  {
    id: 'MEN-003',
    codeBac: 'BAC-KAD-8843',
    nom: 'Boulangerie Le Pain Doré',
    adresse: 'Rond-Point Carrefour #3',
    commune: 'Kadutu',
    quartier: 'Cimpunda',
    coordonneesGPS: { lat: -2.5012, lng: 28.8510, label: 'Kadutu Cimpunda' },
    frequenceCollecte: 'Quotidienne',
    derniereCollecte: '03/09/2026 08:15',
    prochaineCollecte: '04/09/2026 11:00',
    statut: 'actif',
    bacs: 3,
    telephone: '+243 999 445 667',
    quantiteCollecteeDerniereKg: 45.0,
    totalCollecteKg: 1120,
    historiqueCollectes: [
      { date: '03/09/2026', poidsKg: 45.0, statut: 'Effectuée', typeDechet: 'Carton & Organique' },
      { date: '02/09/2026', poidsKg: 41.0, statut: 'Effectuée', typeDechet: 'Organique' }
    ]
  },
  {
    id: 'MEN-004',
    codeBac: 'BAC-KAD-8844',
    nom: 'Immeuble Kivu Star (8 ménages)',
    adresse: 'Avenue Industrielle #18',
    commune: 'Kadutu',
    quartier: 'Nyamugo',
    coordonneesGPS: { lat: -2.5034, lng: 28.8533, label: 'Kadutu Immeuble' },
    frequenceCollecte: '2x par semaine',
    derniereCollecte: '01/09/2026',
    prochaineCollecte: '04/09/2026 09:30',
    statut: 'absent',
    bacs: 4,
    telephone: '+243 812 390 102',
    quantiteCollecteeDerniereKg: 0,
    totalCollecteKg: 680,
    historiqueCollectes: [
      { date: '01/09/2026', poidsKg: 52.0, statut: 'Effectuée', typeDechet: 'Ménager' }
    ]
  },
  {
    id: 'MEN-005',
    codeBac: 'BAC-BAG-4011',
    nom: 'Famille Masirika Célestin',
    adresse: 'Avenue Lumumba #44',
    commune: 'Bagira',
    quartier: 'Quartier A',
    coordonneesGPS: { lat: -2.4812, lng: 28.8320, label: 'Bagira Quartier A' },
    frequenceCollecte: 'Hebdomadaire',
    derniereCollecte: '28/08/2026',
    prochaineCollecte: '04/09/2026 10:00',
    statut: 'actif',
    bacs: 1,
    telephone: '+243 898 771 223',
    quantiteCollecteeDerniereKg: 14.2,
    totalCollecteKg: 280,
    historiqueCollectes: [
      { date: '28/08/2026', poidsKg: 14.2, statut: 'Effectuée', typeDechet: 'Mixte' }
    ]
  },
  {
    id: 'MEN-006',
    codeBac: 'BAC-IBA-1201',
    nom: 'Villa Panorama (M. Karume)',
    adresse: 'Corniche du Lac #44',
    commune: 'Ibanda',
    quartier: 'Ndosho',
    coordonneesGPS: { lat: -2.5120, lng: 28.8650, label: 'Ibanda Ndosho' },
    frequenceCollecte: '2x par semaine',
    derniereCollecte: '04/09/2026 08:30',
    prochaineCollecte: '07/09/2026 09:00',
    statut: 'actif',
    bacs: 2,
    telephone: '+243 999 501 223',
    quantiteCollecteeDerniereKg: 28.5,
    totalCollecteKg: 640,
    historiqueCollectes: [
      { date: '04/09/2026', poidsKg: 28.5, statut: 'Effectuée', typeDechet: 'Plastique & Verre' }
    ]
  },
  {
    id: 'MEN-007',
    codeBac: 'BAC-BAG-4015',
    nom: 'Atelier de Menuiserie Bwindi',
    adresse: 'Route Principale Bagira #12',
    commune: 'Bagira',
    quartier: 'Bwindi',
    coordonneesGPS: { lat: -2.4855, lng: 28.8350, label: 'Bagira Bwindi' },
    frequenceCollecte: 'Hebdomadaire',
    derniereCollecte: '25/08/2026',
    prochaineCollecte: '04/09/2026 14:00',
    statut: 'suspendu',
    bacs: 2,
    telephone: '+243 850 119 443',
    quantiteCollecteeDerniereKg: 0,
    totalCollecteKg: 190,
    historiqueCollectes: []
  }
];

export const INITIAL_AFFECTATIONS: AffectationItem[] = [
  {
    id: 'AFF-01',
    missionCode: '#0248',
    zone: 'Bagira — Quartier X',
    equipeNom: 'Équipe 03',
    superviseur: 'Jean (Directeur Opérations)',
    agentsCount: 4,
    agentsNoms: ['Pascal C.', 'Faustin M.', 'Claude N.', 'Samuel K.'],
    vehicule: 'CAM-07',
    horaire: '08h00–12h00',
    statut: 'En cours',
    notificationEnvoyee: true
  },
  {
    id: 'AFF-02',
    missionCode: '#0249',
    zone: 'Kadutu — Nyamugo',
    equipeNom: 'Équipe A',
    superviseur: 'Jean',
    agentsCount: 3,
    agentsNoms: ['Alain M. (Chauffeur)', 'Dieudonné B.', 'Moustapha K.'],
    vehicule: 'CAM-04',
    horaire: '07h30–11h30',
    statut: 'En cours',
    notificationEnvoyee: true
  },
  {
    id: 'AFF-03',
    missionCode: '#0250',
    zone: 'Ibanda — Boulevard Patrice Lumumba',
    equipeNom: 'Équipe B',
    superviseur: 'Alain Murhula',
    agentsCount: 3,
    agentsNoms: ['Eric K.', 'Faustin M.', 'Claude N.'],
    vehicule: 'CAM-02',
    horaire: '13h00–17h00',
    statut: 'Prête',
    notificationEnvoyee: true
  },
  {
    id: 'AFF-04',
    missionCode: '#0251',
    zone: 'Nguba — Circuit Médical & Hôtels',
    equipeNom: 'Équipe C',
    superviseur: 'Justin Baraka',
    agentsCount: 2,
    agentsNoms: ['Patrick N.', 'Solange M.'],
    vehicule: 'Fourgon #01 (Tri)',
    horaire: '10h00–14h00',
    statut: 'Prête',
    notificationEnvoyee: true
  },
  {
    id: 'AFF-05',
    missionCode: '#0252',
    zone: 'Berges Ruzizi & Marché',
    equipeNom: 'Équipe D',
    superviseur: 'Aimé Byamungu',
    agentsCount: 3,
    agentsNoms: ['Gilbert L.', 'Moïse T.', 'Cedric O.'],
    vehicule: 'Benne #05',
    horaire: '06h30–12h30',
    statut: 'En cours',
    notificationEnvoyee: true
  }
];

export const INITIAL_MISSIONS: MissionItem[] = [
  {
    id: 'MIS-0248',
    code: '#0248',
    lieu: 'Bagira — Quartier X',
    zone: 'Bagira',
    client: 'Zone Résidentielle Bagira X (110 ménages)',
    typeCollecte: 'Ménager',
    nombreMenages: 110,
    priorite: 'Haute',
    dateHeure: '04/09/2026 • 08h00–12h00',
    equipe: 'Équipe 03',
    vehicule: 'CAM-07',
    quantitePrevueKg: 850,
    quantiteReellementCollecteeKg: 640,
    statut: 'En cours',
    preuves: ['photo_bac_bagira1.jpg', 'geoloc_confirm.png'],
    observations: 'Collecte à 70% d’achèvement. Accès fluide ce matin.'
  },
  {
    id: 'MIS-0249',
    code: '#0249',
    lieu: 'Kadutu — Nyamugo & Marché',
    zone: 'Kadutu',
    client: 'Secteur Nyamugo Centre (85 ménages)',
    typeCollecte: 'Organique',
    nombreMenages: 85,
    priorite: 'Haute',
    dateHeure: '04/09/2026 • 08h00–11h30',
    equipe: 'Équipe A',
    vehicule: 'CAM-04',
    quantitePrevueKg: 720,
    quantiteReellementCollecteeKg: 490,
    statut: 'En cours',
    preuves: ['pesee_01.jpg'],
    observations: 'Ruelle principale dégagée, forte proportion de bio-déchets maraîchers.'
  },
  {
    id: 'MIS-0250',
    code: '#0250',
    lieu: 'Ibanda — Avenue Maniema & Boulevard',
    zone: 'Ibanda',
    client: 'Hôtel Résidence Lac Kivu & 64 ménages',
    typeCollecte: 'Plastique',
    nombreMenages: 64,
    priorite: 'Normale',
    dateHeure: '04/09/2026 • 13h00–17h00',
    equipe: 'Équipe B',
    vehicule: 'CAM-02',
    quantitePrevueKg: 480,
    statut: 'Affectée',
    preuves: [],
    observations: 'Collecte de bouteilles PET compactées et bacs bleus ménagers.'
  },
  {
    id: 'MIS-0251',
    code: '#0251',
    lieu: 'Nguba — Colline Médicale',
    zone: 'Nguba',
    client: 'Clinique Universitaire de Bukavu',
    typeCollecte: 'Déchets Dangereux',
    nombreMenages: 42,
    priorite: 'Urgente',
    dateHeure: '04/09/2026 • 10h00–14h00',
    equipe: 'Équipe C',
    vehicule: 'Fourgon #01 (Tri)',
    quantitePrevueKg: 310,
    statut: 'Affectée',
    preuves: [],
    observations: 'Équipements EPI obligatoires. Protocole ONEC déchets de soins.'
  },
  {
    id: 'MIS-0252',
    code: '#0252',
    lieu: 'Berges Ruzizi 2 — Dépôt frontière',
    zone: 'Ibanda',
    client: 'Intervention Dépôt Sauvage ONEC',
    typeCollecte: 'Dépôt sauvage',
    nombreMenages: 0,
    priorite: 'Urgente',
    dateHeure: '04/09/2026 • 06h30–12h30',
    equipe: 'Équipe D',
    vehicule: 'Benne #05',
    quantitePrevueKg: 1200,
    quantiteReellementCollecteeKg: 1180,
    statut: 'En cours',
    preuves: ['avant_apres_berges.jpg'],
    observations: 'Évacuation prioritaire pour éviter débordement dans la rivière.'
  },
  {
    id: 'MIS-0253',
    code: '#0253',
    lieu: 'Marché Central de Kadutu',
    zone: 'Kadutu',
    client: 'Direction des Marchés Urbains',
    typeCollecte: 'Organique',
    nombreMenages: 120,
    priorite: 'Normale',
    dateHeure: '04/09/2026 • 05h30–07h45',
    equipe: 'Équipe D',
    vehicule: 'Benne #05',
    quantitePrevueKg: 1600,
    quantiteReellementCollecteeKg: 1640,
    statut: 'Terminée',
    preuves: ['ticket_decharge_053.jpg', 'signature_chef_marche.png'],
    observations: 'Mission achevée avec succès. Dépôt évacué avant l’ouverture du marché.'
  },
  {
    id: 'MIS-0254',
    code: '#0254',
    lieu: 'Complexe Scolaire La Lumière',
    zone: 'Kadutu',
    client: 'Complexe Scolaire La Lumière',
    typeCollecte: 'Carton & Papier',
    nombreMenages: 1,
    priorite: 'Normale',
    dateHeure: '04/09/2026 • 06h45–07h30',
    equipe: 'Équipe A',
    vehicule: 'CAM-04',
    quantitePrevueKg: 180,
    quantiteReellementCollecteeKg: 175,
    statut: 'Vérifiée',
    preuves: ['bordereau_bsd_valide.pdf'],
    observations: 'Bordereau de suivi vérifié et contresigné par le Directeur de l’établissement.'
  },
  {
    id: 'MIS-0255',
    code: '#0255',
    lieu: 'Brasserie Brasimba (Zone Industrielle)',
    zone: 'Bagira',
    client: 'Brasserie Brasimba Dépôt',
    typeCollecte: 'Verre',
    nombreMenages: 1,
    priorite: 'Normale',
    dateHeure: 'Aujourd’hui 15h30',
    equipe: 'Non affectée',
    vehicule: 'À désigner',
    quantitePrevueKg: 950,
    statut: 'Nouvelle',
    preuves: [],
    observations: 'Nouvelle mission reçue de la plateforme ONEC. En attente d’affectation équipe.'
  },
  {
    id: 'MIS-0256',
    code: '#0256',
    lieu: 'Quartier Cimpunda — Éco-point',
    zone: 'Kadutu',
    client: 'Éco-point Populaire ONEC Cimpunda',
    typeCollecte: 'Plastique',
    nombreMenages: 75,
    priorite: 'Haute',
    dateHeure: 'Aujourd’hui 16h00',
    equipe: 'Non affectée',
    vehicule: 'À désigner',
    quantitePrevueKg: 400,
    statut: 'Nouvelle',
    preuves: [],
    observations: 'Bacs plastiques pleins signalés par le chef de cellule. Mission envoyée par ONEC.'
  },
  {
    id: 'MIS-0257',
    code: '#0257',
    lieu: 'Supermarché Kivu Express Lumumba',
    zone: 'Ibanda',
    client: 'Kivu Express Sarl',
    typeCollecte: 'Carton & Papier',
    nombreMenages: 1,
    priorite: 'Normale',
    dateHeure: 'Aujourd’hui 11h00',
    equipe: 'Équipe B',
    vehicule: 'CAM-02',
    quantitePrevueKg: 350,
    statut: 'Acceptée',
    preuves: [],
    observations: 'Mission acceptée par ABC Collect. Prise en charge programmée pour le début d’après-midi.'
  }
];

export const INITIAL_PLAINTES: PlainteItem[] = [
  {
    id: 'PLT-001',
    numero: 'PL-2026-081',
    type: 'ménage non collecté',
    titre: 'Bac 240L oublié au portail',
    zone: 'Kadutu',
    adresse: 'Rue de la Paix #12, en face école',
    description: 'Le bac vert n’a pas été vidé lors du premier passage du camion à 07h30. Risque d’attirer les chiens errants.',
    dateHeure: 'Aujourd’hui à 07h55',
    signalePar: 'M. Bahati Joseph',
    telephone: '+243 971 220 114',
    statutWorkflow: 'Affectation',
    equipeAssignee: 'Équipe A (CAM-04)',
    solutionObservation: 'Chauffeur prévenu par radio : repassera en fin de tournée Nyamugo.'
  },
  {
    id: 'PLT-002',
    numero: 'PL-2026-082',
    type: 'dépôt sauvage',
    titre: 'Amas d’ordures plastiques au pont Ruzizi 2',
    zone: 'Ibanda',
    adresse: 'Pont Ruzizi 2 près de la frontière',
    description: 'Déchets plastiques et sacs jetés le long de la berge en amont de la rivière.',
    dateHeure: 'Aujourd’hui à 08h12',
    signalePar: 'Chef de quartier Ibanda',
    telephone: '+243 812 009 334',
    statutWorkflow: 'Intervention',
    missionInterventionId: '#0252',
    equipeAssignee: 'Équipe D (Benne #05)',
    solutionObservation: 'Mission d’intervention d’urgence #0252 déployée sur place avec 3 agents.'
  },
  {
    id: 'PLT-003',
    numero: 'PL-2026-083',
    type: 'bac cassé',
    titre: 'Charnière couvercle brisée conteneur 660L',
    zone: 'Nguba',
    adresse: 'Clinique Universitaire de Bukavu',
    description: 'Le conteneur rouge de 660L a sa charnière droite arrachée suite à la compaction.',
    dateHeure: 'Aujourd’hui à 08h30',
    signalePar: 'Dr. Cirimwami (Responsable Hygiène)',
    telephone: '+243 850 443 211',
    statutWorkflow: 'Analyse',
    solutionObservation: 'Remplacement de bac prévu lors du passage de l’Équipe C à 10h00.'
  }
];

export const INITIAL_PESEES: PeseeItem[] = [
  {
    id: 'PES-00482',
    codeCollecte: '#00482',
    date: '04/09/2026',
    heure: '09:15',
    lieu: 'Centre de tri Kadutu Nord',
    pointCollecte: 'Kadutu — Circuit Nyamugo',
    equipe: 'Équipe 03',
    vehicule: 'CAM-07',
    detailsDechets: [
      { type: 'Plastiques', poidsKg: 184 },
      { type: 'Organiques', poidsKg: 420 }
    ],
    poidsTotalKg: 604,
    destination: 'Centre de tri Kadutu',
    operateur: 'M. Baraka Justin (Peseur assermenté ONEC)',
    certificatNumero: 'CERT-ONEC-2026-9941'
  },
  {
    id: 'PES-00481',
    codeCollecte: '#00481',
    date: '04/09/2026',
    heure: '07:50',
    lieu: 'Plateforme Compostage Nord',
    pointCollecte: 'Marché Central Kadutu',
    equipe: 'Équipe D',
    vehicule: 'Benne #05',
    detailsDechets: [
      { type: 'Organiques (Maraîchers)', poidsKg: 1450 },
      { type: 'Cartons & Cagettes', poidsKg: 190 }
    ],
    poidsTotalKg: 1640,
    destination: 'Unité de compostage Kadutu',
    operateur: 'M. Kashosi David',
    certificatNumero: 'CERT-ONEC-2026-9940'
  },
  {
    id: 'PES-00480',
    codeCollecte: '#00480',
    date: '04/09/2026',
    heure: '07:15',
    lieu: 'Centre de valorisation plastique Bagira',
    pointCollecte: 'Bagira — Quartier Industriel',
    equipe: 'Équipe B',
    vehicule: 'CAM-02',
    detailsDechets: [
      { type: 'Plastiques PET', poidsKg: 210 },
      { type: 'Plastiques PEHD', poidsKg: 115 }
    ],
    poidsTotalKg: 325,
    destination: 'Ligne de broyage Bagira',
    operateur: 'M. Kashosi David',
    certificatNumero: 'CERT-ONEC-2026-9939'
  }
];

export const INITIAL_INCIDENTS: IncidentTechnique[] = [
  {
    id: 'INC-01',
    vehiculeId: 'CAM-03',
    gravite: 'Urgente',
    type: 'Vérin compacteur',
    description: 'Bruit anormal et perte de pression hydraulique sur le vérin arrière. Véhicule immobilisé au garage.',
    heure: '07:10',
    statut: 'Dépannage envoyé'
  }
];

export const INITIAL_PAIEMENTS: PaiementRecord[] = [
  {
    id: 'PAY-8901',
    refClient: 'MEN-001',
    nomClient: 'Famille Bahati Joseph',
    montant: 15,
    devise: 'USD',
    mode: 'M-Pesa',
    date: '04/09/2026 07:44',
    recuNumero: 'RC-2026-9912',
    statut: 'Validé'
  }
];

