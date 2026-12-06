import { DashboardStore, Tree } from '../types';

export const generateInitialTrees = (count: number = 60): Tree[] => {
  const speciesList = ['Eucalyptus', 'Acacia', 'Pin', 'Chêne', 'Grevillea'];
  const zones = ['Ibanda', 'Kadutu', 'Bagira', 'Kasongo', 'Mwanga'];
  const planters = ['Jean Dupont', 'Marie Claire', 'Paul Martin', 'Nadia K.', 'Samuel Bahati'];
  const orgs = ['Green Congo', 'EcoPro', 'Sani-Ville', 'EcoClean SA', 'Ville Propre'];

  return Array.from({ length: count }, (_, idx) => {
    const id = idx + 1;
    const species = speciesList[id % speciesList.length];
    const zone = zones[id % zones.length];
    const state: 'vivant' | 'malade' | 'mort' =
      id % 14 === 0 ? 'mort' : id % 6 === 0 ? 'malade' : 'vivant';
    const planter = planters[id % planters.length];
    const org = orgs[id % orgs.length];
    const lat = -2.52 + (Math.sin(id * 1.5) * 0.035);
    const lng = 28.85 + (Math.cos(id * 1.2) * 0.035);

    return {
      id,
      name: `${species} ${String(id).padStart(3, '0')}`,
      species,
      plantingDate: `2024-${String((id % 12) + 1).padStart(2, '0')}-${String((id % 27) + 1).padStart(2, '0')}`,
      planterName: planter,
      organization: org,
      zone,
      lat: Number(lat.toFixed(6)),
      lng: Number(lng.toFixed(6)),
      photo: `https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=200`,
      initialState: state,
      followups: [
        {
          date: '2026-06-10',
          height: '1.6m',
          health: state === 'vivant' ? 'Bon' : state === 'malade' ? 'Malade' : 'Mort',
          comments: state === 'vivant' ? 'En bonne santé' : state === 'malade' ? 'À surveiller' : 'Perte signalée',
          reporter: planter,
        },
      ],
    };
  });
};

