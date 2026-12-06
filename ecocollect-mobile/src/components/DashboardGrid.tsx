import React from 'react';
import {
  ClipboardList,
  Truck,
  ClipboardCheck,
  Users,
  Megaphone,
  AlertTriangle,
  Recycle,
  CreditCard,
  Calendar,
  Home,
  Building2,
  Network,
  Target,
  RefreshCw,
  User,
} from 'lucide-react';
import { UserRole } from '../types';

export type DashboardModalType =
  | 'missions'
  | 'tournees'
  | 'bon_collecte'
  | 'clients'
  | 'plaintes'
  | 'problemes'
  | 'pesee'
  | 'paiement'
  | 'planning'
  | 'equipes'
  | 'entreprise'
  | 'profil'
  | null;

interface DashboardGridProps {
  role: UserRole;
  onSelectModule?: (module: DashboardModalType) => void;
  onCardClick?: (cardId: string) => void;
  stats?: {
    missionsCount: number;
    plaintesCount: number;
    poidsTotalKg: number;
  };
}

interface CardItem {
  id: string;
  modalType: DashboardModalType;
  title: string;
  subtitle: string;
  badgeText?: string;
  badgeColor?: 'green' | 'amber' | 'red' | 'blue' | 'purple' | 'dot';
  icon: React.ReactNode;
}

