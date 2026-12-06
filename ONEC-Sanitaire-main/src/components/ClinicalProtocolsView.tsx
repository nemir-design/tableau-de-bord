import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Eye, 
  ArrowLeft, 
  Share2, 
  Download, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  Activity, 
  ShieldAlert, 
  Droplets, 
  Waves, 
  Flame, 
  Thermometer, 
  Stethoscope, 
  Sparkles, 
  PhoneCall, 
  X,
  BookOpen,
  Leaf,
  SlidersHorizontal,
  ChevronRight,
  Send
} from 'lucide-react';

interface ClinicalProtocolsViewProps {
  lang: 'fr' | 'sw';
  onBack: () => void;
  onOpenInvestigation?: (type: string) => void;
}

interface ProtocolItem {
  id: string;
  category: 'sante_publique' | 'environnement' | 'surveillance_lac';
  title: string;
  titleSw: string;
  badgeType?: 'urgent' | 'standard' | 'analytique';
  badgeLabel?: string;
  badgeLabelSw?: string;
  description: string;
  descriptionSw: string;
  isPrimaryButton?: boolean;
  buttonLabel?: string;
  buttonLabelSw?: string;
  
  // Detailed clinical protocol content
  code: string;
  targetRole: string;
  level: string;
  steps: { title: string; desc: string; alert?: boolean }[];
  treatment: string[];
  alertCriteria: string;
  dpsReference: string;
}

