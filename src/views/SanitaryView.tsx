import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Stethoscope,
  AlertTriangle,
  ShieldCheck,
  Droplet,
  Sparkles,
  TrendingUp,
  Users,
  Building2,
  FileSearch,
  Send,
  Radio,
  Clock,
  HeartPulse,
  CheckCircle2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnimatedNumber,
  AnimatedProgressBar,
  EASE_OUT_EXPO,
  RevealBlock,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export const SanitaryView: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const [activeTab, setActiveTab] = useState<'surveillance' | 'relais' | 'centres' | 'enquetes'>('surveillance');

  const diseases = [
    { name: 'Malaria (Paludisme)', cases: 1240, correlation: 'Très élevée', color: 'text-red-600 bg-red-50' },
    { name: 'Fièvre Typhoïde', cases: 720, correlation: 'Moyenne', color: 'text-amber-600 bg-amber-50' },
    { name: 'Dysenterie Bacillaire', cases: 340, correlation: 'Élevée', color: 'text-orange-600 bg-orange-50' },
    { name: 'Choléra (Surveillance)', cases: 90, correlation: 'Modérée', color: 'text-blue-600 bg-blue-50' },
  ];

  const riskScores = [
    { zone: 'Panzi Est', score: 92, status: 'Critique' },
    { zone: 'Marché Central', score: 84, status: 'Élevé' },
    { zone: 'Rivière Bujovu', score: 78, status: 'Élevé' },
    { zone: 'Kadutu Centre', score: 72, status: 'Moyen' },
    { zone: 'Bagira Est', score: 66, status: 'Moyen' },
  ];

  // 1. Relais Communautaires (RECOs)
  const relaisCommunautaires = [
    { id: 'RECO-IB01', nom: 'Mireille Nabintu', zone: 'Ibanda - Panzi', signalements: 14, statut: 'Actif', telephone: '+243 971 223 440' },
    { id: 'RECO-KD03', nom: 'Dieudonné Bahati', zone: 'Kadutu - Marché Central', signalements: 28, statut: 'En mission', telephone: '+243 812 554 119' },
    { id: 'RECO-BG02', nom: 'Espérance Ciza', zone: 'Bagira - Lumumba', signalements: 9, statut: 'Actif', telephone: '+243 993 118 720' },
    { id: 'RECO-KD07', nom: 'Justin Muhindo', zone: 'Kadutu - Cimpunda', signalements: 19, statut: 'Actif', telephone: '+243 850 443 201' },
  ];

  // 2. Centres de Santé & Postes Médicaux Sentinelles
  const centresSante = [
    { nom: 'Hôpital Général de Référence de Panzi', type: 'Hôpital de Référence', commune: 'Ibanda', capacite: '450 lits', signalementsSemaine: 42, statut: 'Sous tension' },
    { nom: 'Centre Médical Saint-Vincent (Kadutu)', type: 'Centre de Santé Intégré', commune: 'Kadutu', capacite: '60 lits', signalementsSemaine: 31, statut: 'Alerte Paludisme' },
    { nom: 'Centre de Santé Urbain de Bagira', type: 'Centre Sentinelle', commune: 'Bagira', capacite: '45 lits', signalementsSemaine: 12, statut: 'Normal' },
    { nom: 'Poste Médical Marché Beach Muhanzi', type: 'Poste de Proximité', commune: 'Ibanda', capacite: '20 lits', signalementsSemaine: 18, statut: 'Surveillance Eaux' },
  ];

  // 3. Enquêtes et Missions Épidémiologiques
  const enquetes = [
    {
      code: 'ENQ-2026-04',
      objet: 'Investigation Foyer Dysenterie autour de la décharge Kadutu Marché',
      recoEnCharge: 'Dieudonné Bahati & Dr. Karume',
      date: 'Hier, 14h30',
      statut: 'En cours d’analyse',
      resultat: '7 prélèvements d’eau réalisés dans les bornes-fontaines adjacentes',
    },
    {
      code: 'ENQ-2026-03',
      objet: 'Contrôle prolifération moustiques dans caniveaux bouchés Avenue Patrice Lumumba',
      recoEnCharge: 'Espérance Ciza',
      date: '03 Sept 2026',
      statut: 'Clôturée',
      resultat: 'Directive curage prioritaire transmise à l’entreprise Kivu Environnement',
    },
  ];

  useEffect(() => {
    if (activeTab !== 'surveillance' || !mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [-2.505, 28.86],
      zoom: 13,
    });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    const riskZones = [
      { coords: [-2.505, 28.865] as [number, number], label: 'Panzi Est - Haut Risque Épidémique', color: '#ef4444' },
      { coords: [-2.493, 28.845] as [number, number], label: 'Marché Central - Décharge & Eaux Stagnantes', color: '#f59e0b' },
      { coords: [-2.515, 28.89] as [number, number], label: 'Rivière Bujovu - Point d\'Eau Surveillé', color: '#10b981' },
      { coords: [-2.52, 28.88] as [number, number], label: 'Bagira Est - Foyer Dysenterie', color: '#3b82f6' },
    ];

    riskZones.forEach((z) => {
      L.circle(z.coords, {
        radius: 350,
        color: z.color,
        fillColor: z.color,
        fillOpacity: 0.22,
        weight: 2,
      })
        .addTo(map)
        .bindPopup(`<b>${z.label}</b>`);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [activeTab]);

  return (
    <div className="space-y-6 pb-12">
      {/* Banner */}
      <RevealBlock>
        <div className="bg-gradient-to-r from-teal-900 via-emerald-950 to-slate-900 nova-gradient-animate nova-sheen text-white p-7 rounded-3xl shadow-sm space-y-2 border border-teal-900/50">
          <div className="inline-flex items-center gap-2 bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-teal-400/30">
            <HeartPulse className="w-3.5 h-3.5 text-teal-400" />
            <span>Pôle 3 de NOVA Dashboard Décisionnel • Santé Publique & Épidémiologie Urbaine</span>
          </div>
          <h2 className="text-2xl font-black">Surveillance Sanitaire, Relais Communautaires & Enquêtes</h2>
          <p className="text-xs text-teal-100 max-w-3xl leading-relaxed">
            Centralisation des données sanitaires de Bukavu : mise en relation directe des foyers de déchets et eaux stagnantes avec les déclarations des centres de santé, les alertes des relais communautaires (RECOs) et les missions d’investigation.
          </p>

          {/* Sub-tabs */}
          <div className="flex flex-wrap gap-2 pt-3">
            {(
              [
                { id: 'surveillance', label: 'Indicateurs & Carte' },
                { id: 'relais', label: 'Relais Communautaires (4)' },
                { id: 'centres', label: 'Centres de Santé Sentinelles (4)' },
                { id: 'enquetes', label: 'Enquêtes & Missions (2)' },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors z-10 ${
                    isActive ? 'text-white' : 'bg-white/10 text-teal-200 hover:bg-white/20'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sanitary-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-teal-500 rounded-xl shadow-xs -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </RevealBlock>

      {/* KPI Cards */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-4 gap-4" staggerChildren={0.06}>
        <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-400 font-bold uppercase block">Paludisme (Malaria)</span>
          <div className="text-3xl font-black text-red-600">
            <AnimatedNumber value={1240} />
          </div>
          <span className="text-xs text-slate-500 font-medium">Lié aux caniveaux obstrués</span>
        </StaggerItem>
        <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-400 font-bold uppercase block">Maladies Hydriques</span>
          <div className="text-3xl font-black text-amber-600">
            <AnimatedNumber value={2170} />
          </div>
          <span className="text-xs text-slate-500 font-medium">Typhoïde & dysenteries</span>
        </StaggerItem>
        <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-400 font-bold uppercase block">Relais Communautaires</span>
          <div className="text-3xl font-black text-teal-600">
            <AnimatedNumber value={38} suffix=" RECOs" />
          </div>
          <span className="text-xs text-slate-500 font-medium">Déployés sur 3 communes</span>
        </StaggerItem>
        <StaggerItem hoverLift className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-400 font-bold uppercase block">Foyers sous Enquête</span>
          <div className="text-3xl font-black text-slate-900">
            <AnimatedNumber value={9} suffix=" Zones" />
          </div>
          <span className="text-xs text-red-600 font-semibold">Proximité immédiate puits d'eau</span>
        </StaggerItem>
      </StaggerContainer>

      {/* CONDITIONAL TAB VIEWS */}
      <AnimatePresence mode="wait">
      {activeTab === 'surveillance' && (
        <motion.div
          key="surveillance"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="space-y-6"
        >
          {/* Diseases Table & Risk Ranking */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Droplet className="w-4 h-4 text-teal-600" />
                <span>Pathologies Détectées & Corrélation Déchets</span>
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="py-2.5 px-3">Maladie</th>
                      <th className="py-2.5 px-3">Cas Déclarés</th>
                      <th className="py-2.5 px-3 text-right">Corrélation Déchets</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {diseases.map((d, i) => (
                      <motion.tr
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.05, ease: EASE_OUT_EXPO }}
                        className="hover:bg-slate-50"
                      >
                        <td className="py-3 px-3 font-bold text-slate-800">{d.name}</td>
                        <td className="py-3 px-3 font-semibold text-slate-900 tabular-nums">{d.cases.toLocaleString('fr-FR')}</td>
                        <td className="py-3 px-3 text-right">
                          <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${d.color}`}>
                            {d.correlation}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Risk Scores Bar Ranking */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                <span>Indices de Risque Sanitaire par Secteur</span>
              </h3>

              <div className="space-y-3 pt-1">
                {riskScores.map((r, i) => (
                  <div key={i} className="space-y-1 text-xs">
                    <div className="flex justify-between font-bold">
                      <span className="text-slate-800">{r.zone}</span>
                      <span className="text-red-600 tabular-nums">
                        <AnimatedNumber value={r.score} suffix=" / 100" />
                      </span>
                    </div>
                    <AnimatedProgressBar
                      percent={r.score}
                      delay={0.08 + i * 0.08}
                      className="w-full bg-slate-100 h-2 rounded-full overflow-hidden"
                      barClassName="bg-red-500 h-full rounded-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sanitary Map */}
          <ScrollReveal>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-teal-600" />
                  <span>Carte Épidémiologique & Périmètres Sanitaires</span>
                </h3>
                <span className="text-xs text-slate-500 font-semibold">Rayons d'exposition : 350 mètres</span>
              </div>

              <div ref={mapContainerRef} className="w-full h-80 rounded-2xl border border-slate-200 overflow-hidden" />
            </div>
          </ScrollReveal>
        </motion.div>
      )}

      {/* RELAIS COMMUNAUTAIRES TAB */}
      {activeTab === 'relais' && (
        <motion.div
          key="relais"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-teal-600" />
                <span>Réseau des Relais Communautaires (RECOs) de Bukavu</span>
              </h3>
              <p className="text-xs text-slate-500">
                Agents de santé de première ligne transmettant des alertes sur les décharges, fièvres et contaminations de sources.
              </p>
            </div>
            <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Synchronisé avec NOVA
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                  <th className="py-2.5 px-3">Identifiant & Nom</th>
                  <th className="py-2.5 px-3">Zone Couverte</th>
                  <th className="py-2.5 px-3">Téléphone</th>
                  <th className="py-2.5 px-3">Signalements Mois</th>
                  <th className="py-2.5 px-3 text-right">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {relaisCommunautaires.map((reco, idx) => (
                  <motion.tr
                    key={reco.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.26, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                    className="hover:bg-slate-50"
                  >
                    <td className="py-3 px-3 font-bold text-slate-900">
                      <div>{reco.nom}</div>
                      <span className="text-[10px] text-slate-400 font-normal">{reco.id}</span>
                    </td>
                    <td className="py-3 px-3 text-slate-700 font-medium">{reco.zone}</td>
                    <td className="py-3 px-3 text-slate-500 font-mono">{reco.telephone}</td>
                    <td className="py-3 px-3 font-bold text-teal-600 tabular-nums">{reco.signalements} alertes</td>
                    <td className="py-3 px-3 text-right">
                      <span className="px-2.5 py-1 rounded-full font-bold text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {reco.statut}
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* CENTRES DE SANTÉ TAB */}
      {activeTab === 'centres' && (
        <motion.div
          key="centres"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>Centres de Santé et Hôpitaux Sentinelles</span>
              </h3>
              <p className="text-xs text-slate-500">
                Structures de soins rapportant les flambées épidémiques reliées à l'environnement urbain.
              </p>
            </div>
          </div>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4" staggerChildren={0.06}>
            {centresSante.map((cs, idx) => (
              <StaggerItem hoverLift key={idx} className="p-4 rounded-2xl border border-slate-200 hover:border-slate-300 transition space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-800">
                    {cs.type}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    {cs.statut}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{cs.nom}</h4>
                <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
                  <span>Commune: <strong className="text-slate-700">{cs.commune}</strong></span>
                  <span className="tabular-nums">{cs.signalementsSemaine} cas / 7 jours</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </motion.div>
      )}

      {/* ENQUÊTES TAB */}
      {activeTab === 'enquetes' && (
        <motion.div
          key="enquetes"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FileSearch className="w-4 h-4 text-indigo-600" />
                <span>Enquêtes de Terrain & Missions Sanitaires</span>
              </h3>
              <p className="text-xs text-slate-500">
                Missions conjointes de la Mairie, de la Division Provinciale de la Santé et de l'observatoire NOVA.
              </p>
            </div>
          </div>

          <StaggerContainer className="space-y-3" staggerChildren={0.07}>
            {enquetes.map((enq) => (
              <StaggerItem hoverLift key={enq.code} className="p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-indigo-600">{enq.code}</span>
                  <span className="text-[10px] text-slate-400 font-medium">{enq.date}</span>
                </div>
                <h4 className="font-bold text-slate-900 text-xs">{enq.objet}</h4>
                <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                  <strong className="text-slate-800">Résultat préliminaire :</strong> {enq.resultat}
                </p>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Supervision : {enq.recoEnCharge}</span>
                  <span className="font-bold text-emerald-600">{enq.statut}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </motion.div>
      )}
      </AnimatePresence>

      {/* AI Recommendations */}
      <ScrollReveal>
        <div className="bg-slate-900 nova-sheen text-white p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-400" />
            <h4 className="text-xs font-bold uppercase tracking-widest text-teal-400 font-mono">
              Directives Médicales & Assainissement IA (NOVA Triage)
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <strong className="text-white font-bold block">1. Assèchement & Curage des Caniveaux</strong>
              <p className="leading-relaxed">
                Prioriser l'élimination des plastiques retenant l'eau stagnante le long de l'Avenue de la Paix pour rompre le cycle larvaire des moustiques.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <strong className="text-white font-bold block">2. Chloration des Puits de Panzi</strong>
              <p className="leading-relaxed">
                Distribuer des comprimés de purification d'eau aux ménages situés à moins de 300 mètres des décharges sauvages actives.
              </p>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
