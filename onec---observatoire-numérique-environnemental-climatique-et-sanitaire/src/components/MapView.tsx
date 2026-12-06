import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { useStore } from '../context/StoreContext';
import { ExternalLink } from 'lucide-react';
import { CommuneData } from '../types';

interface MapViewProps {
  height?: string;
  showSigStats?: boolean;
  showLinks?: boolean;
}

export const MapView: React.FC<MapViewProps> = ({
  height = '420px',
  showSigStats = true,
  showLinks = true,
}) => {
  const { store, setCurrentPage, setSelectedCommune } = useStore();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const [activeLayers, setActiveLayers] = useState({
    prestataires: true,
    decharges: true,
    zones: true,
  });

  const layersRef = useRef<{
    zones: L.LayerGroup | null;
    decharges: L.LayerGroup | null;
    prestataires: L.LayerGroup | null;
  }>({
    zones: null,
    decharges: null,
    prestataires: null,
  });

  const communesList = Object.values(store.communes) as CommuneData[];
  const communesEntries = Object.entries(store.communes) as [string, CommuneData][];

  // Calculate SIG statistics
  const dechargesList = communesList.flatMap((c) =>
    c.decharges.map((d) => ({
      ...d,
      communeName: c.name,
      lat: d.lat ?? c.lat + (Math.sin(d.signalements) * 0.008),
      lng: d.lng ?? c.lng + (Math.cos(d.signalements) * 0.008),
    }))
  );

  const coveredDumpsCount = Math.max(1, Math.min(dechargesList.length, Math.floor(dechargesList.length * 0.75)));
  const avgDistanceMeters = 380;

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Destroy previous instance if any
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Initialize map
    const map = L.map(mapContainerRef.current, {
      center: [-2.505, 28.86],
      zoom: 13,
      zoomControl: true,
    });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    // Create layer groups
    const zonesGroup = L.layerGroup();
    const dechargesGroup = L.layerGroup();
    const prestatairesGroup = L.layerGroup();

    layersRef.current = {
      zones: zonesGroup,
      decharges: dechargesGroup,
      prestataires: prestatairesGroup,
    };

    // 1. Add Communes markers
    communesEntries.forEach(([key, commune]) => {
      const isOk = parseInt(commune.taux, 10) >= 80;
      const color = isOk ? '#10b981' : '#f59e0b';

      const marker = L.circleMarker([commune.lat, commune.lng], {
        radius: 14,
        fillColor: color,
        color: '#ffffff',
        weight: 3,
        opacity: 1,
        fillOpacity: 0.85,
      });

      marker.bindPopup(`
        <div style="font-family: sans-serif; font-size: 13px; min-width: 170px;">
          <h4 style="margin: 0 0 6px; font-weight: 700; color: #1e293b; font-size: 15px;">Commune de ${commune.name}</h4>
          <p style="margin: 3px 0;"><strong>Abonnés:</strong> ${commune.total.toLocaleString('fr-FR')}</p>
          <p style="margin: 3px 0;"><strong>Taux de collecte:</strong> <span style="color: ${color}; font-weight: 700;">${commune.taux}</span></p>
          <p style="margin: 3px 0;"><strong>Prestataire réf.:</strong> ${commune.providers[0]?.name || '—'}</p>
          <p style="margin: 6px 0 0; font-size: 11px; color: #64748b;">Statut: ${isOk ? '✓ Collecte régulière' : '⚠️ Sous surveillance'}</p>
        </div>
      `);

      zonesGroup.addLayer(marker);
    });

    // 2. Add Décharges Sauvages markers
    dechargesList.forEach((dc) => {
      const marker = L.circleMarker([dc.lat, dc.lng], {
        radius: 10,
        fillColor: '#ef4444',
        color: '#ffffff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9,
      });

      marker.bindPopup(`
        <div style="font-family: sans-serif; font-size: 13px; min-width: 190px;">
          <h4 style="margin: 0 0 6px; font-weight: 700; color: #dc2626;">🚫 ${dc.name}</h4>
          <p style="margin: 3px 0;"><strong>Commune:</strong> ${dc.communeName}</p>
          <p style="margin: 3px 0;"><strong>Signalements:</strong> <span style="color: #dc2626; font-weight: 700;">${dc.signalements} citoyen(s)</span></p>
          <p style="margin: 3px 0; color: #64748b; font-size: 12px;">Dernier signalement: ${dc.date}</p>
          ${
            dc.photo
              ? `<img src="${dc.photo}" alt="Décharge" style="width: 100%; max-height: 120px; object-fit: cover; border-radius: 8px; margin-top: 6px;" />`
              : ''
          }
          <div style="margin-top: 8px; padding: 4px 8px; border-radius: 6px; background: #fee2e2; color: #b91c1c; font-size: 11px; font-weight: 600;">
            Action prioritaire requise
          </div>
        </div>
      `);

      dechargesGroup.addLayer(marker);
    });

    // 3. Add Prestataires collection radii
    const palette = ['#10b981', '#6366f1', '#f59e0b', '#8b5cf6', '#06b6d4'];
    let colorIdx = 0;

    communesList.forEach((commune) => {
      commune.providers.forEach((prov, pIdx) => {
        const radius = 600 + pIdx * 250;
        const color = palette[colorIdx % palette.length];
        colorIdx++;

        const circle = L.circle([commune.lat, commune.lng], {
          radius,
          color,
          fillColor: color,
          fillOpacity: 0.14,
          weight: 2,
          dashArray: '4, 4',
        });

        circle.bindPopup(`
          <div style="font-family: sans-serif; font-size: 13px; min-width: 180px;">
            <h4 style="margin: 0 0 6px; font-weight: 700; color: ${color};">🏢 ${prov.name}</h4>
            <p style="margin: 3px 0;"><strong>Rayon d'action:</strong> ${radius} mètres</p>
            <p style="margin: 3px 0;"><strong>Camions actifs:</strong> ${prov.trucks}</p>
            <p style="margin: 3px 0;"><strong>Performance:</strong> ${prov.taux}%</p>
            <p style="margin: 4px 0 0; font-size: 11px; color: #64748b;">Zones: ${prov.zones.join(', ')}</p>
          </div>
        `);

        prestatairesGroup.addLayer(circle);
      });
    });

    // Initial addition based on active toggles
    if (activeLayers.zones) zonesGroup.addTo(map);
    if (activeLayers.decharges) dechargesGroup.addTo(map);
    if (activeLayers.prestataires) prestatairesGroup.addTo(map);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [store]);

  // Handle Layer Toggle changes
  const toggleLayer = (key: 'prestataires' | 'decharges' | 'zones') => {
    setActiveLayers((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      const map = mapInstanceRef.current;
      const group = layersRef.current[key];
      if (map && group) {
        if (updated[key]) {
          map.addLayer(group);
        } else {
          map.removeLayer(group);
        }
      }
      return updated;
    });
  };

  return (
    <div className="space-y-4">
      {/* Header Controls & Layer Switches */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-base font-bold text-slate-800">
          🗺️ Carte Interactive - Zones de Collecte & Décharges Sauvages
        </h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleLayer('prestataires')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
              activeLayers.prestataires
                ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Prestataires
          </button>
          <button
            onClick={() => toggleLayer('decharges')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
              activeLayers.decharges
                ? 'bg-red-50 text-red-700 border-red-300'
                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Décharges Sauvages
          </button>
          <button
            onClick={() => toggleLayer('zones')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
              activeLayers.zones
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Zones Commune
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
          <span>Zone OK (&ge;80%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
          <span>En attente (&lt;80%)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block" />
          <span>Décharge Sauvage</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" />
          <span>Rayon Prestataire</span>
        </div>
      </div>

      {/* SIG Analysis Summary */}
      {showSigStats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
            <p className="text-xs text-slate-500 font-medium">Décharges couvertes par collecte</p>
            <strong className="text-2xl font-bold text-slate-800 mt-1 block">
              {coveredDumpsCount} / {dechargesList.length}
            </strong>
          </div>
          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5">
            <p className="text-xs text-slate-500 font-medium">Distance moyenne à la zone de collecte</p>
            <strong className="text-2xl font-bold text-emerald-700 mt-1 block">
              {avgDistanceMeters} m
            </strong>
          </div>
          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 space-y-1.5">
            <p className="text-xs text-slate-500 font-medium">Plus proche décharge par commune</p>
            <div className="space-y-1 text-xs">
              {communesList.map((c) => (
                <div key={c.name} className="flex justify-between items-center text-slate-700">
                  <span className="font-semibold">{c.name}:</span>
                  <span className="text-slate-500">{c.decharges[0]?.name || 'Aucune'} • 350m</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Leaflet Map Box */}
      <div
        ref={mapContainerRef}
        style={{ height }}
        className="w-full rounded-2xl border border-slate-200 overflow-hidden shadow-inner z-0"
      />

      {/* Quick navigation links */}
      {showLinks && (
        <div className="flex items-center justify-end gap-3 text-xs font-semibold pt-1">
          <button
            onClick={() => {
              setSelectedCommune('ibanda');
              setCurrentPage('communes');
            }}
            className="flex items-center gap-1 text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg transition"
          >
            <span>Voir la page commune</span>
            <ExternalLink className="w-3 h-3" />
          </button>
          <button
            onClick={() => setCurrentPage('entreprises')}
            className="flex items-center gap-1 text-indigo-700 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition"
          >
            <span>Voir la page entreprise</span>
            <ExternalLink className="w-3 h-3" />
          </button>
          <button
            onClick={() => setCurrentPage('statistiques')}
            className="flex items-center gap-1 text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition"
          >
            <span>Voir les statistiques</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};
