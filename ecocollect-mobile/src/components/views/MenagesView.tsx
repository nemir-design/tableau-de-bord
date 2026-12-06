import { useState } from 'react';
import {
  Home,
  MapPin,
  Search,
  Calendar,
  Clock,
  History,
  Scale,
  Phone,
  CheckCircle,
  AlertCircle,
  XCircle,
  Map as MapIcon,
  List,
  Layers,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { MenageItem } from '../../types';

interface MenagesViewProps {
  menages: MenageItem[];
  defaultView?: 'liste' | 'carte';
}

export function MenagesView({
  menages,
  defaultView = 'liste',
}: MenagesViewProps) {
  const [activeTab, setActiveTab] = useState<'liste' | 'carte'>(defaultView);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatut, setFilterStatut] = useState<string>('all');
  const [filterQuartier, setFilterQuartier] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedMenage, setSelectedMenage] = useState<MenageItem | null>(menages[0] || null);

  // Filter list
  const filteredMenages = menages.filter((m) => {
    const matchesSearch =
      m.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.codeBac.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.adresse.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatut = filterStatut === 'all' ? true : m.statut === filterStatut;
    const matchesQuartier = filterQuartier === 'all' ? true : m.quartier === filterQuartier;
    return matchesSearch && matchesStatut && matchesQuartier;
  });

  const quartiersList = Array.from(new Set(menages.map((m) => m.quartier)));

  return (
    <div className="space-y-4 pb-8">
      {/* Header and Switch Vue Liste / Vue Carte */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏠</span>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">
                Ménages sous Contrat
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                {menages.length} ménages répertoriés • Suivi des bacs & collectes
              </p>
            </div>
          </div>

          {/* Toggle Liste / Carte */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('liste')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                activeTab === 'liste'
                  ? 'bg-white text-slate-900 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Liste</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('carte')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                activeTab === 'carte'
                  ? 'bg-white text-slate-900 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Carte</span>
            </button>
          </div>
        </div>

        {/* Search input */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher par nom, code bac, adresse..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs placeholder:text-slate-400 focus:outline-hidden focus:border-green-600 focus:bg-white"
          />
        </div>

        {/* Quick Filters */}
        <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
          <button
            type="button"
            onClick={() => setFilterStatut('all')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap transition-colors ${
              filterStatut === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Tous ({menages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatut('actif')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap transition-colors ${
              filterStatut === 'actif'
                ? 'bg-green-700 text-white'
                : 'bg-green-50 text-green-800 border border-green-200'
            }`}
          >
            Actifs ({menages.filter((m) => m.statut === 'actif').length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatut('absent')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap transition-colors ${
              filterStatut === 'absent'
                ? 'bg-amber-600 text-white'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}
          >
            Absents ({menages.filter((m) => m.statut === 'absent').length})
          </button>
          <button
            type="button"
            onClick={() => setFilterStatut('suspendu')}
            className={`px-2 py-0.5 rounded text-[11px] font-semibold whitespace-nowrap transition-colors ${
              filterStatut === 'suspendu'
                ? 'bg-red-600 text-white'
                : 'bg-red-50 text-red-800 border border-red-200'
            }`}
          >
            Suspendus ({menages.filter((m) => m.statut === 'suspendu').length})
          </button>
        </div>
      </div>

      {/* VUE 1 : LA CARTE DES MÉNAGES */}
      {activeTab === 'carte' && (
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-green-600" />
              <span>Cartographie GPS des Ménages</span>
            </h3>
            <span className="text-[10px] text-slate-500 font-medium">
              Cliquez sur un marqueur pour inspecter
            </span>
          </div>

          {/* Interactive GIS Canvas */}
          <div className="relative w-full h-64 bg-slate-100 rounded-lg border border-slate-200 overflow-hidden select-none">
            {/* SVG Map Base */}
            <svg className="w-full h-full" viewBox="0 0 400 260" preserveAspectRatio="none">
              {/* Lake Kivu */}
              <path d="M 270 0 Q 300 90 340 160 T 400 260 L 400 0 Z" fill="#e0f2fe" />
              <text x="325" y="35" fill="#0284c7" fontSize="11" fontWeight="bold" opacity="0.6">
                Lac Kivu
              </text>

              {/* Ruzizi */}
              <path d="M 340 160 Q 365 210 395 260" stroke="#38bdf8" strokeWidth="4" fill="none" />

              {/* Roads */}
              <line x1="30" y1="70" x2="310" y2="100" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="90" y1="0" x2="160" y2="260" stroke="#cbd5e1" strokeWidth="3" />
              <line x1="160" y1="130" x2="380" y2="200" stroke="#cbd5e1" strokeWidth="2.5" />

              {/* District text */}
              <text x="70" y="45" fill="#64748b" fontSize="10" fontWeight="bold">Kadutu</text>
              <text x="40" y="160" fill="#64748b" fontSize="10" fontWeight="bold">Bagira</text>
              <text x="180" y="180" fill="#64748b" fontSize="10" fontWeight="bold">Ibanda</text>
              <text x="240" y="80" fill="#64748b" fontSize="10" fontWeight="bold">Nguba</text>
            </svg>

            {/* Render Household Pins */}
            {filteredMenages.map((m, idx) => {
              // Deterministic placement on the mock map based on coordinates
              const topPos = 40 + (idx * 28) % 170;
              const leftPos = 50 + (idx * 42) % 250;
              const isSelected = selectedMenage?.id === m.id;

              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedMenage(m)}
                  style={{ top: `${topPos}px`, left: `${leftPos}px` }}
                  className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 group z-10"
                >
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shadow-md border-2 transition-all ${
                      isSelected
                        ? 'bg-slate-900 text-white scale-125 border-green-400 ring-2 ring-green-400/50'
                        : m.statut === 'actif'
                        ? 'bg-green-600 text-white border-white hover:scale-110'
                        : m.statut === 'absent'
                        ? 'bg-amber-500 text-white border-white hover:scale-110'
                        : 'bg-red-500 text-white border-white hover:scale-110'
                    }`}
                  >
                    🏠
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-1.5 py-0.5 rounded bg-slate-900 text-white text-[9px] whitespace-nowrap font-bold shadow-sm pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                    {m.nom}
                  </div>
                </div>
              );
            })}

            {/* GPS Status pill */}
            <div className="absolute bottom-2 left-2 px-2 py-1 rounded bg-white/90 backdrop-blur-xs border border-slate-200 text-[9px] text-slate-700 font-mono flex items-center gap-1 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-green-600 animate-pulse" />
              {filteredMenages.length} ménages géolocalisés
            </div>
          </div>

          {/* Selected Household Detail Card */}
          {selectedMenage && (
            <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-mono font-bold text-slate-500 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                      {selectedMenage.codeBac}
                    </span>
                    <h4 className="text-xs font-extrabold text-slate-900">
                      {selectedMenage.nom}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {selectedMenage.adresse} • {selectedMenage.quartier}, {selectedMenage.commune}
                  </p>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    selectedMenage.statut === 'actif'
                      ? 'bg-green-100 text-green-800'
                      : selectedMenage.statut === 'absent'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {selectedMenage.statut}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-200 text-slate-700">
                <div>
                  <span className="text-[10px] text-slate-400 block">Coordonnées GPS</span>
                  <span className="font-mono text-slate-900 font-semibold">
                    {selectedMenage.coordonneesGPS.lat}, {selectedMenage.coordonneesGPS.lng}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Fréquence</span>
                  <span className="font-semibold text-slate-900">
                    {selectedMenage.frequenceCollecte}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Dernière collecte</span>
                  <span className="text-slate-800">{selectedMenage.derniereCollecte}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block">Total collecté</span>
                  <span className="font-bold text-green-700">
                    {selectedMenage.totalCollecteKg} kg
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VUE 2 : LA LISTE DES MÉNAGES AVEC DÉTAILS COMPLETS */}
      {activeTab === 'liste' && (
        <div className="space-y-2.5">
          {filteredMenages.map((m) => {
            const isExpanded = expandedId === m.id;

            return (
              <div
                key={m.id}
                className="bg-white rounded-xl border border-slate-200 p-3.5 shadow-2xs hover:shadow-sm transition-all"
              >
                {/* Household Main Info */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-mono font-bold text-slate-700">
                        {m.codeBac}
                      </span>
                      <h3 className="text-xs font-extrabold text-slate-900">
                        {m.nom}
                      </h3>
                    </div>

                    <p className="text-[11px] text-slate-600 mt-1 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{m.adresse}</span>
                      <span className="text-slate-300">•</span>
                      <span className="font-semibold text-slate-700">{m.quartier}</span>
                      <span>({m.commune})</span>
                    </p>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                      m.statut === 'actif'
                        ? 'bg-green-50 text-green-800 border-green-200'
                        : m.statut === 'absent'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-red-50 text-red-800 border-red-200'
                    }`}
                  >
                    {m.statut}
                  </span>
                </div>

                {/* Operations Key Data */}
                <div className="mt-3 pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs text-slate-700">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Fréquence de collecte
                    </span>
                    <span className="font-semibold text-slate-900">
                      {m.frequenceCollecte}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Dernière pesée
                    </span>
                    <span className="font-bold text-green-700">
                      {m.quantiteCollecteeDerniereKg > 0 ? `${m.quantiteCollecteeDerniereKg} kg` : 'N/A'}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Dernière collecte
                    </span>
                    <span className="text-slate-800">{m.derniereCollecte}</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">
                      Prochaine collecte
                    </span>
                    <span className="font-semibold text-slate-900">{m.prochaineCollecte}</span>
                  </div>
                </div>

                {/* Expandable History & GPS */}
                {isExpanded && (
                  <div className="mt-3 pt-3 border-t border-slate-200 space-y-2.5 bg-slate-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Localisation GPS précise :</span>
                      <span className="font-mono font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">
                        {typeof m.coordonneesGPS === 'string'
                          ? m.coordonneesGPS
                          : `${m.coordonneesGPS.lat}, ${m.coordonneesGPS.lng}`}
                      </span>
                    </div>

                    {m.telephone && (
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-medium">Téléphone contact :</span>
                        <a
                          href={`tel:${m.telephone}`}
                          className="font-mono text-green-700 font-semibold hover:underline flex items-center gap-1"
                        >
                          <Phone className="w-3 h-3" />
                          {m.telephone}
                        </a>
                      </div>
                    )}

                    <div className="pt-2 border-t border-slate-200/80">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1">
                          <History className="w-3 h-3 text-slate-500" />
                          Historique des collectes
                        </span>
                        <span className="text-[10px] font-bold text-green-800">
                          Total cumulé : {m.totalCollecteKg} kg
                        </span>
                      </div>

                      {m.historiqueCollectes.length > 0 ? (
                        <div className="space-y-1.5">
                          {m.historiqueCollectes.map((h, i) => (
                            <div
                              key={i}
                              className="bg-white p-2 rounded border border-slate-200 flex items-center justify-between text-[11px]"
                            >
                              <div className="flex items-center gap-1.5">
                                <span className="font-medium text-slate-700">{h.date}</span>
                                <span className="text-slate-300">•</span>
                                <span className="text-slate-500">{h.typeDechet}</span>
                              </div>
                              <span className="font-bold text-slate-900">{h.poidsKg} kg</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[10px] text-slate-400 italic">
                          Aucun historique antérieur enregistré.
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Expand / Collapse toggle */}
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : m.id)}
                  className="mt-3 w-full py-1 text-center text-xs font-semibold text-slate-500 hover:text-slate-900 border-t border-slate-100 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>{isExpanded ? 'Masquer détails' : 'Voir historique & GPS'}</span>
                  {isExpanded ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
