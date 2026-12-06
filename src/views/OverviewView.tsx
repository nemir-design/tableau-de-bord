import React, { useState, useEffect, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { MapView } from '../components/MapView';
import { DispatchTicket } from '../types';
import { initialDispatchTickets } from '../data/initialDispatchTickets';
import { initialActionPlans, initialDecisionReports, initialStrategicRecommendations } from '../data/decisionData';
import { subscribeToDispatchTickets } from '../firebase/firestoreService';
import {
  Users,
  CheckCircle2,
  Trash2,
  Clock,
  TrendingUp,
  Building2,
  ShieldCheck,
  ChevronRight,
  ArrowUpRight,
  Compass,
  BarChart3,
  BadgeAlert,
  Radio,
  Sparkles,
  HeartPulse,
  ClipboardList,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  AnimatedNumber,
  AnimatedProgressBar,
  AnimatedRingGauge,
  AnimatedSparkline,
  EASE_OUT_EXPO,
  RevealBlock,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export const OverviewView: React.FC = () => {
  const {
    store,
    setCurrentPage,
    cityHouseholds,
    cityBusinesses,
    nyumbaKumiUnits = [],
    professionalNetworks = [],
    nyumbaKumiRequests = [],
    nyumbaKumiInterventions = [],
  } = useStore();
  const { dashboard, logistics, alerts } = store;

  const [dispatchTickets, setDispatchTickets] = useState<DispatchTicket[]>(initialDispatchTickets);

  useEffect(() => {
    const unsubscribe = subscribeToDispatchTickets((remoteTickets) => {
      if (remoteTickets && remoteTickets.length > 0) {
        setDispatchTickets(remoteTickets);
      }
    });
    return () => unsubscribe();
  }, []);

  const complaintCounts = useMemo(() => {
    const signales =
      dispatchTickets.filter((t) => t.status === 'nouveau' || t.status === 'en_attente').length +
      alerts.length;
    const enCours = dispatchTickets.filter(
      (t) => t.status === 'affecte' || t.status === 'en_cours' || t.status === 'preuve_soumise'
    ).length;
    const clotures = dispatchTickets.filter((t) => t.status === 'valide').length;
    const tous = signales + enCours + clotures;
    const resolutionPct = tous > 0 ? Math.round((clotures / tous) * 100) : 0;
    return { tous, signales, enCours, clotures, resolutionPct };
  }, [dispatchTickets, alerts]);

  const decisionCounts = useMemo(() => {
    const reportsCount = initialDecisionReports.length;
    const actionsCount = initialActionPlans.length;
    const recommendationsCount = initialStrategicRecommendations.length;
    const totalBudgetUsd = initialActionPlans.reduce((acc, a) => acc + (a.budgetEstime || 0), 0);
    return { reportsCount, actionsCount, recommendationsCount, totalBudgetUsd };
  }, []);

  const nkTotals = useMemo(() => {
    const units = nyumbaKumiUnits.length;
    const households = nyumbaKumiUnits.reduce((acc, u) => acc + (u.nombreMenages || 10), 0);
    const capKg = nyumbaKumiUnits.reduce((acc, u) => acc + u.capacitePeseeMenagesKgSemaine, 0);
    const entKg = nyumbaKumiUnits.reduce((acc, u) => acc + u.peseeEntrepriseKgSemaine, 0);
    const pendingReq = nyumbaKumiRequests.filter((r) => r.statut !== 'Traitée').length;
    return { units, households, capKg, entKg, pendingReq };
  }, [nyumbaKumiUnits, nyumbaKumiRequests]);

  // Waste types distribution
  const wasteTypes = [
    { label: 'Organique (Compost & Biogaz)', pct: 35, tonnage: Math.round(dashboard.tonnageMois * 0.35), color: '#10b981', desc: 'Marchés et déchets ménagers fermentescibles' },
    { label: 'Plastiques (PET, PEHD, Sachets)', pct: 28, tonnage: Math.round(dashboard.tonnageMois * 0.28), color: '#3b82f6', desc: 'Bouteilles, flacons et emballages récupérés' },
    { label: 'Cartons & Papiers', pct: 18, tonnage: Math.round(dashboard.tonnageMois * 0.18), color: '#f59e0b', desc: 'Emballages commerces & bureaux' },
    { label: 'Verre & Flaconnage', pct: 10, tonnage: Math.round(dashboard.tonnageMois * 0.10), color: '#06b6d4', desc: 'Consignes et verre valorisable' },
    { label: 'Métaux & Ferrailles', pct: 5, tonnage: Math.round(dashboard.tonnageMois * 0.05), color: '#8b5cf6', desc: 'Aluminium et ferrailles revendus aux forges' },
    { label: 'Déchets Résiduels', pct: 4, tonnage: Math.round(dashboard.tonnageMois * 0.04), color: '#94a3b8', desc: 'Non recyclables enfouis sous contrôle' },
  ];

  return (
    <div className="space-y-6 pb-14 text-slate-800">
      {/* ================= BARRE SUPÉRIEURE DE L'OBSERVATOIRE NOVA ================= */}
      <RevealBlock delay={0}>
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 nova-gradient-animate nova-sheen text-white p-5 sm:p-6 rounded-3xl shadow-sm border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] font-black tracking-wider uppercase">
                <Sparkles className="w-3 h-3 text-blue-400" />
                NOVA Dashboard Décisionnel
              </span>
              <span className="text-xs text-slate-400 font-medium">
                Centralisation & Transformation Décisionnelle
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Observatoire Numérique de Gestion des Déchets et de la Santé
            </h1>

            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              NOVA Dashboard Décisionnel collecte, centralise, analyse et transforme les données liées aux déchets et à la santé afin d'améliorer la gestion opérationnelle et la prise de décision publique à Bukavu.
            </p>
          </div>

          {/* Boutons d'accès direct aux pôles */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCurrentPage('dispatch')}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition"
            >
              <Radio className="w-3.5 h-3.5 text-blue-200" />
              <span>Pôle 1 : Dispatch</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCurrentPage('sanitary')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-bold transition"
            >
              <HeartPulse className="w-3.5 h-3.5" />
              <span>Pôle 2 : Santé</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCurrentPage('city-registry')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-xs"
            >
              <ClipboardList className="w-3.5 h-3.5" />
              <span>Registre de la Ville ({cityHouseholds.length + cityBusinesses.length})</span>
            </motion.button>
          </div>
        </div>
      </RevealBlock>

      {/* ================= 3 GRANDS PÔLES DE NOVA (CARTES SYNTHÈSES) ================= */}
      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-3 gap-4" staggerChildren={0.06}>
        {/* Pôle 1 */}
        <StaggerItem
          hoverLift
          onClick={() => setCurrentPage('dispatch')}
          className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-blue-600 flex items-center gap-1">
                <Trash2 className="w-3.5 h-3.5" />
                1. Déchets & Assainissement
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Ménages, collecte, entreprises, équipes terrain, pesées et traçabilité des dépôts.
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900">
              <AnimatedNumber value={dashboard.tonnageJour} decimals={1} suffix=" T/jour" />
            </span>
            <span className="text-[11px] text-blue-600 font-bold group-hover:translate-x-0.5 transition-transform">Consulter ➔</span>
          </div>
        </StaggerItem>

        {/* Pôle 2 */}
        <StaggerItem
          hoverLift
          onClick={() => setCurrentPage('sanitary')}
          className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-rose-300 hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-rose-600 flex items-center gap-1">
                <HeartPulse className="w-3.5 h-3.5" />
                2. Santé
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Relais communautaires, signalements sanitaires, maladies observées et alertes.
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-rose-700">4 Foyers suivis</span>
            <span className="text-[11px] text-rose-600 font-bold group-hover:translate-x-0.5 transition-transform">Consulter ➔</span>
          </div>
        </StaggerItem>

        {/* Pôle 3 */}
        <StaggerItem
          hoverLift
          onClick={() => setCurrentPage('decision-support')}
          className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-amber-300 hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-600 flex items-center gap-1">
                <BarChart3 className="w-3.5 h-3.5" />
                3. Gouvernance & Données
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Dashboard central, cartographie, indicateurs territoriaux et aide à la décision.
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900">3 Communes couvertes</span>
            <span className="text-[11px] text-amber-600 font-bold group-hover:translate-x-0.5 transition-transform">Consulter ➔</span>
          </div>
        </StaggerItem>
      </StaggerContainer>

      {/* ================= REGISTRE URBAIN & RECENSEMENT (MÉNAGES & ENTREPRISES) ================= */}
      <RevealBlock delay={0.1}>
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 nova-gradient-animate nova-sheen text-white p-5 rounded-2xl border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center shrink-0">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                  Recensement Urbain Cadastral & Salubrité
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Registre Actif
                </span>
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">
                Registre Officiel de la Ville : <AnimatedNumber value={cityHouseholds.length} /> Ménages & <AnimatedNumber value={cityBusinesses.length} /> Entreprises recensés
              </h3>
              <p className="text-xs text-slate-300 mt-1 max-w-xl">
                Identification des abonnés, parcelles et commerces assujettis à la salubrité urbaine à travers Ibanda, Kadutu et Bagira.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCurrentPage('city-registry')}
              className="flex-1 md:flex-initial px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Ouvrir le Registre de la Ville</span>
            </motion.button>
          </div>
        </div>
      </RevealBlock>

      {/* ================= SYNTHÈSE NYUMBA KUMI (10 MÉNAGES), RÉSEAUX PRO & PESÉES ================= */}
      <RevealBlock delay={0.14}>
        <div className="bg-white dark:bg-[#1e2027] nova-card-hover p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-bold text-blue-600 dark:text-blue-400">Cellules Nyumba Kumi (10 ménages)</span>
              <span aria-hidden="true">·</span>
              <span>Ibanda, Kadutu & Bagira</span>
              <span aria-hidden="true">·</span>
              <span>{professionalNetworks.length} réseaux professionnels</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              <AnimatedNumber value={nkTotals.units} /> Chefs Nyumba Kumi encadrant <AnimatedNumber value={nkTotals.households} /> ménages
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              Capacité pesée ménages : <strong><AnimatedNumber value={nkTotals.capKg} suffix=" kg/sem" /></strong> vs Pesées entreprises : <strong className="text-emerald-600 dark:text-emerald-400"><AnimatedNumber value={nkTotals.entKg} suffix=" kg/sem" /></strong> · {nkTotals.pendingReq} demandes en suivi · {nyumbaKumiInterventions.length} interventions
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setCurrentPage('nyumba-kumi')}
            className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-slate-800 dark:hover:bg-blue-700 text-white text-xs font-semibold transition flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <Users className="w-4 h-4" />
            <span>Gérer les Nyumba Kumi & Pesées</span>
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </RevealBlock>

      {/* ================= TABLEAU DE BORD DES VOLUMES & TONNAGES EN TEMPS RÉEL ================= */}
      <div>
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-5 bg-blue-600 rounded-full"></div>
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-700">
              Indicateurs de Tonnage & Rythme de Collecte Métropolitaine
            </h2>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            Cumuls journaliers, hebdomadaires, mensuels et annuels
          </span>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" staggerChildren={0.065}>
          {/* Card 1: Tonnage par Jour */}
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-blue-300 hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Tonnage Journalier
                </span>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <Trash2 className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  <AnimatedNumber value={dashboard.tonnageJour} decimals={1} />
                </span>
                <span className="text-xs font-bold text-slate-500">Tonnes / Jour</span>
                <span className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  +3.2%
                </span>
              </div>

              <div className="mt-3">
                <AnimatedSparkline
                  data={[31.4, 33.0, 32.1, 34.8, 35.6, 36.2, dashboard.tonnageJour || 37.4]}
                  color="#2563eb"
                  delay={0.12}
                />
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Volume moyen collecté quotidiennement à travers les 3 communes urbaines.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Équivalent rotations :</span>
              <strong className="text-slate-800 font-bold">~5 camions-bennes 8T / jour</strong>
            </div>
          </StaggerItem>

          {/* Card 2: Tonnage par Semaine */}
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-indigo-300 hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Tonnage Hebdomadaire
                </span>
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  <AnimatedNumber value={dashboard.tonnageSemaine} decimals={1} />
                </span>
                <span className="text-xs font-bold text-slate-500">Tonnes / Sem.</span>
                <span className="ml-auto text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                  S-36 Active
                </span>
              </div>

              <div className="mt-3">
                <AnimatedSparkline
                  data={[224, 232, 241, 238, 250, 255, dashboard.tonnageSemaine || 261.8]}
                  color="#4f46e5"
                  delay={0.2}
                />
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Cumul glissant des 7 derniers jours d'évacuation vers les centres de transfert et Mudaka.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Moyenne par rotation :</span>
              <strong className="text-slate-800 font-bold">~33 rotations acheminées</strong>
            </div>
          </StaggerItem>

          {/* Card 3: Tonnage Mensuel Évacué (1 122 T) */}
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-emerald-300 hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Tonnage Mensuel
                </span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  <AnimatedNumber value={dashboard.tonnageMois} />
                </span>
                <span className="text-xs font-bold text-slate-500">Tonnes</span>
                <span className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  86.3% maîtrisé
                </span>
              </div>

              <div className="mt-3">
                <AnimatedSparkline
                  data={[940, 985, 1020, 1045, 1080, 1104, dashboard.tonnageMois || 1122]}
                  color="#10b981"
                  delay={0.28}
                />
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                86.3% du gisement urbain maîtrisé sur ~1 300 T produites chaque mois par la ville.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Rotations décharge :</span>
              <strong className="text-slate-800 font-bold">~140 rotations de 8T</strong>
            </div>
          </StaggerItem>

          {/* Card 4: Tonnage Annuel Projeté */}
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-purple-300 hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Projection Annuelle
                </span>
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  <BarChart3 className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  <AnimatedNumber value={dashboard.tonnageAn} />
                </span>
                <span className="text-xs font-bold text-slate-500">T / An</span>
                <span className="ml-auto text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                  Exercice 2026
                </span>
              </div>

              <div className="mt-3">
                <AnimatedSparkline
                  data={[11200, 11900, 12300, 12800, 13100, 13320, dashboard.tonnageAn || 13464]}
                  color="#8b5cf6"
                  delay={0.36}
                />
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Capacité d'absorption annuelle globale de l'agglomération de Bukavu.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Taux de valorisation cible :</span>
              <strong className="text-purple-900 font-bold">40% recyclé ou composté</strong>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>

      {/* ================= GESTION DES MÉNAGES, COMMERCES & VIGILANCE ================= */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4" delayChildren={0.14} staggerChildren={0.07}>
        {/* Card 5: Ménages Abonnés */}
        <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-teal-300 hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                Ménages Abonnés
              </span>
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                <Users className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900 tracking-tight">
                    <AnimatedNumber value={dashboard.abonnes} />
                  </span>
                </div>
                <span className="inline-block mt-1 text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                  +{dashboard.nouveauxMois.toLocaleString('fr-FR')} ce mois
                </span>
              </div>
              <AnimatedRingGauge percent={dashboard.tauxActif} color="#0d9488" size={56} />
            </div>

            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              Foyers raccordés aux circuits de collecte réguliers de leurs quartiers.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-[11px] text-slate-500">
            <div className="flex items-center justify-between">
              <span>Taux de couverture active :</span>
              <strong className="text-slate-800 font-bold tabular-nums">{dashboard.tauxActif}% des ménages</strong>
            </div>
            <AnimatedProgressBar percent={dashboard.tauxActif} barClassName="bg-teal-500 h-full rounded-full" className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden" />
          </div>
        </StaggerItem>

        {/* Card 6: Commerces & Prestataires */}
        <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-orange-300 hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                Commerces & Prestataires
              </span>
              <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                <Building2 className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-slate-900 tracking-tight">
                    <AnimatedNumber value={dashboard.commercants} />
                  </span>
                  <span className="text-xs font-bold text-slate-500">Commerces</span>
                </div>
                <span className="inline-block mt-1 text-xs font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                  {dashboard.prestataires} Concessionnaires
                </span>
              </div>
              <AnimatedRingGauge percent={91} color="#ea580c" size={56} />
            </div>

            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              Opérateurs agréés assurant la collecte des déchets commerciaux et industriels.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-[11px] text-slate-500">
            <div className="flex items-center justify-between">
              <span>Marchés conventionnés :</span>
              <strong className="text-slate-800 font-bold">{dashboard.marches} grands marchés</strong>
            </div>
            <AnimatedProgressBar percent={91} barClassName="bg-orange-500 h-full rounded-full" className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden" />
          </div>
        </StaggerItem>

        {/* Card 7: Vigilance Sanitaire & RECO */}
        <StaggerItem
          hoverLift
          onClick={() => setCurrentPage('sanitary')}
          className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-rose-300 hover:shadow-md transition cursor-pointer flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                Veille Sanitaire & RECOs
              </span>
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                <HeartPulse className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3">
              <div>
                <span className="text-2xl font-black text-rose-700 tracking-tight block">
                  <AnimatedNumber value={(store.manual?.sanitarySurveillance?.length ?? 0) + (store.sanitaryReports?.length ?? 0)} suffix=" Rapports" />
                </span>
                <span className="inline-block mt-1 text-xs font-bold text-rose-800 bg-rose-100 px-2 py-0.5 rounded-md">
                  Réseau RECO Actif
                </span>
              </div>
              <AnimatedRingGauge percent={88} color="#e11d48" size={56} />
            </div>

            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              Surveillance épidémiologique reliée aux zones de dépôts sauvages et points d’eau.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-[11px] text-slate-500">
            <div className="flex items-center justify-between">
              <span>Zones couvertes :</span>
              <strong className="text-rose-700 font-bold">Ibanda, Kadutu & Bagira</strong>
            </div>
            <AnimatedProgressBar percent={88} barClassName="bg-rose-500 h-full rounded-full" className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden" />
          </div>
        </StaggerItem>
      </StaggerContainer>

      {/* ================= NIVEAU 3 : VOLET OPÉRATIONNEL (SIG, INTERVENTIONS & ALERTES SANITAIRES) ================= */}
      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Colonne Gauche (8 cols) : Carte SIG Interactive */}
          <div className="lg:col-span-8 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-4 bg-blue-600 rounded-full"></div>
                  <h3 className="text-sm font-black text-slate-900 uppercase">
                    Supervision Géoréférencée SIG — Ville de Bukavu
                  </h3>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Cartographie des points d’apport volontaire, embouchures lacustres et circuits des bennes
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                  18 Véhicules tracés par GPS
                </span>
              </div>
            </div>

            <MapView height="420px" showSigStats={true} showLinks={true} />
          </div>

          {/* Colonne Droite (4 cols) : Panneau Synthèse Plaintes & Signalements */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div className="flex justify-between items-start pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-sm font-black text-slate-900 uppercase flex items-center gap-2">
                      <BadgeAlert className="w-4 h-4 text-amber-500" />
                      <span>Plaintes & Signalements</span>
                    </h3>
                    <span className="text-[11px] text-slate-500">
                      Vue synthétique — Accès direct au centre de traitement
                    </span>
                  </div>
                  <span className="text-[10px] bg-rose-100 text-rose-800 border border-rose-200 px-2.5 py-0.5 rounded-full font-black tabular-nums shrink-0">
                    <AnimatedNumber value={complaintCounts.signales + complaintCounts.enCours} /> Actifs
                  </span>
                </div>

                {/* Compteurs numériques synthétiques */}
                <div className="grid grid-cols-2 gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentPage('dispatch')}
                    className="p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/80 text-left transition-colors"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                      Tous
                    </span>
                    <div className="text-2xl font-black text-slate-900 mt-1">
                      <AnimatedNumber value={complaintCounts.tous} />
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">Dossiers enregistrés</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentPage('dispatch')}
                    className="p-3.5 rounded-xl bg-rose-50/70 hover:bg-rose-50 border border-rose-200/80 text-left transition-colors"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-rose-700 block">
                      Signalés
                    </span>
                    <div className="text-2xl font-black text-rose-700 mt-1">
                      <AnimatedNumber value={complaintCounts.signales} />
                    </div>
                    <span className="text-[10px] text-rose-600/90 font-medium">En attente de triage</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentPage('dispatch')}
                    className="p-3.5 rounded-xl bg-amber-50/70 hover:bg-amber-50 border border-amber-200/80 text-left transition-colors"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 block">
                      En cours
                    </span>
                    <div className="text-2xl font-black text-amber-700 mt-1">
                      <AnimatedNumber value={complaintCounts.enCours} />
                    </div>
                    <span className="text-[10px] text-amber-700/80 font-medium">Interventions actives</span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentPage('dispatch')}
                    className="p-3.5 rounded-xl bg-emerald-50/70 hover:bg-emerald-50 border border-emerald-200/80 text-left transition-colors"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">
                      Clôturés
                    </span>
                    <div className="text-2xl font-black text-emerald-700 mt-1">
                      <AnimatedNumber value={complaintCounts.clotures} />
                    </div>
                    <span className="text-[10px] text-emerald-700/80 font-medium">Validés & archivés</span>
                  </motion.button>
                </div>

                {/* Taux de clôture */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-600 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      Taux de clôture des plaintes
                    </span>
                    <strong className="font-black text-slate-900 tabular-nums">
                      <AnimatedNumber value={complaintCounts.resolutionPct} suffix="%" />
                    </strong>
                  </div>
                  <AnimatedProgressBar
                    percent={complaintCounts.resolutionPct}
                    inView
                    barClassName="bg-emerald-500 h-full rounded-full"
                    className="w-full h-2 rounded-full bg-slate-200 overflow-hidden"
                  />
                </div>
              </div>

              {/* Bouton unique vers le centre complet des plaintes */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentPage('dispatch')}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition flex items-center justify-center gap-2"
              >
                <Radio className="w-4 h-4 text-blue-300" />
                <span>Accéder aux Plaintes & Dispatch</span>
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ================= SECTION AIDE À LA DÉCISION & RAPPORTS STRATÉGIQUES ================= */}
      <ScrollReveal>
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 nova-gradient-animate nova-sheen rounded-2xl p-6 text-white shadow-lg border border-blue-900/60 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 flex-1 w-full">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400"></span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                Orientation Exécutive
              </span>
              <span className="text-xs text-slate-400">Dossiers d'Arbitrage Municipal</span>
            </div>
            <h3 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
              <span>Aide à la Décision, Arbitrage Budgétaire & Plans d'Action d'Assainissement</span>
              <Compass className="w-5 h-5 text-blue-400 shrink-0" />
            </h3>

            {/* Indicateurs numériques */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <div className="text-xl font-black text-white">
                  <AnimatedNumber value={decisionCounts.reportsCount} />
                </div>
                <div className="text-[11px] text-slate-300 font-medium">Rapports d'audit</div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <div className="text-xl font-black text-amber-300">
                  <AnimatedNumber value={decisionCounts.actionsCount} />
                </div>
                <div className="text-[11px] text-slate-300 font-medium">Plans d'action</div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <div className="text-xl font-black text-emerald-300">
                  <AnimatedNumber value={decisionCounts.recommendationsCount} />
                </div>
                <div className="text-[11px] text-slate-300 font-medium">Recommandations IA</div>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
                <div className="text-xl font-black text-blue-300">
                  <AnimatedNumber value={decisionCounts.totalBudgetUsd} suffix=" $" />
                </div>
                <div className="text-[11px] text-slate-300 font-medium">Budget arbitré</div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-1 text-xs text-slate-300 flex-wrap">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                Contrôlé par l'Administration ONEC
              </span>
            </div>
          </div>

          <div className="shrink-0 w-full lg:w-auto">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setCurrentPage('decision-support')}
              className="w-full lg:w-auto px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4" />
              <span>Consulter les Plans d'Action & Arbitrages</span>
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </ScrollReveal>

      {/* ================= CONTRÔLE CONTRACTUEL DES CONCESSIONNAIRES DÉLÉGUÉS ================= */}
      <ScrollReveal>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-4 bg-purple-600 rounded-full"></div>
                <h3 className="text-sm font-black text-slate-900 uppercase">
                  Évaluation Contractuelle des Concessionnaires Délégués du Service Public
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Contrôle du respect des cahiers des charges d'assainissement et calcul des pénalités de retard
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCurrentPage('entreprises')}
              className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
            >
              <span>Registre des Contrats & Flottes</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[10px] tracking-wider">
                  <th className="py-2.5 px-3">Opérateur Concessionnaire</th>
                  <th className="py-2.5 px-3">Commune Assignée</th>
                  <th className="py-2.5 px-3">Secteurs & Marchés</th>
                  <th className="py-2.5 px-3">Cadence de Passage</th>
                  <th className="py-2.5 px-3">Taux de Respect</th>
                  <th className="py-2.5 px-3 text-right">Statut Administratif</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {logistics.map((item, idx) => {
                  const scoreColors = {
                    high: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                    medium: 'bg-amber-50 text-amber-700 border-amber-200',
                    low: 'bg-rose-50 text-rose-700 border-rose-200',
                  };
                  const scoreClass = scoreColors[item.level] || 'bg-slate-50 text-slate-700';

                  return (
                    <motion.tr
                      key={idx}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.32, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3 px-3 font-bold text-slate-900 flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-slate-700 text-[11px]">
                          {item.company.slice(0, 2)}
                        </div>
                        <span>{item.company}</span>
                      </td>
                      <td className="py-3 px-3 font-medium text-slate-700">{item.commune}</td>
                      <td className="py-3 px-3">
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-semibold text-[11px]">
                          {item.zone}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-600">{item.freq}</td>
                      <td className="py-3 px-3 font-bold text-slate-800 tabular-nums">{item.score}</td>
                      <td className="py-3 px-3 text-right">
                        <span className={`px-2.5 py-1 rounded-full font-bold border text-[10px] ${scoreClass}`}>
                          {item.level === 'high' ? 'Conforme / Aucun litige' : item.level === 'medium' ? 'Mise en demeure n°1' : 'Pénalités appliquées'}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </ScrollReveal>

      {/* ================= COMPOSITION DES DÉCHETS MUNICIPAUX ================= */}
      <ScrollReveal>
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <div>
              <h4 className="text-sm font-black text-slate-900 uppercase">
                Gisement & Composition des Déchets Municipaux
              </h4>
              <p className="text-xs text-slate-500">Répartition quantitative selon les filières de valorisation</p>
            </div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tabular-nums">
              Total : {dashboard.tonnageMois.toLocaleString('fr-FR')} Tonnes
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
            <div className="relative w-36 h-36 shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f1f5f9" strokeWidth="3.8"></circle>
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.8"
                  strokeDashoffset="0"
                  initial={{ strokeDasharray: '0, 100' }}
                  whileInView={{ strokeDasharray: '35, 100' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, delay: 0.1, ease: EASE_OUT_EXPO }}
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3.8"
                  strokeDashoffset="-35"
                  initial={{ strokeDasharray: '0, 100' }}
                  whileInView={{ strokeDasharray: '28, 100' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, delay: 0.22, ease: EASE_OUT_EXPO }}
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3.8"
                  strokeDashoffset="-63"
                  initial={{ strokeDasharray: '0, 100' }}
                  whileInView={{ strokeDasharray: '18, 100' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, delay: 0.34, ease: EASE_OUT_EXPO }}
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="3.8"
                  strokeDashoffset="-81"
                  initial={{ strokeDasharray: '0, 100' }}
                  whileInView={{ strokeDasharray: '10, 100' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, delay: 0.44, ease: EASE_OUT_EXPO }}
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="3.8"
                  strokeDashoffset="-91"
                  initial={{ strokeDasharray: '0, 100' }}
                  whileInView={{ strokeDasharray: '5, 100' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, delay: 0.52, ease: EASE_OUT_EXPO }}
                />
                <motion.circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="3.8"
                  strokeDashoffset="-96"
                  initial={{ strokeDasharray: '0, 100' }}
                  whileInView={{ strokeDasharray: '4, 100' }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.85, delay: 0.6, ease: EASE_OUT_EXPO }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-base font-black text-slate-800 leading-none">
                  <AnimatedNumber value={dashboard.tonnageMois} suffix=" T" />
                </span>
                <span className="text-[9px] uppercase font-bold text-slate-400 mt-0.5">Mensuel</span>
              </div>
            </div>

            <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {wasteTypes.map((w, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.32, delay: 0.08 + idx * 0.05, ease: EASE_OUT_EXPO }}
                  whileHover={{ x: 3 }}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: w.color }} />
                    <span className="text-slate-700 truncate font-semibold text-[11px]">{w.label}</span>
                  </div>
                  <span className="font-bold text-slate-900 text-[11px] tabular-nums">{w.pct}%</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
