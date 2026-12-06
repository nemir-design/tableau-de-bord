import { useState } from 'react';
import {
  Building2,
  MapPin,
  Truck,
  Users,
  Award,
  FileCheck,
  TrendingUp,
  CheckCircle2,
  Clock,
  ShieldCheck,
  AlertTriangle,
  ChevronRight
} from 'lucide-react';
import { EntrepriseProfil } from '../../types';

interface EntrepriseViewProps {
  entreprise: EntrepriseProfil;
  onNavigateTab?: (tab: any) => void;
}

export function EntrepriseView({
  entreprise,
  onNavigateTab,
}: EntrepriseViewProps) {
  const [activeSection, setActiveSection] = useState<'apercu' | 'moyens' | 'contrats'>('apercu');

  return (
    <div className="space-y-4 pb-8">
      {/* Header Profile Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-800 rounded-xl flex items-center justify-center text-white text-lg font-black shadow-xs">
              ABC
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-slate-900">
                  {entreprise.nom}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-green-800 border border-green-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-green-700" />
                  Agrément ONEC
                </span>
              </div>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                N° {entreprise.identifiantONEC}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">
              Responsable d'exploitation
            </span>
            <span className="font-bold text-slate-900">{entreprise.responsable}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold block">
              Siège opérationnel
            </span>
            <span className="font-bold text-slate-900">Bukavu Métropole (Kadutu)</span>
          </div>
        </div>
      </div>

      {/* Performance Globale Indicators */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-green-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Performance Globale (Audit ONEC)
            </h3>
          </div>
          <span className="text-[11px] font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200">
            Conforme classe A
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">
              Taux de réalisation
            </span>
            <span className="text-lg font-black text-slate-900">
              {entreprise.performance.tauxRealisation}%
            </span>
            <span className="text-[9px] text-green-600 font-bold block mt-0.5">
              +1.2% ce mois
            </span>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">
              Ponctualité
            </span>
            <span className="text-lg font-black text-slate-900">
              {entreprise.performance.ponctualite}%
            </span>
            <span className="text-[9px] text-blue-600 font-bold block mt-0.5">
              Horaires respectés
            </span>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">
              Résolution plaintes
            </span>
            <span className="text-lg font-black text-green-700">
              {entreprise.performance.satisfactionPlaintes}%
            </span>
            <span className="text-[9px] text-slate-400 block mt-0.5">
              47 / 49 résolues
            </span>
          </div>
        </div>
      </div>

      {/* Moyens Matériels et Humains */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-slate-600" />
          <span>Capacité Opérationnelle Déclarée</span>
        </h3>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Ménages sous gestion
            </span>
            <span className="text-base font-extrabold text-slate-900">
              {entreprise.menagesPrisEnCharge.toLocaleString('fr-FR')}
            </span>
          </div>

          <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Équipes & Agents
            </span>
            <span className="text-base font-extrabold text-slate-900">
              {entreprise.equipesCount} éq. ({entreprise.personnelCount} ag.)
            </span>
          </div>

          <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
            <span className="text-[10px] text-slate-500 uppercase block font-semibold">
              Flotte Véhicules
            </span>
            <span className="text-base font-extrabold text-slate-900">
              {entreprise.vehiculesCount} camions
            </span>
          </div>
        </div>

        {/* Zones d'intervention & Services */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <div>
            <span className="text-[11px] font-bold text-slate-700 block mb-1">
              Zones d'intervention sous agrément :
            </span>
            <div className="flex flex-wrap gap-1.5">
              {entreprise.zonesIntervention.map((zone) => (
                <span
                  key={zone}
                  className="px-2 py-1 rounded bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200 flex items-center gap-1"
                >
                  <MapPin className="w-3 h-3 text-slate-500" />
                  {zone}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <span className="text-[11px] font-bold text-slate-700 block mb-1">
              Services proposés :
            </span>
            <div className="flex flex-wrap gap-1.5">
              {entreprise.services.map((srv) => (
                <span
                  key={srv}
                  className="px-2 py-0.5 rounded-full bg-green-50 text-green-800 text-xs font-semibold border border-green-200"
                >
                  ✓ {srv}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contrats & Missions Majeures */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-2.5">
        <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <FileCheck className="w-3.5 h-3.5 text-slate-600" />
          <span>Contrats & Conventions ONEC</span>
        </h3>

        <div className="space-y-2">
          {entreprise.contratsMissions.map((c) => (
            <div
              key={c.id}
              className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-start justify-between"
            >
              <div>
                <span className="text-xs font-bold text-slate-900 block">
                  {c.titre}
                </span>
                <span className="text-[11px] text-slate-500 block mt-0.5">
                  Type : {c.type} • Échéance : {c.dateFin}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800 uppercase">
                {c.statut}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
