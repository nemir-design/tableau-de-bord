import React, { useState } from 'react';
import {
  ArrowLeft,
  FileCheck,
  Search,
  Filter,
  Download,
  Calendar,
  Truck,
  Users,
  MapPin,
  CheckCircle2,
  FileText,
  Eye,
  QrCode,
  X,
  Sparkles,
  Scale,
  Clock,
  ShieldCheck,
  ExternalLink,
  ChevronRight,
  Printer
} from 'lucide-react';
import { DemandeMairie } from '../../types';

interface HistoriqueRapportsViewProps {
  demandes: DemandeMairie[];
  onBack: () => void;
  onOpenInterventions?: () => void;
}

interface RapportItem {
  id: string;
  demandeRef: string;
  titre: string;
  localisation: string;
  commune: string;
  dateIntervention: string;
  heureDebut: string;
  heureFin: string;
  duree: string;
  equipe: string;
  chefEquipe: string;
  vehicule: string;
  poidsKg: number;
  typeMission: 'Urgence Mairie' | 'Collecte Régulière' | 'Directive Spéciale' | 'Dépôt Sauvage';
  statutMairie: 'validee' | 'en_attente' | 'certifiee';
  inspecteurMairie: string;
  visaMairieDate: string;
  commentaireTerrain: string;
  commentaireMairie: string;
  photoAvant: string;
  photoApres: string;
  coordonneesGPS: string;
}

