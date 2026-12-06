import {
  X,
  PhoneCall,
  ShieldAlert,
  HelpCircle,
  HardHat,
  MessageSquare,
} from 'lucide-react';

interface AssistanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AssistanceModal({ isOpen, onClose }: AssistanceModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 select-none">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-emerald-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Assistance & Sécurité Terrain
              </h2>
              <p className="text-xs text-slate-500">
                Support opérationnel EcoCollect Kivu
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center text-gray-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {/* Direct Phone Numbers */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-sm">
              Numéros d'Urgence & Dispatch
            </h4>

            <div className="p-3 bg-red-50 rounded-2xl border border-red-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-5 h-5 text-red-600" />
                <div>
                  <p className="font-bold text-red-900">
                    Urgence Accident & Sécurité
                  </p>
                  <p className="text-red-700 text-[11px]">
                    24h/24 • Service Médical & Dépannage
                  </p>
                </div>
              </div>
              <a
                href="tel:+243970000111"
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs flex items-center gap-1"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Appeler</span>
              </a>
            </div>

            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="font-bold text-emerald-900">
                    Superviseur Dépôt Nord (Kadutu)
                  </p>
                  <p className="text-emerald-700 text-[11px]">
                    M. Dieudonné Cirimwami
                  </p>
                </div>
              </div>
              <a
                href="tel:+243850000222"
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-1"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Appeler</span>
              </a>
            </div>

            <div className="p-3 bg-blue-50 rounded-2xl border border-blue-200 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-bold text-blue-900">
                    Assistance Technique Terminal
                  </p>
                  <p className="text-blue-700 text-[11px]">
                    Support bugs, synchronisation & GPS
                  </p>
                </div>
              </div>
              <a
                href="tel:+243810000333"
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs flex items-center gap-1"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* PPE / EPI Safety protocol */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-gray-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <HardHat className="w-4 h-4 text-emerald-600" />
              <span>Rappel des Consignes de Sécurité EPI</span>
            </h4>
            <ul className="space-y-1.5 text-slate-700 list-disc list-inside">
              <li>
                <strong>Gants anti-coupure de niveau 5 :</strong> Obligatoires
                lors de la manipulation des bacs et sacs plastiques.
              </li>
              <li>
                <strong>Gilet jaune haute visibilité :</strong> Port impératif
                dès la descente du camion en chaussée.
              </li>
              <li>
                <strong>Chaussures coquées :</strong> Protection des pieds
                contre les chocs de conteneurs 660L.
              </li>
              <li>
                <strong>Déchets piquants ou médicaux :</strong> Ne jamais tasser
                à la main. Signaler immédiatement un incident.
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 cursor-pointer"
          >
            J'ai compris
          </button>
        </div>
      </div>
    </div>
  );
}
