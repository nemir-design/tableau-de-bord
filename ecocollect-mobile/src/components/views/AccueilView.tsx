import { useState } from 'react';
import {
  Calendar,
  Home,
  CheckCircle2,
  Megaphone,
  RefreshCw,
  User,
  Leaf,
  ChevronRight,
  Send,
  ArrowRight,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { DemandeMairie, SignalementDifficulte, EnterpriseTab, PeseeRecord, MenageClient } from '../../types';
import { PeseeModal } from '../modals/PeseeModal';
import { ClientsModal } from '../modals/ClientsModal';
import { INITIAL_MENAGES } from '../../data/mockData';

interface AccueilViewProps {
  demandes: DemandeMairie[];
  signalements: SignalementDifficulte[];
  onNavigate: (tab: EnterpriseTab) => void;
  onOpenDemande: (demande: DemandeMairie) => void;
  onOpenSignalementModal: () => void;
}

const DEFAULT_PESEES: PeseeRecord[] = [
  {
    id: 'PES-00482',
    date: '04/09/2026',
    heure: '09:15',
    camionId: 'CAM-07',
    depot: 'Centre de tri Kadutu Nord',
    categorie: 'Plastique PET',
    poidsBrutKg: 4214,
    tareKg: 3610,
    poidsNetKg: 604,
    agentNom: 'M. Baraka Justin (Peseur ONEC)',
    destination: 'Centre de tri Kadutu',
  },
  {
    id: 'PES-00481',
    date: '04/09/2026',
    heure: '07:50',
    camionId: 'Benne #05',
    depot: 'Plateforme Compostage Nord',
    categorie: 'Organique',
    poidsBrutKg: 5250,
    tareKg: 3610,
    poidsNetKg: 1640,
    agentNom: 'M. Kashosi David',
    destination: 'Unité de compostage Kadutu',
  },
  {
    id: 'PES-00480',
    date: '04/09/2026',
    heure: '07:15',
    camionId: 'CAM-02',
    depot: 'Centre de valorisation Bagira',
    categorie: 'Plastique PET',
    poidsBrutKg: 3935,
    tareKg: 3610,
    poidsNetKg: 325,
    agentNom: 'M. Kashosi David',
    destination: 'Ligne de broyage Bagira',
  },
];

export function AccueilView({
  demandes,
  signalements,
  onNavigate,
  onOpenDemande,
  onOpenSignalementModal,
}: AccueilViewProps) {
  const [isPeseeModalOpen, setIsPeseeModalOpen] = useState(false);
  const [isClientsModalOpen, setIsClientsModalOpen] = useState(false);
  const [pesees, setPesees] = useState<PeseeRecord[]>(DEFAULT_PESEES);
  const [clients, setClients] = useState<MenageClient[]>(INITIAL_MENAGES);

  const enAttente = demandes.filter((d) => d.statut === 'en_attente');
  const enCours = demandes.filter((d) => d.statut === 'en_cours');
  const urgencesCount = signalements.filter((s) => s.statutMairie === 'en_attente').length || 3;

  const handleAddPesee = (newRecord: PeseeRecord) => {
    setPesees((prev) => [newRecord, ...prev]);
  };

  const handleAddClient = (newClient: MenageClient) => {
    setClients((prev) => [newClient, ...prev]);
  };

  return (
    <div className="space-y-3.5 pb-8 select-none">
      {/* 1. Header Pill Badge: COLLECTE & TRI • GESTION QUOTIDIENNE */}
      <div className="flex justify-center pt-1 pb-0.5">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 text-white font-extrabold text-[10.5px] sm:text-[11px] tracking-wider uppercase shadow-xs border border-white/30">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span>COLLECTE &amp; TRI • GESTION QUOTIDIENNE</span>
        </div>
      </div>

      {/* 2. Top Greeting Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-5 shadow-xs flex items-center justify-between transition-all hover:shadow-sm">
        <div className="min-w-0 pr-2">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-base font-black text-slate-900 tracking-tight">
              Bonjour 👋
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs">
              Actif
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-tight">
            Briquette du Kivu
          </h2>
          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium mt-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span>Service de collecte opérationnel</span>
          </div>
        </div>

        {/* Circular leaf badge button with rich green and white */}
        <button
          type="button"
          onClick={() => onNavigate('entreprise')}
          title="Fiche entreprise Briquette du Kivu"
          className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-400 text-white border-2 border-white flex items-center justify-center shrink-0 shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer ring-2 ring-emerald-400/40"
        >
          <Leaf className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[2.2]" />
        </button>
      </div>

      {/* 3. The 2x2 Grid of Essential Operational Modules (Vibrant Green, Blue & White buttons) */}
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5 pt-1">
        {/* Card 1: Planning (Bouton Vert Émeraude) */}
        <div
          id="card-planning"
          onClick={() => onNavigate('ordre_du_jour')}
          className="bg-gradient-to-br from-emerald-600 via-emerald-600 to-emerald-700 text-white rounded-3xl border border-emerald-400/30 shadow-md hover:shadow-lg hover:brightness-105 p-4 sm:p-5 flex flex-col items-center text-center cursor-pointer transition-all active:scale-[0.98] group"
        >
          <span className="bg-white/20 text-white border border-white/30 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs backdrop-blur-xs">
            3 retard / 12 prév.
          </span>
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white/20 text-white flex items-center justify-center mt-3 mb-2.5 border border-white/30 group-hover:scale-110 group-hover:bg-white group-hover:text-emerald-700 transition-all shadow-xs">
            <Calendar className="w-6 h-6 stroke-[2]" />
          </div>
          <h3 className="text-sm sm:text-base font-black text-white group-hover:text-emerald-100 transition-colors">
            Planning
          </h3>
          <p className="text-[11px] text-emerald-100/90 font-medium mt-1 leading-snug max-w-[150px]">
            Jour &amp; Semaine • Feuille de route Mairie
          </p>
        </div>

        {/* Card 2: Missions & Interventions (Bouton Bleu Royal) */}
        <div
          id="card-missions-interventions"
          onClick={() => onNavigate('interventions')}
          className="bg-gradient-to-br from-blue-600 via-blue-600 to-blue-700 text-white rounded-3xl border border-blue-400/30 shadow-md hover:shadow-lg hover:brightness-105 p-4 sm:p-5 flex flex-col items-center text-center cursor-pointer transition-all active:scale-[0.98] group"
        >
          <span className="bg-white/20 text-white border border-white/30 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs backdrop-blur-xs">
            {enCours.length > 0 ? `${enCours.length} active${enCours.length > 1 ? 's' : ''}` : '3 en cours • 6 Mairie'}
          </span>
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white/20 text-white flex items-center justify-center mt-3 mb-2.5 border border-white/30 group-hover:scale-110 group-hover:bg-white group-hover:text-blue-700 transition-all shadow-xs">
            <CheckCircle2 className="w-6 h-6 stroke-[2]" />
          </div>
          <h3 className="text-sm sm:text-base font-black text-white group-hover:text-blue-100 transition-colors">
            Missions &amp; Interv.
          </h3>
          <p className="text-[11px] text-blue-100/90 font-medium mt-1 leading-snug max-w-[150px]">
            Missions Mairie, terrain, bordereaux &amp; validation
          </p>
        </div>

        {/* Card 3: Pesée & Traçabilité (Bouton Bleu Océan / Azur) */}
        <div
          id="card-pesee"
          onClick={() => setIsPeseeModalOpen(true)}
          className="bg-gradient-to-br from-sky-600 via-sky-600 to-blue-800 text-white rounded-3xl border border-sky-400/30 shadow-md hover:shadow-lg hover:brightness-105 p-4 sm:p-5 flex flex-col items-center text-center cursor-pointer transition-all active:scale-[0.98] group"
        >
          <span className="bg-white/20 text-white border border-white/30 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs backdrop-blur-xs">
            604 kg ce matin
          </span>
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white/20 text-white flex items-center justify-center mt-3 mb-2.5 border border-white/30 group-hover:scale-110 group-hover:bg-white group-hover:text-sky-700 transition-all shadow-xs">
            <RefreshCw className="w-6 h-6 stroke-[2]" />
          </div>
          <h3 className="text-sm sm:text-base font-black text-white group-hover:text-sky-100 transition-colors">
            Pesée &amp; Traçabilité
          </h3>
          <p className="text-[11px] text-sky-100/90 font-medium mt-1 leading-snug max-w-[150px]">
            Plastiques, Bio, pont-bascule Mudaka
          </p>
        </div>

        {/* Card 4: Profil / Entreprise (Bouton Bleu & Vert Harmonique) */}
        <div
          id="card-profil"
          onClick={() => onNavigate('entreprise')}
          className="bg-gradient-to-br from-[#0e3b66] via-[#104b7f] to-[#065f46] text-white rounded-3xl border border-white/20 shadow-md hover:shadow-lg hover:brightness-105 p-4 sm:p-5 flex flex-col items-center text-center cursor-pointer transition-all active:scale-[0.98] group"
        >
          <span className="bg-white/20 text-white border border-white/30 text-[10.5px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs backdrop-blur-xs">
            Superviseur
          </span>
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white/20 text-white flex items-center justify-center mt-3 mb-2.5 border border-white/30 group-hover:scale-110 group-hover:bg-white group-hover:text-[#0e3b66] transition-all shadow-xs">
            <User className="w-6 h-6 stroke-[2]" />
          </div>
          <h3 className="text-sm sm:text-base font-black text-white group-hover:text-emerald-100 transition-colors">
            Profil / Entreprise
          </h3>
          <p className="text-[11px] text-emerald-100/90 font-medium mt-1 leading-snug max-w-[150px]">
            Mon profil agent &amp; agrément Mairie
          </p>
        </div>
      </div>

      {/* Interactive Pesée Modal */}
      <PeseeModal
        isOpen={isPeseeModalOpen}
        onClose={() => setIsPeseeModalOpen(false)}
        pesees={pesees}
        onAddPesee={handleAddPesee}
      />

      {/* Interactive Ménages & Carte Modal */}
      <ClientsModal
        isOpen={isClientsModalOpen}
        onClose={() => setIsClientsModalOpen(false)}
        clients={clients}
        onAddClient={handleAddClient}
      />
    </div>
  );
}