const HISTORIQUE_FIXE: RapportItem[] = [
  {
    id: 'RAP-BKV-2026-118',
    demandeRef: '#OM-2024-884',
    titre: 'Évacuation Dépotoir & Débordement Marché Kadutu',
    localisation: 'Place Carrefour Nyamugo, Kadutu',
    commune: 'Kadutu',
    dateIntervention: '11/09/2026',
    heureDebut: '08h30',
    heureFin: '11h15',
    duree: '2h45',
    equipe: 'Équipe A (Justin & David)',
    chefEquipe: 'Baraka Justin',
    vehicule: 'Benne #05 (8T)',
    poidsKg: 3450,
    typeMission: 'Urgence Mairie',
    statutMairie: 'validee',
    inspecteurMairie: 'M. Kashosi Deo (Inspecteur Urbain Salubrité)',
    visaMairieDate: '11/09/2026 à 12h00',
    commentaireTerrain: 'Évacuation complète des déchets organiques et plastiques post-orage. Désinfection à la chaux effectuée.',
    commentaireMairie: 'Intervention conforme aux normes ONEC. Zone libérée avant la réouverture du marché.',
    photoAvant: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80',
    photoApres: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
    coordonneesGPS: '-2.4998, 28.8475',
  },
  {
    id: 'RAP-BKV-2026-114',
    demandeRef: '#OM-IBD-2024-992',
    titre: 'Dépôt sauvage Pont Ruzizi 1',
    localisation: 'Avenue Ruzizi, berges de la rivière, Ibanda',
    commune: 'Ibanda',
    dateIntervention: '10/09/2026',
    heureDebut: '14h00',
    heureFin: '16h30',
    duree: '2h30',
    equipe: 'Équipe C (Intervention Spéciale)',
    chefEquipe: 'Pascal Bisimwa',
    vehicule: 'CAM-02 (Polybenne 8T)',
    poidsKg: 4100,
    typeMission: 'Dépôt Sauvage',
    statutMairie: 'certifiee',
    inspecteurMairie: 'Dr. Mukamba C. (Division Environnement Sud-Kivu)',
    visaMairieDate: '10/09/2026 à 17h10',
    commentaireTerrain: 'Nettoyage des berges sensibles et évacuation des macro-déchets bloquant l\'écoulement des eaux.',
    commentaireMairie: 'Rapport photographique rigoureux. Bordereau #BKV-992 archivé au registre central.',
    photoAvant: 'https://images.unsplash.com/photo-1528323273322-d81458248d40?auto=format&fit=crop&w=600&q=80',
    photoApres: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=600&q=80',
    coordonneesGPS: '-2.5230, 28.8710',
  },
  {
    id: 'RAP-BKV-2026-108',
    demandeRef: '#OM-BAG-2024-041',
    titre: 'Collecte Spécifique Cliniques Universitaires',
    localisation: 'Axe Av. des Martyrs, Kadutu Nord',
    commune: 'Kadutu',
    dateIntervention: '09/09/2026',
    heureDebut: '07h45',
    heureFin: '09h50',
    duree: '2h05',
    equipe: 'Équipe B (Kashosi & Bahati)',
    chefEquipe: 'Alain Murhula',
    vehicule: 'CAM-02 (Polybenne)',
    poidsKg: 2840,
    typeMission: 'Directive Spéciale',
    statutMairie: 'validee',
    inspecteurMairie: 'Mme Nabintu Solange (Salubrité Publique Bukavu)',
    visaMairieDate: '09/09/2026 à 10h40',
    commentaireTerrain: 'Enlèvement des conteneurs étanches de déchets banals de soins non infectieux. Pesée certifiée sur pont-bascule.',
    commentaireMairie: 'Traçabilité validée avec le responsable hygiène du centre hospitalier.',
    photoAvant: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80',
    photoApres: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
    coordonneesGPS: '-2.5089, 28.8590',
  },
  {
    id: 'RAP-BKV-2026-095',
    demandeRef: '#OM-IBD-2024-112',
    titre: 'Curetage d\'axe & 30 Bacs Avenue Lumumba',
    localisation: 'Boulevard Patrice Emery Lumumba, Ibanda',
    commune: 'Ibanda',
    dateIntervention: '07/09/2026',
    heureDebut: '14h00',
    heureFin: '17h20',
    duree: '3h20',
    equipe: 'Équipe 01 (Tournée Résidentielle)',
    chefEquipe: 'Claude Ndatabaye',
    vehicule: 'CAM-04 (Polybenne)',
    poidsKg: 3890,
    typeMission: 'Collecte Régulière',
    statutMairie: 'validee',
    inspecteurMairie: 'M. Kashosi Deo (Inspecteur Urbain Salubrité)',
    visaMairieDate: '07/09/2026 à 18h00',
    commentaireTerrain: 'Vidage et désinfection à l\'eau javellisée des 30 bacs municipaux du tronçon ISP - Place Mulamba.',
    commentaireMairie: 'Tournée validée avec 100% de conformité de passage.',
    photoAvant: 'https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=600&q=80',
    photoApres: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=600&q=80',
    coordonneesGPS: '-2.5120, 28.8612',
  },
  {
    id: 'RAP-BKV-2026-088',
    demandeRef: '#OM-KDT-2024-073',
    titre: 'Évacuation dépotoir sauvage Rue Nyofu',
    localisation: 'Rue Nyofu, Nyalukemba',
    commune: 'Ibanda',
    dateIntervention: '05/09/2026',
    heureDebut: '09h10',
    heureFin: '11h00',
    duree: '1h50',
    equipe: 'Équipe A (Justin & David)',
    chefEquipe: 'Baraka Justin',
    vehicule: 'Tricycle #01 & Benne #05',
    poidsKg: 1850,
    typeMission: 'Dépôt Sauvage',
    statutMairie: 'validee',
    inspecteurMairie: 'Direction Générale Assainissement',
    visaMairieDate: '05/09/2026 à 11h45',
    commentaireTerrain: 'Évacuation des gravats et sacs plastiques accumulés. Sensibilisation des riverains sur l\'interdiction des dépôts nocturnes.',
    commentaireMairie: 'Site sécurisé et propre. Signalisation municipale mise en place.',
    photoAvant: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80',
    photoApres: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
    coordonneesGPS: '-2.5188, 28.8670',
  }
];

