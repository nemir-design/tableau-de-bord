import React, { useState } from 'react';
import {
  TrendingUp,
  Clock,
  Leaf,
  ShieldAlert,
  BrainCircuit,
  Calendar,
  CheckCircle2,
  Users,
  Trash2,
  Coins,
  CloudLightning,
  Zap,
  Check,
  AlertTriangle,
  Building2,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnimatedNumber,
  AnimatedProgressBar,
  EASE_OUT_EXPO,
  RevealBlock,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { useStore } from '../context/StoreContext';

export const StatistiquesView: React.FC = () => {
  const { store, addAlert, setCurrentPage } = useStore();
  const dashboard = store?.dashboard;
  const [temporalTab, setTemporalTab] = useState<'season' | 'pics' | 'churn'>('season');

  // État local pour le suivi des renforts déclenchés dans le tableau comparatif
  const [activeReinforcements, setActiveReinforcements] = useState<Record<string, { timestamp: string; details: string }>>({});
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  const handleTriggerReinforcement = (communeName: string, detail: string) => {
    const timeStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    setActiveReinforcements(prev => ({
      ...prev,
      [communeName]: { timestamp: timeStr, details: detail },
    }));

    addAlert({
      id: `renfort-stats-${Date.now()}`,
      title: `Renfort d'Urgence Déclenché - Commune de ${communeName}`,
      commune: communeName,
      lieu: detail,
      desc: `Ordre officiel de renfort transmis aux équipes d'astreinte pour ${communeName} (${detail}).`,
      time: `Aujourd'hui à ${timeStr}`,
      date: new Date().toLocaleDateString('fr-FR'),
      status: 'Actif',
      type: 'warning',
    });

    setNotificationMessage(`Ordre officiel de renfort transmis aux équipes d'astreinte pour la commune de ${communeName} (${detail}).`);
    setTimeout(() => {
      setNotificationMessage(null);
    }, 6000);
  };

  const monthlyData = [
    { month: 'Jan', tonnage: 320, reports: 45 },
    { month: 'Fév', tonnage: 345, reports: 52 },
    { month: 'Mar', tonnage: 380, reports: 48 },
    { month: 'Avr', tonnage: 420, reports: 38 },
    { month: 'Mai', tonnage: 410, reports: 42 },
    { month: 'Juin', tonnage: 390, reports: 55 },
    { month: 'Juil', tonnage: 350, reports: 62 },
    { month: 'Août', tonnage: 365, reports: 58 },
    { month: 'Sep', tonnage: 400, reports: 45 },
    { month: 'Oct', tonnage: 445, reports: 35 },
    { month: 'Nov', tonnage: 460, reports: 32 },
    { month: 'Déc', tonnage: 480, reports: 28 },
  ];

  const maxTonnage = 500;

  return (
    <div className="space-y-6 pb-12">
      {/* ================= EN-TÊTE STATISTIQUES & ANALYSE DÉCISIONNELLE ================= */}
      <RevealBlock className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-black tracking-widest px-2.5 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200">
              Observatoire Statistique & Décisionnel
            </span>
            <span className="text-xs text-slate-500 font-medium">Ville de Bukavu</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Analytique Métropolitaine & Tableau Comparatif de Conformité
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            Indicateurs consolidés de performance, suivi du gisement urbain, redevance municipale et conformité des 3 communes.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="px-3.5 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Données Certifiées 2026</span>
          </div>
        </div>
      </RevealBlock>

      {/* ================= SYNTHÈSE DÉCISIONNELLE MÉTROPOLITAINE ================= */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-5 bg-blue-600 rounded-full"></div>
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-700">
              Synthèse Décisionnelle Métropolitaine
            </h2>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            Seuil de conformité provinciale fixé à &ge; 80%
          </span>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Salubrité Urbaine */}
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Salubrité Urbaine Globale
                </span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  <AnimatedNumber value={dashboard?.tauxActif ?? 86} suffix="%" />
                </span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  Conforme (&ge;80%)
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Taux de propreté effectif des voiries primaires et évacuation continue des 3 communes.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Norme provinciale :</span>
              <strong className="text-slate-800 font-bold">Objectif 85% atteint à 98%</strong>
            </div>
          </StaggerItem>

          {/* Card 2: Tonnage Mensuel Évacué (1 122 T) */}
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Tonnage Mensuel Évacué
                </span>
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <Trash2 className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  <AnimatedNumber value={1122} />
                </span>
                <span className="text-xs font-bold text-slate-500">Tonnes</span>
                <span className="ml-auto text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                  86.3% maîtrisé
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed font-medium">
                86.3% du gisement urbain maîtrisé (sur ~1 300 T/mois produites par la ville).
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Perspective concrète :</span>
              <strong className="text-slate-800 font-bold">~140 rotations de camions-bennes 8T vers décharge contrôlée</strong>
            </div>
          </StaggerItem>

          {/* Card 3: Risque Crues & Égouts */}
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Vigilance Crues & Égouts
                </span>
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <CloudLightning className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-xl font-black text-amber-700 tracking-tight">
                  Risque {dashboard?.weatherAlert?.risk ?? 'Modéré'}
                </span>
                <span className="ml-auto text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                  Pluie 35mm
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Orages tropicaux en approche. Curage préventif ordonné sur les collecteurs Kawa et Wesha.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Points d'étranglement :</span>
              <strong className="text-rose-700 font-bold">3 caniveaux sous surveillance</strong>
            </div>
          </StaggerItem>

          {/* Card 4: Recouvrement de la Redevance (68.4%) */}
          <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                  Recouvrement de la Redevance
                </span>
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  <Coins className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900 tracking-tight">
                  <AnimatedNumber value={68.4} decimals={1} suffix="%" />
                </span>
                <span className="ml-auto text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                  $42 180 / $61 600 USD
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Montant précis perçu : <strong>$42 180 USD</strong> sur un budget émis de <strong>$61 600 USD</strong>.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col gap-1 text-[11px]">
              <div className="flex justify-between text-slate-500">
                <span>Décompte contribuables :</span>
                <strong className="text-slate-800">56 450 ménages • 1 847 commerces</strong>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Affectation :</span>
                <strong className="text-purple-900 font-bold">Fonds d'assainissement urbain</strong>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>

      {/* ================= TABLEAU COMPARATIF DE CONFORMITÉ DES 3 COMMUNES (POUR LES BOURGMESTRES) ================= */}
      <RevealBlock delay={0.12} className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-5 bg-blue-600 rounded-full"></div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide">
                Tableau Comparatif de Conformité des 3 Communes (Pour les Bourgmestres)
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Tableau officiel comparant Ibanda (Conforme à 91%), Kadutu (Vigilance Renforcée à 78% avec signalement de déficit de bennes pour le Grand Marché), et Bagira (Satisfaisant à 84%).
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('communes')}
            className="flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-900 bg-blue-50 px-3 py-1.5 rounded-lg transition"
          >
            <span>Détail par quartier</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bannière de notification de renfort opérationnel */}
        <AnimatePresence>
          {notificationMessage && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-center justify-between gap-3 shadow-xs"
            >
              <div className="flex items-center gap-2.5">
                <Zap className="w-4 h-4 text-amber-600 shrink-0" />
                <span className="font-semibold">{notificationMessage}</span>
              </div>
              <button
                onClick={() => setNotificationMessage(null)}
                className="text-amber-700 hover:text-amber-900 font-bold text-xs px-2 py-0.5 rounded"
              >
                Fermer
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tableau Officiel Bourgmestres */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-3 px-3">Commune & Périmètre</th>
                <th className="py-3 px-3">Statut & Conformité</th>
                <th className="py-3 px-3">Quota Assigné & Volume</th>
                <th className="py-3 px-3">Agents & Flotte Mobilisés</th>
                <th className="py-3 px-3">Concessionnaire Titulaire</th>
                <th className="py-3 px-3 text-right">Action Directe Bourgmestre</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {/* Commune 1: Ibanda */}
              <tr className="hover:bg-slate-50/70 transition">
                <td className="py-3.5 px-3">
                  <div className="font-bold text-slate-900 text-sm">Ibanda</div>
                  <div className="text-[11px] text-slate-500">Ndiozi, Ndendere, Panzi • 185 000 hab.</div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>Conforme à 91%</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Conformité optimale du calendrier</div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="flex items-center gap-2">
                    <strong className="text-slate-900">455 T</strong>
                    <span className="text-[10px] text-slate-400">/ Quota assigné : 500 T</span>
                  </div>
                  <AnimatedProgressBar
                    percent={91}
                    className="w-36 bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden"
                    barClassName="bg-emerald-500 h-full rounded-full"
                    delay={0.1}
                  />
                </td>
                <td className="py-3.5 px-3 text-slate-700">
                  <div className="font-semibold text-slate-900">30 agents mobilisés</div>
                  <div className="text-[11px] text-slate-500">5 camions-bennes 8T en rotation active</div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="font-bold text-slate-800">EcoPro Bukavu SARL</div>
                  <div className="text-[10px] text-emerald-600 font-semibold">Cahier des charges : 96% conforme</div>
                </td>
                <td className="py-3.5 px-3 text-right">
                  {activeReinforcements['Ibanda'] ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      <Check className="w-3.5 h-3.5" />
                      Renfort dépêché ({activeReinforcements['Ibanda'].timestamp})
                    </span>
                  ) : (
                    <button
                      onClick={() =>
                        handleTriggerReinforcement('Ibanda', 'Point chaud Ruzizi I & zone Ndendere')
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] transition shadow-xs"
                    >
                      <Zap className="w-3 h-3 text-emerald-400" />
                      <span>Déclencher un renfort</span>
                    </button>
                  )}
                </td>
              </tr>

              {/* Commune 2: Kadutu (Attention particulière) */}
              <tr className="bg-amber-50/40 hover:bg-amber-50/60 transition">
                <td className="py-3.5 px-3">
                  <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <span>Kadutu</span>
                    <span className="text-[9px] font-black uppercase bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded">
                      Vigilance
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500">Cimpunda, Mosala, Nkafu • 240 000 hab.</div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
                    <span>Vigilance Renforcée à 78%</span>
                  </div>
                  <div className="text-[10px] text-rose-700 font-bold mt-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 text-rose-600 shrink-0" />
                    <span>Signalement : Déficit de bennes pour le Grand Marché</span>
                  </div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="flex items-center gap-2">
                    <strong className="text-slate-900">429 T</strong>
                    <span className="text-[10px] text-slate-400">/ Quota assigné : 550 T</span>
                  </div>
                  <AnimatedProgressBar
                    percent={78}
                    className="w-36 bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden"
                    barClassName="bg-amber-500 h-full rounded-full"
                    delay={0.18}
                  />
                </td>
                <td className="py-3.5 px-3 text-slate-700">
                  <div className="font-semibold text-slate-900">36 agents mobilisés</div>
                  <div className="text-[11px] text-rose-700 font-semibold">
                    6 bennes déployées (déficit de 2 bennes au Grand Marché)
                  </div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="font-bold text-slate-800">Sani-Ville Kivu</div>
                  <div className="text-[10px] text-amber-700 font-semibold">Cahier des charges : 82% (En mise en demeure)</div>
                </td>
                <td className="py-3.5 px-3 text-right">
                  {activeReinforcements['Kadutu'] ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      <Check className="w-3.5 h-3.5" />
                      Renfort dépêché ({activeReinforcements['Kadutu'].timestamp})
                    </span>
                  ) : (
                    <button
                      onClick={() =>
                        handleTriggerReinforcement('Kadutu', 'Urgence Grand Marché de Kadutu & caniveau Kawa')
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-[11px] shadow-xs transition"
                    >
                      <Zap className="w-3 h-3 text-amber-200" />
                      <span>Déclencher un renfort</span>
                    </button>
                  )}
                </td>
              </tr>

              {/* Commune 3: Bagira */}
              <tr className="hover:bg-slate-50/70 transition">
                <td className="py-3.5 px-3">
                  <div className="font-bold text-slate-900 text-sm">Bagira</div>
                  <div className="text-[11px] text-slate-500">Lumumba, Nyakavogo, Kasha • 145 000 hab.</div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    <span>Satisfaisant à 84%</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">Conformité stable des rotations</div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="flex items-center gap-2">
                    <strong className="text-slate-900">210 T</strong>
                    <span className="text-[10px] text-slate-400">/ Quota assigné : 250 T</span>
                  </div>
                  <AnimatedProgressBar
                    percent={84}
                    className="w-36 bg-slate-100 h-1.5 rounded-full mt-1.5 overflow-hidden"
                    barClassName="bg-blue-500 h-full rounded-full"
                    delay={0.25}
                  />
                </td>
                <td className="py-3.5 px-3 text-slate-700">
                  <div className="font-semibold text-slate-900">16 agents mobilisés</div>
                  <div className="text-[11px] text-slate-500">3 camions-bennes en rotation</div>
                </td>
                <td className="py-3.5 px-3">
                  <div className="font-bold text-slate-800">Kivu Environnement & Régie</div>
                  <div className="text-[10px] text-emerald-600 font-semibold">Cahier des charges : 89% conforme</div>
                </td>
                <td className="py-3.5 px-3 text-right">
                  {activeReinforcements['Bagira'] ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                      <Check className="w-3.5 h-3.5" />
                      Renfort dépêché ({activeReinforcements['Bagira'].timestamp})
                    </span>
                  ) : (
                    <button
                      onClick={() =>
                        handleTriggerReinforcement('Bagira', 'Axe Marché Bwindi & Lumumba')
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] transition shadow-xs"
                    >
                      <Zap className="w-3 h-3 text-blue-400" />
                      <span>Déclencher un renfort</span>
                    </button>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </RevealBlock>
      {/* Top Banner Stats */}
      <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StaggerItem hoverLift className="p-5 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-700 nova-gradient-animate text-white shadow-sm space-y-1">
          <span className="text-xs font-semibold text-emerald-100 uppercase tracking-wider block">Tonnage Total</span>
          <div className="text-3xl font-black"><AnimatedNumber value={1240} suffix=" T" /></div>
          <span className="text-xs text-emerald-200 font-medium">+12% vs mois dernier</span>
        </StaggerItem>
        <StaggerItem hoverLift className="p-5 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 nova-gradient-animate text-white shadow-sm space-y-1">
          <span className="text-xs font-semibold text-blue-100 uppercase tracking-wider block">Abonnés Total</span>
          <div className="text-3xl font-black"><AnimatedNumber value={45820} /></div>
          <span className="text-xs text-blue-200 font-medium">+2,450 nouveaux ce mois</span>
        </StaggerItem>
        <StaggerItem hoverLift className="p-5 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-700 nova-gradient-animate text-white shadow-sm space-y-1">
          <span className="text-xs font-semibold text-amber-100 uppercase tracking-wider block">Taux Couverture</span>
          <div className="text-3xl font-black"><AnimatedNumber value={78} suffix="%" /></div>
          <span className="text-xs text-amber-200 font-medium">Objectif municipal: 85%</span>
        </StaggerItem>
        <StaggerItem hoverLift className="p-5 rounded-2xl bg-gradient-to-br from-purple-600 to-purple-700 nova-gradient-animate text-white shadow-sm space-y-1">
          <span className="text-xs font-semibold text-purple-100 uppercase tracking-wider block">Prestataires</span>
          <div className="text-3xl font-black"><AnimatedNumber value={12} /></div>
          <span className="text-xs text-purple-200 font-medium">9 entreprises actives</span>
        </StaggerItem>
      </StaggerContainer>

      {/* 1. Résolution des alertes */}
      <RevealBlock delay={0.14} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-emerald-600" />
          <span>1. Délais Moyens de Résolution des Alertes Municipales</span>
        </h3>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-3 text-center">
          <StaggerItem hoverLift className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
            <div className="text-3xl font-black text-emerald-700"><AnimatedNumber value={2.4} decimals={1} suffix=" h" /></div>
            <span className="text-xs text-slate-500 font-semibold block">Délai Moyen (Alertes Critiques)</span>
            <span className="text-[11px] text-emerald-600 font-bold block">↓ 18% plus rapide</span>
          </StaggerItem>
          <StaggerItem hoverLift className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
            <div className="text-3xl font-black text-blue-700"><AnimatedNumber value={8.2} decimals={1} suffix=" h" /></div>
            <span className="text-xs text-slate-500 font-semibold block">Délai Moyen (Alertes Normales)</span>
            <span className="text-[11px] text-emerald-600 font-bold block">↓ 12% d'amélioration</span>
          </StaggerItem>
          <StaggerItem hoverLift className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1">
            <div className="text-3xl font-black text-indigo-700"><AnimatedNumber value={94} suffix="%" /></div>
            <span className="text-xs text-slate-500 font-semibold block">Taux de Résolution Conforme</span>
            <span className="text-[11px] text-indigo-600 font-bold block">↑ +5% de réussite SLA</span>
          </StaggerItem>
        </StaggerContainer>
      </RevealBlock>

      {/* 2. Impact Environnemental & Social */}
      <RevealBlock delay={0.18} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Leaf className="w-4 h-4 text-emerald-600" />
          <span>2. Impact Environnemental & Écologique Concret</span>
        </h3>

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <StaggerItem hoverLift className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-1">
            <span className="text-2xl">🌿</span>
            <div className="text-2xl font-black text-emerald-700"><AnimatedNumber value={12.4} decimals={1} suffix=" T" /></div>
            <span className="text-xs text-slate-600 font-medium block">CO₂ Évité (Tonnes/An)</span>
          </StaggerItem>
          <StaggerItem hoverLift className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-1">
            <span className="text-2xl">♻️</span>
            <div className="text-2xl font-black text-emerald-700"><AnimatedNumber value={8.2} decimals={1} suffix=" T" /></div>
            <span className="text-xs text-slate-600 font-medium block">Plastiques Recyclés</span>
          </StaggerItem>
          <StaggerItem hoverLift className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-1">
            <span className="text-2xl">🔩</span>
            <div className="text-2xl font-black text-emerald-700"><AnimatedNumber value={3.1} decimals={1} suffix=" T" /></div>
            <span className="text-xs text-slate-600 font-medium block">Métaux Rachetés</span>
          </StaggerItem>
          <StaggerItem hoverLift className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-1">
            <span className="text-2xl">🌳</span>
            <div className="text-2xl font-black text-emerald-700"><AnimatedNumber value={156} /></div>
            <span className="text-xs text-slate-600 font-medium block">Arbres Plantés (Équiv.)</span>
          </StaggerItem>
        </StaggerContainer>
      </RevealBlock>

      {/* Grid: 3. Couverture + 4. Fiabilité IA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Couverture & Agents */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-slate-500" />
            <span>3. Couverture des Ménages & Déploiement Terrain</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-2.5 px-3">Commune</th>
                  <th className="py-2.5 px-3">Ménages Abonnés</th>
                  <th className="py-2.5 px-3">Estimation Totale</th>
                  <th className="py-2.5 px-3">Taux Couverture</th>
                  <th className="py-2.5 px-3 text-right">Agents</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-3 font-bold text-slate-900">Ibanda</td>
                  <td className="py-3 px-3 text-slate-600">22,450</td>
                  <td className="py-3 px-3 text-slate-400">26,500</td>
                  <td className="py-3 px-3 font-bold text-emerald-700">85%</td>
                  <td className="py-3 px-3 text-right font-bold text-slate-800">48</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-3 font-bold text-slate-900">Kadutu</td>
                  <td className="py-3 px-3 text-slate-600">18,320</td>
                  <td className="py-3 px-3 text-slate-400">23,100</td>
                  <td className="py-3 px-3 font-bold text-amber-700">79%</td>
                  <td className="py-3 px-3 text-right font-bold text-slate-800">36</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3 px-3 font-bold text-slate-900">Bagira</td>
                  <td className="py-3 px-3 text-slate-600">15,680</td>
                  <td className="py-3 px-3 text-slate-400">21,200</td>
                  <td className="py-3 px-3 font-bold text-amber-700">74%</td>
                  <td className="py-3 px-3 text-right font-bold text-slate-800">28</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs">
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-800 text-sm">112</span>
              <span className="text-[10px] text-slate-400 block">Total Agents</span>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-800 text-sm">24</span>
              <span className="text-[10px] text-slate-400 block">Poubelles Connectées</span>
            </div>
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
              <span className="font-bold text-emerald-700 text-sm">78%</span>
              <span className="text-[10px] text-slate-400 block">Moyenne Ville</span>
            </div>
          </div>
        </div>

        {/* Fiabilité de l'IA */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <BrainCircuit className="w-4 h-4 text-purple-600" />
            <span>4. Fiabilité du Modèle Prédictif IA</span>
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-purple-50/60 border border-purple-200 p-4 rounded-xl space-y-1">
              <span className="text-xs text-purple-900 font-bold block">Précision des Prévisions</span>
              <div className="text-3xl font-black text-purple-700"><AnimatedNumber value={87} suffix="%" /></div>
              <p className="text-[11px] text-purple-800">Écart moyen : ±8% entre prédictions et pesées réelles</p>
            </div>
            <div className="bg-emerald-50/60 border border-emerald-200 p-4 rounded-xl space-y-1">
              <span className="text-xs text-emerald-900 font-bold block">Adoption des Conseils</span>
              <div className="text-3xl font-black text-emerald-700"><AnimatedNumber value={92} suffix="%" /></div>
              <p className="text-[11px] text-emerald-800">Recommandations de reroutage suivies par les camions</p>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-600">Taux de conformité prédictif</span>
              <span className="text-purple-700 font-bold">87%</span>
            </div>
            <AnimatedProgressBar
              percent={87}
              className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden"
              barClassName="bg-purple-600 h-full rounded-full"
              delay={0.22}
            />
          </div>
        </div>
      </div>

      {/* 5. Tendances Temporelles */}
      <RevealBlock delay={0.22} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-600" />
            <span>5. Tendances Temporelles & Évolution Annuelle</span>
          </h3>
          <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setTemporalTab('season')}
              className={`relative px-3 py-1 rounded-lg transition ${
                temporalTab === 'season' ? 'text-emerald-800' : 'text-slate-500'
              }`}
            >
              {temporalTab === 'season' && (
                <motion.span
                  layoutId="stats-temporal-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-white rounded-lg shadow-xs"
                />
              )}
              <span className="relative z-10">Saisons (Tonnage)</span>
            </button>
            <button
              onClick={() => setTemporalTab('pics')}
              className={`relative px-3 py-1 rounded-lg transition ${
                temporalTab === 'pics' ? 'text-emerald-800' : 'text-slate-500'
              }`}
            >
              {temporalTab === 'pics' && (
                <motion.span
                  layoutId="stats-temporal-tab"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 bg-white rounded-lg shadow-xs"
                />
              )}
              <span className="relative z-10">Pics de Signalement</span>
            </button>
          </div>
        </div>

        {/* Visual Bar Graph of Months */}
        <div className="pt-4">
          <div className="flex items-end justify-between gap-2 h-56 border-b border-slate-200 pb-2 px-2">
            {monthlyData.map((d, idx) => {
              const heightPct = Math.round((d.tonnage / maxTonnage) * 100);
              const reportsHeight = Math.min(100, d.reports * 1.5);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="w-full flex items-end justify-center gap-1 h-full">
                    {/* Tonnage bar */}
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.55, delay: idx * 0.035, ease: EASE_OUT_EXPO }}
                      style={{ height: `${heightPct}%`, transformOrigin: 'bottom center' }}
                      className="w-full max-w-[28px] bg-emerald-500 rounded-t-lg group-hover:bg-emerald-600 transition-colors relative"
                    >
                      <span className="opacity-0 group-hover:opacity-100 transition absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap">
                        {d.tonnage} T
                      </span>
                    </motion.div>
                    {/* Reports bar */}
                    {temporalTab === 'pics' && (
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.45, delay: idx * 0.025, ease: EASE_OUT_EXPO }}
                        style={{ height: `${reportsHeight}%`, transformOrigin: 'bottom center' }}
                        className="w-full max-w-[14px] bg-red-400 rounded-t-md relative"
                      >
                        <span className="opacity-0 group-hover:opacity-100 transition absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap">
                          {d.reports}
                        </span>
                      </motion.div>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500">{d.month}</span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-end gap-4 text-xs font-semibold pt-3 text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-emerald-500 inline-block" />
              <span>Tonnage Collecté (T)</span>
            </div>
            {temporalTab === 'pics' && (
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-red-400 inline-block" />
                <span>Signalements Décharges</span>
              </div>
            )}
          </div>
        </div>
      </RevealBlock>
    </div>
  );
};
