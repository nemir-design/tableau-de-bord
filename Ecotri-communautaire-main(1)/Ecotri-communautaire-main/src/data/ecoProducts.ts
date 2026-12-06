export interface Supplier {
  name: string;
  locationFr: string;
  locationSw: string;
  phone: string;
  available: boolean;
  hours: string;
}

export interface EcoProduct {
  id: 'briquettes' | 'paves' | 'carbokina';
  nameFr: string;
  nameSw: string;
  category: 'energie' | 'construction' | 'recyclage';
  price: number; // in FC or USD depending on product
  currency: 'FC' | 'USD';
  unit: string;
  tagFr: string;
  tagSw: string;
  image: string;
  factoryImage?: string;
  gallery?: string[];
  originFr?: string;
  originSw?: string;
  descriptionFr: string;
  descriptionSw: string;
  whyUseFr: string[];
  whyUseSw: string[];
  videoTitleFr: string;
  videoTitleSw: string;
  videoDuration: string;
  suppliers: Supplier[];
}

export const ECO_PRODUCTS: EcoProduct[] = [
  {
    id: 'briquettes',
    nameFr: 'Briquettes Écologiques',
    nameSw: 'Boflo za Kiekologia',
    category: 'energie',
    price: 500,
    currency: 'FC',
    unit: 'kg',
    tagFr: 'Alternative propre au charbon de bois (Makala) - Fabriqué à Bukavu',
    tagSw: 'Mbadala safi wa mkaa wa miti - Imetengenezwa Bukavu',
    image: '/images/briquettes_bukavu.jpg',
    originFr: 'Ateliers d’artisanat et valorisation de biomasse à Kadutu & Ibanda, Bukavu',
    originSw: 'Viwanda vya asili na urekebishaji wa nishati Kadutu & Ibanda, Bukavu',
    descriptionFr: 'Vraies briquettes écologiques fabriquées à Bukavu à partir de résidus agricoles et poussière de charbon compactée. Elles brûlent deux fois plus longtemps que le charbon de bois ordinaire avec 90% d’émissions de fumée en moins.',
    descriptionSw: 'Boflo halisi za kiekologia zilizotengenezwa Bukavu kwa mabaki ya kilimo na vumbi la mkaa lililosindikwa. Zinaungua mara mbili zaidi ya mkaa wa kawaida bila moshi unaodhuru.',
    whyUseFr: [
      '🔥 Énergie à haute performance calorifique (longue combustion)',
      '🌲 Lutte active contre la déforestation à Bukavu et autour du parc de Kahuzi-Biega',
      '💨 Sans fumée nocive, protège la santé respiratoire des familles à Bukavu',
      '💰 Économique : dure plus longtemps pour un coût réduit'
    ],
    whyUseSw: [
      '🔥 Nishati yenye nguvu kubwa ya joto',
      '🌲 Inalinda misitu ya Bukavu na Hifadhi ya Kahuzi-Biega dhidi ya ukataji miti',
      '💨 Haina moshi unaodhuru afya ya mfumo wa upumuaji',
      '💰 Inadumu kwa muda mrefu, hivyo ni ya bei nafuu'
    ],
    videoTitleFr: 'Démo : Comment allumer et utiliser les briquettes à Bukavu',
    videoTitleSw: 'Jinsi ya kuwasha na kutumia boflo za kiekologia Bukavu',
    videoDuration: '02:15',
    suppliers: [
      {
        name: 'Eco-Maka Sud-Kivu Cooperative',
        locationFr: 'Avenue Industrielle, Kadutu, Bukavu (Près du Marché de Kadutu)',
        locationSw: 'Barabara ya Industrielle, Kadutu, Bukavu (Karibu na Soko la Kadutu)',
        phone: '+243 994 567 890',
        available: true,
        hours: '08:00 - 17:00'
      },
      {
        name: 'Kivu Green Energy Hub',
        locationFr: 'Avenue de la Cathédrale, Ibanda, Bukavu (En face du Collège Alfajiri)',
        locationSw: 'Cathédrale, Ibanda, Bukavu (Mkono wa chuo cha Alfajiri)',
        phone: '+243 812 345 678',
        available: true,
        hours: '08:30 - 18:00'
      }
    ]
  },
  {
    id: 'paves',
    nameFr: 'Pavés Écologiques',
    nameSw: 'Matofali ya Plastiki ya Kiekologia',
    category: 'construction',
    price: 12,
    currency: 'USD',
    unit: 'm²',
    tagFr: 'Vrais pavés en plastiques recyclés & sable de rivière à Bukavu',
    tagSw: 'Matofali halisi ya plastiki iliyorejelezwa na mchanga wa mto Bukavu',
    image: '/images/paves_bukavu.jpg',
    originFr: 'Fabriqués localement à Panzi et Bagira par fusion de déchets plastiques',
    originSw: 'Yatengenezwa Panzi na Bagira kwa kuyeyusha taka za plastiki',
    descriptionFr: 'Véritables pavés écologiques conçus à Bukavu par fusion thermique de sachets et plastiques non biodégradables mélangés à du sable de rivière du Sud-Kivu. Extrêmement résistants aux chocs, imperméables et idéaux pour cours, allées et parkings.',
    descriptionSw: 'Matofali halisi ya kiekologia yaliyotengenezwa Bukavu kwa kuyeyusha taka za plastiki (mifuko, chupa) zikichanganywa na mchanga wa mto Kivu. Ni imara sana, haipitishi maji na hudumu miaka mingi.',
    whyUseFr: [
      '🛡️ Haute résistance mécanique : supporte le passage de gros véhicules et camions',
      '♻️ Valorise les sachets plastiques usagés ramassés dans les rues et caniveaux de Bukavu',
      '💧 Totalement imperméable, empêche l’infiltration d’eau et l’érosion du sol',
      '🌱 Durée de vie supérieure à 50 ans avec zéro entretien nécessaire'
    ],
    whyUseSw: [
      '🛡️ Inastahimili uzito mkubwa wa magari makubwa',
      '♻️ Inasafisha jiji la Bukavu kwa kukusanya na kutumia taka za plastiki za mitaani',
      '💧 Haichuji maji, inazuia mmomonyoko wa udongo',
      '🌱 Inadumu zaidi ya miaka 50 bila kuhitaji ukarabati wowote'
    ],
    videoTitleFr: 'Processus : De la collecte des déchets plastiques au pavé fini à Bukavu',
    videoTitleSw: 'Hatua: Kutoka kwa taka za plastiki hadi kwenye matofali Bukavu',
    videoDuration: '03:05',
    suppliers: [
      {
        name: 'Bukavu Plastic Clean (BPC)',
        locationFr: 'Quartier Panzi, Avenue de la Paix, Bukavu (Près de l’Hôpital de Panzi)',
        locationSw: 'Mtaa wa Panzi, Avenue de la Paix, Bukavu (Karibu na Hospitali ya Panzi)',
        phone: '+243 971 123 456',
        available: true,
        hours: '08:00 - 16:30'
      },
      {
        name: 'Kivu Clean Tech Cooperative',
        locationFr: 'Quartier Bagira, Cellule C, Bukavu (Derrière la Maison Communale)',
        locationSw: 'Mtaa wa Bagira, Cellule C, Bukavu (Nyuma ya Ofisi ya Wilaya ya Bagira)',
        phone: '+243 824 556 778',
        available: true,
        hours: '09:00 - 17:00'
      }
    ]
  },
  {
    id: 'carbokina',
    nameFr: 'Carbokina (Charbon Médical)',
    nameSw: 'Carbokina (Mkaa wa Dawa)',
    category: 'recyclage',
    price: 2500,
    currency: 'FC',
    unit: 'boîte 50 comp.',
    tagFr: 'Charbon actif médical adsorbant (50 comprimés) - Pharmakina Bukavu',
    tagSw: 'Mkaa wa dawa wa kumeza (vidonge 50) - Pharmakina Bukavu',
    image: '/images/carbokina_medical.jpg',
    factoryImage: '/images/pharmakina_bukavu.jpg',
    originFr: 'Laboratoires Pharmakina S.A., Avenue d’Uvira, Ibanda, Bukavu (Sud-Kivu, RDC)',
    originSw: 'Maabara ya Pharmakina S.A., Barabara ya Uvira, Ibanda, Bukavu (Sud-Kivu, DRC)',
    descriptionFr: 'Véritable Carbokina de la Pharmakina Bukavu : charbon actif médical purifié sous forme de comprimés (400mg). Puissant adsorbant naturel indiqué en cas d’intoxications, gastrites, aérophagie, entérites et flatulences (boîte et flacon de 50 comprimés).',
    descriptionSw: 'Carbokina halisi ya kiwanda cha Pharmakina Bukavu: mkaa wa dawa uliotakaswa (400mg kwa kidonge). Dawa bora ya asili ya kutibu sumu tumboni, maumivu ya tumbo, na gesi chafu.',
    whyUseFr: [
      '💊 50 comprimés de charbon actif médical (400mg) à très haute capacité d’adsorption',
      '🏭 Produit pharmaceutique authentique fabriqué par la Pharmakina S.A. à Bukavu',
      '🛡️ Traitement de référence contre les ballonnements, gastrites, flatulences et intoxications',
      '🌿 Issu de la valorisation et purification pharmaceutique du charbon végétal de quinquina'
    ],
    whyUseSw: [
      '💊 Vidonge 50 vya mkaa wa dawa (400mg) vyenye uwezo mkubwa wa kusafisha tumbo',
      '🏭 Dawa halisi iliyotengenezwa na maabara ya Pharmakina S.A. Bukavu',
      '🛡️ Inatibu gesi tumboni, maumivu ya tumbo na sumu ya chakula',
      '🌿 Imetokana na usindikaji bora wa kitaalamu wa miti ya quinquina'
    ],
    videoTitleFr: 'Guide : Posologie et utilisation du Carbokina Charbon Médical',
    videoTitleSw: 'Mwongozo: Jinsi ya kutumia Carbokina ya Pharmakina',
    videoDuration: '02:40',
    suppliers: [
      {
        name: 'Pharmakina S.A. Comptoir Officiel & Dépôt Central',
        locationFr: 'Avenue d’Uvira, Ibanda, Bukavu (Route vers Nyangezi)',
        locationSw: 'Barabara ya Uvira, Ibanda, Bukavu (Njia ya kuelekea Nyangezi)',
        phone: '+243 998 443 211',
        available: true,
        hours: '07:30 - 16:00'
      },
      {
        name: 'Pharmacie Centrale de Bukavu',
        locationFr: 'Rond-point Place de l’Indépendance, Ibanda, Bukavu',
        locationSw: 'Place de l’Indépendance, Ibanda, Bukavu',
        phone: '+243 815 667 990',
        available: true,
        hours: '08:00 - 20:00'
      }
    ]
  }
];
