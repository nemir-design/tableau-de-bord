import { useState } from 'react';
import {
  Target,
  Clock,
  MapPin,
  Truck,
  Users,
  AlertTriangle,
  CheckCircle2,
  Camera,
  FileCheck,
  Search,
  Filter,
  ArrowRight,
  ShieldAlert,
  Scale
} from 'lucide-react';
import { MissionItem } from '../../types';

interface MissionsViewProps {
  missions: MissionItem[];
  initialFilter?: string;
  onSelectMission?: (mission: MissionItem) => void;
}

export function MissionsView({
  missions,
  initialFilter = 'all',
  onSelectMission,
}: MissionsViewProps) {
  const [items, setItems] = useState<MissionItem[]>(missions);
  const [filterStatut, setFilterStatut] = useState<string>(initialFilter);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMission, setSelectedMission] = useState<MissionItem | null>(null);

  // Status transitions
  const handleAdvanceStatus = (id: string) => {
    setItems((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        let nextStatus = m.statut;
        if (m.statut === 'Nouvelle') nextStatus = 'Acceptée';
        else if (m.statut === 'Acceptée') nextStatus = 'Affectée';
        else if (m.statut === 'Affectée') nextStatus = 'En cours';
        else if (m.statut === 'En cours') nextStatus = 'Terminée';
        else if (m.statut === 'Terminée') nextStatus = 'Vérifiée';

        return {
          ...m,
          statut: nextStatus,
          quantiteReelleKg: m.quantiteReelleKg || m.quantitePrevueKg,
        };
      })
    );
  };

  const filteredMissions = items.filter((m) => {
    const matchesSearch =
      m.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.lieu.toLowerCase().includes(searchTerm.toLowerCase());

    if (filterStatut === 'nouvelles') return matchesSearch && m.statut === 'Nouvelle';
    if (filterStatut === 'a_realiser') return matchesSearch && (m.statut === 'Acceptée' || m.statut === 'Affectée');
    if (filterStatut === 'en_cours') return matchesSearch && m.statut === 'En cours';
    if (filterStatut === 'terminees') return matchesSearch && (m.statut === 'Terminée' || m.statut === 'Vérifiée');
    if (filterStatut !== 'all') return matchesSearch && m.statut === filterStatut;

    return matchesSearch;
  });

  return (
    <div className="space-y-4 pb-8">
      {/* Header with Search and Stats */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎯</span>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">
                Missions Opérationnelles ONEC
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                Cycle complet : Nouvelle → Acceptée → Affectée → En cours → Terminée → Vérifiée
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher une mission, zone ou type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs placeholder:text-slate-400 focus:outline-hidden focus:border-green-600 focus:bg-white"
          />
        </div>

        {/* Status Filters */}
        <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
          <button
            type="button"
            onClick={() => setFilterStatut('all')}
            className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors whitespace-nowrap ${
              filterStatut === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Toutes ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatut('nouvelles')}
            className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors whitespace-nowrap ${
              filterStatut === 'nouvelles'
                ? 'bg-amber-600 text-white'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}
          >
            Nouvelles ({items.filter((m) => m.statut === 'Nouvelle').length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatut('en_cours')}
            className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors whitespace-nowrap ${
              filterStatut === 'en_cours'
                ? 'bg-blue-600 text-white'
                : 'bg-blue-50 text-blue-800 border border-blue-200'
            }`}
          >
            En cours ({items.filter((m) => m.statut === 'En cours').length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatut('terminees')}
            className={`px-2.5 py-1 rounded-md font-semibold text-xs transition-colors whitespace-nowrap ${
              filterStatut === 'terminees'
                ? 'bg-green-700 text-white'
                : 'bg-green-50 text-green-800 border border-green-200'
            }`}
          >
            Terminées / Validées ({items.filter((m) => m.statut === 'Terminée' || m.statut === 'Vérifiée').length})
          </button>
        </div>
      </div>

      {/* Missions List */}
      <div className="space-y-3">
        {filteredMissions.map((m) => {
          const isUrgente = m.priorite === 'Urgente';
          const isNouvelle = m.statut === 'Nouvelle';
          const isEnCours = m.statut === 'En cours';
          const isVerifiee = m.statut === 'Vérifiée';

          return (
            <div
              key={m.id}
              className={`bg-white rounded-xl border p-4 shadow-2xs hover:shadow-xs transition-all space-y-3 ${
                isUrgente
                  ? 'border-red-300 bg-red-50/15'
                  : isNouvelle
                  ? 'border-amber-300 bg-amber-50/20'
                  : 'border-slate-200'
              }`}
            >
              {/* Top Meta */}
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-extrabold text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      {m.id}
                    </span>
                    {isUrgente && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800 border border-red-300 animate-pulse">
                        Urgente
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        isNouvelle
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : isEnCours
                          ? 'bg-blue-100 text-blue-800 border border-blue-300'
                          : isVerifiee
                          ? 'bg-green-100 text-green-800 border border-green-300'
                          : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {m.statut}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mt-1">
                    {m.titre}
                  </h3>

                  <p className="text-xs text-slate-600 mt-0.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{m.lieu}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">{m.typeCollecte}</span>
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block uppercase font-semibold">
                    Ménages
                  </span>
                  <span className="text-sm font-black text-slate-900">
                    {m.nombreMenages}
                  </span>
                </div>
              </div>

              {/* Assignment & Weighing Block */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs grid grid-cols-2 gap-2">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">
                    Équipe & Véhicule
                  </span>
                  <span className="font-semibold text-slate-900 block">
                    {m.equipeAffectee || 'Non affectée'}
                  </span>
                  <span className="font-mono text-[11px] text-slate-600">
                    {m.vehiculeAffecte || '—'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 uppercase block font-semibold">
                    Quantité (Prévue / Réelle)
                  </span>
                  <span className="font-semibold text-slate-700 block">
                    Prévue : {m.quantitePrevueKg} kg
                  </span>
                  <span className="font-extrabold text-green-700">
                    Réelle : {m.quantiteReelleKg ? `${m.quantiteReelleKg} kg` : 'En attente pesée'}
                  </span>
                </div>
              </div>

              {/* Photos & Signatures preuves */}
              <div className="flex items-center justify-between text-xs pt-1">
                <div className="flex items-center gap-3 text-slate-500 text-[11px]">
                  <span className="flex items-center gap-1">
                    <Camera className="w-3.5 h-3.5 text-slate-400" />
                    {m.preuvesPhotos.length} photo(s) terrain
                  </span>
                  {m.signatureONEC && (
                    <span className="flex items-center gap-1 text-green-700 font-semibold">
                      <FileCheck className="w-3.5 h-3.5" />
                      Signé ONEC
                    </span>
                  )}
                </div>

                <span className="font-mono text-[11px] text-slate-400">
                  {m.date} {m.heure}
                </span>
              </div>

              {/* Observations */}
              {m.observations && (
                <div className="p-2 rounded bg-amber-50/50 border border-amber-200 text-[11px] text-amber-900">
                  <strong>Observation :</strong> {m.observations}
                </div>
              )}

              {/* Interactive Status Advancement Button */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">
                  Dernière mise à jour automatique
                </span>

                {m.statut !== 'Vérifiée' ? (
                  <button
                    type="button"
                    onClick={() => handleAdvanceStatus(m.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-700 hover:bg-green-800 text-white text-xs font-bold transition-all cursor-pointer shadow-xs active:scale-95"
                  >
                    <span>
                      {m.statut === 'Nouvelle' && 'Accepter la mission'}
                      {m.statut === 'Acceptée' && 'Affecter l’équipe'}
                      {m.statut === 'Affectée' && 'Démarrer la collecte'}
                      {m.statut === 'En cours' && 'Terminer & Saisir pesée'}
                      {m.statut === 'Terminée' && 'Valider conformité ONEC'}
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                ) : (
                  <span className="text-xs font-bold text-green-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Mission Conforme & Clôturée
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
