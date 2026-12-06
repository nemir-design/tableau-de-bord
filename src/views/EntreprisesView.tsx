import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useStore } from '../context/StoreContext';
import { EnterpriseData } from '../types';
import {
  Building2,
  FileCheck2,
  TrendingUp,
  Truck,
  Users,
  AlertTriangle,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  AnimatedNumber,
  AnimatedProgressBar,
  AnimatedRingGauge,
  EASE_OUT_EXPO,
  RevealBlock,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export const EntreprisesView: React.FC = () => {
  const { store, selectedEnterprise, setSelectedEnterprise } = useStore();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const activeEnt = store.entreprises[selectedEnterprise] || store.entreprises['ecopro'];

  const entCoords: Record<string, { lat: number; lng: number }> = {
    ecopro: { lat: -2.4900, lng: 28.8400 },
    bukavu: { lat: -2.5068, lng: 28.8621 },
    saniville: { lat: -2.5200, lng: 28.8900 },
  };

  const center = entCoords[selectedEnterprise] || { lat: -2.505, lng: 28.86 };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current, {
      center: [center.lat, center.lng],
      zoom: 14,
    });
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    // Main company depot marker
    L.circleMarker([center.lat, center.lng], {
      radius: 13,
      fillColor: '#6366f1',
      color: '#ffffff',
      weight: 3,
      fillOpacity: 0.9,
    })
      .addTo(map)
      .bindPopup(`<b>${activeEnt.name}</b><br/>Siège & Dépôt`)
      .openPopup();

    // Zone pins
    activeEnt.zones.forEach((z, idx) => {
      const zLat = center.lat + (Math.sin(idx + 1) * 0.008);
      const zLng = center.lng + (Math.cos(idx + 1) * 0.008);
      L.circleMarker([zLat, zLng], {
        radius: 8,
        fillColor: '#10b981',
        color: '#ffffff',
        weight: 2,
        fillOpacity: 0.85,
      })
        .addTo(map)
        .bindPopup(`<b>Zone: ${z}</b><br/>Prestataire: ${activeEnt.name}`);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [selectedEnterprise, activeEnt, center.lat, center.lng]);

  return (
    <div className="space-y-6 pb-12">
      {/* Enterprise Selector Cards */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-4" staggerChildren={0.07}>
        {(Object.entries(store.entreprises) as [string, EnterpriseData][]).map(([key, ent]) => {
          const isSelected = selectedEnterprise === key;
          const initials = ent.name.charAt(0).toUpperCase();

          const colors = {
            active: 'bg-emerald-100 text-emerald-800',
            standby: 'bg-amber-100 text-amber-800',
            maintenance: 'bg-red-100 text-red-800',
          };
          const statusClass = colors[ent.status] || 'bg-slate-100 text-slate-700';

          return (
            <StaggerItem
              key={key}
              hoverLift
              onClick={() => setSelectedEnterprise(key)}
              className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50/30 shadow-sm ring-2 ring-indigo-500/10'
                  : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-black text-xl flex items-center justify-center shadow-xs">
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 truncate">{ent.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">{ent.contractId}</p>
                </div>
              </div>

              <div className="flex justify-between items-center mt-4 pt-3 border-t border-slate-100">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${statusClass}`}>
                  {ent.status === 'active' ? '✓ En Service' : '⏳ En Attente'}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {ent.zones.length} zone(s)
                </span>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Identity Sheet */}
      <RevealBlock delay={0.08}>
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-indigo-600" />
            <span>Fiche d'Identité & Contrat - {activeEnt.name}</span>
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
              <span className="text-slate-400 font-semibold uppercase block">Nom de l'Entreprise</span>
              <strong className="text-sm font-bold text-slate-800 mt-0.5 block">{activeEnt.name}</strong>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
              <span className="text-slate-400 font-semibold uppercase block">ID de Contrat Mairie</span>
              <strong className="text-sm font-bold text-indigo-700 mt-0.5 block">{activeEnt.contractId}</strong>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
              <span className="text-slate-400 font-semibold uppercase block">Statut Opérationnel</span>
              <strong className="text-sm font-bold text-emerald-700 mt-0.5 block">
                {activeEnt.status === 'active' ? '✓ En Service' : '⏳ En Attente'}
              </strong>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
              <span className="text-slate-400 font-semibold uppercase block">Champs d'Action</span>
              <strong className="text-sm font-bold text-slate-800 mt-0.5 block">{activeEnt.zones.length} Zones</strong>
            </div>
          </div>
        </div>
      </RevealBlock>

      {/* Stats row */}
      <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-3" delayChildren={0.12} staggerChildren={0.06}>
        <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-400 font-bold uppercase">Ménages Affiliés</span>
          <div className="text-xl font-black text-slate-900 mt-1">
            <AnimatedNumber value={activeEnt.stats.totalMenages} />
          </div>
          <span className="text-[11px] text-emerald-600 font-semibold">+2.1% conformité</span>
        </StaggerItem>
        <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-400 font-bold uppercase">Taux d'Exécution</span>
          <div className="text-xl font-black text-emerald-600 mt-1">
            <AnimatedNumber value={activeEnt.stats.tauxExecution} suffix="%" />
          </div>
          <span className="text-[11px] text-slate-500 font-medium">Contrat SLA</span>
        </StaggerItem>
        <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-400 font-bold uppercase">Tonnage / Jour</span>
          <div className="text-xl font-black text-slate-900 mt-1">
            <AnimatedNumber value={activeEnt.stats.tonnageJour} decimals={1} suffix=" T" />
          </div>
          <span className="text-[11px] text-slate-500 font-medium">Capacité quotidienne</span>
        </StaggerItem>
        <StaggerItem hoverLift className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-400 font-bold uppercase">Tonnage / Mois</span>
          <div className="text-xl font-black text-slate-900 mt-1">
            <AnimatedNumber value={activeEnt.stats.tonnageMois} suffix=" T" />
          </div>
          <span className="text-[11px] text-indigo-600 font-semibold">Validé pesée</span>
        </StaggerItem>
      </StaggerContainer>

      {/* Grid: Left (Zones + Performance + Map), Right (Logistics + Issues + Households) */}
      <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            {/* Zones d'action tags */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>Champs d'Action & Périmètres de Collecte</span>
              </h3>
              <div className="flex flex-wrap gap-2 pt-1">
                {activeEnt.zones.map((z, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                    className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full text-xs font-semibold"
                  >
                    {z}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Performance Gauges */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-600" />
                <span>Indicateurs de Performance Opérationnelle</span>
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col items-center text-center space-y-2.5">
                  <span className="text-xs text-slate-500 font-medium">Taux d'Exécution</span>
                  <AnimatedRingGauge percent={activeEnt.performance.tauxExecution} color="#10b981" size={62} />
                  <AnimatedProgressBar
                    percent={activeEnt.performance.tauxExecution}
                    className="w-full bg-slate-200 h-2 rounded-full overflow-hidden"
                    barClassName="bg-emerald-500 h-full rounded-full"
                    delay={0.12}
                  />
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col items-center text-center space-y-2.5">
                  <span className="text-xs text-slate-500 font-medium">Ménages Desservis</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-black text-indigo-700">
                      <AnimatedNumber value={activeEnt.performance.menagesVisites} />
                    </span>
                  </div>
                  <AnimatedProgressBar
                    percent={Math.round(
                      (activeEnt.performance.menagesVisites / activeEnt.performance.totalMenages) * 100
                    )}
                    className="w-full bg-slate-200 h-2 rounded-full overflow-hidden"
                    barClassName="bg-indigo-500 h-full rounded-full"
                    delay={0.2}
                  />
                </div>
              </div>
            </div>

            {/* Intervention Map */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-slate-500" />
                <span>Cartographie du Secteur</span>
              </h3>
              <div ref={mapContainerRef} className="w-full h-64 rounded-xl border border-slate-200 overflow-hidden" />
            </div>
          </div>

          <div className="space-y-6">
            {/* Logistics */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Truck className="w-4 h-4 text-indigo-600" />
                <span>Ressources & Logistique Déployée</span>
              </h3>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl">
                  <div className="text-2xl font-black text-slate-900">
                    <AnimatedNumber value={activeEnt.logistics.vehicles} />
                  </div>
                  <span className="text-[11px] text-slate-500 font-semibold block mt-0.5">Camions Bennes</span>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl">
                  <div className="text-2xl font-black text-emerald-700">
                    <AnimatedNumber value={activeEnt.logistics.equipeTerrain} />
                  </div>
                  <span className="text-[11px] text-slate-500 font-semibold block mt-0.5">Agents Terrain</span>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-xl">
                  <div className="text-2xl font-black text-red-600">
                    <AnimatedNumber value={activeEnt.logistics.pointsNonResolus} />
                  </div>
                  <span className="text-[11px] text-slate-500 font-semibold block mt-0.5">Points Ouverts</span>
                </div>
              </div>
            </div>

          {/* Issues */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <span>Incidents & Points Non Résolus</span>
            </h3>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {activeEnt.issues.length === 0 ? (
                <p className="text-xs text-emerald-700 text-center py-4 bg-emerald-50 rounded-xl">
                  ✓ Aucun incident en suspens pour cette entreprise.
                </p>
              ) : (
                activeEnt.issues.map((iss, iIdx) => (
                  <div
                    key={iIdx}
                    className="p-3 bg-red-50/60 border border-red-200 rounded-xl flex justify-between items-center text-xs"
                  >
                    <div>
                      <strong className="text-red-900 block font-bold">{iss.title}</strong>
                      <span className="text-[11px] text-slate-500">
                        {iss.quartier} • Signalé le {iss.date}
                      </span>
                    </div>
                    <span className="text-[10px] bg-red-200 text-red-800 font-bold px-2 py-0.5 rounded-md uppercase">
                      {iss.priority}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Affiliated Households */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-600" />
              <span>Ménages & Abonnés Référencés ({activeEnt.menages.length})</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="py-2 px-3">Nom du Ménage</th>
                    <th className="py-2 px-3">Quartier</th>
                    <th className="py-2 px-3 text-right">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeEnt.menages.map((m, mIdx) => (
                    <tr key={mIdx} className="hover:bg-slate-50 transition">
                      <td className="py-2.5 px-3 font-semibold text-slate-900">{m.nom}</td>
                      <td className="py-2.5 px-3 text-slate-600">{m.quartier}</td>
                      <td className="py-2.5 px-3 text-right">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            m.statut === 'active'
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              m.statut === 'active' ? 'bg-emerald-500' : 'bg-slate-400'
                            }`}
                          />
                          <span>{m.statut === 'active' ? 'Actif' : 'Inactif'}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        </div>
      </ScrollReveal>
    </div>
  );
};
