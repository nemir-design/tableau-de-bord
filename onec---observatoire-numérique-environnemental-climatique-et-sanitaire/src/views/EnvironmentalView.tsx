import React from 'react';
import { Leaf, Zap, DollarSign, Flame, Sparkles, TrendingUp, BarChart2 } from 'lucide-react';

export const EnvironmentalView: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      {/* Carbon Hero Card */}
      <div className="bg-gradient-to-br from-teal-900 via-emerald-900 to-slate-900 text-white p-7 rounded-3xl shadow-sm space-y-4">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider font-mono">
              Net Carbon Impact (Bukavu)
            </span>
            <div className="text-4xl lg:text-5xl font-black text-white">-2 000 kg CO₂</div>
            <p className="text-xs text-emerald-100 max-w-xl">
              Bilan net négatif : les émissions évitées par la valorisation et le tri surpassent largement l'empreinte carbone des camions de collecte.
            </p>
          </div>
          <div className="p-3 bg-white/10 rounded-2xl border border-white/15">
            <Leaf className="w-8 h-8 text-emerald-300" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
            <span className="text-[10px] text-slate-300 font-semibold uppercase block">Plastiques Traités</span>
            <div className="text-xl font-bold text-white mt-0.5">12 Tonnes</div>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
            <span className="text-[10px] text-slate-300 font-semibold uppercase block">Énergie Générée</span>
            <div className="text-xl font-bold text-white mt-0.5">18.5 MWh</div>
          </div>
          <div className="bg-white/10 p-3 rounded-2xl border border-white/10">
            <span className="text-[10px] text-slate-300 font-semibold uppercase block">Revenus Circulaires</span>
            <div className="text-xl font-bold text-emerald-400 mt-0.5">$4 820 USD</div>
          </div>
        </div>
      </div>

      {/* 4 Carbon Balance Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Input Carbone */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Flame className="w-4 h-4 text-red-500" />
            <span>🔵 Empreinte Carbone Opérationnelle (Input)</span>
          </h3>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <strong className="text-slate-800 text-sm">45%</strong>
              <span className="text-[10px] text-slate-400 block mt-0.5">Collecte</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <strong className="text-slate-800 text-sm">30%</strong>
              <span className="text-[10px] text-slate-400 block mt-0.5">Transport</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
              <strong className="text-slate-800 text-sm">25%</strong>
              <span className="text-[10px] text-slate-400 block mt-0.5">Tri / Pyrolyse</span>
            </div>
          </div>

          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-2">Commune</th>
                <th className="py-2">Émissions CO₂ (kg)</th>
                <th className="py-2 text-right">Intensité</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-2.5 font-bold text-slate-800">Ibanda</td>
                <td className="py-2.5">520 kg</td>
                <td className="py-2.5 text-right font-bold text-red-600">Élevée (dense)</td>
              </tr>
              <tr>
                <td className="py-2.5 font-bold text-slate-800">Kadutu</td>
                <td className="py-2.5">430 kg</td>
                <td className="py-2.5 text-right font-bold text-amber-600">Moyenne</td>
              </tr>
              <tr>
                <td className="py-2.5 font-bold text-slate-800">Bagira</td>
                <td className="py-2.5">320 kg</td>
                <td className="py-2.5 text-right font-bold text-emerald-600">Modérée</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 2. Output Énergétique */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>🟢 Production Énergétique & Combustibles Propres</span>
          </h3>

          <div className="space-y-2.5 text-xs">
            <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl flex justify-between items-center">
              <div>
                <strong className="text-emerald-900 block font-bold">Carburant Liquide Distillé</strong>
                <span className="text-slate-500 text-[11px]">Usage pour générateurs et transport</span>
              </div>
              <span className="text-base font-black text-emerald-700">1 200 Litres</span>
            </div>

            <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-xl flex justify-between items-center">
              <div>
                <strong className="text-blue-900 block font-bold">Électricité Injectée</strong>
                <span className="text-slate-500 text-[11px]">Alimentation des ateliers municipaux</span>
              </div>
              <span className="text-base font-black text-blue-700">8 500 kWh</span>
            </div>

            <div className="p-3 bg-amber-50/60 border border-amber-200 rounded-xl flex justify-between items-center">
              <div>
                <strong className="text-amber-900 block font-bold">Biogaz de Fermentation</strong>
                <span className="text-slate-500 text-[11px]">Valorisation des déchets de marché</span>
              </div>
              <span className="text-base font-black text-amber-700">450 m³</span>
            </div>
          </div>
        </div>

        {/* 3. CO2 Évité */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-emerald-600" />
            <span>⚫ Évitement d'Émissions (Scénario de Référence)</span>
          </h3>

          <div className="p-4 bg-slate-900 text-white rounded-xl flex justify-between items-center">
            <div>
              <span className="text-xs text-slate-300 block">Évitement Brut Estimé</span>
              <strong className="text-2xl font-black text-emerald-400">4 200 kg CO₂</strong>
            </div>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              Certifié
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between p-2 rounded bg-slate-50 border border-slate-200">
              <span className="text-slate-700 font-medium">Substitution de carburant fossile</span>
              <strong className="text-emerald-700 font-bold">2 450 kg CO₂</strong>
            </div>
            <div className="flex justify-between p-2 rounded bg-slate-50 border border-slate-200">
              <span className="text-slate-700 font-medium">Évitement du brûlage ouvert à l'air libre</span>
              <strong className="text-emerald-700 font-bold">1 750 kg CO₂</strong>
            </div>
          </div>
        </div>

        {/* 4. Valeur Économique */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-600" />
            <span>💰 Valorisation Économique Circulaire</span>
          </h3>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-3 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-0.5">
              <span className="text-slate-500 font-medium text-[10px] uppercase">Vente Carburant</span>
              <div className="text-base font-black text-emerald-700">$2 840</div>
              <span className="text-[10px] text-slate-400">1 200 L vendus</span>
            </div>
            <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-xl space-y-0.5">
              <span className="text-slate-500 font-medium text-[10px] uppercase">Électricité</span>
              <div className="text-base font-black text-blue-700">$1 250</div>
              <span className="text-[10px] text-slate-400">Autoconsommation</span>
            </div>
            <div className="p-3 bg-purple-50/60 border border-purple-200 rounded-xl space-y-0.5">
              <span className="text-slate-500 font-medium text-[10px] uppercase">Crédits Carbone</span>
              <div className="text-base font-black text-purple-700">$730</div>
              <span className="text-[10px] text-slate-400">2.4 T certifiées</span>
            </div>
          </div>

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-600 leading-relaxed">
            💡 Le modèle circulaire permet d'autofinancer <strong>34% des coûts logistiques</strong> de la collecte municipale à Bukavu.
          </div>
        </div>
      </div>

      {/* Circular AI Optimization */}
      <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
            AI Circular Optimization
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <strong className="text-white block font-bold">Prévisions de Matière Première</strong>
            <p className="leading-relaxed">
              L'IA prévoit une hausse de 25% du volume plastique collectable à Kadutu la semaine prochaine. Production additionnelle estimée : +350 L de carburant propre.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
            <strong className="text-white block font-bold">Réduction des Coûts de Transport</strong>
            <p className="leading-relaxed">
              Le coût carbone du transport vers Bagira est supérieur de 18% à la moyenne. Recommandation : établir un centre de compactage intermédiaire à Cité Mwanga.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
