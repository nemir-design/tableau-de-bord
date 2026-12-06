import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { MapView } from '../components/MapView';
import { CommuneData } from '../types';
import {
  Users,
  CheckCircle2,
  Trash2,
  CloudLightning,
  AlertTriangle,
  Clock,
  TrendingUp,
  Flame,
  Truck,
  Building2,
  ShieldCheck,
  ChevronRight,
  ArrowUpRight,
  Waves,
  RefreshCw,
  Check,
  Compass,
  Target,
  MapPin,
  BarChart3,
  Calendar,
  FileCheck,
  Coins,
  BadgeAlert,
  Send,
  HelpCircle,
  Zap,
  Radio,
  Search,
  Sparkles,
  HeartPulse,
  Leaf,
  Globe2,
  ClipboardList,
  Home,
} from 'lucide-react';

export const OverviewView: React.FC = () => {
  const { store, setCurrentPage, addAlert, cityHouseholds, cityBusinesses } = useStore();
  const { dashboard, logistics, alerts, communes } = store;

  // Active reinforcements state triggered by Bourgmestres
  const [activeReinforcements, setActiveReinforcements] = useState<Record<string, { timestamp: string; message: string }>>({});
  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  // Resolved alerts state
  const [resolvedAlerts, setResolvedAlerts] = useState<number[]>([]);
  // Alert category filter
  const [alertFilter, setAlertFilter] = useState<'all' | 'active' | 'resolved'>('all');

  const handleTriggerReinforcement = (communeName: string, detail: string) => {
    const timestamp = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const message = `Renfort opérationnel déclenché pour la commune de ${communeName} (${detail}). Ordre transmis au chef de parc et au Bourgmestre.`;
    
    setActiveReinforcements((prev) => ({
      ...prev,
      [communeName]: { timestamp, message },
    }));

    setNotificationMessage(message);

    // Also register in official alerts
    addAlert({
      id: `renfort-${Date.now()}`,
      title: `Renfort d'urgence déployé — ${communeName}`,
      detail: `${detail} — Mobilisation immédiate de 2 camions-bennes 8T et 1 brigade d'appui.`,
      commune: communeName,
      type: 'warning',
      timestamp: 'À l’instant',
    });

    setTimeout(() => {
      setNotificationMessage(null);
    }, 8000);
  };

  const toggleResolveAlert = (idx: number) => {
    setResolvedAlerts((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  // Filtered alerts
  const filteredAlerts = useMemo(() => {
    return alerts.filter((_, idx) => {
      const isResolved = resolvedAlerts.includes(idx);
      if (alertFilter === 'active') return !isResolved;
      if (alertFilter === 'resolved') return isResolved;
      return true;
    });
  }, [alerts, resolvedAlerts, alertFilter]);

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
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 sm:p-6 rounded-3xl shadow-sm border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] font-black tracking-wider uppercase">
              <Sparkles className="w-3 h-3 text-blue-400" />
              NOVA • Observatoire Numérique Territorial
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Mairie de Bukavu • Centralisation & Transformation Décisionnelle
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Observatoire Numérique de Gestion des Déchets, de l’Environnement et de la Santé
          </h1>

          <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
            NOVA collecte, centralise, analyse et transforme les données liées aux déchets, à l’environnement et à la santé afin d'améliorer la gestion opérationnelle et la prise de décision publique à Bukavu.
          </p>
        </div>

        {/* Boutons d'accès direct aux pôles */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => setCurrentPage('dispatch')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs transition"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse text-blue-200" />
            <span>Pôle 1 : Dispatch</span>
          </button>

          <button
            onClick={() => setCurrentPage('lake-kivu')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600/80 hover:bg-teal-600 text-white text-xs font-bold transition"
          >
            <Waves className="w-3.5 h-3.5" />
            <span>Pôle 2 : Lac Kivu</span>
          </button>

          <button
            onClick={() => setCurrentPage('sanitary')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-bold transition"
          >
            <HeartPulse className="w-3.5 h-3.5" />
            <span>Pôle 3 : Santé</span>
          </button>

          <button
            onClick={() => setCurrentPage('city-registry')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition shadow-xs"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            <span>Registre de la Ville ({cityHouseholds.length + cityBusinesses.length})</span>
          </button>
        </div>
      </div>

      {/* ================= 4 GRANDS PÔLES DE NOVA (CARTES SYNTHÈSES) ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Pôle 1 */}
        <div 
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
            <span className="font-bold text-slate-900">{dashboard.tonnageJour} T/jour</span>
            <span className="text-[11px] text-blue-600 font-bold">Consulter ➔</span>
          </div>
        </div>

        {/* Pôle 2 */}
        <div 
          onClick={() => setCurrentPage('lake-kivu')}
          className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-emerald-600 flex items-center gap-1">
                <Leaf className="w-3.5 h-3.5" />
                2. Environnement
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Pollution, Lac Kivu, eaux pluviales, érosion collinaire, sols et reboisement urbain.
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-emerald-700">Qualité Kivu 84%</span>
            <span className="text-[11px] text-emerald-600 font-bold">Consulter ➔</span>
          </div>
        </div>

        {/* Pôle 3 */}
        <div 
          onClick={() => setCurrentPage('sanitary')}
          className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-rose-300 hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-rose-600 flex items-center gap-1">
                <HeartPulse className="w-3.5 h-3.5" />
                3. Santé
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Relais communautaires, signalements sanitaires, maladies observées et alertes.
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-rose-700">4 Foyers suivis</span>
            <span className="text-[11px] text-rose-600 font-bold">Consulter ➔</span>
          </div>
        </div>

        {/* Pôle 4 */}
        <div 
          onClick={() => setCurrentPage('decision-support')}
          className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-amber-300 hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-600 flex items-center gap-1">
                <BarChart3 className="w-3.5 h-3.5" />
                4. Gouvernance & Données
              </span>
              <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              Dashboard central, cartographie, indicateurs territoriaux et aide à la décision.
            </p>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-900">3 Communes couvertes</span>
            <span className="text-[11px] text-amber-600 font-bold">Consulter ➔</span>
          </div>
        </div>
      </div>

      {/* ================= REGISTRE URBAIN & RECENSEMENT (MÉNAGES & ENTREPRISES) ================= */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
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
              Registre Officiel de la Ville : {cityHouseholds.length} Ménages & {cityBusinesses.length} Entreprises recensés
            </h3>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              Identification des abonnés, parcelles et commerces assujettis à la salubrité urbaine à travers Ibanda, Kadutu et Bagira.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full md:w-auto">
          <button
            onClick={() => setCurrentPage('city-registry')}
            className="flex-1 md:flex-initial px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
          >
            <ClipboardList className="w-4 h-4" />
            <span>Ouvrir le Registre de la Ville</span>
          </button>
        </div>
      </div>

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Tonnage par Jour */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition flex flex-col justify-between">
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
                  {dashboard.tonnageJour}
                </span>
                <span className="text-xs font-bold text-slate-500">Tonnes / Jour</span>
                <span className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  +3.2%
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Volume moyen collecté quotidiennement à travers les 3 communes urbaines.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Équivalent rotations :</span>
              <strong className="text-slate-800 font-bold">~5 camions-bennes 8T / jour</strong>
            </div>
          </div>

          {/* Card 2: Tonnage par Semaine */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition flex flex-col justify-between">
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
                  {dashboard.tonnageSemaine}
                </span>
                <span className="text-xs font-bold text-slate-500">Tonnes / Sem.</span>
                <span className="ml-auto text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                  S-36 Active
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Cumul glissant des 7 derniers jours d'évacuation vers les centres de transfert et Mudaka.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Moyenne par rotation :</span>
              <strong className="text-slate-800 font-bold">~33 rotations acheminées</strong>
            </div>
          </div>

          {/* Card 3: Tonnage Mensuel Évacué (1 122 T) */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition flex flex-col justify-between">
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
                  {dashboard.tonnageMois.toLocaleString('fr-FR')}
                </span>
                <span className="text-xs font-bold text-slate-500">Tonnes</span>
                <span className="ml-auto text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  86.3% maîtrisé
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                86.3% du gisement urbain maîtrisé sur ~1 300 T produites chaque mois par la ville.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Rotations décharge :</span>
              <strong className="text-slate-800 font-bold">~140 rotations de 8T</strong>
            </div>
          </div>

          {/* Card 4: Tonnage Annuel Projeté */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition flex flex-col justify-between">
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
                  {dashboard.tonnageAn.toLocaleString('fr-FR')}
                </span>
                <span className="text-xs font-bold text-slate-500">T / An</span>
                <span className="ml-auto text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                  Exercice 2026
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Capacité d'absorption annuelle globale de l'agglomération de Bukavu.
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
              <span>Taux de valorisation cible :</span>
              <strong className="text-purple-900 font-bold">40% recyclé ou composté</strong>
            </div>
          </div>
        </div>
      </div>

      {/* ================= GESTION DES MÉNAGES, COMMERCES & VIGILANCE ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 5: Ménages Abonnés */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                Ménages Abonnés
              </span>
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                <Users className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900 tracking-tight">
                {dashboard.abonnes.toLocaleString('fr-FR')}
              </span>
              <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">
                +{dashboard.nouveauxMois.toLocaleString('fr-FR')} ce mois
              </span>
            </div>

            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Foyers raccordés aux circuits de collecte réguliers de leurs quartiers.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Taux de couverture active :</span>
            <strong className="text-slate-800 font-bold">{dashboard.tauxActif}% des ménages</strong>
          </div>
        </div>

        {/* Card 6: Commerces & Prestataires */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
                Commerces & Prestataires
              </span>
              <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                <Building2 className="w-4 h-4" />
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900 tracking-tight">
                {dashboard.commercants.toLocaleString('fr-FR')}
              </span>
              <span className="text-xs font-bold text-slate-500">Commerces</span>
              <span className="ml-auto text-xs font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                {dashboard.prestataires} Concessionnaires
              </span>
            </div>

            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Opérateurs agréés assurant la collecte des déchets commerciaux et industriels.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Marchés conventionnés :</span>
            <strong className="text-slate-800 font-bold">{dashboard.marches} grands marchés</strong>
          </div>
        </div>

        {/* Card 7: Vigilance Crues & Collecteurs */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:border-slate-300 transition flex flex-col justify-between">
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
                Risque {dashboard.weatherAlert.risk}
              </span>
              <span className="ml-auto text-xs font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                Pluie {dashboard.weatherAlert.precipitation}
              </span>
            </div>

            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Précipitations intenses prévues. Surveillance active sur les collecteurs Kawa et Wesha.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Points d'étranglement :</span>
            <strong className="text-rose-700 font-bold">3 caniveaux sous surveillance</strong>
          </div>
        </div>
      </div>

      {/* ================= NIVEAU 3 : VOLET OPÉRATIONNEL (SIG, INTERVENTIONS & ALERTES SANITAIRES) ================= */}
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

        {/* Colonne Droite (4 cols) : Registre des Ordres & Signalements d'Urgence */}
        <div className="lg:col-span-4 space-y-5">
          {/* Registre des Ordres Box */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-black text-slate-900 uppercase flex items-center gap-2">
                  <BadgeAlert className="w-4 h-4 text-amber-500" />
                  <span>Ordres & Signalements</span>
                </h3>
                <span className="text-[11px] text-slate-400">Registre d'intervention d'urgence</span>
              </div>
              <span className="text-[10px] bg-rose-100 text-rose-800 border border-rose-200 px-2 py-0.5 rounded-full font-black">
                {alerts.length - resolvedAlerts.length} À traiter
              </span>
            </div>

            {/* Onglets de filtrage */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-semibold">
              <button
                onClick={() => setAlertFilter('all')}
                className={`flex-1 py-1 rounded-lg transition ${alertFilter === 'all' ? 'bg-white shadow-xs font-bold text-slate-900' : 'text-slate-600'}`}
              >
                Tous ({alerts.length})
              </button>
              <button
                onClick={() => setAlertFilter('active')}
                className={`flex-1 py-1 rounded-lg transition ${alertFilter === 'active' ? 'bg-white shadow-xs font-bold text-slate-900' : 'text-slate-600'}`}
              >
                En cours ({alerts.length - resolvedAlerts.length})
              </button>
              <button
                onClick={() => setAlertFilter('resolved')}
                className={`flex-1 py-1 rounded-lg transition ${alertFilter === 'resolved' ? 'bg-white shadow-xs font-bold text-slate-900' : 'text-slate-600'}`}
              >
                Clôturés ({resolvedAlerts.length})
              </button>
            </div>

            {/* Liste scrollable des interventions */}
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {filteredAlerts.length === 0 ? (
                <div className="text-center py-8 text-xs text-slate-400">
                  <CheckCircle2 className="w-7 h-7 text-emerald-500 mx-auto mb-1 opacity-80" />
                  <span>Tous les ordres de cette catégorie sont régularisés</span>
                </div>
              ) : (
                filteredAlerts.map((al, idx) => {
                  const isResolved = resolvedAlerts.includes(idx);
                  const borderColors = {
                    warning: 'border-l-amber-500 bg-amber-50/40',
                    danger: 'border-l-rose-500 bg-rose-50/40',
                    info: 'border-l-blue-500 bg-blue-50/40',
                    success: 'border-l-emerald-500 bg-emerald-50/40',
                  };
                  const colorClass =
                    borderColors[al.type as keyof typeof borderColors] ||
                    'border-l-emerald-500 bg-slate-50';

                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border border-slate-200 border-l-4 ${colorClass} space-y-1.5 transition-all ${
                        isResolved ? 'opacity-60 line-through bg-slate-50' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <strong className="text-xs font-bold text-slate-900 block">{al.title}</strong>
                        <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" />
                          {al.time || al.date}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{al.desc || al.description}</p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] font-semibold text-slate-500">
                          {al.commune} • {al.lieu || 'Axe urbain'}
                        </span>
                        <button
                          onClick={() => toggleResolveAlert(idx)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 transition ${
                            isResolved
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-900 text-white hover:bg-slate-800 shadow-xs'
                          }`}
                        >
                          <Check className="w-3 h-3" />
                          <span>{isResolved ? 'Régularisé' : 'Clôturer avec visa'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Fiche de Vigilance Météo & Débouchage Caniveaux */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-white p-5 rounded-2xl shadow-md border border-slate-700 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest font-mono">
                  Sécurité Civile & Hydrologie
                </span>
                <h4 className="text-sm font-bold mt-0.5 flex items-center gap-1.5">
                  <CloudLightning className="w-4 h-4 text-amber-400" />
                  <span>Alerte Crues & Débordements</span>
                </h4>
              </div>
              <span className="text-[11px] bg-amber-500/20 text-amber-300 font-bold px-2.5 py-0.5 rounded-full border border-amber-500/30">
                Risque {dashboard.weatherAlert.risk}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{dashboard.weatherAlert.summary}</p>

            <div className="grid grid-cols-3 gap-2 text-center pt-1">
              <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                <span className="text-[9px] text-slate-400 uppercase block">Ciel</span>
                <strong className="text-xs font-bold text-white mt-0.5 block">{dashboard.weatherAlert.condition}</strong>
              </div>
              <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                <span className="text-[9px] text-slate-400 uppercase block">Précipitations</span>
                <strong className="text-xs font-bold text-emerald-400 mt-0.5 block">
                  {dashboard.weatherAlert.precipitation}
                </strong>
              </div>
              <div className="bg-white/10 p-2 rounded-xl border border-white/10">
                <span className="text-[9px] text-slate-400 uppercase block">Action</span>
                <strong className="text-xs font-bold text-amber-300 mt-0.5 block">Curage Immédiat</strong>
              </div>
            </div>

            <button
              onClick={() => setCurrentPage('weather')}
              className="w-full py-2 bg-white/10 hover:bg-white/15 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-colors border border-white/10 mt-1"
            >
              <span>Consulter la liste des 5 collecteurs critiques</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* ================= SECTION AIDE À LA DÉCISION & RAPPORTS STRATÉGIQUES ================= */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-6 text-white shadow-lg border border-blue-900/60 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
              Orientation Exécutive
            </span>
            <span className="text-xs text-slate-400">Dossiers d'Arbitrage Municipal</span>
          </div>
          <h3 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
            <span>Aide à la Décision, Arbitrage Budgétaire & Plans d'Action d'Assainissement</span>
            <Compass className="w-5 h-5 text-blue-400" />
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Consultez les 4 rapports officiels certifiés par Glory Kjangu (Audit des concessionnaires, Urgence hydrologique,
            Protection Lac Kivu, Maillage fiscal communal) et accédez à la matrice de réallocation des bennes.
          </p>
          <div className="flex items-center gap-4 pt-1 text-xs text-slate-300 flex-wrap">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <strong>4 rapports</strong> d'audit validés
            </span>
            <span className="flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-amber-400" />
              <strong>8 arrêtés d'action</strong> en cours d'exécution
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              Contrôlé par l'Administration ONEC
            </span>
          </div>
        </div>

        <div className="shrink-0 w-full lg:w-auto">
          <button
            onClick={() => setCurrentPage('decision-support')}
            className="w-full lg:w-auto px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition flex items-center justify-center gap-2"
          >
            <Compass className="w-4 h-4" />
            <span>Consulter les Plans d'Action & Arbitrages</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ================= CONTRÔLE CONTRACTUEL DES CONCESSIONNAIRES DÉLÉGUÉS ================= */}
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
          <button
            onClick={() => setCurrentPage('entreprises')}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
          >
            <span>Registre des Contrats & Flottes</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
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
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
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
                    <td className="py-3 px-3 font-bold text-slate-800">{item.score}</td>
                    <td className="py-3 px-3 text-right">
                      <span className={`px-2.5 py-1 rounded-full font-bold border text-[10px] ${scoreClass}`}>
                        {item.level === 'high' ? 'Conforme / Aucun litige' : item.level === 'medium' ? 'Mise en demeure n°1' : 'Pénalités appliquées'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= COMPOSITION DES DÉCHETS & PROJETS ÉCOLOGIQUES MAJEURS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Donut Déchets */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <div>
              <h4 className="text-sm font-black text-slate-900 uppercase">
                Gisement & Composition des Déchets Municipaux
              </h4>
              <p className="text-xs text-slate-500">Répartition quantitative selon les filières de valorisation</p>
            </div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Total : 1 122 Tonnes</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 py-2">
            <div className="relative w-32 h-32 shrink-0">
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f1f5f9" strokeWidth="3.8"></circle>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#10b981" strokeWidth="3.8" strokeDasharray="35, 100"></circle>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#3b82f6" strokeWidth="3.8" strokeDasharray="28, 100" strokeDashoffset="-35"></circle>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f59e0b" strokeWidth="3.8" strokeDasharray="18, 100" strokeDashoffset="-63"></circle>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#06b6d4" strokeWidth="3.8" strokeDasharray="10, 100" strokeDashoffset="-81"></circle>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#8b5cf6" strokeWidth="3.8" strokeDasharray="5, 100" strokeDashoffset="-91"></circle>
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#94a3b8" strokeWidth="3.8" strokeDasharray="4, 100" strokeDashoffset="-96"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-base font-black text-slate-800 leading-none">
                  {dashboard.tonnageMois} T
                </span>
                <span className="text-[9px] uppercase font-bold text-slate-400 mt-0.5">Mensuel</span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-1.5 text-xs">
              {wasteTypes.map((w, idx) => (
                <div key={idx} className="flex items-center justify-between p-1.5 rounded-lg bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-xs shrink-0" style={{ backgroundColor: w.color }} />
                    <span className="text-slate-700 truncate font-semibold text-[11px]">{w.label}</span>
                  </div>
                  <span className="font-bold text-slate-900 text-[11px]">{w.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Projets Écologiques Majeurs */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-emerald-700 to-teal-800 rounded-2xl p-5 text-white shadow-md flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-200">
                  Valorisation Énergétique
                </span>
                <h4 className="text-sm font-bold">Unité de Méthanisation Municipale de Kadutu</h4>
                <p className="text-xs text-emerald-100 mt-0.5">
                  1 250 m³ de biogaz injecté dans le réseau local à partir des déchets organiques des marchés.
                </p>
              </div>
            </div>
            <button
              onClick={() => setCurrentPage('environmental')}
              className="px-3 py-1.5 rounded-xl bg-white text-emerald-900 text-xs font-bold hover:bg-emerald-50 transition shrink-0"
            >
              Bilan Carbone
            </button>
          </div>

          <div className="bg-gradient-to-r from-blue-700 to-indigo-800 rounded-2xl p-5 text-white shadow-md flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                <Waves className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-200">
                  Protection Hydrologique Lac Kivu & Ruzizi
                </span>
                <h4 className="text-sm font-bold">Bouclier Flottant & Filets Anti-Plastiques</h4>
                <p className="text-xs text-blue-100 mt-0.5">
                  87 tonnes de déchets plastiques interceptées à l'embouchure avant pollution des turbines hydroélectriques.
                </p>
              </div>
            </div>
            <button
              onClick={() => setCurrentPage('lake-kivu')}
              className="px-3 py-1.5 rounded-xl bg-white text-blue-900 text-xs font-bold hover:bg-blue-50 transition shrink-0"
            >
              Suivi Littoral
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
