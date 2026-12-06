import React, { useState } from 'react';
import {
  Scale,
  Calendar,
  Truck,
  Users,
  MapPin,
  CheckCircle2,
  Plus,
  Camera,
  FileText,
  BarChart3,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { PeseeItem } from '../../types';

interface PeseeViewProps {
  peseeList: PeseeItem[];
  onAddPesee?: (item: PeseeItem) => void;
}

export function PeseeView({
  peseeList,
  onAddPesee,
}: PeseeViewProps) {
  const [items, setItems] = useState<PeseeItem[]>(peseeList);
  const [isAdding, setIsAdding] = useState(false);
  const [activeTab, setActiveTab] = useState<'tickets' | 'synthese'>('tickets');

  // Form states for new weigh-in ticket
  const [collecteCode, setCollecteCode] = useState('COL-00485');
  const [zone, setZone] = useState('Kadutu — Circuit Nyamugo');
  const [equipe, setEquipe] = useState('Équipe A');
  const [vehicule, setVehicule] = useState('CAM-04');
  const [poidsOrganique, setPoidsOrganique] = useState('320');
  const [poidsPlastique, setPoidsPlastique] = useState('110');
  const [poidsCarton, setPoidsCarton] = useState('45');
  const [destination, setDestination] = useState('Centre de tri Bukavu');
  const [operateur, setOperateur] = useState('Jean Dupont');

  const totalCalculated =
    (parseFloat(poidsOrganique) || 0) +
    (parseFloat(poidsPlastique) || 0) +
    (parseFloat(poidsCarton) || 0);

  // Aggregated stats for ONEC synthesis
  const totalTonnageKg = items.reduce(
    (acc, curr) => acc + (curr.poidsTotalKg || (curr as any).totalKg || 0),
    0
  );

  const fluxTotals = items.reduce((acc, curr) => {
    const list = curr.detailsDechets || (curr as any).details || [];
    list.forEach((d: any) => {
      const typeKey = d.type || d.typeDechet || 'Déchets';
      acc[typeKey] = (acc[typeKey] || 0) + (d.poidsKg || 0);
    });
    return acc;
  }, {} as Record<string, number>);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const detailsDechets = [];
    if (parseFloat(poidsOrganique) > 0) {
      detailsDechets.push({ type: 'Organiques', poidsKg: parseFloat(poidsOrganique) });
    }
    if (parseFloat(poidsPlastique) > 0) {
      detailsDechets.push({ type: 'Plastiques', poidsKg: parseFloat(poidsPlastique) });
    }
    if (parseFloat(poidsCarton) > 0) {
      detailsDechets.push({ type: 'Carton', poidsKg: parseFloat(poidsCarton) });
    }

    const newPesee: PeseeItem = {
      id: `PES-${Date.now().toString().slice(-4)}`,
      codeCollecte: collecteCode,
      date: '04/09/2026',
      heure: '12h15',
      lieu: 'Pont Ruzizi 1 / Dépôt Central',
      pointCollecte: zone,
      equipe,
      vehicule,
      detailsDechets,
      poidsTotalKg: totalCalculated,
      destination,
      operateur,
      certificatNumero: `CERT-ONEC-${Date.now().toString().slice(-5)}`
    };

    setItems([newPesee, ...items]);
    if (onAddPesee) onAddPesee(newPesee);
    setIsAdding(false);
  };

  return (
    <div className="space-y-4 pb-8">
      {/* Header and Toggle Tickets / Synthèse ONEC */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚖️</span>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">
                Pesée & Traçabilité des Déchets
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                Enregistrement certifié des flux pour traçabilité ONEC
              </p>
            </div>
          </div>

          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('tickets')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                activeTab === 'tickets'
                  ? 'bg-white text-slate-900 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tickets
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('synthese')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                activeTab === 'synthese'
                  ? 'bg-white text-slate-900 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Synthèse ONEC
            </button>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase block">
              Tonnage Total Enregistré
            </span>
            <span className="text-lg font-black text-slate-900">
              {(totalTonnageKg / 1000).toFixed(2)} Tonnes{' '}
              <span className="text-xs font-normal text-slate-500">
                ({totalTonnageKg.toLocaleString('fr-FR')} kg)
              </span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsAdding(!isAdding)}
            className="px-3 py-1.5 rounded-lg bg-green-700 hover:bg-green-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nouvelle pesée</span>
          </button>
        </div>
      </div>

      {/* Form New Weigh-in Ticket */}
      {isAdding && (
        <form
          onSubmit={handleAddSubmit}
          className="bg-white rounded-xl border-2 border-green-600 p-4 shadow-sm space-y-3"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Enregistrer un ticket de pesée pont-bascule
            </h3>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-xs text-slate-400 hover:text-slate-700"
            >
              Annuler
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Réf Collecte
              </label>
              <input
                type="text"
                value={collecteCode}
                onChange={(e) => setCollecteCode(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Zone / Circuit
              </label>
              <input
                type="text"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Équipe
              </label>
              <input
                type="text"
                value={equipe}
                onChange={(e) => setEquipe(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Véhicule
              </label>
              <input
                type="text"
                value={vehicule}
                onChange={(e) => setVehicule(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
                required
              />
            </div>
          </div>

          {/* Waste details weight inputs */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2 text-xs">
            <span className="text-[10px] font-bold text-slate-700 uppercase block">
              Poids mesurés par flux (kg)
            </span>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-[10px] text-slate-500">Organiques</label>
                <input
                  type="number"
                  value={poidsOrganique}
                  onChange={(e) => setPoidsOrganique(e.target.value)}
                  className="w-full mt-0.5 px-2 py-1 bg-white border border-slate-200 rounded text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500">Plastiques</label>
                <input
                  type="number"
                  value={poidsPlastique}
                  onChange={(e) => setPoidsPlastique(e.target.value)}
                  className="w-full mt-0.5 px-2 py-1 bg-white border border-slate-200 rounded text-xs"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500">Carton</label>
                <input
                  type="number"
                  value={poidsCarton}
                  onChange={(e) => setPoidsCarton(e.target.value)}
                  className="w-full mt-0.5 px-2 py-1 bg-white border border-slate-200 rounded text-xs"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
              <span className="font-bold text-slate-700">Total calculé :</span>
              <span className="text-sm font-extrabold text-green-700 font-mono">
                {totalCalculated} kg
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase">
                Opérateur valideur
              </label>
              <input
                type="text"
                value={operateur}
                onChange={(e) => setOperateur(e.target.value)}
                className="w-full mt-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-green-700 hover:bg-green-800 text-white rounded-lg text-xs font-bold cursor-pointer"
          >
            Valider la pesée et générer le reçu
          </button>
        </form>
      )}

      {/* VIEW 1 : TICKETS DE PESÉE */}
      {activeTab === 'tickets' && (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3"
            >
              {/* Top Meta */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      Collecte #{item.codeCollecte || (item as any).collecteCode}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {item.id}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.pointCollecte || (item as any).zone || item.lieu}</span>
                  </h3>
                </div>

                <span className="text-xs text-slate-400 font-mono">
                  {item.date} {item.heure || ''}
                </span>
              </div>

              {/* Weight Breakdown as per user format */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(item.detailsDechets || (item as any).details || []).map((d: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between bg-white px-2.5 py-1.5 rounded border border-slate-200/70">
                      <span className="text-slate-600 font-medium">{d.type || d.typeDechet} :</span>
                      <strong className="text-slate-900 font-mono">{d.poidsKg} kg</strong>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-extrabold text-slate-900 uppercase">Total Pesé :</span>
                  <span className="text-base font-black text-green-700 font-mono">
                    {item.poidsTotalKg || (item as any).totalKg || 0} kg
                  </span>
                </div>
              </div>

              {/* Destination and Team Info */}
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>Équipe : <strong>{item.equipe}</strong></span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-slate-400" />
                  <span>Véhicule : <strong className="font-mono">{item.vehicule}</strong></span>
                </div>

                <div className="col-span-2 flex items-center justify-between text-[11px] pt-1 border-t border-slate-100">
                  <span className="text-slate-500">
                    Destination : <strong className="text-slate-800">{item.destination}</strong>
                  </span>
                  <span className="text-slate-500">
                    Validé par : <strong className="text-slate-800">{item.operateur}</strong>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 2 : SYNTHÈSE DES TONNAGES POUR ONEC */}
      {activeTab === 'synthese' && (
        <div className="space-y-4">
          {/* Breakdown by Waste Type */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-green-600" />
              <span>Synthèse par Type de Déchet (Bilan Mensuel ONEC)</span>
            </h3>

            <div className="space-y-2.5 text-xs">
              {Object.entries(fluxTotals).map(([type, rawKg]) => {
                const kg = Number(rawKg) || 0;
                const percentage = totalTonnageKg > 0 ? ((kg / totalTonnageKg) * 100).toFixed(1) : '0.0';
                return (
                  <div key={type} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800">{type}</span>
                      <span className="font-mono font-bold text-slate-900">
                        {kg.toLocaleString()} kg ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-600 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Breakdown by Municipal Zone */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-600" />
              <span>Tonnages par Zone Urbaine</span>
            </h3>

            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Kadutu
                </span>
                <span className="text-sm font-black text-slate-900">1,240 kg</span>
                <span className="text-[9px] text-slate-400 block">45% du total</span>
              </div>

              <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Bagira
                </span>
                <span className="text-sm font-black text-slate-900">894 kg</span>
                <span className="text-[9px] text-slate-400 block">32% du total</span>
              </div>

              <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Ibanda
                </span>
                <span className="text-sm font-black text-slate-900">420 kg</span>
                <span className="text-[9px] text-slate-400 block">15% du total</span>
              </div>

              <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Nguba
                </span>
                <span className="text-sm font-black text-slate-900">200 kg</span>
                <span className="text-[9px] text-slate-400 block">8% du total</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
