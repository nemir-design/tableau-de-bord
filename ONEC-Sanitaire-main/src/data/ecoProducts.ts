export interface Supplier {
  name: string;
  locationFr: string;
  locationSw: string;
  phone: string;
  available: boolean;
  hours: string;
}

export interface EcoProduct {
  id: 'briquettes' | 'paves' | 'carbokina' | 'croutes';
  nameFr: string;
  nameSw: string;
  category: 'energie' | 'construction' | 'recyclage';
  price: number; // in FC or USD depending on product
  currency: 'FC' | 'USD';
  unit: string;
  tagFr: string;
  tagSw: string;
  image: string;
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
    tagFr: 'Alternative propre au charbon de bois (Makala)',
    tagSw: 'Mbadala safi wa mkaa wa miti',
    image: 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=400',
    descriptionFr: 'Fabriquées à partir de résidus agricoles séchés et de poussière de charbon recyclée, compactées sous haute pression. Elles brûlent deux fois plus longtemps que le charbon de bois ordinaire avec 90% d’émissions de fumée en moins.',
    descriptionSw: 'Zimetengenezwa kwa mabaki ya kilimo na vumbi la mkaa lililosindikwa. Zinaungua mara mbili zaidi ya mkaa wa kawaida na kupunguza moshi kwa asilimia 90%.',
    whyUseFr: [
      '🔥 Énergie à haute performance calorifique (longue combustion)',
      '🌲 Lutte active contre la déforestation à Bukavu et autour du parc de Virunga',
      '💨 Sans fumée nocive, protège la santé respiratoire de la famille',
      '💰 Économique : dure plus longtemps pour un coût réduit'
    ],
    whyUseSw: [
      '🔥 Nishati yenye nguvu kubwa ya joto',
      '🌲 Inalinda misitu ya Bukavu na Hifadhi ya Virunga dhidi ya ukataji miti',
      '💨 Haina moshi unaodhuru afya ya mfumo wa upumuaji',
      '💰 Inadumu kwa muda mrefu, hivyo ni ya bei nafuu'
    ],
    videoTitleFr: 'Démo : Comment allumer et utiliser les briquettes',
    videoTitleSw: 'Jinsi ya kuwasha na kutumia boflo za kiekologia',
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
    tagFr: 'Matériau ultra-durable en plastiques recyclés',
    tagSw: 'Nyenzo dhabiti ya plastiki iliyorejelezwa',
    image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=400',
    descriptionFr: 'Conçus par fusion thermique de déchets plastiques non biodégradables (sachets, bouteilles) mélangés à du sable de rivière. Extrêmement résistants aux chocs, imperméables et idéaux pour l’aménagement des cours.',
    descriptionSw: 'Yametengenezwa kwa kuyeyusha taka za plastiki (mifuko, chupa) na kuzichanganya na mchanga wa mto. Ni imara sana, haipitishi maji na ni bora kwa kupamba uwanja.',
    whyUseFr: [
      '🛡️ Haute résistance mécanique : supporte le passage de gros véhicules',
      '♻️ Valorise les sachets plastiques usagés jetés dans les rues de Bukavu',
      '💧 Totalement imperméable, empêche l’infiltration d’eau destructive',
      '🌱 Durée de vie supérieure à 50 ans avec zéro entretien nécessaire'
    ],
    whyUseSw: [
      '🛡️ Inastahimili uzito mkubwa wa magari',
      '♻️ Inasafisha jiji la Bukavu kwa kukusanya na kutumia taka za plastiki',
      '💧 Haichuji maji, inazuia uharibifu wa udongo',
      '🌱 Inadumu zaidi ya miaka 50 bila kuhitaji ukarabati wowote'
    ],
    videoTitleFr: 'Processus : De la collecte des déchets plastiques au pavé fini',
    videoTitleSw: 'Hatua: Kutoka kwa taka za plastiki hadi kwenye matofali yaliyokamilika',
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
    nameFr: 'Carbokina',
    nameSw: 'Carbokina Biochar',
    category: 'energie',
    price: 800,
    currency: 'FC',
    unit: 'kg',
    tagFr: 'Biocharbon d’écorces de quinquina de Pharmakina',
    tagSw: 'Mkaa mbadala wa magome ya quinquina ya Pharmakina',
    image: 'https://images.unsplash.com/photo-1542442828-287217bfb87f?auto=format&fit=crop&q=80&w=400',
    descriptionFr: 'Un charbon écologique d’une qualité thermique exceptionnelle, produit à Bukavu par la carbonisation des écorces de quinquina épuisées suite à l’extraction de la quinine anti-malarique par Pharmakina.',
    descriptionSw: 'Mkaa bora kabisa wa kiekologia ulioandaliwa Bukavu, ukitokana na kuchomwa kwa magome ya quinquina baada ya kiwanda cha Pharmakina kutoa dawa ya Malaria.',
    whyUseFr: [
      '⚡ Chaleur intense et constante, supérieure au charbon traditionnel',
      '🔄 Économie circulaire valorisant les résidus de Pharmakina S.A. Bukavu',
      '🍃 Combustion très propre dégageant un parfum naturel agréable',
      '🌳 Évite la déforestation sauvage des montagnes du Sud-Kivu'
    ],
    whyUseSw: [
      '⚡ Joto kali na thabiti, linalozidi mkaa wa miti',
      '🔄 Inatumia taka za kiwanda maarufu cha Pharmakina Bukavu',
      '🍃 Moshi safi wenye harufu ya kupendeza ya kiasili',
      '🌳 Inazuia ukataji ovyo wa miti ya milimani ya Kivu'
    ],
    videoTitleFr: 'Histoire : De la quinine de Bukavu au charbon Carbokina',
    videoTitleSw: 'Historia: Kutoka kwa quinquina hadi kwenye mkaa wa Carbokina',
    videoDuration: '02:40',
    suppliers: [
      {
        name: 'Pharmakina S.A. Division Énergie',
        locationFr: 'Avenue d’Uvira, Ibanda, Bukavu (Route menant vers Nyangezi)',
        locationSw: 'Barabara ya Uvira, Ibanda, Bukavu (Njia ya kuelekea Nyangezi)',
        phone: '+243 998 443 211',
        available: true,
        hours: '07:30 - 16:00'
      },
      {
        name: 'Eco-Kivu Biochar Distributors',
        locationFr: 'Rond-point Place de l’Indépendance, Bukavu (Kiosque Vert)',
        locationSw: 'Rond-point Place de l’Indépendance, Bukavu (Kioski ya Kijani)',
        phone: '+243 815 667 990',
        available: true,
        hours: '08:00 - 18:00'
      }
    ]
  },
  {
    id: 'croutes',
    nameFr: 'Croûtes de Bois Écologiques',
    nameSw: 'Magome ya Mbao ya Kiekologia',
    category: 'recyclage',
    price: 4500,
    currency: 'FC',
    unit: 'lot',
    tagFr: 'Résidus de scieries séchés pour allumage et foyers',
    tagSw: 'Mabaki ya mbao yaliyokaushwa kwa ajili ya kupika',
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=400',
    descriptionFr: 'Provenant des coupes externes de troncs d’arbres récupérées dans les scieries de Bagira et Kadutu. Séchées naturellement pour garantir un taux d’humidité minimal, elles offrent un allumage ultra-rapide et économique.',
    descriptionSw: 'Zimetengenezwa kwa sehemu za nje za magogo ya miti yanayookotwa kwenye viwanda vya kupasua mbao huko Bagira na Kadutu. Zimekaushwa kwa jua.',
    whyUseFr: [
      '🪵 Allumage instantané, idéal pour les boulangeries, restaurants et foyers',
      '🪚 Recyclage intelligent des résidus ligneux encombrants des menuisiers',
      '💶 Prix imbattable, le combustible le plus économique du marché de Bukavu',
      '🌡️ Chaleur vive et stable pour toutes vos cuissons rapides'
    ],
    whyUseSw: [
      '🪵 Inawaka haraka sana, nzuri kwa kuwashia majiko ya mikate au nyumbani',
      '🪚 Inasafisha karakana za useremala kwa kutumia taka zao kama nishati',
      '💶 Bei nafuu kabisa, ndiyo nishati ya bei rahisi zaidi huko Bukavu',
      '🌡️ Inatoa joto thabiti na linaloendelea kwa mapishi yote ya haraka'
    ],
    videoTitleFr: 'Explication : Valoriser les croûtes de bois des scieries',
    videoTitleSw: 'Ufafanuzi: Jinsi ya kutumia magome ya mbao kama nishati',
    videoDuration: '01:50',
    suppliers: [
      {
        name: 'Groupement des Menuisiers de Bagira',
        locationFr: 'Avenue du Marché, Bagira, Bukavu (Derrière le Marché Central de Bagira)',
        locationSw: 'Barabara ya Soko, Bagira, Bukavu (Nyuma ya Soko Kuu la Bagira)',
        phone: '+243 993 456 123',
        available: true,
        hours: '08:00 - 17:30'
      },
      {
        name: 'Scierie Communale de Kadutu',
        locationFr: 'Quartier Nyakaliba, Avenue de la Scierie, Bukavu',
        locationSw: 'Mtaa wa Nyakaliba, Avenue de la Scierie, Bukavu',
        phone: '+243 855 443 112',
        available: true,
        hours: '07:30 - 17:00'
      }
    ]
  }
];