export function HistoriqueRapportsView({
  demandes,
  onBack,
  onOpenInterventions,
}: HistoriqueRapportsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'tous' | 'valide' | 'urgence' | 'sauvage'>('tous');
  const [selectedRapport, setSelectedRapport] = useState<RapportItem | null>(null);
  const [lightboxPhotos, setLightboxPhotos] = useState<{ avant: string; apres: string; titre: string } | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Fusionner les demandes terminées avec l'historique fixe
  const rapportsDynamiques: RapportItem[] = demandes
    .filter((d) => d.statut === 'terminee' || d.statut === 'validee_mairie' || Boolean(d.commentaireRapport))
    .map((d, index) => ({
      id: `RAP-BKV-2026-${200 + index}`,
      demandeRef: d.id,
      titre: d.titre,
      localisation: d.localisation,
      commune: d.localisation.includes('Kadutu') ? 'Kadutu' : d.localisation.includes('Bagira') ? 'Bagira' : 'Ibanda',
      dateIntervention: d.dateValidationMairie?.split(' ')[0] || d.dateFinIntervention?.split(' ')[0] || '11/09/2026',
      heureDebut: '09h00',
      heureFin: '11h30',
      duree: '2h30',
      equipe: d.equipeAssignee || 'Équipe 02',
      chefEquipe: 'Superviseur Terrain',
      vehicule: d.vehiculeAssigne || 'Benne #05',
      poidsKg: d.poidsEstimeKg || 2500,
      typeMission: (d.type === 'depot_sauvage' ? 'Dépôt Sauvage' : d.priorite === 'urgent' ? 'Urgence Mairie' : 'Directive Spéciale') as RapportItem['typeMission'],
      statutMairie: (d.statut === 'validee_mairie' ? 'validee' : 'certifiee') as RapportItem['statutMairie'],
      inspecteurMairie: 'Inspecteur Mairie Bukavu / Régulation NOVA',
      visaMairieDate: d.dateValidationMairie || '11/09/2026',
      commentaireTerrain: d.commentaireRapport || 'Intervention terminée avec succès selon les directives de salubrité.',
      commentaireMairie: d.commentaireMairie || 'Preuves photographiques enregistrées et conformes.',
      photoAvant: d.photoAvant || 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&w=600&q=80',
      photoApres: d.photoApres || 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
      coordonneesGPS: d.coordonneesGPS || '-2.5034, 28.8541',
    }));

  const allRapports = [...rapportsDynamiques, ...HISTORIQUE_FIXE];

  const filteredRapports = allRapports.filter((r) => {
    const matchesSearch =
      r.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.demandeRef.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.localisation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.vehicule.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.equipe.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    if (activeFilter === 'valide') return r.statutMairie === 'validee';
    if (activeFilter === 'urgence') return r.typeMission === 'Urgence Mairie';
    if (activeFilter === 'sauvage') return r.typeMission === 'Dépôt Sauvage';

    return true;
  });

  const totalKg = allRapports.reduce((acc, curr) => acc + curr.poidsKg, 0);
  const totalTonnes = (totalKg / 1000).toFixed(1);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  return (
    <div className="space-y-4 pb-14 select-none">
      {/* 1. Header with Back Button */}
      <div className="flex items-center justify-between pt-0.5">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-slate-50 active:scale-95 flex items-center justify-center text-slate-800 shadow-2xs transition-all cursor-pointer shrink-0"
          title="Retour à l'accueil"
          aria-label="Retour à l'accueil"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-[11px] font-extrabold tracking-wider uppercase shadow-2xs">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          <span>ONEC • Archives &amp; Traçabilité</span>
        </div>
      </div>

      {/* Toast message if user triggers download/print */}
      {toastMsg && (
        <div className="bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center justify-between shadow-lg animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMsg}</span>
          </div>
          <button type="button" onClick={() => setToastMsg(null)} className="text-slate-400 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 2. KPI Summary Cards */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {/* Total Rapports */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
          <span className="text-[11px] sm:text-xs font-bold text-slate-800 leading-tight">
            Rapports Clôturés
          </span>
          <div className="my-1">
            <span className="text-2xl sm:text-3xl font-black text-emerald-800 tracking-tight leading-none">
              {allRapports.length}
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-[10px] sm:text-[11px] font-medium">100% Signés</span>
            <FileCheck className="w-3.5 h-3.5 text-emerald-700 stroke-[2.2]" />
          </div>
        </div>

        {/* Poids total évacué */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
          <span className="text-[11px] sm:text-xs font-bold text-slate-800 leading-tight">
            Tonnage Évacué
          </span>
          <div className="my-1">
            <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
              {totalTonnes} <span className="text-sm font-bold text-slate-500">T</span>
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-[10px] sm:text-[11px] font-medium">Ponts-bascule</span>
            <Scale className="w-3.5 h-3.5 text-emerald-600 stroke-[2.2]" />
          </div>
        </div>

        {/* Conformité preuves */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-3.5 shadow-xs flex flex-col justify-between">
          <span className="text-[11px] sm:text-xs font-bold text-slate-800 leading-tight">
            Conformité Preuves
          </span>
          <div className="my-1">
            <span className="text-2xl sm:text-3xl font-black text-indigo-700 tracking-tight leading-none">
              100%
            </span>
          </div>
          <div className="flex items-center justify-between text-slate-600">
            <span className="text-[10px] sm:text-[11px] font-medium">Avant / Après</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 stroke-[2.2]" />
          </div>
        </div>
      </div>

      {/* 3. Section Title & Actions */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
            Historique des Rapports
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Preuves photographiques, bordereaux de pesée &amp; visas Mairie
          </p>
        </div>
        <button
          type="button"
          onClick={() => triggerToast('Exportation des bordereaux en cours (Format PDF & CSV)...')}
          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
          title="Exporter l'historique"
        >
          <Download className="w-3.5 h-3.5 text-slate-700" />
          <span className="hidden sm:inline">Exporter</span>
        </button>
      </div>

      {/* 4. Search and Filters */}
      <div className="space-y-2">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher par référence, lieu, camion ou équipe..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium text-slate-800 placeholder:text-slate-400 shadow-2xs"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveFilter('tous')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeFilter === 'tous'
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>Tous les rapports</span>
            <span
              className={`text-[10px] font-extrabold px-1.5 py-0.2 rounded-full ${
                activeFilter === 'tous' ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {allRapports.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('valide')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeFilter === 'valide'
                ? 'bg-emerald-800 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>Validés Mairie</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('urgence')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeFilter === 'urgence'
                ? 'bg-rose-700 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>Urgences Mairie</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveFilter('sauvage')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeFilter === 'sauvage'
                ? 'bg-indigo-700 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>Dépôts sauvages</span>
          </button>
        </div>
      </div>

      {/* 5. Rapports List */}
      <div className="space-y-3.5">
        {filteredRapports.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2 shadow-xs">
            <FileText className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-sm font-bold text-slate-800">Aucun rapport trouvé</p>
            <p className="text-xs text-slate-500">
              Modifiez votre recherche ou vos critères de filtre.
            </p>
          </div>
        ) : (
          filteredRapports.map((rapport) => (
            <div
              key={rapport.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-xs transition-all hover:shadow-sm space-y-3"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-xs text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                    {rapport.id}
                  </span>
                  <span
                    className={`font-black text-[10px] uppercase px-2 py-0.5 rounded-md ${
                      rapport.statutMairie === 'validee'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                    }`}
                  >
                    {rapport.statutMairie === 'validee' ? '✓ VALIDÉ MAIRIE' : 'CERTIFIÉ CONFORME'}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{rapport.dateIntervention}</span>
                  <span>•</span>
                  <span>{rapport.heureFin}</span>
                </div>
              </div>

              {/* Mission Title & Location */}
              <div>
                <h3 className="text-base font-black text-slate-900 leading-snug">
                  {rapport.titre}
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                  <span>{rapport.localisation}</span>
                </p>
              </div>

              {/* Technical Badges Row: Vehicle, Team, Weight, Duration */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-0.5 text-xs text-slate-700">
                <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block font-semibold">Véhicule</span>
                  <span className="font-bold text-slate-900">{rapport.vehicule}</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block font-semibold">Pesée Brute</span>
                  <span className="font-bold text-emerald-800">{rapport.poidsKg.toLocaleString('fr-FR')} kg</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block font-semibold">Équipe</span>
                  <span className="font-bold text-slate-900 truncate block" title={rapport.equipe}>
                    {rapport.equipe}
                  </span>
                </div>
                <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                  <span className="text-[10px] text-slate-400 block font-semibold">Durée mission</span>
                  <span className="font-bold text-slate-900">{rapport.duree}</span>
                </div>
              </div>

              {/* Before / After Photo Previews */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">Preuves Photographiques :</span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPhotos({
                        avant: rapport.photoAvant,
                        apres: rapport.photoApres,
                        titre: rapport.titre,
                      })
                    }
                    className="text-emerald-700 hover:text-emerald-800 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Agrandir</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div
                    onClick={() =>
                      setLightboxPhotos({
                        avant: rapport.photoAvant,
                        apres: rapport.photoApres,
                        titre: rapport.titre,
                      })
                    }
                    className="rounded-xl overflow-hidden border border-slate-200 relative group cursor-pointer"
                  >
                    <img
                      src={rapport.photoAvant}
                      alt="Avant évacuation"
                      className="w-full h-24 sm:h-28 object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-1.5 left-1.5 bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md">
                      Avant intervention
                    </span>
                  </div>
                  <div
                    onClick={() =>
                      setLightboxPhotos({
                        avant: rapport.photoAvant,
                        apres: rapport.photoApres,
                        titre: rapport.titre,
                      })
                    }
                    className="rounded-xl overflow-hidden border border-slate-200 relative group cursor-pointer"
                  >
                    <img
                      src={rapport.photoApres}
                      alt="Après évacuation"
                      className="w-full h-24 sm:h-28 object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-1.5 left-1.5 bg-emerald-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-300" />
                      <span>Après ✓</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Official Municipal Visa Note */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>Visa Mairie : {rapport.inspecteurMairie}</span>
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{rapport.visaMairieDate}</span>
                </div>
                <p className="text-slate-600 italic leading-relaxed">
                  "{rapport.commentaireMairie}"
                </p>
              </div>

              {/* Action Buttons: Voir Bordereau + Télécharger Attestation */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedRapport(rapport)}
                  className="flex-1 py-2.5 px-3 bg-white hover:bg-slate-50 active:scale-[0.98] border border-slate-300 text-slate-800 font-bold text-xs rounded-xl shadow-2xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Consulter Bordereau Officiel</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    triggerToast(`Attestation ${rapport.id} générée et enregistrée avec cachet électronique.`)
                  }
                  className="py-2.5 px-3 bg-slate-900 hover:bg-black active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  title="Télécharger l'attestation certifiée"
                >
                  <Printer className="w-3.5 h-3.5 text-slate-200" />
                  <span className="hidden sm:inline">Imprimer</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ============================================================ */}
      {/* MODAL 1: BORDEREAU OFFICIEL DE TRAÇABILITÉ                   */}
      {/* ============================================================ */}
      {selectedRapport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-4 border border-slate-200 animate-scale-in max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-700" />
                <h3 className="text-base font-black text-slate-900">
                  Bordereau Officiel d'Intervention &amp; Décharge
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRapport(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Official Header Certificate */}
            <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/60 space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div>
                  <p className="font-extrabold text-slate-900 text-[11px] uppercase tracking-wider">
                    RÉPUBLIQUE DÉMOCRATIQUE DU CONGO
                  </p>
                  <p className="text-[10px] text-slate-600">
                    Province du Sud-Kivu • Ville de Bukavu • ONEC Salubrité
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-emerald-800 text-xs block">
                    {selectedRapport.id}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Réf. OM: {selectedRapport.demandeRef}
                  </span>
                </div>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-2 gap-2 text-slate-700">
                <div>
                  <span className="font-bold text-slate-900 block text-[10px] uppercase text-slate-400">
                    Mission
                  </span>
                  <span className="font-semibold text-slate-900">{selectedRapport.titre}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-[10px] uppercase text-slate-400">
                    Date &amp; Heure
                  </span>
                  <span>
                    {selectedRapport.dateIntervention} ({selectedRapport.heureDebut} - {selectedRapport.heureFin})
                  </span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-[10px] uppercase text-slate-400">
                    Commune &amp; Zone
                  </span>
                  <span>{selectedRapport.localisation}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-[10px] uppercase text-slate-400">
                    Coordonnées GPS
                  </span>
                  <span className="font-mono text-[11px]">{selectedRapport.coordonneesGPS}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-[10px] uppercase text-slate-400">
                    Véhicule Mobilisé
                  </span>
                  <span>{selectedRapport.vehicule}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-900 block text-[10px] uppercase text-slate-400">
                    Chef de Bord / Équipe
                  </span>
                  <span>{selectedRapport.chefEquipe}</span>
                </div>
                <div className="col-span-2 bg-white p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-slate-800">Pesée Certifiée Pont-Bascule :</span>
                  <span className="text-sm font-black text-emerald-800 font-mono">
                    {selectedRapport.poidsKg.toLocaleString('fr-FR')} kg ({((selectedRapport.poidsKg)/1000).toFixed(2)} T)
                  </span>
                </div>
              </div>

              {/* Field observations */}
              <div className="bg-white p-3 rounded-xl border border-slate-200">
                <p className="font-bold text-slate-800 text-[11px] mb-0.5">Rapport de clôture terrain :</p>
                <p className="text-slate-600 leading-relaxed">{selectedRapport.commentaireTerrain}</p>
              </div>

              {/* Inspector approval */}
              <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-emerald-950 space-y-1">
                <div className="flex items-center justify-between font-bold text-[11px]">
                  <span>Visa de Régulation Mairie</span>
                  <span className="text-emerald-700 font-mono">{selectedRapport.visaMairieDate}</span>
                </div>
                <p className="text-slate-700 italic text-[11px]">"{selectedRapport.commentaireMairie}"</p>
                <p className="font-semibold text-emerald-800 text-[10px] pt-1">
                  Signataire : {selectedRapport.inspecteurMairie}
                </p>
              </div>
            </div>

            {/* QR Code & Digital Stamp */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-200">
              <QrCode className="w-12 h-12 text-slate-900 shrink-0" />
              <div className="text-[11px] text-slate-700 leading-snug">
                <p className="font-black text-slate-900">Empreinte Numérique ONEC</p>
                <p className="text-slate-500">
                  Ce document certifie le ramassage et l'acheminement vers le centre d'enfouissement / tri agréé de Bukavu.
                </p>
              </div>
            </div>

            {/* Modal Buttons */}
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  triggerToast(`Téléchargement du bordereau officiel ${selectedRapport.id}...`);
                  setSelectedRapport(null);
                }}
                className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Télécharger PDF Officiel</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedRapport(null)}
                className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl text-xs"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* MODAL 2: LIGHTBOX PHOTO COMPARATOR (AVANT / APRÈS)           */}
      {/* ============================================================ */}
      {lightboxPhotos && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 rounded-3xl max-w-2xl w-full p-5 shadow-2xl space-y-4 border border-slate-800 text-white animate-scale-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm sm:text-base font-black truncate max-w-[280px] sm:max-w-md">
                  Preuves Visuelles : {lightboxPhotos.titre}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhotos(null)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-rose-400 block flex items-center gap-1">
                  <span>Photo AVANT intervention</span>
                </span>
                <div className="rounded-2xl overflow-hidden border border-slate-700 bg-black">
                  <img
                    src={lightboxPhotos.avant}
                    alt="Avant"
                    className="w-full h-52 sm:h-64 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  Débordement constaté avec coordonnées GPS certifiées.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-emerald-400 block flex items-center gap-1">
                  <span>Photo APRÈS évacuation ✓</span>
                </span>
                <div className="rounded-2xl overflow-hidden border border-emerald-500/40 bg-black">
                  <img
                    src={lightboxPhotos.apres}
                    alt="Après"
                    className="w-full h-52 sm:h-64 object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  Site entièrement évacué, curé et nettoyé selon protocole.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxPhotos(null)}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs transition-colors"
            >
              Fermer le visualiseur
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