export const defaultStore: DashboardStore = {
  dashboard: {
    tonnageJour: 37.4,
    tonnageSemaine: 261.8,
    tonnageMois: 1122.0,
    tonnageAn: 13464,
    abonnes: 56450,
    tauxActif: 82,
    nouveauxMois: 2450,
    dechetsCollectes: 1240,
    ecoPoints: 14850,
    arbresPlantes: 156,
    signalements: 32,
    marches: 5,
    commercants: 1847,
    prestataires: 12,
    communes: 3,
    weatherAlert: {
      city: 'Bukavu',
      condition: 'Pluies fortes',
      risk: 'Élevé',
      precipitation: '45 mm',
      summary: 'Des précipitations intenses sont prévues sur les hauteurs de la ville. L’IA recommande une intervention préventive avant l’inondation.',
      action: 'L’IA a généré automatiquement une liste de 10 égouts à déboucher d’urgence.',
      drains: [
        { name: 'Égout Avenue de la Paix', quartier: 'Ibanda', priority: 'Urgence maximale', risk: 'Blocage probable' },
        { name: 'Égout Rond-point Mwanga', quartier: 'Kadutu', priority: 'Urgence maximale', risk: 'Débit réduit' },
        { name: 'Égout Marché Central', quartier: 'Kadutu', priority: 'Très haute', risk: 'Surcharge imminente' },
        { name: 'Égout Cité Mwanga', quartier: 'Bagira', priority: 'Très haute', risk: 'Débordement prévu' },
        { name: 'Égout Plateau', quartier: 'Ibanda', priority: 'Haute', risk: 'Débris accumulés' },
        { name: 'Égout Avenue du Lac', quartier: 'Bagira', priority: 'Haute', risk: 'Ruisseau de déchets' },
        { name: 'Égout Nyalukemba', quartier: 'Ibanda', priority: 'Haute', risk: 'Barrage de déchets' },
        { name: 'Égout Quartier Industriel', quartier: 'Kadutu', priority: 'Moyenne', risk: 'Obstruction partielle' },
        { name: 'Égout Bagira Est', quartier: 'Bagira', priority: 'Moyenne', risk: 'Accumulation rapide' },
        { name: 'Égout Ndendere', quartier: 'Ibanda', priority: 'Moyenne', risk: 'Eau stagnante' },
      ],
    },
    weatherWeek: {
      city: 'Bukavu',
      summary: 'Prévision hebdomadaire avec recommandations de l’IA pour la santé publique, l’environnement et les ménages.',
      currentRisk: 'Élevé',
      currentRain: '45 mm',
      exposedHouseholds: 1840,
      atRiskNeighborhoods: ['Ibanda', 'Kadutu', 'Bagira'],
      priorityDrains: 10,
      healthRisk: 'Moyen à élevé',
      week: [
        { day: 'Lun', temp: '22°C', rain: '70%', precipitation: 38, risk: 'Élevé', note: 'Risque de débordement dans les bas-fonds.' },
        { day: 'Mar', temp: '21°C', rain: '55%', precipitation: 27, risk: 'Moyen', note: 'Accumulation d’eau autour des marchés.' },
        { day: 'Mer', temp: '23°C', rain: '80%', precipitation: 46, risk: 'Élevé', note: 'Interventions urgentes recommandées.' },
        { day: 'Jeu', temp: '20°C', rain: '60%', precipitation: 31, risk: 'Moyen', note: 'Surveillance renforcée des égouts.' },
        { day: 'Ven', temp: '22°C', rain: '75%', precipitation: 42, risk: 'Élevé', note: 'Grand risque de propagation de maladies.' },
        { day: 'Sam', temp: '24°C', rain: '50%', precipitation: 24, risk: 'Faible', note: 'Temps plus stable après les averses.' },
        { day: 'Dim', temp: '23°C', rain: '40%', precipitation: 18, risk: 'Faible', note: 'Préparation des équipes pour la semaine suivante.' },
      ],
      recommendations: {
        environment: [
          'Nettoyer et déboucher 10 égouts prioritaires avant mercredi.',
          'Mobiliser 8 agents de terrain pour collecter les déchets flottants autour des marchés.',
          'Renforcer la sensibilisation sur le tri et la prévention des blocages dans les zones sensibles.',
        ],
        health: [
          'Disposer des points d’eau potable dans les quartiers exposés aux inondations.',
          'Vérifier les latrines et les points d’évacuation des eaux usées dans les ménages.',
          'Surveiller les cas de diarrhée et de maladies respiratoires dans les zones à risque.',
        ],
        households: [
          'Vider régulièrement les récipients d’eau stagnante autour des maisons.',
          'Éviter de jeter des déchets dans les caniveaux et les rigoles.',
          'Protéger les enfants et les personnes âgées des eaux de ruissellement et des zones marécageuses.',
        ],
      },
    },
  },
  communes: {
    ibanda: {
      name: 'Ibanda',
      lat: -2.5068,
      lng: 28.8621,
      total: 22450,
      taux: '85%',
      weekly: 180,
      urgent: 3,
      quartiers: [
        { name: 'Nyalukemba', abonnes: 8200, freqReelle: '3x/Semaine', freqTheorie: '3x/Semaine', score: 'high' },
        { name: 'Ndendere', abonnes: 7450, freqReelle: '2x/Semaine', freqTheorie: '3x/Semaine', score: 'medium' },
        { name: 'Panzi', abonnes: 6800, freqReelle: '1x/Semaine', freqTheorie: '2x/Semaine', score: 'low' },
      ],
      providers: [
        { name: 'Ecotri Bukavu', status: 'active', zones: ['Centre-Ville', 'Nyalukemba'], collecte: 12.4, taux: 94, trucks: 4 },
        { name: 'EcoClean SA', status: 'active', zones: ['Plateau', 'Ndendere'], collecte: 8.2, taux: 88, trucks: 3 },
        { name: 'Green Services', status: 'standby', zones: ['Panzi'], collecte: 4.1, taux: 72, trucks: 2 },
      ],
      decharges: [
        { name: 'Décharge Panzi Est', signalements: 12, date: '2026-04-28', lat: -2.5000, lng: 28.8700, commune: 'Ibanda' },
        { name: 'Zone Ndendere', signalements: 5, date: '2026-04-26', lat: -2.5120, lng: 28.8580, commune: 'Ibanda' },
      ],
      aiPrediction: 'Augmentation prévue de 20% des déchets à Panzi en raison du jour de grand marché demain.',
      aiAction: 'Réallouer 2 camions de Ndendere vers Panzi Secteur B entre 14:00 et 18:00.',
    },
    kadutu: {
      name: 'Kadutu',
      lat: -2.4900,
      lng: 28.8400,
      total: 18320,
      taux: '78%',
      weekly: 145,
      urgent: 2,
      quartiers: [
        { name: 'Cité Industrielle', abonnes: 5200, freqReelle: 'Quotidien', freqTheorie: 'Quotidien', score: 'high' },
        { name: 'Marché Central', abonnes: 4800, freqReelle: '3x/Semaine', freqTheorie: '3x/Semaine', score: 'high' },
        { name: 'Quartier Kabare', abonnes: 4320, freqReelle: '2x/Semaine', freqTheorie: '3x/Semaine', score: 'medium' },
        { name: 'Bujovu', abonnes: 4000, freqReelle: '2x/Semaine', freqTheorie: '2x/Semaine', score: 'medium' },
      ],
      providers: [
        { name: 'EcoPro Bukavu', status: 'active', zones: ['Cité Industrielle', 'Marché Central'], collecte: 15.8, taux: 78, trucks: 5 },
        { name: 'Sani-Ville', status: 'standby', zones: ['Quartier Kabare', 'Bujovu'], collecte: 6.2, taux: 65, trucks: 2 },
      ],
      decharges: [
        { name: 'Zone industrielle Kadutu', signalements: 8, date: '2026-04-27', lat: -2.4920, lng: 28.8350, commune: 'Kadutu' },
        { name: 'Rivière Bujovu', signalements: 3, date: '2026-04-25', lat: -2.4950, lng: 28.8480, commune: 'Kadutu' },
      ],
      aiPrediction: 'Augmentation prévue de 15% des déchets près du marché central ce week-end.',
      aiAction: 'Ajouter une collecte supplémentaire le samedi matin à 6h00.',
    },
    bagira: {
      name: 'Bagira',
      lat: -2.5200,
      lng: 28.8900,
      total: 15680,
      taux: '82%',
      weekly: 120,
      urgent: 1,
      quartiers: [
        { name: 'Cité Mwanga', abonnes: 5800, freqReelle: '3x/Semaine', freqTheorie: '3x/Semaine', score: 'high' },
        { name: 'Lac Kivu', abonnes: 4200, freqReelle: '2x/Semaine', freqTheorie: '3x/Semaine', score: 'medium' },
        { name: 'Bagira Est', abonnes: 3500, freqReelle: '2x/Semaine', freqTheorie: '2x/Semaine', score: 'medium' },
        { name: 'Nyamuka', abonnes: 2180, freqReelle: '1x/Semaine', freqTheorie: '2x/Semaine', score: 'low' },
      ],
      providers: [
        { name: 'Sani-Ville', status: 'active', zones: ['Cité Mwanga', 'Bagira Est'], collecte: 9.5, taux: 45, trucks: 3 },
        { name: 'Green Congo', status: 'active', zones: ['Lac Kivu', 'Nyamuka'], collecte: 7.2, taux: 88, trucks: 2 },
      ],
      decharges: [
        { name: 'Cité Bagira Est', signalements: 3, date: '2026-04-25', lat: -2.5280, lng: 28.8950, commune: 'Bagira' },
        { name: 'Rive Lac Kivu', signalements: 2, date: '2026-04-24', lat: -2.5180, lng: 28.8850, commune: 'Bagira' },
      ],
      aiPrediction: 'Baisse temporaire de 10% des déchets au bord du lac en raison des vacances scolaires.',
      aiAction: 'Ajuster les rotations de collecte pour concentrer les équipes vers Cité Mwanga.',
    },
  },
  entreprises: {
    ecopro: {
      name: 'Ecopro Sarl',
      contractId: 'ECO-2024-001',
      status: 'active',
      zones: ['Cité Industrielle', 'Marché Central', 'Quartier Kabare', 'Bujovu'],
      quartiers: ['Kadutu-Centre', 'Zone Artisanale', 'Marché'],
      stats: { totalMenages: 8420, tauxExecution: 87, tonnageJour: 12.4, tonnageSemaine: 86.8, tonnageMois: 372, tonnageAn: 4464 },
      logistics: { vehicles: 5, equipeTerrain: 24, pointsNonResolus: 3 },
      performance: { tauxExecution: 87, menagesVisites: 7325, totalMenages: 8420 },
      aiAction: 'Optimiser les tournées pour réduire les temps morts et améliorer le taux d’exécution.',
      aiPerformance: 'Performance IA: 87% de conformité ; optimiser les horaires de collecte.',
      issues: [
        { title: 'Conteneur débordement', quartier: 'Cité Industrielle', priority: 'Haute', date: '2026-04-29' },
        { title: 'Camion en panne', quartier: 'Marché Central', priority: 'Moyenne', date: '2026-04-28' },
        { title: 'Retard collecte', quartier: 'Quartier Kabare', priority: 'Basse', date: '2026-04-27' },
      ],
      menages: [
        { nom: 'M. Kasongo Jean', quartier: 'Cité Industrielle', statut: 'active' },
        { nom: 'Mme Mukamushi', quartier: 'Marché Central', statut: 'active' },
        { nom: 'M. Bisimwa Pierre', quartier: 'Quartier Kabare', statut: 'active' },
        { nom: 'Mme Nahayo Marie', quartier: 'Bujovu', statut: 'inactive' },
        { nom: 'M. Chirhalirwe', quartier: 'Cité Industrielle', statut: 'active' },
      ],
    },
    bukavu: {
      name: 'Ecotri Bukavu',
      contractId: 'BKS-2024-002',
      status: 'active',
      zones: ['Centre-Ville', 'Nyalukemba', 'Plateau', 'Ndendere'],
      quartiers: ['Ibanda-Centre', 'Nyalukemba', 'Plateau'],
      stats: { totalMenages: 12500, tauxExecution: 94, tonnageJour: 18.2, tonnageSemaine: 127.4, tonnageMois: 546, tonnageAn: 6552 },
      logistics: { vehicles: 8, equipeTerrain: 36, pointsNonResolus: 1 },
      performance: { tauxExecution: 94, menagesVisites: 11750, totalMenages: 12500 },
      aiAction: 'Augmenter la fréquence dans les zones très denses et stabiliser le taux de collecte.',
      aiPerformance: 'Performance IA: 94% ; forte stabilité de la chaîne logistique.',
      issues: [{ title: 'Signalement décharge sauvage', quartier: 'Ndendere', priority: 'Haute', date: '2026-04-28' }],
      menages: [
        { nom: 'M. Bahati Olivier', quartier: 'Centre-Ville', statut: 'active' },
        { nom: 'Mme Cirhuza', quartier: 'Nyalukemba', statut: 'active' },
        { nom: 'M. Senga Michel', quartier: 'Plateau', statut: 'active' },
        { nom: 'Mme Byamungu', quartier: 'Ndendere', statut: 'active' },
        { nom: 'M. Kavazaarwe', quartier: 'Centre-Ville', statut: 'active' },
      ],
    },
    saniville: {
      name: 'Sani-Ville',
      contractId: 'SV-2024-003',
      status: 'standby',
      zones: ['Cité Mwanga', 'Bagira Est', 'Lac Kivu'],
      quartiers: ['Bagira-Centre', 'Mwanga'],
      stats: { totalMenages: 5680, tauxExecution: 45, tonnageJour: 6.8, tonnageSemaine: 47.6, tonnageMois: 204, tonnageAn: 2448 },
      logistics: { vehicles: 3, equipeTerrain: 12, pointsNonResolus: 5 },
      performance: { tauxExecution: 45, menagesVisites: 2556, totalMenages: 5680 },
      aiAction: 'Réduire les ruptures et améliorer l’engagement terrain pour regagner de la performance.',
      aiPerformance: 'Performance IA: 45% ; nécessite une réallocation d’équipe et d’équipement.',
      issues: [
        { title: 'Camion en maintenance', quartier: 'Cité Mwanga', priority: 'Haute', date: '2026-04-29' },
        { title: 'Retard fréquent', quartier: 'Bagira Est', priority: 'Moyenne', date: '2026-04-28' },
        { title: 'Manque personnel', quartier: 'Lac Kivu', priority: 'Basse', date: '2026-04-27' },
        { title: 'Équipement défaillant', quartier: 'Cité Mwanga', priority: 'Haute', date: '2026-04-26' },
        { title: 'Zone non couverte', quartier: 'Bagira Est', priority: 'Moyenne', date: '2026-04-25' },
      ],
      menages: [
        { nom: 'M. Ndagijimana', quartier: 'Cité Mwanga', statut: 'active' },
        { nom: 'Mme Uwase', quartier: 'Bagira Est', statut: 'inactive' },
        { nom: 'M. Habarugira', quartier: 'Lac Kivu', statut: 'inactive' },
        { nom: 'Mme Ingabire', quartier: 'Cité Mwanga', statut: 'active' },
        { nom: 'M. Rugero', quartier: 'Bagira Est', statut: 'inactive' },
      ],
    },
  },
  logistics: [
    { company: 'Bukavu Kivu Sarl', commune: 'Ibanda', zone: 'Centre-Ville', freq: '3x/Semaine', score: '94%', level: 'high' },
    { company: 'EcoPro Bukavu', commune: 'Kadutu', zone: 'Quartier Industriel', freq: 'Quotidien', score: '78%', level: 'medium' },
    { company: 'Sani-Ville', commune: 'Bagira', zone: 'Cité Mwanga', freq: '2x/Semaine', score: '45%', level: 'low' },
    { company: 'Green Congo', commune: 'Kasongo', zone: 'Lac Kivu', freq: '3x/Semaine', score: '88%', level: 'high' },
    { company: 'EcoClean SA', commune: 'Ibanda', zone: 'Plateau', freq: 'Quotidien', score: '92%', level: 'high' },
    { company: 'Ville Propre', commune: 'Kadutu', zone: 'Centre', freq: '2x/Semaine', score: '67%', level: 'medium' },
  ],
  alerts: [
    { title: '⚠️ Non-collecte', desc: 'Ibanda - Conteneur débordement signalé depuis 48h', type: 'warning', time: 'Il y a 2h', commune: 'Ibanda', lieu: 'Avenue de la Paix', date: '2026-09-03', status: 'Ouvert', lat: -2.505, lng: 28.865 },
    { title: '🚫 Décharge sauvage', desc: 'Kadutu - Signalement citoyen près du marché central', type: 'danger', time: 'Il y a 4h', commune: 'Kadutu', lieu: 'Marché Central', date: '2026-09-03', status: 'En cours', lat: -2.488, lng: 28.842 },
    { title: '🔧 Panne véhicule', desc: 'Bagira - Camion B-04 en maintenance', type: 'info', time: 'Il y a 1j', commune: 'Bagira', lieu: 'Dépôt Municipal', date: '2026-09-02', status: 'En cours', lat: -2.522, lng: 28.892 },
    { title: '✅ Collecte terminée', desc: 'Kasongo - Zone entièrement nettoyée', type: 'success', time: 'Il y a 30min', commune: 'Kasongo', lieu: 'Rond-point', date: '2026-09-03', status: 'Clos', lat: -2.518, lng: 28.885 },
  ],
  subscribers: [
    { nom: 'Famille Bahati', type: 'Personne', adresse: 'Av. Lumumba n°12', localisation: 'Centre-Ville', commune: 'Ibanda', statut: 'active' },
    { nom: 'Kivu Coffee House', type: 'Commerce', adresse: 'Av. Maniema n°4', localisation: 'Marché', commune: 'Ibanda', statut: 'active' },
    { nom: 'Pharmacie du Peuple', type: 'Commerce', adresse: 'Rue Kadutu n°8', localisation: 'Kadutu-Centre', commune: 'Kadutu', statut: 'active' },
    { nom: 'Hôtel Horizon Kivu', type: 'Entreprise', adresse: 'Bld 24 Novembre', localisation: 'Rive Lac', commune: 'Bagira', statut: 'active' },
  ],
  trees: generateInitialTrees(60),
  treeLossReports: [
    { id: 1, treeName: 'Acacia 002', type: 'coupé', reporter: 'Marie Claire', date: '2026-05-01' },
    { id: 2, treeName: 'Pin 003', type: 'malade', reporter: 'Paul Martin', date: '2026-05-03' },
  ],
  settings: {
    criticalThreshold: 80,
    warningThreshold: 60,
    criticalDelay: 4,
    tempThreshold: 45,
    aiSensitivity: 'medium',
    marketDays: 2,
    learningPeriod: 90,
    recalcInterval: 60,
    criticalResponse: 2,
    normalResponse: 8,
    escalationDelay: 24,
    autoReminders: 3,
    mainProvider: 'ecoclean',
    providerZone: 'ibanda',
    contractType: 'annual',
    contractEnd: '2026-12-31',
    ecoPointRate: 1,
    ecoPointValue: 50,
    ecoPointMin: 500,
    ecoPointLocations: 8,
    mmMainNumber: '+243 970 000 111',
    mmAccountName: 'Ecotri Bukavu SARL',
    mmFees: 1,
    mmMinPayment: 500,
    exportFormat: 'CSV',
    notifications: {
      dashboard: true,
      sms: true,
      email: true,
      push: false,
    },
  },
  manual: {
    reports: [
      { description: 'Caniveau bouché par des bouteilles plastiques face à l’église', date: '2026-09-02' },
      { description: 'Accumulation de sacs poubelles non ramassés depuis 3 jours', date: '2026-09-01' },
    ],
    sanitarySurveillance: [
      { center: 'Hôpital Provincial Bukavu', cases: 28, disease: 'Malaria', demographics: 'Tous âges', neighborhood: 'Panzi', date: '2026-09-02' },
      { center: 'Centre de Santé Kadutu', cases: 14, disease: 'Typhoïde', demographics: 'Enfants 5-14 ans', neighborhood: 'Bujovu', date: '2026-09-01' },
    ],
    environmentInspections: [
      { canalState: 'Critique', stagnantWater: 'Oui, localisée', waste: 'Plastiques, branchages, emballages', floodRisk: 'Élevé', photos: '2 photos prises' },
      { canalState: 'Moyen', stagnantWater: 'Non', waste: 'Sable et gravats', floodRisk: 'Moyen', photos: '1 photo prise' },
    ],
    providerFollowups: [
      { provider: 'EcoPro Bukavu', zone: 'Marché Central', collected: 'Oui', time: '07:45', notes: 'Passage régulier, site dégagé' },
      { provider: 'Sani-Ville', zone: 'Cité Mwanga', collected: 'Non', time: '14:00', notes: 'Panne de benne signalée' },
    ],
  },
};
