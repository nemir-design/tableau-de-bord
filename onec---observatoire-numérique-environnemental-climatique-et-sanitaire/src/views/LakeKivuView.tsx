import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { Waves, Shield, Users, AlertTriangle, MapPin } from 'lucide-react';

export const LakeKivuView: React.FC = () => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [-2.51, 28.86],
      zoom: 12,
    });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    // Lake Shoreline polyline
    const shoreline: [number, number][] = [
      [-2.46, 28.82],
      [-2.47, 28.83],
      [-2.5, 28.85],
      [-2.52, 28.86],
      [-2.54, 28.88],
      [-2.55, 28.9],
    ];
    L.polyline(shoreline, { color: '#2563eb', weight: 4, opacity: 0.85 }).addTo(map);

    // Markers for pollution hotspots, nets, and collection points
    const points = [
      { name: 'Embouchure Ruzizi', lat: -2.495, lng: 28.855, type: 'pollution', label: 'Zone de forte pollution (Plastiques)' },
      { name: 'Marché de la Rive', lat: -2.508, lng: 28.862, type: 'collecte', label: 'Point de collecte mobile recommandé' },
      { name: 'Carrefour Littoral', lat: -2.518, lng: 28.848, type: 'net', label: 'Filet de captage flottant conseillé' },
      { name: 'Débarcadère Nord', lat: -2.487, lng: 28.875, type: 'collecte', label: 'Station de tri & compostage' },
      { name: 'Zone Pêcheurs Sud', lat: -2.53, lng: 28.89, type: 'pollution', label: 'Accumulation débris flottants' },
    ];

    points.forEach((pt) => {
      const color = pt.type === 'pollution' ? '#ef4444' : pt.type === 'net' ? '#f59e0b' : '#10b981';
      L.circleMarker([pt.lat, pt.lng], {
        radius: 11,
        fillColor: color,
        color: '#ffffff',
        weight: 2.5,
        fillOpacity: 0.9,
      })
        .addTo(map)
        .bindPopup(`<b>${pt.name}</b><br/><span style="font-size:12px;color:#475569;">${pt.label}</span>`);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="space-y-6 pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-cyan-800 via-blue-800 to-indigo-900 text-white p-7 rounded-3xl shadow-sm space-y-2">
        <div className="inline-flex items-center gap-2 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          <Waves className="w-3.5 h-3.5 text-cyan-300" />
          <span>Protection Hydrographique</span>
        </div>
        <h2 className="text-2xl font-black">🌊 Suivi du Bassin du Lac Kivu et de la Rivière Ruzizi</h2>
        <p className="text-xs text-cyan-100 max-w-2xl leading-relaxed">
          Surveillance en temps réel des dépôts plastiques côtiers, déploiement des filets flottants anti-déchets et préservation de la biodiversité aquatique.
        </p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-400 font-bold uppercase block">Indice de Pollution Globale</span>
          <div className="text-3xl font-black text-blue-700">35%</div>
          <span className="text-xs text-emerald-600 font-semibold">Baisse de 6% après pose de filets</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-400 font-bold uppercase block">Points de Collecte Côtiers</span>
          <div className="text-3xl font-black text-emerald-700">5 Stations</div>
          <span className="text-xs text-slate-500">Débarcadères & marchés riverains</span>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-xs text-slate-400 font-bold uppercase block">Filets de Captage Flottants</span>
          <div className="text-3xl font-black text-amber-600">4 Zones</div>
          <span className="text-xs text-amber-700 font-semibold">Embouchure Ruzizi prioritaire</span>
        </div>
      </div>

      {/* Grid: Map & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span>Cartographie des Filets & Pollutions Côtières</span>
          </h3>

          <div className="flex flex-wrap gap-4 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-blue-600 inline-block" />
              <span>Littoral Kivu (Polyline)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              <span>Point de collecte</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
              <span>Filet de captage</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
              <span>Foyer plastique</span>
            </div>
          </div>

          <div ref={mapContainerRef} className="w-full h-96 rounded-2xl border border-slate-200 overflow-hidden" />
        </div>

        {/* Recommendations & Stakeholders */}
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-blue-200 bg-blue-50/20 shadow-xs space-y-2">
            <h4 className="font-bold text-xs text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-blue-600" />
              <span>Recommandations IA</span>
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              La convergence des courants vers l'embouchure de la Ruzizi provoque une stagnation de bouteilles plastiques. Déployer un barrage flottant à double maille avant les prochaines crues.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-600" />
              <span>Acteurs Communautaires Mobilisés</span>
            </h4>
            <ul className="text-xs space-y-2 text-slate-600">
              <li className="p-2 rounded-lg bg-slate-50 border border-slate-200 font-medium">
                • Services de l'Environnement de la Mairie
              </li>
              <li className="p-2 rounded-lg bg-slate-50 border border-slate-200 font-medium">
                • Coopératives de pêcheurs artisanaux du Lac Kivu
              </li>
              <li className="p-2 rounded-lg bg-slate-50 border border-slate-200 font-medium">
                • Gestionnaires des ports et débarcadères
              </li>
              <li className="p-2 rounded-lg bg-slate-50 border border-slate-200 font-medium">
                • Brigades anti-inondation de la protection civile
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
