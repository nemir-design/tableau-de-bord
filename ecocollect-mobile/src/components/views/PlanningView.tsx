import { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Truck,
  AlertCircle,
  CheckCircle2,
  Filter,
  Plus,
  ArrowRight
} from 'lucide-react';
import { PlanningItem } from '../../types';

interface PlanningViewProps {
  planningList: PlanningItem[];
  onSelectPlanning?: (item: PlanningItem) => void;
  onOpenAffectation?: (planning: PlanningItem) => void;
}

export function PlanningView({
  planningList,
  onSelectPlanning,
  onOpenAffectation,
}: PlanningViewProps) {
  const [viewMode, setViewMode] = useState<'jour' | 'semaine'>('jour');
  const [selectedDay, setSelectedDay] = useState('Lundi 7 septembre');
  const [filterStatut, setFilterStatut] = useState<string>('all');

  // Filter planning items
  const filteredList = planningList.filter((item) => {
    const matchesDay = viewMode === 'jour' ? item.jour === selectedDay : true;
    const matchesStatut = filterStatut === 'all' ? true : item.statut === filterStatut;
    return matchesDay && matchesStatut;
  });

  // Calculate totals for selected period
  const totalMenages = filteredList.reduce((acc, curr) => acc + curr.nombreMenages, 0);
  const totalEquipes = new Set(filteredList.map((i) => i.equipe)).size;
  const totalVehicules = new Set(filteredList.map((i) => i.vehicule)).size;
  const missionsEnRetard = filteredList.filter((i) => i.statut === 'En retard').length;
  const missionsEnCours = filteredList.filter((i) => i.statut === 'En cours').length;

  const daysOfWeek = [
    { label: 'Lun 7 Sep', value: 'Lundi 7 septembre', count: 6 },
    { label: 'Mar 8 Sep', value: 'Mardi 8 septembre', count: 2 },
    { label: 'Mer 9 Sep', value: 'Mercredi 9 septembre', count: 4 },
    { label: 'Jeu 10 Sep', value: 'Jeudi 10 septembre', count: 5 },
    { label: 'Ven 11 Sep', value: 'Vendredi 11 septembre', count: 6 },
    { label: 'Sam 12 Sep', value: 'Samedi 12 septembre', count: 3 }
  ];

  return (
    <div className="space-y-4 pb-8">
      {/* Top Banner / Module Title */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">📅</span>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">
                Planning des Collectes
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                Vue opérationnelle des tournées et déploiements
              </p>
            </div>
          </div>

          {/* Toggle Jour / Semaine */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('jour')}
              className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                viewMode === 'jour'
                  ? 'bg-white text-slate-900 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Jour
            </button>
            <button
              type="button"
              onClick={() => setViewMode('semaine')}
              className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                viewMode === 'semaine'
                  ? 'bg-white text-slate-900 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Semaine
            </button>
          </div>
        </div>

        {/* Days selector when in 'jour' mode */}
        {viewMode === 'jour' && (
          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {daysOfWeek.map((d) => (
              <button
                key={d.value}
                type="button"
                onClick={() => setSelectedDay(d.value)}
                className={`px-2.5 py-1.5 rounded-lg text-xs whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 flex-shrink-0 ${
                  selectedDay === d.value
                    ? 'bg-green-700 text-white font-bold shadow-xs'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <span>{d.label}</span>
                <span className={`text-[10px] px-1 rounded-full ${selectedDay === d.value ? 'bg-green-900 text-green-100' : 'bg-slate-200 text-slate-600'}`}>
                  {d.count}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Summary Metrics Bar for the selected planning */}
      <div className="grid grid-cols-4 gap-2">
        <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs text-center">
          <span className="text-[10px] text-slate-500 font-bold uppercase block">Ménages</span>
          <span className="text-base font-extrabold text-slate-900">{totalMenages}</span>
          <span className="text-[9px] text-slate-400 block">à collecter</span>
        </div>

        <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs text-center">
          <span className="text-[10px] text-slate-500 font-bold uppercase block">Équipes</span>
          <span className="text-base font-extrabold text-slate-900">{totalEquipes}</span>
          <span className="text-[9px] text-slate-400 block">mobilisées</span>
        </div>

        <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs text-center">
          <span className="text-[10px] text-slate-500 font-bold uppercase block">Véhicules</span>
          <span className="text-base font-extrabold text-slate-900">{totalVehicules}</span>
          <span className="text-[9px] text-slate-400 block">camions</span>
        </div>

        <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-2xs text-center">
          <span className="text-[10px] text-slate-500 font-bold uppercase block">En retard</span>
          <span className={`text-base font-extrabold ${missionsEnRetard > 0 ? 'text-amber-600' : 'text-slate-900'}`}>
            {missionsEnRetard}
          </span>
          <span className="text-[9px] text-slate-400 block">à rattraper</span>
        </div>
      </div>

      {/* Filters pill */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
          Filtre :
        </span>
        <button
          type="button"
          onClick={() => setFilterStatut('all')}
          className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors ${
            filterStatut === 'all'
              ? 'bg-slate-900 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Tous ({filteredList.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterStatut('En cours')}
          className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors ${
            filterStatut === 'En cours'
              ? 'bg-blue-600 text-white'
              : 'bg-white border border-slate-200 text-blue-700 hover:bg-blue-50'
          }`}
        >
          En cours ({planningList.filter((i) => i.statut === 'En cours').length})
        </button>
        <button
          type="button"
          onClick={() => setFilterStatut('En retard')}
          className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors ${
            filterStatut === 'En retard'
              ? 'bg-amber-600 text-white'
              : 'bg-white border border-slate-200 text-amber-700 hover:bg-amber-50'
          }`}
        >
          En retard ({planningList.filter((i) => i.statut === 'En retard').length})
        </button>
        <button
          type="button"
          onClick={() => setFilterStatut('Terminée')}
          className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors ${
            filterStatut === 'Terminée'
              ? 'bg-green-700 text-white'
              : 'bg-white border border-slate-200 text-green-700 hover:bg-green-50'
          }`}
        >
          Terminées
        </button>
      </div>

      {/* Planning List Cards */}
      <div className="space-y-2.5">
        {filteredList.map((item) => {
          const isEnRetard = item.statut === 'En retard';
          const isEnCours = item.statut === 'En cours';
          const isTerminee = item.statut === 'Terminée';

          return (
            <div
              key={item.id}
              className={`bg-white rounded-xl border p-3.5 transition-all shadow-2xs hover:shadow-sm ${
                isEnRetard
                  ? 'border-amber-300 bg-amber-50/20'
                  : isEnCours
                  ? 'border-blue-200 bg-blue-50/10'
                  : 'border-slate-200'
              }`}
            >
              {/* Header card with Time, Zone and Status */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-xs font-mono font-bold">
                      {item.heure}
                    </span>
                    <h3 className="text-xs font-extrabold text-slate-900">
                      {item.zone}
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                    {item.jour} • {item.typeCollecte}
                  </p>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase ${
                    isEnRetard
                      ? 'bg-amber-100 text-amber-800 border-amber-300 animate-pulse'
                      : isEnCours
                      ? 'bg-blue-100 text-blue-800 border-blue-200'
                      : isTerminee
                      ? 'bg-green-100 text-green-800 border-green-200'
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {item.statut}
                </span>
              </div>

              {/* Assignment info grid */}
              <div className="mt-3 pt-2.5 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-700">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    Équipe : <strong className="text-slate-900">{item.equipe}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-green-600" />
                  <span>
                    Ménages : <strong className="text-slate-900">{item.nombreMenages}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    Véhicule : <strong className="text-slate-900">{item.vehicule}</strong>
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-slate-500">SUP :</span>
                  <span>
                    <strong className="text-slate-900">{item.superviseur}</strong>
                  </span>
                </div>
              </div>

              {/* Notes / observations if any */}
              {item.notes && (
                <div className="mt-2.5 p-2 rounded bg-slate-50 border border-slate-100 text-[11px] text-slate-600">
                  <span className="font-semibold text-slate-700">Note terrain : </span>
                  {item.notes}
                </div>
              )}

              {/* Card Action */}
              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-400">
                  Réf. Plan : {item.id}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenAffectation) onOpenAffectation(item);
                  }}
                  className="text-green-700 font-bold hover:text-green-800 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Gérer l'affectation</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
