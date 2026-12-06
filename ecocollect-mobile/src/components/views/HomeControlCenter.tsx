import { useState } from 'react';
import {
  Calendar,
  AlertTriangle,
  MapPin,
  Clock,
  Truck,
  Users,
  ChevronRight,
  ArrowUpRight,
  ShieldAlert,
  Wrench,
  Sparkles,
  Layers
} from 'lucide-react';
import { AppModuleTab, MissionItem, PlainteItem, MenageItem } from '../../types';

interface HomeControlCenterProps {
  onNavigate: (tab: AppModuleTab, filter?: string) => void;
  onOpenMissionDetail?: (mission: MissionItem) => void;
  onOpenIncidentDetail?: () => void;
  missions: MissionItem[];
  plaintes: PlainteItem[];
  menages: MenageItem[];
}

export function HomeControlCenter({
  onNavigate,
  onOpenMissionDetail,
  onOpenIncidentDetail,
  missions,
  plaintes,
  menages,
}: HomeControlCenterProps) {
  const [mapLayer, setMapLayer] = useState<'all' | 'equipes' | 'missions' | 'menages'>('all');
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  // Prochaine mission mise en avant
  const nextMission = missions.find((m) => m.id === 'MIS-0248') || missions[0];

  return (
    <div className="space-y-4 pb-6">
      {/* Salutation & Direction Header */}
      <div className="bg-slate-900 text-white rounded-xl p-4 shadow-sm border border-slate-800 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-800 text-green-400 text-[10px] font-bold tracking-wider uppercase border border-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Centre de contrôle ONEC
            </div>
            <span className="text-[11px] text-slate-400 font-medium">
              Aujourd’hui • 04 Sept 2026
            </span>
          </div>

          <h2 className="text-xl font-extrabold tracking-tight mt-2 text-white">
            Bonjour Jean 👋
          </h2>
          <p className="text-xs text-slate-300 font-medium mt-0.5">
            Directeur des opérations — <span className="text-green-400 font-semibold">ABC Collect</span>
          </p>
        </div>
      </div>

      {/* Section 1 : Aujourd'hui (Tableau & Indicateurs clés) */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-4 bg-green-600 rounded-xs" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Aujourd’hui — Activité opérationnelle
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-slate-500">
            Bukavu Métropole
          </span>
        </div>

        {/* Clean Structured Table as specified by user */}
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3 font-semibold">Indicateur</th>
                <th className="py-2.5 px-3 font-semibold text-right">Nombre</th>
                <th className="py-2.5 px-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-800">
              <tr 
                onClick={() => onNavigate('missions')}
                className="hover:bg-slate-50/80 cursor-pointer transition-colors"
              >
                <td className="py-2.5 px-3 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-900" />
                  <span>Missions</span>
                </td>
                <td className="py-2.5 px-3 text-right font-extrabold text-slate-900">
                  24
                </td>
                <td className="py-2.5 px-3 text-right">
                  <span className="text-[10px] text-green-700 font-bold hover:underline">Voir ↗</span>
                </td>
              </tr>

              <tr 
                onClick={() => onNavigate('missions', 'a_realiser')}
                className="hover:bg-slate-50/80 cursor-pointer transition-colors"
              >
                <td className="py-2.5 px-3 font-medium pl-6 text-slate-600 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span>À réaliser</span>
                </td>
                <td className="py-2.5 px-3 text-right font-bold text-amber-700">
                  8
                </td>
                <td className="py-2.5 px-3 text-right text-slate-400">
                  <ChevronRight className="w-3.5 h-3.5 ml-auto inline" />
                </td>
              </tr>

              <tr 
                onClick={() => onNavigate('missions', 'en_cours')}
                className="hover:bg-slate-50/80 cursor-pointer transition-colors"
              >
                <td className="py-2.5 px-3 font-medium pl-6 text-slate-600 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span>En cours</span>
                </td>
                <td className="py-2.5 px-3 text-right font-bold text-blue-700">
                  10
                </td>
                <td className="py-2.5 px-3 text-right text-slate-400">
                  <ChevronRight className="w-3.5 h-3.5 ml-auto inline" />
                </td>
              </tr>

              <tr 
                onClick={() => onNavigate('missions', 'terminees')}
                className="hover:bg-slate-50/80 cursor-pointer transition-colors"
              >
                <td className="py-2.5 px-3 font-medium pl-6 text-slate-600 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  <span>Terminées</span>
                </td>
                <td className="py-2.5 px-3 text-right font-bold text-green-700">
                  6
                </td>
                <td className="py-2.5 px-3 text-right text-slate-400">
                  <ChevronRight className="w-3.5 h-3.5 ml-auto inline" />
                </td>
              </tr>

              <tr 
                onClick={() => onNavigate('plaintes')}
                className="hover:bg-amber-50/60 cursor-pointer transition-colors bg-amber-50/30"
              >
                <td className="py-2.5 px-3 font-bold text-amber-900 flex items-center gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span>Plaintes</span>
                </td>
                <td className="py-2.5 px-3 text-right font-extrabold text-amber-800">
                  3
                </td>
                <td className="py-2.5 px-3 text-right">
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-200 text-amber-900">
                    Traiter
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 2 : 📅 Prochaine activité */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 uppercase tracking-wider">
            <Calendar className="w-4 h-4 text-green-600" />
            <span>Prochaine activité</span>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-800 border border-green-200">
            En direct
          </span>
        </div>

        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[11px] font-mono font-bold">
                  08h00
                </span>
                <span className="text-xs font-bold text-slate-900">
                  Zone : Kadutu — Circuit Nyamugo
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1.5 font-medium flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                  <Users className="w-3.5 h-3.5 text-green-600" /> Équipe 03
                </span>
                <span>•</span>
                <span className="font-semibold text-slate-800">85 ménages</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1 font-mono text-slate-700 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                  <Truck className="w-3 h-3 text-slate-500" /> CAM-07
                </span>
              </p>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-200/80 flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-medium">
              Superviseur : <strong className="text-slate-800">Jean Dupont</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                if (onOpenMissionDetail && nextMission) {
                  onOpenMissionDetail(nextMission);
                } else {
                  onNavigate('missions');
                }
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-green-700 hover:bg-green-800 text-white text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <span>Voir la mission</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Section 3 : ⚠️ À traiter */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>À traiter immédiatement</span>
          </div>
          <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
            4 alertes
          </span>
        </div>

        <div className="space-y-2">
          {/* 1. 2 nouvelles missions ONEC */}
          <div
            onClick={() => onNavigate('missions', 'nouvelles')}
            className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-green-50/60 hover:border-green-300 transition-all cursor-pointer flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-green-100 text-green-800 flex items-center justify-center font-bold text-xs">
                2
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 group-hover:text-green-900">
                  2 nouvelles missions ONEC
                </p>
                <p className="text-[11px] text-slate-500">
                  Brasimba (Verre) & Éco-point Cimpunda
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-green-700 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
              Affecter <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* 2. 3 plaintes */}
          <div
            onClick={() => onNavigate('plaintes')}
            className="p-2.5 rounded-lg border border-amber-200 bg-amber-50/50 hover:bg-amber-100/60 transition-all cursor-pointer flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-amber-200 text-amber-900 flex items-center justify-center font-bold text-xs">
                3
              </div>
              <div>
                <p className="text-xs font-bold text-amber-950 group-hover:text-amber-900">
                  3 plaintes en cours d’analyse
                </p>
                <p className="text-[11px] text-amber-800/80">
                  Bac oublié (Kadutu), Dépôt Ruzizi 2, Bac cassé
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-900 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
              Résoudre <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* 3. 1 équipe sans affectation */}
          <div
            onClick={() => onNavigate('equipes')}
            className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-blue-50/60 hover:border-blue-300 transition-all cursor-pointer flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs">
                1
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 group-hover:text-blue-900">
                  1 équipe sans affectation
                </p>
                <p className="text-[11px] text-slate-500">
                  Équipe E (Relève soir) disponible au dépôt
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-blue-700 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
              Assigner <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* 4. 1 véhicule indisponible */}
          <div
            onClick={() => {
              if (onOpenIncidentDetail) {
                onOpenIncidentDetail();
              } else {
                onNavigate('entreprise');
              }
            }}
            className="p-2.5 rounded-lg border border-red-200 bg-red-50/40 hover:bg-red-100/50 transition-all cursor-pointer flex items-center justify-between group"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-red-100 text-red-800 flex items-center justify-center font-bold text-xs">
                <Wrench className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="text-xs font-bold text-red-950 group-hover:text-red-900">
                  1 véhicule indisponible : CAM-03
                </p>
                <p className="text-[11px] text-red-800/80">
                  Vérin compacteur hydraulique en réparation garage
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-red-800 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
              Détails <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Section 4 : Carte opérationnelle */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 uppercase tracking-wider">
            <MapPin className="w-4 h-4 text-green-600" />
            <span>Carte opérationnelle</span>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-md text-[10px] font-semibold text-slate-700">
            <button
              type="button"
              onClick={() => setMapLayer('all')}
              className={`px-2 py-0.5 rounded ${mapLayer === 'all' ? 'bg-white shadow-2xs text-slate-900 font-bold' : 'hover:text-slate-900'}`}
            >
              Tous
            </button>
            <button
              type="button"
              onClick={() => setMapLayer('equipes')}
              className={`px-2 py-0.5 rounded ${mapLayer === 'equipes' ? 'bg-white shadow-2xs text-slate-900 font-bold' : 'hover:text-slate-900'}`}
            >
              Équipes
            </button>
            <button
              type="button"
              onClick={() => setMapLayer('menages')}
              className={`px-2 py-0.5 rounded ${mapLayer === 'menages' ? 'bg-white shadow-2xs text-slate-900 font-bold' : 'hover:text-slate-900'}`}
            >
              Ménages
            </button>
          </div>
        </div>

        {/* Interactive Map Visualizer */}
        <div className="relative w-full h-56 bg-slate-100 rounded-lg border border-slate-200 overflow-hidden select-none">
          {/* Stylized GIS Map Background representing Lake Kivu & Bukavu hills */}
          <div className="absolute inset-0 bg-slate-100 opacity-90">
            <svg className="w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="none">
              {/* Lake Kivu Water Body */}
              <path
                d="M 280 0 Q 310 80 340 140 T 400 240 L 400 0 Z"
                fill="#e0f2fe"
              />
              <text x="330" y="30" fill="#0284c7" fontSize="10" fontWeight="bold" opacity="0.6">
                Lac Kivu
              </text>

              {/* Roads & Grid */}
              <line x1="20" y1="60" x2="320" y2="90" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="80" y1="0" x2="160" y2="240" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="160" y1="120" x2="380" y2="180" stroke="#cbd5e1" strokeWidth="2.5" />
              <line x1="20" y1="180" x2="300" y2="210" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4" />

              {/* Ruzizi River */}
              <path
                d="M 340 140 Q 360 190 390 240"
                stroke="#38bdf8"
                strokeWidth="4"
                fill="none"
              />
              <text x="320" y="225" fill="#0284c7" fontSize="8" fontWeight="bold" opacity="0.7">
                Rivière Ruzizi
              </text>

              {/* Zone labels */}
              <text x="70" y="45" fill="#475569" fontSize="10" fontWeight="bold">Kadutu</text>
              <text x="40" y="140" fill="#475569" fontSize="10" fontWeight="bold">Bagira</text>
              <text x="180" y="160" fill="#475569" fontSize="10" fontWeight="bold">Ibanda</text>
              <text x="240" y="70" fill="#475569" fontSize="10" fontWeight="bold">Nguba</text>
            </svg>
          </div>

          {/* Operational Markers */}
          {/* Team Marker 1: CAM-04 in Kadutu */}
          {(mapLayer === 'all' || mapLayer === 'equipes') && (
            <div 
              onClick={() => setSelectedZone('Kadutu — Équipe A (CAM-04)')}
              className="absolute top-10 left-24 cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group"
            >
              <div className="relative">
                <span className="absolute -inset-1 bg-green-500 rounded-full animate-ping opacity-60" />
                <div className="w-8 h-8 rounded-full bg-green-700 text-white flex items-center justify-center text-[10px] font-bold shadow-md border-2 border-white">
                  🚛 A
                </div>
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px] whitespace-nowrap font-bold shadow-sm pointer-events-none">
                CAM-04 • 85 ménages
              </div>
            </div>
          )}

          {/* Team Marker 2: CAM-07 in Bagira */}
          {(mapLayer === 'all' || mapLayer === 'equipes') && (
            <div 
              onClick={() => setSelectedZone('Bagira — Équipe 03 (CAM-07)')}
              className="absolute top-28 left-16 cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group"
            >
              <div className="relative">
                <span className="absolute -inset-1 bg-blue-500 rounded-full animate-ping opacity-60" />
                <div className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center text-[10px] font-bold shadow-md border-2 border-white">
                  🚛 03
                </div>
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px] whitespace-nowrap font-bold shadow-sm pointer-events-none">
                CAM-07 • 110 ménages
              </div>
            </div>
          )}

          {/* Mission Marker: Dépôt sauvage Pont Ruzizi 2 */}
          {(mapLayer === 'all' || mapLayer === 'missions') && (
            <div 
              onClick={() => onNavigate('plaintes')}
              className="absolute bottom-6 right-16 cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group"
            >
              <div className="w-7 h-7 rounded-full bg-amber-500 text-slate-900 flex items-center justify-center text-[11px] font-extrabold shadow-md border-2 border-white animate-bounce">
                ⚠️
              </div>
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-1.5 py-0.5 rounded bg-amber-900 text-white text-[9px] whitespace-nowrap font-bold shadow-sm">
                Intervention Ruzizi 2
              </div>
            </div>
          )}

          {/* Household Dots */}
          {(mapLayer === 'all' || mapLayer === 'menages') && (
            <>
              <div 
                onClick={() => onNavigate('menages')}
                className="absolute top-14 left-36 w-3 h-3 rounded-full bg-slate-800 border-2 border-white shadow-xs cursor-pointer hover:scale-150 transition-transform" 
                title="Ménage Mukwege"
              />
              <div 
                onClick={() => onNavigate('menages')}
                className="absolute top-8 left-16 w-3 h-3 rounded-full bg-slate-800 border-2 border-white shadow-xs cursor-pointer hover:scale-150 transition-transform" 
                title="Ménage Bahati"
              />
              <div 
                onClick={() => onNavigate('menages')}
                className="absolute bottom-16 left-48 w-3 h-3 rounded-full bg-slate-800 border-2 border-white shadow-xs cursor-pointer hover:scale-150 transition-transform" 
                title="Villa Panorama"
              />
            </>
          )}

          {/* Bottom GPS badge */}
          <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-white/90 backdrop-blur-xs border border-slate-200 text-[9px] text-slate-700 font-mono flex items-center gap-1 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
            GPS Actif : Bukavu (-2.5085°S, 28.8608°E)
          </div>

          <button
            type="button"
            onClick={() => onNavigate('menages', 'carte')}
            className="absolute top-2 right-2 px-2 py-1 rounded bg-white/95 text-slate-800 text-[10px] font-bold border border-slate-200 shadow-xs hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
          >
            <Layers className="w-3 h-3 text-slate-600" />
            Plein écran
          </button>
        </div>

        {/* Selected Zone Feedback */}
        {selectedZone && (
          <div className="mt-2 p-2 rounded bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-800">{selectedZone}</span>
            <button
              type="button"
              onClick={() => onNavigate('equipes')}
              className="text-green-700 font-bold hover:underline"
            >
              Gérer l’équipe →
            </button>
          </div>
        )}
      </div>

      {/* Quick Access to the 8 Core Modules */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2.5">
          Modules Principaux ONEC WasteOps
        </h4>

        <div className="grid grid-cols-4 gap-2 text-center">
          <button
            type="button"
            onClick={() => onNavigate('planning')}
            className="p-2 rounded-lg border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all flex flex-col items-center gap-1 text-slate-700 cursor-pointer"
          >
            <span className="text-lg">📅</span>
            <span className="text-[10px] font-bold leading-tight">Planning</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('menages')}
            className="p-2 rounded-lg border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all flex flex-col items-center gap-1 text-slate-700 cursor-pointer"
          >
            <span className="text-lg">🏠</span>
            <span className="text-[10px] font-bold leading-tight">Ménages</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('missions')}
            className="p-2 rounded-lg border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all flex flex-col items-center gap-1 text-slate-700 cursor-pointer relative"
          >
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-lg">🎯</span>
            <span className="text-[10px] font-bold leading-tight">Missions</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('equipes')}
            className="p-2 rounded-lg border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all flex flex-col items-center gap-1 text-slate-700 cursor-pointer"
          >
            <span className="text-lg">👥</span>
            <span className="text-[10px] font-bold leading-tight">Équipes</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('plaintes')}
            className="p-2 rounded-lg border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all flex flex-col items-center gap-1 text-slate-700 cursor-pointer relative"
          >
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-amber-500" />
            <span className="text-lg">📢</span>
            <span className="text-[10px] font-bold leading-tight">Plaintes</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('pesee')}
            className="p-2 rounded-lg border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all flex flex-col items-center gap-1 text-slate-700 cursor-pointer"
          >
            <span className="text-lg">⚖️</span>
            <span className="text-[10px] font-bold leading-tight">Pesée</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('entreprise')}
            className="p-2 rounded-lg border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all flex flex-col items-center gap-1 text-slate-700 cursor-pointer"
          >
            <span className="text-lg">🏢</span>
            <span className="text-[10px] font-bold leading-tight">Entreprise</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profil')}
            className="p-2 rounded-lg border border-slate-200 hover:border-green-600 hover:bg-green-50/50 transition-all flex flex-col items-center gap-1 text-slate-700 cursor-pointer"
          >
            <span className="text-lg">👤</span>
            <span className="text-[10px] font-bold leading-tight">Profil</span>
          </button>
        </div>
      </div>
    </div>
  );
}
