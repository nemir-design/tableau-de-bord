import { useState } from 'react';
import {
  User,
  Building2,
  Phone,
  ShieldCheck,
  MapPin,
  Users,
  Truck,
  Award,
  Calendar,
  Layers,
  FileCheck,
  Clock,
  LogOut,
  HelpCircle
} from 'lucide-react';
import { UserProfile, EntrepriseProfil } from '../../types';

interface ProfilViewProps {
  user: UserProfile;
  entreprise: EntrepriseProfil;
  onOpenAssistance?: () => void;
  onToggleService?: () => void;
}

export function ProfilView({
  user,
  entreprise,
  onOpenAssistance,
  onToggleService,
}: ProfilViewProps) {
  const [activeTab, setActiveTab] = useState<'profil' | 'entreprise'>('profil');
  const [isEnService, setIsEnService] = useState(true);

  return (
    <div className="space-y-4 pb-8">
      {/* Top Toggle Switch between "Mon profil" and "Mon entreprise" as specifically requested */}
      <div className="bg-white rounded-xl border border-slate-200 p-2 shadow-2xs">
        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-lg text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('profil')}
            className={`py-2 rounded-md flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'profil'
                ? 'bg-white text-slate-900 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>Mon Profil</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('entreprise')}
            className={`py-2 rounded-md flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'entreprise'
                ? 'bg-white text-slate-900 shadow-2xs font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Mon Entreprise</span>
          </button>
        </div>
      </div>

      {/* SECTION 1 : MON PROFIL */}
      {activeTab === 'profil' && (
        <div className="space-y-4">
          {/* Identity Header */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center text-lg font-black border-2 border-green-600 shadow-xs">
                  JD
                </div>
                <span
                  className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
                    isEnService ? 'bg-green-500' : 'bg-slate-400'
                  }`}
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    {user.prenom} {user.nom}
                  </h2>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800 uppercase">
                    {user.role}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {user.fonction} — {user.entreprise}
                </p>
                <span className="text-[11px] font-mono text-slate-400">
                  ID ONEC : {user.identifiantONEC}
                </span>
              </div>
            </div>

            {/* Service Toggle */}
            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">
                Statut opérationnel terrain :
              </span>
              <button
                type="button"
                onClick={() => setIsEnService(!isEnService)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isEnService
                    ? 'bg-green-100 text-green-800 border border-green-300'
                    : 'bg-slate-100 text-slate-600 border border-slate-300'
                }`}
              >
                {isEnService ? '● En service actif' : '○ Hors service (Pause)'}
              </button>
            </div>
          </div>

          {/* Details Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Informations Personnelles & Droits
            </h3>

            <div className="divide-y divide-slate-100 text-xs text-slate-700">
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500">Téléphone de service</span>
                <span className="font-mono font-bold text-slate-900">{user.telephone}</span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500">Entreprise de rattachement</span>
                <span className="font-bold text-slate-900">{user.entreprise}</span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500">Zone d'intervention</span>
                <span className="font-semibold text-slate-900 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  {user.zoneIntervention}
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between">
                <span className="text-slate-500">Habilitation ONEC</span>
                <span className="font-semibold text-green-700 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Superviseur Certifié Déchets
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2 : MON ENTREPRISE */}
      {activeTab === 'entreprise' && (
        <div className="space-y-4">
          {/* Entreprise Identity */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-green-800 text-white flex items-center justify-center text-lg font-black shadow-xs">
                ABC
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-base font-extrabold text-slate-900">
                    {entreprise.nom}
                  </h2>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-800 border border-green-200">
                    Agréée
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-mono mt-0.5">
                  Agrément : {entreprise.identifiantONEC}
                </p>
                <p className="text-[11px] text-slate-600">
                  Responsable légal : <strong>{entreprise.responsable}</strong>
                </p>
              </div>
            </div>

            {/* Performance Overview */}
            <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[9px] text-slate-500 uppercase font-bold block">
                  Taux Réalisation
                </span>
                <span className="text-sm font-extrabold text-slate-900">
                  {entreprise.performance.tauxRealisation}%
                </span>
              </div>

              <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[9px] text-slate-500 uppercase font-bold block">
                  Ponctualité
                </span>
                <span className="text-sm font-extrabold text-slate-900">
                  {entreprise.performance.ponctualite}%
                </span>
              </div>

              <div className="p-2 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[9px] text-slate-500 uppercase font-bold block">
                  Plaintes Résolues
                </span>
                <span className="text-sm font-extrabold text-green-700">
                  {entreprise.performance.satisfactionPlaintes}%
                </span>
              </div>
            </div>
          </div>

          {/* Capacities */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Capacités & Flotte
            </h3>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span className="text-[10px] text-slate-500 uppercase block font-semibold">
                  Ménages desservis
                </span>
                <span className="text-base font-extrabold text-slate-900">
                  {entreprise.menagesPrisEnCharge.toLocaleString('fr-FR')}
                </span>
              </div>

              <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span className="text-[10px] text-slate-500 uppercase block font-semibold">
                  Équipes terrain
                </span>
                <span className="text-base font-extrabold text-slate-900">
                  {entreprise.equipesCount}
                </span>
              </div>

              <div className="p-2.5 rounded-lg border border-slate-200 bg-slate-50">
                <span className="text-[10px] text-slate-500 uppercase block font-semibold">
                  Véhicules
                </span>
                <span className="text-base font-extrabold text-slate-900">
                  {entreprise.vehiculesCount}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-700 block mb-1">
                Zones d'intervention déclarées :
              </span>
              <div className="flex flex-wrap gap-1.5">
                {entreprise.zonesIntervention.map((z) => (
                  <span
                    key={z}
                    className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200"
                  >
                    {z}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Support & Assistance Button */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
        <div>
          <h4 className="text-xs font-bold text-slate-900">
            Besoin d'aide ou assistance ONEC ?
          </h4>
          <p className="text-[11px] text-slate-500">
            Support technique & hotline régulation
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAssistance}
          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 border border-slate-200"
        >
          <HelpCircle className="w-3.5 h-3.5 text-green-700" />
          <span>Assistance</span>
        </button>
      </div>
    </div>
  );
}