export function DashboardGrid({
  role,
  onSelectModule,
  onCardClick,
  stats = { missionsCount: 5, plaintesCount: 4, poidsTotalKg: 604 },
}: DashboardGridProps) {
  // Collecteur / Terrain Modules (Image 1)
  const terrainCards: CardItem[] = [
    {
      id: 'missions',
      modalType: 'missions',
      title: 'Missions confiées',
      subtitle: 'Ordres de collecte du jour',
      badgeText: `${stats.missionsCount} confiées`,
      badgeColor: 'green',
      icon: <ClipboardList className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'tournees',
      modalType: 'tournees',
      title: 'Tournées',
      subtitle: 'Circuit & Itinéraires',
      badgeColor: 'dot',
      icon: <Truck className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'bon-collecte',
      modalType: 'bon_collecte',
      title: 'Bon de collecte',
      subtitle: 'Bordereaux de suivi',
      badgeText: '12 prêtes',
      badgeColor: 'green',
      icon: <ClipboardCheck className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'clients-points',
      modalType: 'clients',
      title: 'Clients & Points',
      subtitle: 'Bacs & Résidences',
      icon: <Users className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'plaintes',
      modalType: 'plaintes',
      title: 'Plaintes & Sign.',
      subtitle: 'Bacs oubliés & dépôts',
      badgeText: `${stats.plaintesCount} actives`,
      badgeColor: 'amber',
      icon: <Megaphone className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'problemes',
      modalType: 'problemes',
      title: 'Problèmes rencontrés',
      subtitle: 'Pannes, accès, bacs cassés',
      badgeText: 'Urgence',
      badgeColor: 'red',
      icon: <AlertTriangle className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'pesee',
      modalType: 'pesee',
      title: 'Pesée & Flux',
      subtitle: 'Plastique, Verre, Bio',
      icon: <Recycle className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'paiement',
      modalType: 'paiement',
      title: 'Paiement & Caisse',
      subtitle: 'Reçus & QR Mobile',
      icon: <CreditCard className="w-8 h-8 text-[#00a86b]" />,
    },
  ];

  // Superviseur Modules (Image 5)
  const superviseurCards: CardItem[] = [
    {
      id: 'planning',
      modalType: 'tournees',
      title: 'Planning',
      subtitle: 'Jour & Semaine • 85 ménages • CAM-04 (Kadutu)',
      badgeText: '3 retard / 12 prév.',
      badgeColor: 'amber',
      icon: <Calendar className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'menages-carte',
      modalType: 'clients',
      title: 'Ménages & Carte',
      subtitle: 'Registre, GPS, statuts & historique collectes',
      badgeText: '1 420 actifs',
      badgeColor: 'green',
      icon: <Home className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'entreprise',
      modalType: 'entreprise',
      title: 'Entreprise',
      subtitle: 'Contrats, zones, performances & personnel',
      badgeText: 'Partenaire ONEC',
      badgeColor: 'blue',
      icon: <Building2 className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'affectation',
      modalType: 'equipes',
      title: 'Affectation Équipes',
      subtitle: 'Mission → Zone → Équipe → Agents → Véhicules',
      badgeText: '5 équipes',
      badgeColor: 'purple',
      icon: <Network className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'missions-onec',
      modalType: 'missions',
      title: 'Missions ONEC',
      subtitle: 'Nouvelle → Acceptée → En cours → Vérifiée',
      badgeText: '6 actives',
      badgeColor: 'green',
      icon: <Target className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'plaintes-sup',
      modalType: 'plaintes',
      title: 'Plaintes & Signal.',
      subtitle: 'Bacs oubliés, dépôts sauvages, pannes',
      badgeText: '• Urgence (3)',
      badgeColor: 'red',
      icon: <Megaphone className="w-8 h-8 text-[#e11d48]" />,
    },
    {
      id: 'pesee-tracabilite',
      modalType: 'pesee',
      title: 'Pesée & Traçabilité',
      subtitle: 'Plastiques, Bio, pesée essieu & centre de tri',
      badgeText: `${stats.poidsTotalKg} kg ce matin`,
      badgeColor: 'green',
      icon: <RefreshCw className="w-8 h-8 text-[#00a86b]" />,
    },
    {
      id: 'profil-entreprise',
      modalType: 'profil',
      title: 'Profil / Entreprise',
      subtitle: 'Mon profil agent & fiche entreprise ONEC',
      badgeText: 'Superviseur',
      badgeColor: 'purple',
      icon: <User className="w-8 h-8 text-[#00a86b]" />,
    },
  ];

  const cards = role === 'superviseur' ? superviseurCards : terrainCards;

  const renderBadge = (item: CardItem) => {
    if (item.badgeColor === 'dot') {
      return (
        <span className="w-2 h-2 rounded-full bg-green-600" />
      );
    }
    if (!item.badgeText) return null;

    const colorClasses = {
      green: 'bg-green-100 text-green-700',
      amber: 'bg-amber-100 text-amber-700',
      red: 'bg-rose-100 text-rose-700',
      blue: 'bg-blue-100 text-blue-700',
      purple: 'bg-purple-100 text-purple-700',
      dot: '',
    };

    return (
      <span
        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
          colorClasses[item.badgeColor || 'green']
        } whitespace-nowrap`}
      >
        {item.badgeText}
      </span>
    );
  };

  return (
    <div className="select-none">
      <div className="grid grid-cols-2 gap-3.5">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            id={`dashboard-card-${card.id}`}
            onClick={() => {
              if (onCardClick) onCardClick(card.modalType || card.id);
              else if (onSelectModule) onSelectModule(card.modalType);
            }}
            className="group relative bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow active:scale-[0.98] transition-all duration-150 flex flex-col items-center text-center justify-between min-h-[155px] cursor-pointer"
          >
            {/* Top Badge Slot */}
            <div className="w-full flex justify-end h-5 mb-1">
              {renderBadge(card)}
            </div>

            {/* Icon Container with clean minimalist background */}
            <div className="w-12 h-12 rounded-lg bg-slate-100 group-hover:bg-green-50 flex items-center justify-center transition-colors mb-2.5 text-slate-700 group-hover:text-green-600">
              {card.icon}
            </div>

            {/* Title & Subtitle */}
            <div className="w-full flex-1 flex flex-col justify-center">
              <h3 className="text-sm font-bold text-slate-800 leading-tight mb-1 group-hover:text-green-700 transition-colors">
                {card.title}
              </h3>
              <p className="text-[11px] font-medium text-slate-500 leading-tight line-clamp-2">
                {card.subtitle}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
