import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useStore } from '../context/StoreContext';
import { CommuneData } from '../types';
import {
  MapPin,
  Truck,
  AlertOctagon,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Building,
} from 'lucide-react';
import { AnimatedNumber, StaggerContainer, StaggerItem } from '../components/MotionPrimitives';

export const CommunesView: React.FC = () => {
  const { store, selectedCommune, setSelectedCommune, executeAiCommunePlan } = useStore();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const activeData = store.communes[selectedCommune] || store.communes['ibanda'];

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [activeData.lat, activeData.lng],
      zoom: 14,
    });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    // Add commune circle center
    L.circleMarker([activeData.lat, activeData.lng], {
      radius: 14,
      fillColor: '#10b981',
      color: '#ffffff',
      weight: 3,
      fillOpacity: 0.9,
    })
      .addTo(map)
      .bindPopup(`<b>Commune de ${activeData.name}</b><br/>Taux: ${activeData.taux}`)
      .openPopup();

    // Add quartiers markers
    activeData.quartiers.forEach((q, idx) => {
      const qLat = activeData.lat + (Math.sin(idx + 1) * 0.007);
      const qLng = activeData.lng + (Math.cos(idx + 1) * 0.007);
      L.circleMarker([qLat, qLng], {
        radius: 8,
        fillColor: '#6366f1',
        color: '#ffffff',
        weight: 2,
        fillOpacity: 0.85,
      })
        .addTo(map)
        .bindPopup(`<b>Quartier ${q.name}</b><br/>Abonnés: ${q.abonnes.toLocaleString('fr-FR')}<br/>Fréq: ${q.freqReelle}`);
    });

    // Add décharges
    activeData.decharges.forEach((dc) => {
      const dLat = dc.lat || activeData.lat + 0.004;
      const dLng = dc.lng || activeData.lng - 0.004;
      L.circleMarker([dLat, dLng], {
        radius: 9,
        fillColor: '#ef4444',
        color: '#ffffff',
        weight: 2,
        fillOpacity: 0.9,
      })
        .addTo(map)
        .bindPopup(`<b style="color:#dc2626;">🚫 ${dc.name}</b><br/>Signalements: ${dc.signalements}`);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [selectedCommune, activeData]);

  const handleExecutePlan = () => {
    executeAiCommunePlan(selectedCommune);
    alert(`✓ Le plan d'intervention IA pour la commune de ${activeData.name} a été validé et transmis aux équipes de terrain !`);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Commune Selection Cards */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(Object.entries(store.communes) as [string, CommuneData][]).map(([key, commune]) => {
          const isSelected = selectedCommune === key;
          return (
            <StaggerItem
              key={key}
              hoverLift
              onClick={() => setSelectedCommune(key)}
              className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-emerald-500 bg-emerald-50/40 shadow-sm ring-2 ring-emerald-500/10'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-1.5">
                    <MapPin className={`w-4 h-4 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <span>{commune.name}</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    Taux d'abonnement : <span className="text-emerald-700 font-bold">{commune.taux}</span>
                  </p>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isSelected ? 'Sélectionné' : 'Voir'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 text-center">
                <div>
                  <div className="text-sm font-black text-slate-900"><AnimatedNumber value={commune.total} /></div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Abonnés</span>
                </div>
                <div>
                  <div className="text-sm font-black text-slate-900">{commune.quartiers.length}</div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Quartiers</span>
                </div>
                <div>
                  <div className="text-sm font-black text-emerald-600">{commune.providers.length}</div>
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Prestataires</span>
                </div>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Commune Top KPI Badges */}
      <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 hover:shadow-sm transition">
          <span className="text-xs text-slate-400 font-bold uppercase">Total Abonnés</span>
          <div className="text-xl font-black text-slate-900 mt-1"><AnimatedNumber value={activeData.total} /></div>
          <span className="text-[11px] text-emerald-600 font-semibold">+2.4% ce mois</span>
        </StaggerItem>
        <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 hover:shadow-sm transition">
          <span className="text-xs text-slate-400 font-bold uppercase">Taux de Collecte</span>
          <div className="text-xl font-black text-emerald-600 mt-1">{activeData.taux}</div>
          <span className="text-[11px] text-slate-500 font-medium">Objectif: 85%</span>
        </StaggerItem>
        <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 hover:shadow-sm transition">
          <span className="text-xs text-slate-400 font-bold uppercase">Déchets Hebdomadaires</span>
          <div className="text-xl font-black text-slate-900 mt-1"><AnimatedNumber value={activeData.weekly} suffix=" Tonnes" /></div>
          <span className="text-[11px] text-slate-500 font-medium">Capacité garantie</span>
        </StaggerItem>
        <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-red-200 bg-red-50/30 hover:shadow-sm transition">
          <span className="text-xs text-red-700 font-bold uppercase">Alertes Critiques</span>
          <div className="text-xl font-black text-red-600 mt-1"><AnimatedNumber value={activeData.urgent} suffix=" Urgentes" /></div>
          <span className="text-[11px] text-red-600 font-semibold">Intervention immédiate</span>
        </StaggerItem>
      </StaggerContainer>

      {/* Main Grid: Left (Map + Quartiers Table), Right (Providers + Dumps + AI) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Map for this commune */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Carte des Quartiers & Décharges - Commune de {activeData.name}</span>
              </h3>
              <span className="text-xs text-slate-500 font-semibold">GPS: {activeData.lat}, {activeData.lng}</span>
            </div>
            <div
              ref={mapContainerRef}
              className="w-full h-80 rounded-xl border border-slate-200 overflow-hidden"
            />
          </div>

          {/* Quartiers Table */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Building className="w-4 h-4 text-slate-500" />
              <span>Liste des Quartiers de {activeData.name}</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-2.5 px-3">Quartier</th>
                    <th className="py-2.5 px-3">Abonnés</th>
                    <th className="py-2.5 px-3">Fréquence Réelle</th>
                    <th className="py-2.5 px-3">Fréquence Prévue</th>
                    <th className="py-2.5 px-3 text-right">Indice Performance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeData.quartiers.map((q, idx) => {
                    const scoreBadges = {
                      high: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                      medium: 'bg-amber-50 text-amber-700 border-amber-200',
                      low: 'bg-red-50 text-red-700 border-red-200',
                    };
                    const scoreValues = {
                      high: '92 / 100',
                      medium: '78 / 100',
                      low: '64 / 100',
                    };

                    return (
                      <tr key={idx} className="hover:bg-slate-50 transition">
                        <td className="py-3 px-3 font-bold text-slate-900">{q.name}</td>
                        <td className="py-3 px-3 text-slate-600 font-medium">
                          {q.abonnes.toLocaleString('fr-FR')}
                        </td>
                        <td className="py-3 px-3">
                          <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md font-semibold border border-emerald-100">
                            {q.freqReelle}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md font-semibold border border-blue-100">
                            {q.freqTheorie}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right">
                          <span className={`px-2.5 py-1 rounded-full font-bold border ${scoreBadges[q.score]}`}>
                            {scoreValues[q.score]}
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

        {/* Right column: Providers + Dumps + AI Action */}
        <div className="space-y-6">
          {/* Assigned Providers */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span>Prestataires Affectés</span>
            </h3>

            <div className="space-y-2.5">
              {activeData.providers.map((p, pIdx) => (
                <div key={pIdx} className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <strong className="text-xs font-bold text-slate-900">{p.name}</strong>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        p.status === 'active'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {p.status === 'active' ? '✓ Actif' : '⏳ Standby'}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {p.zones.map((z, zIdx) => (
                      <span
                        key={zIdx}
                        className="text-[10px] bg-white border border-slate-200 px-2 py-0.5 rounded-md text-slate-600 font-medium"
                      >
                        {z}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-slate-200 text-xs">
                    <div>
                      <span className="font-bold text-slate-800">{p.collecte} T</span>
                      <span className="text-[10px] text-slate-400 block">Collecte/J</span>
                    </div>
                    <div>
                      <span className="font-bold text-emerald-700">{p.taux}%</span>
                      <span className="text-[10px] text-slate-400 block">Taux</span>
                    </div>
                    <div>
                      <span className="font-bold text-indigo-700">{p.trucks}</span>
                      <span className="text-[10px] text-slate-400 block">Camions</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wild Dumps Section */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-red-600" />
              <span>Décharges Sauvages Signalées</span>
            </h3>

            <div className="space-y-2">
              {activeData.decharges.length === 0 ? (
                <p className="text-xs text-emerald-700 text-center py-4 bg-emerald-50 rounded-xl">
                  ✓ Aucune décharge sauvage non traitée dans cette commune.
                </p>
              ) : (
                activeData.decharges.map((d, dIdx) => (
                  <div
                    key={dIdx}
                    className="p-3 bg-red-50/60 border border-red-200 rounded-xl flex justify-between items-center"
                  >
                    <div>
                      <strong className="text-xs font-bold text-red-900 block">🚫 {d.name}</strong>
                      <span className="text-[11px] text-slate-500">Dernier rapport: {d.date}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-base font-black text-red-600 block">{d.signalements}</span>
                      <span className="text-[10px] text-slate-400 font-medium">signalements</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* AI Plan Execution Section */}
          <div className="bg-gradient-to-br from-emerald-950 to-slate-900 text-white p-5 rounded-2xl shadow-md border border-emerald-800/60 space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 font-mono">
                AI Optimization Plan
              </h4>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed font-medium">
              {activeData.aiPrediction}
            </p>

            <div className="bg-white/10 p-3 rounded-xl text-xs text-emerald-300 font-medium border border-white/10">
              ⚡ Action IA : {activeData.aiAction}
            </div>

            <button
              onClick={handleExecutePlan}
              className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl shadow-md transition active:scale-98"
            >
              Exécuter le Plan IA
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
