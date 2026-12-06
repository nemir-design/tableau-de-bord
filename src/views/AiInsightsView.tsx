import React, { useState } from 'react';
import {
  Brain,
  Sparkles,
  AlertTriangle,
  Route,
  Users,
  Send,
  Calendar,
  CheckCircle2,
  TrendingDown,
  TrendingUp,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnimatedNumber,
  EASE_OUT_EXPO,
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export const AiInsightsView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'forecast' | 'zones' | 'routes' | 'behavior' | 'chat'>('overview');

  // Chatbot state
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string; time: string }>>([
    {
      sender: 'ai',
      text: 'Bonjour ! Je suis l’assistant IA d’Ecotri Bukavu. Je peux vous aider à analyser la salubrité urbaine, les risques de saturation, les performances des prestataires et les itinéraires optimaux.',
      time: '10:00',
    },
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const predefinedAnswers: Record<string, string> = {
    sale: 'Selon les modèles d’analyse de cette semaine, la commune de **Kadutu** présente la plus forte saturation (78%) en raison des activités denses autour de la Gare Routière et du Marché Central (+15% de signalements citoyens). Une action ciblée y est requise.',
    prestataire: 'D’après l’analyse IA, **Sani-Ville** (Bagira) affiche actuellement le score le plus fragile (45% d’exécution). Les facteurs identifiés sont un camion en panne récurrente et une rupture d’agents sur la zone de Cité Mwanga.',
    frequence: 'L’IA préconise d’augmenter la fréquence de collecte dans les secteurs suivants :\n• **Marché Central (Ibanda / Kadutu)** : passer de 2x à 3x/semaine.\n• **Gare Routière** : ajouter une rotation le samedi matin dès 6h00.\n• **Quartier Buhonga** : installer un bac intermédiaire pour éviter les dépôts sauvages nocturnes.',
    saturation: 'Pour demain, la zone à très fort risque de débordement est le **Marché Central d’Ibanda**, avec une prévision d’accumulation estimée à **12.4 Tonnes** (indice de confiance 92%). Recommandation : pré-positionner une benne d’appoint dès 14h00.',
    default: 'Je suis programmé pour vous assister sur les indicateurs de l’ONEC (Observatoire Numérique Environnemental, Climatique et Sanitaire de Bukavu) : cartographie des points noirs, bilans des pesées, conformité des prestataires et alertes inondations.',
  };

  const handleAsk = (query: string) => {
    setUserInput(query);
    handleSend(query);
  };

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || userInput).trim();
    if (!text) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = { sender: 'user' as const, text, time };
    setChatMessages((prev) => [...prev, newMsg]);
    setUserInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = predefinedAnswers.default;
      const lower = text.toLowerCase();
      if (lower.includes('sale') || lower.includes('critique') || lower.includes('commune')) {
        reply = predefinedAnswers.sale;
      } else if (lower.includes('prestataire') || lower.includes('faible') || lower.includes('performance')) {
        reply = predefinedAnswers.prestataire;
      } else if (lower.includes('fréquence') || lower.includes('augmenter') || lower.includes('passage')) {
        reply = predefinedAnswers.frequence;
      } else if (lower.includes('saturation') || lower.includes('demain') || lower.includes('risque')) {
        reply = predefinedAnswers.saturation;
      }

      setChatMessages((prev) => [...prev, { sender: 'ai', text: reply, time }]);
      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Banner */}
      <RevealBlock>
        <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 nova-gradient-animate nova-sheen text-white p-6 rounded-2xl shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-bold border border-purple-400/30 font-mono">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>Moteur Prédictif IA V2.4 Activé</span>
            </div>
            <h2 className="text-xl font-black">Supervision & Optimisation Prédictive de Bukavu</h2>
            <p className="text-xs text-purple-200">
              Détection automatique des anomalies, routage éco-responsable et modélisation des dépôts.
            </p>
          </div>

          <div className="flex gap-3 text-center">
            <div className="bg-white/10 p-3 rounded-xl border border-white/10">
              <span className="text-2xl font-black text-emerald-400">
                <AnimatedNumber value={87} suffix="%" />
              </span>
              <span className="text-[10px] text-slate-300 block uppercase font-semibold">Précision IA</span>
            </div>
            <div className="bg-white/10 p-3 rounded-xl border border-white/10">
              <span className="text-2xl font-black text-amber-400">
                <AnimatedNumber value={-18} suffix="%" />
              </span>
              <span className="text-[10px] text-slate-300 block uppercase font-semibold">Carburant</span>
            </div>
          </div>
        </div>
      </RevealBlock>

      {/* Tabs Menu */}
      <div className="flex gap-2 overflow-x-auto pb-1 border-b border-slate-200">
        {[
          { id: 'overview', label: 'Aperçu Général' },
          { id: 'forecast', label: 'Prévisions 7 Jours' },
          { id: 'zones', label: 'Zones Critiques' },
          { id: 'routes', label: 'Itinéraires Optimisés' },
          { id: 'behavior', label: 'Comportement Citoyen' },
          { id: 'chat', label: 'Assistant IA Direct' },
        ].map((t) => {
          const isActive = activeSubTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveSubTab(t.id as any)}
              className={`relative px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors z-10 ${
                isActive ? 'text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="ai-subtab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-purple-600 rounded-xl shadow-xs -z-10"
                />
              )}
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content with AnimatePresence */}
      <AnimatePresence mode="wait">
      {activeSubTab === 'overview' && (
        <motion.div
          key="overview"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="space-y-6"
        >
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4" staggerChildren={0.06}>
            <StaggerItem hoverLift className="bg-white p-4 rounded-2xl border border-red-200 bg-red-50/20 space-y-1">
              <span className="text-xs text-red-700 font-bold block uppercase">Zones Critiques</span>
              <div className="text-3xl font-black text-red-600">
                <AnimatedNumber value={3} />
              </div>
              <span className="text-[11px] text-slate-500 font-medium">+1 détectée hier</span>
            </StaggerItem>
            <StaggerItem hoverLift className="bg-white p-4 rounded-2xl border border-purple-200 bg-purple-50/20 space-y-1">
              <span className="text-xs text-purple-700 font-bold block uppercase">Précision Modèle</span>
              <div className="text-3xl font-black text-purple-700">
                <AnimatedNumber value={87} suffix="%" />
              </div>
              <span className="text-[11px] text-slate-500 font-medium">Test de corrélation pesée</span>
            </StaggerItem>
            <StaggerItem hoverLift className="bg-white p-4 rounded-2xl border border-emerald-200 bg-emerald-50/20 space-y-1">
              <span className="text-xs text-emerald-700 font-bold block uppercase">Gain Carburant</span>
              <div className="text-3xl font-black text-emerald-700">
                <AnimatedNumber value={18} suffix="%" />
              </div>
              <span className="text-[11px] text-slate-500 font-medium">Itinéraires optimisés</span>
            </StaggerItem>
            <StaggerItem hoverLift className="bg-white p-4 rounded-2xl border border-amber-200 bg-amber-50/20 space-y-1">
              <span className="text-xs text-amber-700 font-bold block uppercase">Anomalies Nocturnes</span>
              <div className="text-3xl font-black text-amber-600">
                <AnimatedNumber value={12} />
              </div>
              <span className="text-[11px] text-slate-500 font-medium">Signalements dépôts tardifs</span>
            </StaggerItem>
          </StaggerContainer>

          {/* Recommendations Cards */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3" delayChildren={0.1} staggerChildren={0.06}>
            <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 shadow-xs">
              <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold uppercase">
                Fréquence
              </span>
              <h4 className="text-sm font-bold text-slate-900">Marché Central</h4>
              <p className="text-xs text-slate-500">Augmenter la fréquence de 2x à 3x/semaine pour éviter les débordements du vendredi.</p>
            </StaggerItem>
            <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 shadow-xs">
              <span className="text-[10px] bg-red-100 text-red-800 px-2 py-0.5 rounded font-bold uppercase">
                Urgence
              </span>
              <h4 className="text-sm font-bold text-slate-900">Gare Routière</h4>
              <p className="text-xs text-slate-500">Affecter un camion benne d'appoint ce samedi dès 6h00 pour désencombrer les voies d'accès.</p>
            </StaggerItem>
            <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 shadow-xs">
              <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-bold uppercase">
                Calendrier
              </span>
              <h4 className="text-sm font-bold text-slate-900">Mardi & Vendredi</h4>
              <p className="text-xs text-slate-500">Créneaux optimaux où la participation des ménages est supérieure de 15%.</p>
            </StaggerItem>
            <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 shadow-xs">
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold uppercase">
                Valorisation
              </span>
              <h4 className="text-sm font-bold text-slate-900">+22% Recyclage</h4>
              <p className="text-xs text-slate-500">Potentiel élevé de plastique rigide identifié sur le secteur Ibanda Plateau.</p>
            </StaggerItem>
          </StaggerContainer>
        </motion.div>
      )}

      {/* Tab 2: Forecast */}
      {activeSubTab === 'forecast' && (
        <motion.div
          key="forecast"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4"
        >
          <h3 className="text-sm font-bold text-slate-900">Prévisions d'Accumulation sur les 7 Prochains Jours</h3>
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3" staggerChildren={0.05}>
            {[
              { day: 'Mardi 30 Avr', tonnage: '12.4 T', risk: 'Critique', color: 'text-red-600 bg-red-50', conf: '92%', note: 'Jour de marché' },
              { day: 'Mercredi 1 Mai', tonnage: '9.8 T', risk: 'Élevé', color: 'text-amber-600 bg-amber-50', conf: '89%', note: 'Post-marché' },
              { day: 'Jeudi 2 Mai', tonnage: '7.2 T', risk: 'Normal', color: 'text-emerald-600 bg-emerald-50', conf: '94%', note: 'Flux stabilisé' },
              { day: 'Vendredi 3 Mai', tonnage: '10.1 T', risk: 'Élevé', color: 'text-amber-600 bg-amber-50', conf: '87%', note: 'Deuxième marché' },
              { day: 'Samedi 4 Mai', tonnage: '6.8 T', risk: 'Normal', color: 'text-emerald-600 bg-emerald-50', conf: '91%', note: 'Salongo matin' },
              { day: 'Dimanche 5 Mai', tonnage: '5.4 T', risk: 'Faible', color: 'text-emerald-600 bg-emerald-50', conf: '88%', note: 'Minimum hebdo' },
            ].map((f, i) => (
              <StaggerItem hoverLift key={i} className="p-3.5 rounded-xl border border-slate-200 text-center space-y-1">
                <span className="text-xs font-semibold text-slate-500 block">{f.day}</span>
                <div className="text-xl font-black text-slate-900 tabular-nums">{f.tonnage}</div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full inline-block ${f.color}`}>
                  {f.risk}
                </span>
                <div className="text-[10px] text-slate-400 pt-1">Confiance: {f.conf}</div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </motion.div>
      )}

      {/* Tab 3: Zones Critiques */}
      {activeSubTab === 'zones' && (
        <motion.div
          key="zones"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        >
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4" staggerChildren={0.07}>
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-red-200 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-slate-900 text-sm">Marché Central (Ibanda)</h4>
              <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded font-bold">92% Risque</span>
            </div>
            <div className="space-y-1 text-xs text-slate-600">
              <p>• Historique de débordement : Élevé</p>
              <p>• Fréquence de collecte actuelle : 2x/Semaine (insuffisant)</p>
              <p>• Déchets dominants : Organiques & emballages plastiques</p>
            </div>
            <span className="text-[11px] font-bold text-red-600 block">Action : Reroutage prioritaire requis</span>
          </StaggerItem>

          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-amber-200 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-slate-900 text-sm">Gare Routière (Kadutu)</h4>
              <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold">78% Risque</span>
            </div>
            <div className="space-y-1 text-xs text-slate-600">
              <p>• Historique : Fréquents dépôts sauvages en bord de chaussée</p>
              <p>• Population flottante dense</p>
              <p>• Prévision d'accumulation : +8% cette semaine</p>
            </div>
            <span className="text-[11px] font-bold text-amber-700 block">Action : Sensibilisation chauffeurs & commerces</span>
          </StaggerItem>

          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-slate-900 text-sm">Blvd du 24 Novembre</h4>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold">45% Normal</span>
            </div>
            <div className="space-y-1 text-xs text-slate-600">
              <p>• Statut : Flux maîtrisé par EcoClean SA</p>
              <p>• Fréquence : Quotidienne</p>
              <p>• Prévision : Stable</p>
            </div>
            <span className="text-[11px] font-bold text-emerald-700 block">Action : Maintien du protocole actuel</span>
          </StaggerItem>
        </StaggerContainer>
        </motion.div>
      )}

      {/* Tab 4: Routes */}
      {activeSubTab === 'routes' && (
        <motion.div
          key="routes"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        >
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4" staggerChildren={0.07}>
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-slate-900 text-sm">Circuit Ibanda Matin (Camion B-02)</h4>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">-22% km</span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-slate-50 p-2 rounded-lg"><strong>45 km</strong><span className="text-[10px] text-slate-400 block">Distance</span></div>
              <div className="bg-slate-50 p-2 rounded-lg"><strong>2h 15</strong><span className="text-[10px] text-slate-400 block">Durée</span></div>
              <div className="bg-slate-50 p-2 rounded-lg"><strong>8</strong><span className="text-[10px] text-slate-400 block">Points</span></div>
              <div className="bg-slate-50 p-2 rounded-lg"><strong className="text-emerald-700">12 400 FC</strong><span className="text-[10px] text-slate-400 block">Carburant</span></div>
            </div>
            <p className="text-xs text-slate-500">Trajet recalculé par algorithme de graphes pour éviter les embouteillages du rond-point Major Vangu.</p>
          </StaggerItem>

          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-slate-900 text-sm">Circuit Kadutu Après-midi (Camion K-01)</h4>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">-15% km</span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-slate-50 p-2 rounded-lg"><strong>38 km</strong><span className="text-[10px] text-slate-400 block">Distance</span></div>
              <div className="bg-slate-50 p-2 rounded-lg"><strong>1h 45</strong><span className="text-[10px] text-slate-400 block">Durée</span></div>
              <div className="bg-slate-50 p-2 rounded-lg"><strong>6</strong><span className="text-[10px] text-slate-400 block">Points</span></div>
              <div className="bg-slate-50 p-2 rounded-lg"><strong className="text-emerald-700">9 800 FC</strong><span className="text-[10px] text-slate-400 block">Carburant</span></div>
            </div>
            <p className="text-xs text-slate-500">Évite les passages simultanés lors des heures de pointe du marché central.</p>
          </StaggerItem>
        </StaggerContainer>
        </motion.div>
      )}

      {/* Tab 5: Behavior */}
      {activeSubTab === 'behavior' && (
        <motion.div
          key="behavior"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm">Dépôts Sauvages Anormaux par Secteur</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2 rounded bg-red-50 text-red-900 font-semibold">
                <span>Quartier Buhonga</span>
                <span>+45% anomalies</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-amber-50 text-amber-900 font-semibold">
                <span>Avenue du Commerce</span>
                <span>+32% anomalies</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-slate-50 text-slate-700">
                <span>Cité Maendeleo</span>
                <span>+18% anomalies</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="font-bold text-slate-900 text-sm">Créneaux Horaires de Dépôts Irréguliers</h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between p-2 rounded bg-red-50 text-red-900 font-semibold">
                <span>22h00 - 00h00 (Nuit)</span>
                <span>+67% de récurrence</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-amber-50 text-amber-900 font-semibold">
                <span>05h00 - 06h00 (Aube)</span>
                <span>+28% de récurrence</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-emerald-50 text-emerald-800">
                <span>08h00 - 10h00 (Collecte conforme)</span>
                <span>Normal & respecté</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tab 6: Interactive Chatbot */}
      {activeSubTab === 'chat' && (
        <motion.div
          key="chat"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[520px]"
        >
          <div className="bg-gradient-to-r from-purple-700 to-indigo-800 nova-sheen text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <Brain className="w-4 h-4 text-purple-200" />
              </div>
              <div>
                <h4 className="font-bold text-xs leading-none">Assistant IA Ecotri Bukavu</h4>
                <span className="text-[10px] text-purple-200 font-medium">Connecté à la base de données municipale</span>
              </div>
            </div>
            <span className="text-[10px] bg-emerald-400/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-400/30">
              En ligne
            </span>
          </div>

          {/* Quick Queries Buttons */}
          <div className="p-3 bg-slate-50 border-b border-slate-200 flex gap-2 overflow-x-auto text-[11px] font-semibold text-slate-700">
            <button
              onClick={() => handleAsk('Quelle commune est la plus sale cette semaine ?')}
              className="px-2.5 py-1 bg-white hover:bg-purple-50 rounded-lg border border-slate-200 whitespace-nowrap transition"
            >
              Quelle commune est la plus sale ?
            </button>
            <button
              onClick={() => handleAsk('Quel prestataire est le moins performant ?')}
              className="px-2.5 py-1 bg-white hover:bg-purple-50 rounded-lg border border-slate-200 whitespace-nowrap transition"
            >
              Prestataire le moins performant ?
            </button>
            <button
              onClick={() => handleAsk('Où faut-il augmenter la fréquence de collecte ?')}
              className="px-2.5 py-1 bg-white hover:bg-purple-50 rounded-lg border border-slate-200 whitespace-nowrap transition"
            >
              Où augmenter la fréquence ?
            </button>
            <button
              onClick={() => handleAsk('Quelle zone risque une saturation demain ?')}
              className="px-2.5 py-1 bg-white hover:bg-purple-50 rounded-lg border border-slate-200 whitespace-nowrap transition"
            >
              Zone à risque saturation demain ?
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            <AnimatePresence initial={false}>
              {chatMessages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`p-3 rounded-2xl max-w-[80%] text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-purple-600 text-white rounded-tr-none'
                        : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200/60'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.time}</span>
                </motion.div>
              ))}
            </AnimatePresence>
            {isTyping && (
              <div className="flex items-center gap-1.5 text-xs text-purple-600 font-semibold p-2">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>L'IA analyse les rapports communaux...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3 border-t border-slate-200 bg-white flex gap-2">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Posez une question sur les déchets, camions ou quartiers..."
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleSend()}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Envoyer</span>
            </motion.button>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
};
