import { useState } from 'react';
import type React from 'react';
import {
  X,
  CreditCard,
  QrCode,
  DollarSign,
  Plus,
  Receipt,
} from 'lucide-react';
import { PaiementRecord } from '../../types';

interface PaiementModalProps {
  isOpen: boolean;
  onClose: () => void;
  paiements: PaiementRecord[];
  onAddPaiement: (paiement: PaiementRecord) => void;
}

export function PaiementModal({
  isOpen,
  onClose,
  paiements,
  onAddPaiement,
}: PaiementModalProps) {
  const [showForm, setShowForm] = useState(false);
  const [nomClient, setNomClient] = useState('');
  const [montant, setMontant] = useState(15);
  const [devise, setDevise] = useState<PaiementRecord['devise']>('USD');
  const [mode, setMode] = useState<PaiementRecord['mode']>('M-Pesa');
  const [selectedReceipt, setSelectedReceipt] = useState<PaiementRecord | null>(
    paiements[0] || null
  );

  if (!isOpen) return null;

  const totalUSD = paiements
    .filter((p) => p.devise === 'USD')
    .reduce((sum, p) => sum + p.montant, 0);

  const handleCreatePaiement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomClient.trim()) return;

    const newPay: PaiementRecord = {
      id: `PAY-${Date.now().toString().slice(-4)}`,
      refClient: `MEN-${Math.floor(100 + Math.random() * 900)}`,
      nomClient,
      montant,
      devise,
      mode,
      date: '04/09/2026 ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      recuNumero: `RC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      statut: 'Validé',
    };

    onAddPaiement(newPay);
    setSelectedReceipt(newPay);
    setShowForm(false);
    setNomClient('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 select-none">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden z-10 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-[#f8faf9]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#00874e] flex items-center justify-center font-bold">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Paiement & Caisse Mobile
              </h2>
              <p className="text-xs text-slate-500">
                Encaissements abonnements & QR Reçus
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

        {/* Caisse Total Banner */}
        <div className="p-4 bg-[#102a43] text-white flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">
              Total Caisse Journalière (CAM-04)
            </span>
            <div className="text-3xl font-black tracking-tight font-outfit mt-0.5 text-emerald-400">
              {totalUSD} <span className="text-base text-slate-300">USD</span>
            </div>
          </div>
          <div className="text-right text-xs bg-slate-800/80 px-3 py-2 rounded-xl border border-slate-700">
            <div className="text-emerald-400 font-bold">Mobile Money & Cash</div>
            <span className="text-slate-400">Bukavu Nord</span>
          </div>
        </div>

        {/* Receipt Quick Preview */}
        {selectedReceipt && (
          <div className="p-4 bg-emerald-50/70 border-b border-emerald-100">
            <div className="bg-white rounded-2xl p-3.5 border border-emerald-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded uppercase">
                  Dernier Reçu Émis
                </span>
                <h4 className="font-bold text-sm text-slate-900 mt-1">
                  {selectedReceipt.nomClient}
                </h4>
                <p className="text-xs text-gray-500">
                  {selectedReceipt.recuNumero} • {selectedReceipt.mode}
                </p>
              </div>
              <div className="text-right">
                <span className="text-base font-black text-emerald-800">
                  {selectedReceipt.montant} {selectedReceipt.devise}
                </span>
                <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold justify-end mt-0.5">
                  <QrCode className="w-3.5 h-3.5" />
                  <span>QR Valide</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* List of transactions */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Transactions du jour
          </h3>

          {paiements.map((p) => (
            <div
              key={p.id}
              onClick={() => setSelectedReceipt(p)}
              className="p-3 rounded-xl bg-white border border-gray-200 hover:border-emerald-300 flex items-center justify-between cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <h5 className="font-bold text-sm text-slate-900">
                    {p.nomClient}
                  </h5>
                  <p className="text-xs text-gray-500">
                    {p.mode} • {p.date}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-sm font-black text-slate-900">
                  {p.montant} {p.devise}
                </span>
                <span className="block text-[10px] text-emerald-600 font-semibold">
                  ✓ {p.statut}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* New Payment Form */}
        {showForm ? (
          <form
            onSubmit={handleCreatePaiement}
            className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5 animate-in slide-in-from-bottom-2"
          >
            <h4 className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1">
              <DollarSign className="w-4 h-4 text-emerald-600" />
              <span>Encaisser un abonnement ménage</span>
            </h4>
            <input
              type="text"
              required
              placeholder="Nom du client ou ménage..."
              value={nomClient}
              onChange={(e) => setNomClient(e.target.value)}
              className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
            />
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] text-gray-500 block">
                  Montant
                </label>
                <input
                  type="number"
                  required
                  value={montant}
                  onChange={(e) => setMontant(Number(e.target.value))}
                  className="w-full text-xs font-bold p-1.5 rounded border border-gray-300 bg-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-gray-500 block">Devise</label>
                <select
                  value={devise}
                  onChange={(e) =>
                    setDevise(e.target.value as PaiementRecord['devise'])
                  }
                  className="w-full text-xs p-1.5 rounded border border-gray-300 bg-white"
                >
                  <option value="USD">USD ($)</option>
                  <option value="CDF">CDF (FC)</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] text-gray-500 block">
                  Mode
                </label>
                <select
                  value={mode}
                  onChange={(e) =>
                    setMode(e.target.value as PaiementRecord['mode'])
                  }
                  className="w-full text-xs p-1.5 rounded border border-gray-300 bg-white"
                >
                  <option value="M-Pesa">M-Pesa</option>
                  <option value="Airtel Money">Airtel Money</option>
                  <option value="Orange Money">Orange Money</option>
                  <option value="Espèces">Espèces</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg text-xs cursor-pointer"
              >
                Générer Reçu & Encaisser
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-3 bg-gray-200 text-gray-700 font-bold py-2 rounded-lg text-xs cursor-pointer"
              >
                Annuler
              </button>
            </div>
          </form>
        ) : (
          <div className="p-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500 font-semibold">
              Caisse sécurisée
            </span>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Encaisser Abonnement</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
