import { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  ChevronRight,
  Truck,
  Recycle,
  Scale,
  MapPin,
  Flag,
  Check,
} from 'lucide-react';
import { DemandeMairie } from '../../types';

interface OrdreDuJourViewProps {
  demandes?: DemandeMairie[];
  onStartIntervention?: (demandeId: string) => void;
  onOpenInterventionDetail?: (demande: DemandeMairie) => void;
  onBack?: () => void;
  onOpenSignalement?: () => void;
}

interface PlanningDay {
  id: string;
  dayLabel: string;
  dateLabel: string;
  subLabel: string;
  isToday?: boolean;
}

const PLANNING_DAYS: PlanningDay[] = [
  { id: 'lun13', dayLabel: 'Lun 13', dateLabel: '13 Oct', subLabel: 'Terminé' },
  { id: 'mar14', dayLabel: 'Aujourd\'hui', dateLabel: '14 Oct', subLabel: '3 miss.', isToday: true },
  { id: 'mer15', dayLabel: 'Mer 15', dateLabel: '15 Oct', subLabel: '3 miss.' },
  { id: 'jeu16', dayLabel: 'Jeu 16', dateLabel: '16 Oct', subLabel: '2 miss.' },
];

export function OrdreDuJourView({
  onStartIntervention,
  onOpenInterventionDetail,
  onBack,
  onOpenSignalement,
}: OrdreDuJourViewProps) {
  const [selectedDayId, setSelectedDayId] = useState<string>('mar14');

  return (
    <div className="space-y-4 pb-10 select-none">
      {/* 1. Header with back button, title, and verified rosette badge */}
      <div className="flex items-center justify-between pt-0.5 pb-1">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Retour"
            className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-50 active:scale-95 flex items-center justify-center text-slate-800 shadow-2xs transition-all cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
              Planning Quotidien
            </h1>
            <p className="text-xs sm:text-[13px] text-slate-500 font-medium leading-tight">
              Affectations Mairie de Bukavu / ONEC
            </p>
          </div>
        </div>

        {/* Top-Right Badge: Verified Bukavu / ONEC Rosette */}
        <div
          title="Affectations certifiées Mairie de Bukavu & ONEC"
          className="w-10 h-10 rounded-2xl border border-emerald-300/90 bg-emerald-50/80 flex items-center justify-center text-emerald-600 shadow-2xs shrink-0"
        >
          <BadgeCheck className="w-6 h-6 stroke-[2.2] text-emerald-600" />
        </div>
      </div>

      {/* 2. Week & Day Selector Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-4 shadow-xs">
        {/* Card Top Row: SEMAINE 42 • OCTOBRE 2024 */}
        <div className="flex items-center justify-between text-slate-800">
          <span className="text-[11px] sm:text-xs font-black tracking-wider uppercase font-mono">
            SEMAINE 42 • OCTOBRE 2024
          </span>
          <CalendarDays className="w-4 h-4 text-slate-600" />
        </div>

        {/* Days Row */}
        <div className="flex items-center justify-between mt-3.5 gap-1.5 sm:gap-2">
          {PLANNING_DAYS.map((day) => {
            const isSelected = selectedDayId === day.id;

            if (isSelected) {
              return (
                <button
                  key={day.id}
                  type="button"
                  onClick={() => setSelectedDayId(day.id)}
                  className="px-3 sm:px-4 py-2 bg-[#064e3b] text-white rounded-2xl flex flex-col items-center justify-center shadow-xs cursor-pointer shrink-0 transition-transform active:scale-95"
                >
                  <span className="text-[10.5px] sm:text-[11px] font-semibold text-emerald-100/90 leading-tight">
                    {day.dayLabel}
                  </span>
                  <span className="text-base sm:text-lg font-black text-white leading-tight mt-0.5">
                    {day.dateLabel}
                  </span>
                  <span className="w-4 h-0.5 bg-emerald-400 rounded-full mt-1" />
                </button>
              );
            }

            return (
              <button
                key={day.id}
                type="button"
                onClick={() => setSelectedDayId(day.id)}
                className="flex flex-col items-center justify-center py-1.5 px-2 hover:bg-slate-50 rounded-xl cursor-pointer shrink-0 transition-colors"
              >
                <span className="text-xs sm:text-sm font-semibold text-slate-700 leading-tight">
                  {day.dayLabel === "Aujourd'hui" ? 'Mar 14' : day.dayLabel}
                </span>
                <span className="text-[10.5px] sm:text-[11px] text-slate-400 font-medium leading-tight mt-0.5">
                  {day.subLabel}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            aria-label="Jours suivants"
            className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-50 transition-colors shrink-0"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>
      </div>

      {/* 3. Subheading: FEUILLE DE ROUTE MAIRIE • | Heure locale : 08:15 CAT */}
      <div className="flex items-center justify-between px-1 pt-1">
        <div className="flex items-center gap-1.5">
          <span className="text-xs sm:text-[13px] font-black text-slate-900 uppercase tracking-wide">
            FEUILLE DE ROUTE MAIRIE
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
        </div>
        <div className="bg-slate-200/70 text-slate-600 text-[10.5px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full">
          Heure locale : 08:15 CAT
        </div>
      </div>

      {/* 4. Vertical Timeline with the 3 Scheduled Mission Cards */}
      <div className="relative pl-6 sm:pl-7 space-y-3.5 sm:space-y-4">
        {/* Continuous vertical timeline connector line */}
        <div className="absolute left-[9px] sm:left-[11px] top-6 bottom-6 w-[2px] bg-slate-200" />

        {/* Card 1: Marché Central & Dépôt Nord (Validé Mairie) */}
        <div className="relative">
          {/* Timeline Node 1: Green Circle with White Checkmark */}
          <div className="absolute -left-6 sm:-left-7 top-6 w-5 h-5 rounded-full bg-emerald-700 text-white flex items-center justify-center ring-4 ring-slate-100/70 shadow-2xs z-10">
            <Check className="w-3 h-3 stroke-[3.5]" />
          </div>

          <div
            id="card-mission-marche-central"
            onClick={() => {
              if (onOpenInterventionDetail) {
                onOpenInterventionDetail({
                  id: 'DIR-2026-001',
                  titre: 'Marché Central & Dépôt Nord',
                  descriptionCitoyen: 'Collecte des bacs lourds et compactage',
                  localisation: 'Kadutu - Marché Central & Dépôt Nord',
                  priorite: 'normal',
                  type: 'collecte_reguliere',
                  statut: 'terminee',
                  emetteur: 'Mairie de Bukavu',
                  dateReception: '14/10/2026 • 06h00',
                  entrepriseAssignee: 'Briquette du Kivu',
                  echeance: "Aujourd'hui",
                  heurePrevue: '06:30',
                  vehiculeAssigne: 'CAM-04',
                  equipeAssignee: 'Équipe 01',
                });
              }
            }}
            className="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            {/* Top row */}
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-500 shrink-0">
                  <Truck className="w-6 h-6 stroke-[2]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-slate-900 text-sm sm:text-[15px] leading-snug truncate">
                    Marché Central &amp; Dépôt Nord
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                    Collecte des bacs lourds et compactage
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-sm sm:text-base font-black text-slate-900 leading-none">
                  06:30
                </div>
                <div className="text-[10.5px] text-slate-400 font-medium mt-1">
                  Terminé
                </div>
                <div className="text-[11px] text-slate-500 font-semibold leading-none">
                  07:45
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="border-t border-slate-100 my-3" />

            {/* Bottom badges row */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-bold font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                  REF-KB/4012
                </span>
                <span className="text-xs font-semibold text-slate-700">
                  6.2 T pesées
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-extrabold shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Validé Mairie</span>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Cliniques & Hôpital Provincial (À Venir) */}
        <div className="relative">
          {/* Timeline Node 2: Gray circle dot */}
          <div className="absolute -left-[21px] sm:-left-[25px] top-6 w-3.5 h-3.5 rounded-full bg-slate-400 ring-4 ring-slate-100/70 z-10" />

          <div
            id="card-mission-cliniques"
            onClick={() => {
              if (onStartIntervention) {
                onStartIntervention('DIR-2026-002');
              }
            }}
            className="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            {/* Top row */}
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <Recycle className="w-6 h-6 stroke-[2]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-slate-900 text-sm sm:text-[15px] leading-snug truncate">
                    Cliniques &amp; Hôpital Provincial
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                    Collecte sécurisée déchets organiques
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-sm sm:text-base font-black text-slate-900 leading-none">
                  13:15
                </div>
                <div className="text-[10.5px] text-slate-400 font-medium mt-1">
                  Prévu
                </div>
                <div className="text-[11px] text-slate-500 font-semibold leading-none">
                  1h30
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="border-t border-slate-100 my-3" />

            {/* Bottom badges row */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-bold font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                  MANDAT #M-404
                </span>
                <span className="text-xs font-semibold text-slate-700">
                  42 bacs hermétiques
                </span>
              </div>

              <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold">
                À Venir
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Centre de Pesée Mudaka (Clôture Journée) */}
        <div className="relative">
          {/* Timeline Node 3: Gray circle dot */}
          <div className="absolute -left-[21px] sm:-left-[25px] top-6 w-3.5 h-3.5 rounded-full bg-slate-400 ring-4 ring-slate-100/70 z-10" />

          <div
            id="card-mission-pesee-mudaka"
            className="bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 shadow-xs hover:shadow-md transition-all"
          >
            {/* Top row */}
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50/70 flex items-center justify-center text-indigo-600 shrink-0">
                  <Scale className="w-6 h-6 stroke-[2]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-black text-slate-900 text-sm sm:text-[15px] leading-snug truncate">
                    Centre de Pesée Mudaka
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">
                    Bordereau de décharge &amp; Pesée pont-bascule
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <div className="text-sm sm:text-base font-black text-slate-900 leading-none">
                  16:45
                </div>
                <div className="text-[10.5px] text-slate-400 font-medium mt-1">
                  Bordereau
                </div>
                <div className="text-[11px] text-slate-500 font-semibold leading-none">
                  fin
                </div>
              </div>
            </div>

            {/* Separator */}
            <div className="border-t border-slate-100 my-3" />

            {/* Bottom badges row */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 text-slate-600 text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Pont municipal Sud</span>
              </div>

              <div className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold">
                Clôture Journée
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Bottom Ring: Open green circle */}
        <div className="relative pt-1">
          <div className="absolute -left-[22px] sm:-left-[26px] top-1 w-4 h-4 rounded-full border-[3px] border-emerald-600 bg-white ring-4 ring-slate-100/70 z-10" />
        </div>
      </div>

      {/* 5. Bottom Card: Anomalie de Voirie ? */}
      <div
        id="card-anomalie-voirie"
        onClick={onOpenSignalement}
        className="bg-slate-100/80 hover:bg-slate-100 rounded-3xl border border-slate-200/90 p-4 shadow-2xs transition-all cursor-pointer flex items-center gap-3.5 active:scale-[0.99]"
      >
        <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-500 shrink-0">
          <Flag className="w-6 h-6 fill-current text-rose-500" />
        </div>
        <div className="min-w-0">
          <h4 className="font-black text-slate-900 text-sm sm:text-[15px] leading-tight">
            Anomalie de Voirie ?
          </h4>
          <p className="text-xs text-slate-600 font-medium mt-1 leading-snug">
            Signaler un conteneur inaccessible à la Mairie
          </p>
        </div>
      </div>
    </div>
  );
}
