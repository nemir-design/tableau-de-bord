import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  CloudRain,
  AlertTriangle,
  Droplets,
  Home,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const WeatherView: React.FC = () => {
  const { store } = useStore();
  const { weatherWeek, weatherAlert } = store.dashboard;

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-emerald-600 text-white p-7 rounded-3xl shadow-sm space-y-3">
        <div className="inline-flex items-center gap-2 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          <CloudRain className="w-3.5 h-3.5" />
          <span>Surveillance Météo & Risque Inondation</span>
        </div>
        <h2 className="text-2xl font-black max-w-2xl leading-tight">
          Prévision Météo de Bukavu & Recommandations IA Préventives
        </h2>
        <p className="text-xs text-blue-100 max-w-2xl leading-relaxed">
          Suivez l’évolution des précipitations sur les collines, anticipez les coulées de boue et les blocages des caniveaux par les déchets solides.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-xs text-slate-400 font-bold uppercase">Ville</span>
          <div className="text-xl font-black text-slate-900 mt-1">{weatherWeek.city}</div>
          <span className="text-[11px] text-slate-500">Sud-Kivu, RDC</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-red-200 bg-red-50/20">
          <span className="text-xs text-red-700 font-bold uppercase">Risque Actuel</span>
          <div className="text-xl font-black text-red-600 mt-1">{weatherWeek.currentRisk}</div>
          <span className="text-[11px] text-red-700 font-medium">Orages sur les hauts</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-blue-200 bg-blue-50/20">
          <span className="text-xs text-blue-700 font-bold uppercase">Précipitations</span>
          <div className="text-xl font-black text-blue-700 mt-1">{weatherWeek.currentRain}</div>
          <span className="text-[11px] text-blue-600 font-medium">Cumul attendu 24h</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200">
          <span className="text-xs text-slate-400 font-bold uppercase">Ménages Exposés</span>
          <div className="text-xl font-black text-slate-900 mt-1">
            {weatherWeek.exposedHouseholds.toLocaleString('fr-FR')}
          </div>
          <span className="text-[11px] text-amber-600 font-medium">Zones de bas-fonds</span>
        </div>
      </div>

      {/* 7-Day Forecast Cards */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <CloudRain className="w-4 h-4 text-blue-600" />
          <span>Prévision de la Semaine</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {weatherWeek.week.map((d, idx) => {
            const riskColors = {
              Élevé: 'bg-red-100 text-red-800',
              Moyen: 'bg-amber-100 text-amber-800',
              Faible: 'bg-emerald-100 text-emerald-800',
            };
            const riskClass = riskColors[d.risk as keyof typeof riskColors] || 'bg-slate-100 text-slate-800';

            return (
              <div
                key={idx}
                className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between space-y-2 text-center"
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700">{d.day}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${riskClass}`}>
                    {d.risk}
                  </span>
                </div>
                <div className="text-2xl py-1">🌧️</div>
                <div>
                  <div className="text-lg font-black text-slate-900">{d.temp}</div>
                  <span className="text-xs font-semibold text-blue-600">{d.rain} pluie</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-snug line-clamp-2">{d.note}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommendations & Priority Drains */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recommandations */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Recommandations Stratégiques de l'IA</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
              <strong className="text-emerald-900 font-bold block">🌿 Environnement & Salubrité</strong>
              <ul className="list-disc list-inside text-slate-700 space-y-1">
                {weatherWeek.recommendations.environment.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 space-y-1">
              <strong className="text-blue-900 font-bold block">🩺 Santé Publique & Eau Potable</strong>
              <ul className="list-disc list-inside text-slate-700 space-y-1">
                {weatherWeek.recommendations.health.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
              <strong className="text-amber-900 font-bold block">🏡 Ménages & Citoyens</strong>
              <ul className="list-disc list-inside text-slate-700 space-y-1">
                {weatherWeek.recommendations.households.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Priority Drains */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <span>Égouts & Caniveaux à Déboucher d'Urgence</span>
            </h3>
            <span className="text-xs text-red-700 bg-red-100 font-bold px-2 py-0.5 rounded-full">
              {weatherAlert.drains.length} points critiques
            </span>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-1 text-xs">
            {weatherAlert.drains.map((drain, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50 flex justify-between items-center"
              >
                <div>
                  <strong className="text-slate-900 block font-bold">{drain.name}</strong>
                  <span className="text-slate-500 text-[11px]">
                    Quartier {drain.quartier} • Risque : {drain.risk}
                  </span>
                </div>
                <span className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-1 rounded-md">
                  {drain.priority}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