export const ClinicalProtocolsView: React.FC<ClinicalProtocolsViewProps> = ({
  lang,
  onBack,
  onOpenInvestigation
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'protocols' | 'environmental' | 'surveillance' | 'emergency'>('protocols');
  const [selectedProtocol, setSelectedProtocol] = useState<ProtocolItem | null>(null);
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);

  const PROTOCOLS: ProtocolItem[] = [
    // SANTÉ PUBLIQUE
    {
      id: 'malaria',
      category: 'sante_publique',
      title: 'Malaria',
      titleSw: 'Malaria / Paludisme',
      badgeType: 'urgent',
      badgeLabel: 'Urgent',
      badgeLabelSw: 'Dharura',
      description: 'Directives de diagnostic et de traitement rapide en zone endémique.',
      descriptionSw: 'Miongozo ya uchunguzi na matibabu ya haraka katika maeneo ya mlipuko.',
      isPrimaryButton: true,
      buttonLabel: 'Voir le protocole',
      buttonLabelSw: 'Tazama mwongozo',
      code: 'PROT-CLIN-001/DPS',
      targetRole: 'RECO & Infirmier Titulaire',
      level: 'Zone de Santé Urbaine & Rurale',
      steps: [
        {
          title: '1. Dépistage et TDR Paludisme',
          desc: 'Effectuer systématiquement un TDR (Test de Diagnostic Rapide) pour toute fièvre > 38°C ou frissons inexpliqués. Ne jamais administrer d\'antipaludique sans confirmation TDR positive.'
        },
        {
          title: '2. Signes de Gravité Immédiats',
          desc: 'Rechercher : convulsions, léthargie, anémie sévère (pâleur conjonctivale), vomissements incoercibles ou oligurie. Si présent -> Référence immédiate sous perfusion.',
          alert: true
        },
        {
          title: '3. Traitement de Première Intention',
          desc: 'Paludisme simple : Combinaison Thérapeutique à base d\'Artémisinine (CTA - Artéméther-Luméfantrine ou Artésunate-Amodiaquine) selon la tranche de poids sur 3 jours.'
        },
        {
          title: '4. Sensibilisation & Moustiquaires',
          desc: 'Vérifier l\'utilisation effective des MILD (Moustiquaires Imprégnées à Longue Durée) dans le ménage et identifier les gîtes larvaires aux alentours.'
        }
      ],
      treatment: [
        'CTA (Artéméther + Luméfantrine) dose adaptée au poids (J1 à J3)',
        'Paracétamol 15mg/kg toutes les 6h pour contrôler l\'hyperthermie',
        'Hydratation abondante par voie orale (eau potable + jus local)',
        'Artesunate injectable 2.4mg/kg IV/IM en cas de paludisme grave (transfert HGR)'
      ],
      alertCriteria: 'Plus de 3 cas fébriles confirmés TDR+ dans un rayon de 50 mètres ou décès fébrile suspect.',
      dpsReference: 'Directive Nationale PNLP / DPS Sud-Kivu 2024-2026'
    },
    {
      id: 'fievre_typhoide',
      category: 'sante_publique',
      title: 'Fièvre Typhoïde',
      titleSw: 'Homa ya Matumbo (Typhoid)',
      badgeType: 'standard',
      badgeLabel: 'Standard',
      badgeLabelSw: 'Kawaida',
      description: 'Gestion clinique des cas suspects et confirmés, hydratation.',
      descriptionSw: 'Usimamizi wa wagonjwa wanaoshukiwa na waliothibitishwa, kutoa maji.',
      isPrimaryButton: false,
      buttonLabel: 'Voir le protocole',
      buttonLabelSw: 'Tazama mwongozo',
      code: 'PROT-CLIN-002/DPS',
      targetRole: 'Agents de Santé & Équipes d\'Investigation',
      level: 'Centre de Santé & Hospitalier',
      steps: [
        {
          title: '1. Identification Clinique',
          desc: 'Fièvre continue en plateau, céphalées frontales intenses, langue saburrale, douleurs abdominales diffuses et troubles du transit (diarrhée en « jus de melon » ou constipation).'
        },
        {
          title: '2. Enquête de Source Hydrique',
          desc: 'Vérifier la provenance de l\'eau de boisson (borne fontaine, source non captée, bidons souillés) et recommander l\'ébullition ou le chlore (Aquatabs).'
        },
        {
          title: '3. Hydratation et Prise en Charge',
          desc: 'Maintenir un apport hydrique strict avec SRO. Antibiotique sous prescription médicale (Ciprofloxacine ou Ceftriaxone selon antibiogramme local).'
        },
        {
          title: '4. Surveillance des Complications',
          desc: 'Surveiller la douleur brutale en fosse iliaque droite ou défense abdominale (suspicion de perforation iléale typhique -> Urgence chirurgicale absolue).',
          alert: true
        }
      ],
      treatment: [
        'SRO (Sels de Réhydratation Orale) selon le plan d\'hydratation OMS',
        'Antibiothérapie de référence selon protocole CS/HGR (Ciprofloxacine / Azithromycine)',
        'Désinfection stricte des selles et des linges ménagers au chlore',
        'Interdiction stricte des AINS (Ibuprofène) pouvant aggraver les hémorragies digestives'
      ],
      alertCriteria: 'Apparition groupée de 2 cas ou plus au sein d\'un même bloc/avenue.',
      dpsReference: 'Protocole Maladies Entériques & Épidémiques - DPS Sud-Kivu'
    },
    {
      id: 'maladies_hydriques',
      category: 'sante_publique',
      title: 'Maladies Hydriques',
      titleSw: 'Magonjwa ya Maji Machafu (Kipindupindu)',
      badgeType: 'standard',
      badgeLabel: 'Standard',
      badgeLabelSw: 'Kawaida',
      description: 'Protocoles de réhydratation orale et prise en charge des diarrhées aiguës.',
      descriptionSw: 'Miongozo ya kurejesha maji mwilini na kutibu kuhara ghafla.',
      isPrimaryButton: false,
      buttonLabel: 'Voir le protocole',
      buttonLabelSw: 'Tazama mwongozo',
      code: 'PROT-CLIN-003/DPS',
      targetRole: 'RECO, Sentinelles & Unités Choléra (CTC)',
      level: 'Tous Niveaux d\'Alerte',
      steps: [
        {
          title: '1. Évaluation Rapide de la Déshydratation',
          desc: 'Rechercher : pli cutané persistant, yeux enfoncés, soif intense ou léthargie. Classifier en Plan A (légère), Plan B (modérée) ou Plan C (sévère).'
        },
        {
          title: '2. Début Immédiat de la Réhydratation',
          desc: 'Commencer immédiatement les SRO (1 sachet pour 1L d\'eau propre bouillie). Ne pas attendre l\'arrivée au centre médical.'
        },
        {
          title: '3. Protocole d\'Isolement Choléra',
          desc: 'Si diarrhée profuse aqueuse type « eau de riz » : Alerter la BCZS sous 1 heure, isolement du patient et désinfection chlorée du lieu de vie.',
          alert: true
        },
        {
          title: '4. Supplémentation en Zinc (Pédiatrique)',
          desc: 'Pour les enfants de 6 mois à 5 ans : Zinc 20mg/jour pendant 10 à 14 jours pour réduire la durée et prévenir les récidives.'
        }
      ],
      treatment: [
        'Plan A / B : SRO oral en continu à volonté',
        'Plan C : Ringer Lactate IV en urgence (100ml/kg en 3 heures)',
        'Sulfate de Zinc pour tous les enfants < 5 ans',
        'Doxycycline 300mg dose unique chez l\'adulte en cas de choléra confirmé'
      ],
      alertCriteria: 'Tout cas de diarrhée aqueuse aiguë chez un individu de plus de 5 ans en période épidémique.',
      dpsReference: 'Plan de Riposte Choléra & Diarrhées Aiguës - Ministère de la Santé RDC'
    },

    // ENVIRONNEMENT
    {
      id: 'depotoirs_sauvages',
      category: 'environnement',
      title: 'Dépotoirs Sauvages',
      titleSw: 'Madampo ya Kiholela',
      description: 'Procédure de signalement et d\'évaluation des risques sanitaires.',
      descriptionSw: 'Utaratibu wa kuripoti na kukadiria hatari za kiafya.',
      isPrimaryButton: false,
      buttonLabel: 'Voir le protocole',
      buttonLabelSw: 'Tazama mwongozo',
      code: 'PROT-ENV-011/DPS',
      targetRole: 'Agents Sentinelles & Brigades d\'Assainissement',
      level: 'Terrain Communal & Quartiers',
      steps: [
        {
          title: '1. Périmètre de Sécurité & Géolocalisation',
          desc: 'Relever les coordonnées GPS exactes et mesurer la distance par rapport aux habitations et points d\'eau les plus proches (< 30 mètres = Risque Critique).'
        },
        {
          title: '2. Évaluation des Risques de Vecteurs',
          desc: 'Identifier la prolifération de rongeurs, mouches, moustiques et émanations de gaz de décomposition (méthane/ammoniac).'
        },
        {
          title: '3. Notification aux Services Municipaux',
          desc: 'Transmission du dossier photo et volume estimé aux équipes de collecte EcoCollect / Mairie de Bukavu sous 24h.'
        },
        {
          title: '4. Campagne Salongo Communautaire',
          desc: 'Mobiliser les comités de quartier pour une opération Salongo d\'évacuation d\'urgence et interdiction de nouveaux dépôts.'
        }
      ],
      treatment: [
        'Évacuation mécanique par camion benne vers la décharge contrôlée',
        'Chaulage et épandage de désinfectant chloré sur le sol déblayé',
        'Installation de panneaux d\'interdiction formelle sous peine d\'amende communale',
        'Sensibilisation porte-à-porte des 20 ménages riverains'
      ],
      alertCriteria: 'Dépotoir situé à moins de 20 mètres d\'une source d\'eau ou d\'une école.',
      dpsReference: 'Guide d\'Hygiène Publique et Salubrité Urbaine Sud-Kivu'
    },
    {
      id: 'caniveaux_bouches',
      category: 'environnement',
      title: 'Caniveaux Bouchés',
      titleSw: 'Mitaro Iliyoziba',
      description: 'Évaluation du risque de prolifération de vecteurs et inondation.',
      descriptionSw: 'Ukaguzi wa hatari ya kuzaliana kwa mbu na mafuriko.',
      isPrimaryButton: false,
      buttonLabel: 'Voir le protocole',
      buttonLabelSw: 'Tazama mwongozo',
      code: 'PROT-ENV-012/DPS',
      targetRole: 'Brigades de Curage & Relais Salubrité',
      level: 'Collecteurs Urbains & Avenues',
      steps: [
        {
          title: '1. Typologie du Bouchon',
          desc: 'Qualifier l\'obstruction : déchets plastiques (bouteilles PET), boue et alluvions de ruissellement, ou gravats de construction.'
        },
        {
          title: '2. Risque de Débordement d\'Égout',
          desc: 'Vérifier si des eaux usées domestiques stagnent ou débordent vers la chaussée ou les cours de parcelles.',
          alert: true
        },
        {
          title: '3. Déclenchement de l\'Équipe de Curage',
          desc: 'Alerter le superviseur de zone avec l\'indice de priorité pour programmation des curages manuels ou mécaniques.'
        },
        {
          title: '4. Prévention Anti-Larvaire',
          desc: 'Application de larvicide biologique (BTI) sur les flaques d\'eau stagnantes résiduelles pour bloquer la ponte des anophèles.'
        }
      ],
      treatment: [
        'Curage et dégagement immédiat des goulottes et dalots',
        'Mise en sac des boues curées et évacuation rapide pour éviter le retour des sédiments',
        'Traitement larvicide des rétentions d\'eau stagnante',
        'Vérification des grilles de rétention des déchets plastiques'
      ],
      alertCriteria: 'Caniveau principal obstrué à plus de 70% en saison des pluies.',
      dpsReference: 'Plan Provincial de Prévention des Inondations Urbaines'
    },
    {
      id: 'inondations',
      category: 'environnement',
      title: 'Inondations',
      titleSw: 'Mafuriko ya Ghafla',
      badgeType: 'urgent',
      badgeLabel: 'Urgent',
      badgeLabelSw: 'Dharura',
      description: 'Mesures d\'urgence sanitaire post-inondation et prévention choléra.',
      descriptionSw: 'Hatua za dharura za afya baada ya mafuriko na kuzuia kipindupindu.',
      isPrimaryButton: false,
      buttonLabel: 'Voir le protocole',
      buttonLabelSw: 'Tazama mwongozo',
      code: 'PROT-ENV-013/DPS',
      targetRole: 'Cellule de Crise Sanitaire DPS / Protection Civile',
      level: 'Intervention d\'Urgence Régionale',
      steps: [
        {
          title: '1. Sauvetage & Évacuation Sanitaire',
          desc: 'Identifier les ménages submergés, les personnes vulnérables (enfants, femmes enceintes, blessés) et sécuriser les zones de repli temporaires.'
        },
        {
          title: '2. Sécurisation Immédiate de l\'Eau Potable',
          desc: 'Toutes les sources inondées sont considérées comme contaminées. Distribution d\'Aquatabs ou de Purificateur d\'eau sous 6 heures.',
          alert: true
        },
        {
          title: '3. Mise en Place de Postes de Chloration',
          desc: 'Établir des points de chloration systématique à tous les points de captage et aux robinets communautaires.'
        },
        {
          title: '4. Surveillance Épidémiologique Renforcée',
          desc: 'Recherche active quotidienne des cas de diarrhée et de fièvre dans les sites de regroupement des sinistrés.'
        }
      ],
      treatment: [
        'Distribution de kits d\'hygiène d\'urgence (savon, seaux avec robinet, Aquatabs)',
        'Désinfection chlorée systématique des latrines inondées',
        'Chimioprophylaxie ciblée selon directives de la cellule de crise DPS',
        'Prise en charge médico-nutritionnelle d\'urgence des personnes déplacées'
      ],
      alertCriteria: 'Toute crue submergeant plus de 5 parcelles d\'habitation ou contaminant un réseau d\'eau.',
      dpsReference: 'Plan Contingence Catastrophes Naturelles - Sud-Kivu'
    },

    // SURVEILLANCE LAC
    {
      id: 'qualite_eau_lac',
      category: 'surveillance_lac',
      title: 'Qualité de l\'eau (Lac Kivu)',
      titleSw: 'Ubora wa Maji (Ziwa Kivu)',
      badgeType: 'analytique',
      badgeLabel: 'Analytique',
      badgeLabelSw: 'Uchambuzi',
      description: 'Méthodologie de prélèvement, d\'analyse de la toxicité et de surveillance des gaz dissous pour le Lac Kivu. Protocoles d\'alerte aux populations riveraines.',
      descriptionSw: 'Njia za kupima sampuli, uchambuzi wa sumu na ufuatiliaji wa gesi katika Ziwa Kivu. Miongozo ya kuonya wakaaji wa pwani.',
      isPrimaryButton: true,
      buttonLabel: 'Voir le protocole détaillé',
      buttonLabelSw: 'Tazama mwongozo kamili',
      code: 'PROT-LAC-021/OBG-DPS',
      targetRole: 'Équipe Sentinelle Lacustre & Observatoire Volcanologique (OVG)',
      level: 'Bassin du Lac Kivu • Bukavu Coastal',
      steps: [
        {
          title: '1. Points Stratégiques de Prélèvement',
          desc: 'Échantillonnage hebdomadaire aux embouchures des rivières Kawa, Wesha, Kahwa et dans les baies de Bukavu (Plage du Peuple, Port Ihusi, SNCC).'
        },
        {
          title: '2. Mesure des Paramètres Physico-Chimiques',
          desc: 'Mesure in-situ : pH (6.5 - 8.5), Température, Turbidité (NTU), Oxygène Dissous et Conductivité électrique.'
        },
        {
          title: '3. Détection des Gaz Dissous (Méthane & CO₂)',
          desc: 'Surveillance des remontées anormales de bulles ou dégazages gazeux localisés (« Mazuku » lacustres pouvant causer des asphyxies subites).',
          alert: true
        },
        {
          title: '4. Alerte & Déclenchement de Restrictions',
          desc: 'En cas de contamination bactériologique (E. Coli > 1000 UFC/100ml) ou anomalie gazeuse : Émission immédiate du bulletin de restriction de baignade et de pêche riveraine.'
        }
      ],
      treatment: [
        'Neutralisation et endiguement des rejets directs d\'eaux usées non traitées',
        'Activation du cordon de sécurité sanitaire sur les berges concernées',
        'Purification renforcée aux stations de pompage REGIDESO Bukavu',
        'Diffusion radio/SMS d\'interdiction de consommation d\'eau non traitée du lac'
      ],
      alertCriteria: 'Odeurs soufrées suspectes, mortalité anormale de poissons ou turbidité > 50 NTU.',
      dpsReference: 'Protocole Mixte OVG - DPS - Ministère de l\'Environnement'
    }
  ];

  // Filtering
  const filteredProtocols = PROTOCOLS.filter(protocol => {
    // Search filter
    const matchesSearch = 
      protocol.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      protocol.titleSw.toLowerCase().includes(searchQuery.toLowerCase()) ||
      protocol.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      protocol.code.toLowerCase().includes(searchQuery.toLowerCase());

    // Category filter from bottom tabs
    if (!matchesSearch) return false;

    if (activeCategoryFilter === 'protocols') return true;
    if (activeCategoryFilter === 'environmental') return protocol.category === 'environnement';
    if (activeCategoryFilter === 'surveillance') return protocol.category === 'surveillance_lac';
    if (activeCategoryFilter === 'emergency') return protocol.badgeType === 'urgent';

    return true;
  });

  const publicHealthProtocols = filteredProtocols.filter(p => p.category === 'sante_publique');
  const environmentalProtocols = filteredProtocols.filter(p => p.category === 'environnement');
  const lakeProtocols = filteredProtocols.filter(p => p.category === 'surveillance_lac');

  const handleShareProtocol = (protocol: ProtocolItem) => {
    const text = `📋 *PROTOCOLE DPS SUD-KIVU : ${protocol.title.toUpperCase()}*\n\n` +
      `📌 *Code* : ${protocol.code}\n` +
      `🏥 *Niveau* : ${protocol.level}\n` +
      `📝 *Résumé* : ${protocol.description}\n\n` +
      `🚨 *Critère d'alerte* : ${protocol.alertCriteria}\n\n` +
      `_Consultez le protocole complet sur l'application ONEC Surveillance Bukavu._`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/?text=${encoded}`, '_blank');
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen text-left pb-32 font-sans">
      {/* Top Header matching mockup */}
      <header className="bg-white border-b border-neutral-150 px-4 py-3 sticky top-0 z-30 flex items-center justify-between shadow-xs">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onBack}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer"
            title={lang === 'fr' ? "Retour" : "Rudi"}
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>
          <div>
            <h1 className="text-base font-black text-red-700 tracking-tight leading-none">
              Clinical Protocols
            </h1>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              {lang === 'fr' ? 'Directives & Guide Pratique DPS' : 'Miongozo ya Matibabu na Afya'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              const el = document.getElementById('protocol-search-input');
              el?.focus();
            }}
            className="p-1.5 rounded-full text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Search className="w-5 h-5 stroke-[2.2]" />
          </button>
        </div>
      </header>

      <div className="max-w-md mx-auto p-4 space-y-5">
        {/* Search Bar matching mockup */}
        <div className="relative">
          <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="protocol-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'fr' ? 'Rechercher un protocole...' : 'Tafuta mwongozo wa afya au mazingira...'}
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-semibold text-slate-800 shadow-xs focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all placeholder:text-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Filters Bar */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-1 pt-0.5">
          <button
            onClick={() => setActiveCategoryFilter('protocols')}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeCategoryFilter === 'protocols'
                ? 'bg-[#991b1b] text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === 'fr' ? 'Protocoles Cliniques' : 'Miongozo'}</span>
          </button>

          <button
            onClick={() => setActiveCategoryFilter('environmental')}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeCategoryFilter === 'environmental'
                ? 'bg-[#991b1b] text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Leaf className="w-3.5 h-3.5" />
            <span>{lang === 'fr' ? 'Environnement' : 'Mazingira'}</span>
          </button>

          <button
            onClick={() => setActiveCategoryFilter('surveillance')}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeCategoryFilter === 'surveillance'
                ? 'bg-[#991b1b] text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{lang === 'fr' ? 'Surveillance Lac' : 'Ziwa Kivu'}</span>
          </button>

          <button
            onClick={() => setActiveCategoryFilter('emergency')}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center space-x-1.5 transition-all cursor-pointer ${
              activeCategoryFilter === 'emergency'
                ? 'bg-[#991b1b] text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === 'fr' ? 'Urgences / Triage' : 'Dharura'}</span>
          </button>
        </div>

        {/* SECTION 1: Santé Publique */}
        {publicHealthProtocols.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-slate-900 font-black text-base">
              <div className="w-5 h-5 text-red-600 flex items-center justify-center">
                <Activity className="w-4.5 h-4.5 stroke-[2.5]" />
              </div>
              <h2 className="text-base font-black tracking-tight">
                {lang === 'fr' ? 'Santé Publique' : 'Afya ya Umma'}
              </h2>
            </div>

            <div className="space-y-3">
              {publicHealthProtocols.map(proto => (
                <div
                  key={proto.id}
                  className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3 text-left transition-all hover:shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                      {lang === 'fr' ? proto.title : proto.titleSw}
                    </h3>
                    {proto.badgeType && (
                      <span
                        className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                          proto.badgeType === 'urgent'
                            ? 'bg-[#fee2e2]/70 text-[#b91c1c] border border-red-200/60'
                            : 'bg-blue-50 text-blue-700 border border-blue-200/60'
                        }`}
                      >
                        {proto.badgeType === 'urgent' && <AlertTriangle className="w-3 h-3 text-[#b91c1c]" />}
                        {proto.badgeType === 'standard' && <Info className="w-3 h-3 text-blue-600" />}
                        <span>{lang === 'fr' ? proto.badgeLabel : proto.badgeLabelSw}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {lang === 'fr' ? proto.description : proto.descriptionSw}
                  </p>

                  <div className="pt-1">
                    <button
                      onClick={() => setSelectedProtocol(proto)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                        proto.isPrimaryButton
                          ? 'bg-[#991b1b] hover:bg-[#7f1d1d] text-white shadow-xs'
                          : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-3xs'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{lang === 'fr' ? (proto.buttonLabel || 'Voir le protocole') : (proto.buttonLabelSw || 'Tazama mwongozo')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 2: Environnement */}
        {environmentalProtocols.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center space-x-2 text-slate-900 font-black text-base">
              <div className="w-5 h-5 text-emerald-600 flex items-center justify-center">
                <Leaf className="w-4.5 h-4.5 stroke-[2.5]" />
              </div>
              <h2 className="text-base font-black tracking-tight">
                {lang === 'fr' ? 'Environnement' : 'Mazingira na Usafi'}
              </h2>
            </div>

            <div className="space-y-3">
              {environmentalProtocols.map(proto => (
                <div
                  key={proto.id}
                  className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3 text-left transition-all hover:shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                      {lang === 'fr' ? proto.title : proto.titleSw}
                    </h3>
                    {proto.badgeType && (
                      <span
                        className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                          proto.badgeType === 'urgent'
                            ? 'bg-[#fee2e2]/70 text-[#b91c1c] border border-red-200/60'
                            : 'bg-blue-50 text-blue-700 border border-blue-200/60'
                        }`}
                      >
                        {proto.badgeType === 'urgent' && <AlertTriangle className="w-3 h-3 text-[#b91c1c]" />}
                        <span>{lang === 'fr' ? proto.badgeLabel : proto.badgeLabelSw}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {lang === 'fr' ? proto.description : proto.descriptionSw}
                  </p>

                  <div className="pt-1">
                    <button
                      onClick={() => setSelectedProtocol(proto)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer ${
                        proto.isPrimaryButton
                          ? 'bg-[#991b1b] hover:bg-[#7f1d1d] text-white shadow-xs'
                          : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 shadow-3xs'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{lang === 'fr' ? (proto.buttonLabel || 'Voir le protocole') : (proto.buttonLabelSw || 'Tazama mwongozo')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 3: Surveillance Lac */}
        {lakeProtocols.length > 0 && (
          <div className="space-y-3 pt-2">
            <div className="flex items-center space-x-2 text-slate-900 font-black text-base">
              <div className="w-5 h-5 text-blue-600 flex items-center justify-center">
                <Waves className="w-4.5 h-4.5 stroke-[2.5]" />
              </div>
              <h2 className="text-base font-black tracking-tight">
                {lang === 'fr' ? 'Surveillance Lac' : 'Ufuatiliaji wa Ziwa Kivu'}
              </h2>
            </div>

            <div className="space-y-3">
              {lakeProtocols.map(proto => (
                <div
                  key={proto.id}
                  className="bg-white border border-slate-200/90 rounded-[22px] p-5 shadow-xs space-y-3 text-left transition-all hover:shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                      {lang === 'fr' ? proto.title : proto.titleSw}
                    </h3>
                    {proto.badgeType && (
                      <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200/60">
                        <Droplets className="w-3 h-3 text-blue-600" />
                        <span>{lang === 'fr' ? proto.badgeLabel : proto.badgeLabelSw}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {lang === 'fr' ? proto.description : proto.descriptionSw}
                  </p>

                  <div className="pt-1">
                    <button
                      onClick={() => setSelectedProtocol(proto)}
                      className="w-full bg-[#991b1b] hover:bg-[#7f1d1d] text-white py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{lang === 'fr' ? (proto.buttonLabel || 'Voir le protocole détaillé') : (proto.buttonLabelSw || 'Tazama mwongozo')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>







      {/* DETAILED PROTOCOL MODAL / SLIDE-UP DRAWER */}
      <AnimatePresence>
        {selectedProtocol && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="bg-white w-full max-w-lg rounded-t-[28px] sm:rounded-[28px] max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-2xl text-left space-y-5"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                      {selectedProtocol.code}
                    </span>
                    {selectedProtocol.badgeType && (
                      <span className="text-[10px] font-bold bg-red-100 text-red-800 px-2 py-0.5 rounded">
                        {selectedProtocol.badgeLabel}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">
                    {lang === 'fr' ? selectedProtocol.title : selectedProtocol.titleSw}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {selectedProtocol.dpsReference}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedProtocol(null)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scope & Role Info */}
              <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">
                    {lang === 'fr' ? 'Public Cible' : 'Wahusika'}
                  </span>
                  <span className="font-extrabold text-slate-800 mt-0.5 block">
                    {selectedProtocol.targetRole}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-slate-400 block">
                    {lang === 'fr' ? 'Niveau d\'Application' : 'Ngazi ya Utekelezaji'}
                  </span>
                  <span className="font-extrabold text-slate-800 mt-0.5 block">
                    {selectedProtocol.level}
                  </span>
                </div>
              </div>

              {/* Alert Criteria Banner */}
              <div className="bg-red-50 border border-red-200/80 rounded-2xl p-4 flex items-start space-x-3">
                <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-black text-red-900 block">
                    {lang === 'fr' ? 'Seuil d\'Alerte & Déclenchement Immédiat' : 'Kiwango cha Kutoa Tahadhari'}
                  </span>
                  <p className="text-xs text-red-800 font-medium mt-1 leading-relaxed">
                    {selectedProtocol.alertCriteria}
                  </p>
                </div>
              </div>

              {/* Step-by-Step Procedure */}
              <div className="space-y-3">
                <h4 className="font-black text-slate-900 text-sm flex items-center space-x-1.5">
                  <BookOpen className="w-4 h-4 text-red-600" />
                  <span>{lang === 'fr' ? 'Étapes Directives et Procédure Clinique' : 'Hatua za Kiutendaji'}</span>
                </h4>

                <div className="space-y-2.5">
                  {selectedProtocol.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-2xl border ${
                        step.alert 
                          ? 'bg-amber-50/60 border-amber-300 text-amber-950' 
                          : 'bg-white border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="font-extrabold text-xs flex items-center space-x-1.5">
                        {step.alert && <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
                        <span>{step.title}</span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* First-line Medication / Interventions */}
              <div className="space-y-2.5">
                <h4 className="font-black text-slate-900 text-sm flex items-center space-x-1.5">
                  <Stethoscope className="w-4 h-4 text-emerald-600" />
                  <span>{lang === 'fr' ? 'Mesures & Thérapeutique de Première Intention' : 'Matibabu na Hatua za Haraka'}</span>
                </h4>

                <div className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-4 space-y-2">
                  {selectedProtocol.treatment.map((t, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-emerald-950 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons: WhatsApp & Investigation trigger */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => handleShareProtocol(selectedProtocol)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-xs cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{lang === 'fr' ? 'Partager via WhatsApp' : 'Sambaza WhatsApp'}</span>
                </button>

                {onOpenInvestigation && (
                  <button
                    onClick={() => {
                      const proto = selectedProtocol;
                      setSelectedProtocol(null);
                      onOpenInvestigation(proto.id);
                    }}
                    className="flex-1 bg-[#991b1b] hover:bg-[#7f1d1d] active:scale-98 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow-xs cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{lang === 'fr' ? 'Ouvrir Fiche d\'Enquête' : 'Anza Uchunguzi'}</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
