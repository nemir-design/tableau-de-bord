import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { useStore } from '../context/StoreContext';
import { Trees as TreesIcon, Sparkles, Filter, Download, CheckCircle2, AlertTriangle, Eye } from 'lucide-react';

export const TreesView: React.FC = () => {
  const { store } = useStore();
  const [selectedSpecies, setSelectedSpecies] = useState('');
  const [selectedZone, setSelectedZone] = useState('');

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const filteredTrees = store.trees.filter((t) => {
    return (
      (selectedSpecies === '' || t.species === selectedSpecies) &&
      (selectedZone === '' || t.zone === selectedZone)
    );
  });

  const total = store.trees.length;
  const living = store.trees.filter((t) => t.initialState === 'vivant').length;
  const sick = store.trees.filter((t) => t.initialState === 'malade').length;
  const dead = store.trees.filter((t) => t.initialState === 'mort').length;
  const alerts = store.treeLossReports.length;

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [-2.52, 28.85],
      zoom: 13,
    });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    filteredTrees.forEach((t) => {
      const color = t.initialState === 'vivant' ? '#10b981' : t.initialState === 'mort' ? '#ef4444' : '#f59e0b';
      L.circleMarker([t.lat, t.lng], {
        radius: 7,
        fillColor: color,
        color: '#ffffff',
        weight: 1.5,
        fillOpacity: 0.85,
      })
        .addTo(map)
        .bindPopup(`<b>${t.name}</b><br/>Zone: ${t.zone}<br/>Espèce: ${t.species}<br/>État: ${t.initialState}`);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [filteredTrees]);

  const exportCsv = () => {
    const headers = 'ID,Nom,Espece,Zone,Date,Etat,Plantateur\n';
    const rows = filteredTrees
      .map((t) => `${t.id},"${t.name}","${t.species}","${t.zone}",${t.plantingDate},${t.initialState},"${t.planterName}"`)
      .join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'arbres_bukavu.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
            <Filter className="w-3.5 h-3.5" />
            <span>Filtres :</span>
          </div>

          <select
            value={selectedSpecies}
            onChange={(e) => setSelectedSpecies(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="">Toutes espèces</option>
            <option value="Eucalyptus">Eucalyptus</option>
            <option value="Acacia">Acacia</option>
            <option value="Pin">Pin</option>
            <option value="Chêne">Chêne</option>
            <option value="Grevillea">Grevillea</option>
          </select>

          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          >
            <option value="">Toutes zones</option>
            <option value="Ibanda">Ibanda</option>
            <option value="Kadutu">Kadutu</option>
            <option value="Bagira">Bagira</option>
            <option value="Kasongo">Kasongo</option>
            <option value="Mwanga">Mwanga</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-500">
            {filteredTrees.length} arbre(s) affiché(s)
          </span>
          <button
            onClick={exportCsv}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exporter CSV</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-400 font-bold uppercase">Arbres Plantés</span>
          <div className="text-2xl font-black text-slate-900 mt-1">{total}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-emerald-200 bg-emerald-50/30">
          <span className="text-xs text-emerald-700 font-bold uppercase">Arbres Vivants</span>
          <div className="text-2xl font-black text-emerald-700 mt-1">{living}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-amber-200 bg-amber-50/30">
          <span className="text-xs text-amber-700 font-bold uppercase">Arbres Malades</span>
          <div className="text-2xl font-black text-amber-700 mt-1">{sick}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-red-200 bg-red-50/30">
          <span className="text-xs text-red-700 font-bold uppercase">Pertes / Morts</span>
          <div className="text-2xl font-black text-red-600 mt-1">{dead}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-purple-200 bg-purple-50/30">
          <span className="text-xs text-purple-700 font-bold uppercase">Alertes Signalées</span>
          <div className="text-2xl font-black text-purple-700 mt-1">{alerts}</div>
        </div>
      </div>

      {/* Map & Planting Insight */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <TreesIcon className="w-4 h-4 text-emerald-600" />
            <span>Carte des Sites de Reboisement Actifs</span>
          </h3>
          <div ref={mapContainerRef} className="w-full h-80 rounded-xl border border-slate-200 overflow-hidden" />
        </div>

        {/* AI Insight Box */}
        <div className="bg-gradient-to-br from-emerald-950 to-slate-900 text-white p-6 rounded-2xl border border-emerald-800 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Planting Window</span>
            </div>
            <h4 className="text-lg font-bold">Fenêtre Optimale de Reboisement</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              La saison des pluies locale commence dans 12 jours. La période idéale pour maximiser la prise racinaire s’étend du <strong>15 septembre au 10 octobre</strong>.
            </p>

            <div className="bg-white/10 p-3 rounded-xl border border-white/10 space-y-1 text-xs">
              <span className="text-emerald-400 font-bold block">Recommandation pour Ibanda & Kadutu :</span>
              <p className="text-slate-200">Grevillea Robusta & Acacia (sol argilo-volcanique à haute porosité).</p>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 font-medium">
            Taux de survie moyen projeté : <strong className="text-white">88.5%</strong>
          </div>
        </div>
      </div>

      {/* Tree Registry Table */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-900">Registre des Spécimens Plantés</h3>
          <span className="text-xs text-slate-500">Mise à jour hebdomadaire des brigades</span>
        </div>

        <div className="overflow-x-auto max-h-96">
          <table className="w-full text-left text-xs border-collapse">
            <thead className="sticky top-0 bg-white shadow-xs">
              <tr className="border-b border-slate-200 text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3">Arbre / Code</th>
                <th className="py-2.5 px-3">Zone</th>
                <th className="py-2.5 px-3">Essence</th>
                <th className="py-2.5 px-3">Date Plantée</th>
                <th className="py-2.5 px-3">Organisation</th>
                <th className="py-2.5 px-3 text-right">État Actuel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTrees.slice(0, 30).map((t) => {
                const statusColors = {
                  vivant: 'bg-emerald-50 text-emerald-800 border-emerald-200',
                  malade: 'bg-amber-50 text-amber-800 border-amber-200',
                  mort: 'bg-red-50 text-red-800 border-red-200',
                };

                return (
                  <tr key={t.id} className="hover:bg-slate-50 transition">
                    <td className="py-2.5 px-3 font-bold text-slate-900">{t.name}</td>
                    <td className="py-2.5 px-3 text-slate-600">{t.zone}</td>
                    <td className="py-2.5 px-3 text-slate-600 font-medium">{t.species}</td>
                    <td className="py-2.5 px-3 text-slate-500">{t.plantingDate}</td>
                    <td className="py-2.5 px-3 text-slate-600">{t.organization}</td>
                    <td className="py-2.5 px-3 text-right">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] border ${statusColors[t.initialState]}`}>
                        {t.initialState}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
