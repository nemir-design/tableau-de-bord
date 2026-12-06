import React from 'react';
import {
  Building2,
  ShieldCheck,
  Phone,
  Radio,
  MapPin,
  Truck,
  Users,
  Award,
  CheckCircle2,
  TrendingUp,
  FileText
} from 'lucide-react';
import { EntreprisePubliqueInfo } from '../../types';

interface EntreprisePubliqueViewProps {
  entrepriseInfo: EntreprisePubliqueInfo;
}

export function EntreprisePubliqueView({
  entrepriseInfo,
}: EntreprisePubliqueViewProps) {
  return (
    <div className="space-y-4 pb-12">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-700 text-white flex items-center justify-center font-black text-xl shadow-xs">
              ABC
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-tight">
                {entrepriseInfo.nom}
              </h1>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                Agrément {entrepriseInfo.numeroAgrement}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 text-[11px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-full flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
            Opérateur Agréé
          </span>
        </div>

        <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-0.5">
            <span className="text-[11px] text-slate-500 block">Responsable opérations :</span>
            <span className="font-bold text-slate-900">{entrepriseInfo.directeur}</span>
          </div>
          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 space-y-0.5">
            <span className="text-[11px] text-slate-500 block">Astreinte 24/7 :</span>
            <span className="font-bold text-emerald-800 font-mono flex items-center gap-1">
              <Phone className="w-3 h-3 text-emerald-600" />
              {entrepriseInfo.telephoneAstreinte}
            </span>
          </div>
        </div>

        {/* Radio VHF Canal NOVA */}
        <div className="bg-emerald-50/80 border border-emerald-200 p-2.5 rounded-xl flex items-center justify-between text-xs">
          <span className="text-emerald-950 font-semibold flex items-center gap-1.5">
            <Radio className="w-4 h-4 text-emerald-600 animate-pulse" />
            Liaison Régulation Mairie / NOVA :
          </span>
          <span className="font-bold text-emerald-900 font-mono text-[11px]">
            {entrepriseInfo.canalRadioNOVA}
          </span>
        </div>
      </div>

      {/* Indicateurs de performance mission publique */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <TrendingUp className="w-4 h-4 text-emerald-600" />
          Conformité & Engagements de Service Public
        </h2>

        <div className="grid grid-cols-2 gap-2">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
            <div className="text-xl font-black text-emerald-700 font-mono">
              {entrepriseInfo.statistiques.tauxAcceptation}%
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              Taux d'acceptation directives
            </div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
            <div className="text-xl font-black text-blue-700 font-mono">
              {entrepriseInfo.statistiques.delaiMoyenReponseMin} min
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              Délai moyen de prise en charge
            </div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
            <div className="text-xl font-black text-purple-700 font-mono">
              {entrepriseInfo.statistiques.interventionsMois}
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              Missions traitées ce mois
            </div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-center">
            <div className="text-xl font-black text-amber-700 font-mono">
              {entrepriseInfo.statistiques.conformitePreuves}%
            </div>
            <div className="text-[11px] text-slate-500 font-medium mt-0.5">
              Preuves photos validées
            </div>
          </div>
        </div>
      </div>

      {/* Secteurs concédés par la Mairie */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2.5">
        <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-4 h-4 text-emerald-600" />
          Périmètre de Concession Urbaine (Bukavu)
        </h2>
        <div className="space-y-1.5">
          {entrepriseInfo.zonesConcession.map((zone, idx) => (
            <div
              key={idx}
              className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{zone}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Équipes d'intervention */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2.5">
        <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Users className="w-4 h-4 text-blue-600" />
          Équipes opérationnelles ({entrepriseInfo.equipes.length})
        </h2>
        <div className="space-y-2">
          {entrepriseInfo.equipes.map((eq) => (
            <div
              key={eq.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs flex items-center justify-between"
            >
              <div>
                <div className="font-bold text-slate-900">{eq.nom}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Chef : <strong>{eq.chefEquipe}</strong> • {eq.effectif} agents • {eq.vehicule}
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  eq.statut === 'Disponible'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-purple-100 text-purple-800'
                }`}
              >
                {eq.statut}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Flotte de véhicules */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2.5">
        <h2 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Truck className="w-4 h-4 text-purple-600" />
          Flotte de collecte déclarée à NOVA ({entrepriseInfo.vehicules.length})
        </h2>
        <div className="space-y-2">
          {entrepriseInfo.vehicules.map((v, i) => (
            <div
              key={i}
              className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs flex items-center justify-between"
            >
              <div>
                <div className="font-mono font-bold text-slate-900">{v.immat}</div>
                <div className="text-[11px] text-slate-500">{v.type} ({v.capaciteTonne}t)</div>
              </div>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                {v.statut}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
