import { useState } from 'react';
import type React from 'react';
import {
  X,
  Search,
  CheckCircle,
  AlertTriangle,
  Clock,
  MapPin,
  Barcode,
  Plus,
} from 'lucide-react';
import { MenageClient } from '../../types';

interface ClientsModalProps {
  isOpen: boolean;
  onClose: () => void;
  clients: MenageClient[];
  onUpdateStatus?: (id: string, newStatus: MenageClient['statutCollecte']) => void;
  onAddClient: (newClient: MenageClient) => void;
}

export function ClientsModal({
  isOpen,
  onClose,
  clients,
  onUpdateStatus,
  onAddClient,
}: ClientsModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Tous' | MenageClient['statutCollecte']>('Tous');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newQuartier, setNewQuartier] = useState('Kadutu');
  const [newRue, setNewRue] = useState('');

  if (!isOpen) return null;

  const filtered = clients.filter((c) => {
    const matchesSearch =
      c.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.codeBac.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.quartier.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'Tous' ? true : c.statutCollecte === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newC: MenageClient = {
      id: `MEN-${Date.now().toString().slice(-3)}`,
      codeBac: `BAC-${newQuartier.slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      nom: newName,
      adresse: newRue || 'Avenue Centrale, Bukavu',
      commune: 'Kadutu',
      quartier: newQuartier,
      rue: newRue || 'Avenue Centrale',
      coordonneesGPS: '-2.5020, 28.8515',
      typeAbonnement: 'Résidentiel',
      frequenceCollecte: 'Hebdomadaire',
      statut: 'actif',
      statutCollecte: 'En attente',
      statutPaiement: 'À jour',
      derniereCollecte: 'Nouvel abonné',
      prochaineCollecte: 'Lundi 08h00',
      historiqueCollectes: [],
      quantiteCollecteeDerniereKg: 0,
      totalCollecteKg: 0,
      bacs: 1,
    };

    onAddClient(newC);
    setNewName('');
    setNewRue('');
    setShowAddForm(false);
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
              <Barcode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Ménages, Bacs & Points de Collecte
              </h2>
              <p className="text-xs text-slate-500">
                1 420 actifs • Registre géoréférencé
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

        {/* Search & Status Filter */}
        <div className="p-4 border-b border-gray-100 space-y-2.5 bg-white">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, code bac, quartier..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full text-xs pl-9 pr-3 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-emerald-500"
            />
          </div>

          {/* Quick status tabs */}
          <div className="flex gap-1.5 overflow-x-auto text-xs font-semibold">
            {(['Tous', 'Collecté', 'En attente', 'Débordant', 'Non sorti'] as const).map(
              (s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1 rounded-full whitespace-nowrap cursor-pointer transition-colors ${
                    statusFilter === s
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {s}
                </button>
              )
            )}
          </div>
        </div>

        {/* Client List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {filtered.map((client) => (
            <div
              key={client.id}
              className="p-3.5 rounded-2xl bg-white border border-gray-200/90 shadow-xs hover:border-emerald-300 transition-all space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {client.codeBac}
                  </span>
                  <span className="text-[11px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    {client.bacs} bac(s)
                  </span>
                </div>

                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                    client.statutCollecte === 'Collecté'
                      ? 'bg-emerald-100 text-emerald-800'
                      : client.statutCollecte === 'Débordant'
                      ? 'bg-red-100 text-red-800'
                      : client.statutCollecte === 'Non sorti'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {client.statutCollecte}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-sm text-slate-900">
                  {client.nom}
                </h4>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-gray-400" />
                  <span>
                    {client.quartier} • {client.rue}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 pt-1.5 border-t border-gray-100">
                <span>Dernier passage : {client.derniereCollecte}</span>
                <span
                  className={`font-semibold ${
                    client.statutPaiement === 'À jour'
                      ? 'text-emerald-600'
                      : 'text-amber-600'
                  }`}
                >
                  {client.statutPaiement}
                </span>
              </div>

              {/* Status toggles */}
              <div className="flex items-center gap-1.5 pt-1">
                <button
                  onClick={() => onUpdateStatus?.(client.id, 'Collecté')}
                  className={`flex-1 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    client.statutCollecte === 'Collecté'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  }`}
                >
                  Collecté
                </button>
                <button
                  onClick={() => onUpdateStatus?.(client.id, 'Non sorti')}
                  className={`flex-1 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    client.statutCollecte === 'Non sorti'
                      ? 'bg-amber-600 text-white'
                      : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                  }`}
                >
                  Non sorti
                </button>
                <button
                  onClick={() => onUpdateStatus?.(client.id, 'Débordant')}
                  className={`flex-1 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    client.statutCollecte === 'Débordant'
                      ? 'bg-red-600 text-white'
                      : 'bg-red-50 text-red-800 hover:bg-red-100'
                  }`}
                >
                  Débordant
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-8 text-gray-400 text-xs">
              Aucun ménage trouvé avec ces critères.
            </div>
          )}
        </div>

        {/* Add client modal/footer */}
        {showAddForm ? (
          <form
            onSubmit={handleCreate}
            className="p-4 bg-slate-50 border-t border-slate-200 space-y-2 animate-in slide-in-from-bottom-2"
          >
            <h4 className="text-xs font-bold uppercase text-slate-700">
              Enrôler un nouveau ménage sur place
            </h4>
            <input
              type="text"
              required
              placeholder="Nom du chef de ménage / commerce..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newQuartier}
                onChange={(e) => setNewQuartier(e.target.value)}
                className="text-xs p-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Kadutu">Kadutu</option>
                <option value="Ibanda">Ibanda</option>
                <option value="Bagira">Bagira</option>
                <option value="Nguba">Nguba</option>
              </select>
              <input
                type="text"
                placeholder="Avenue / Numéro..."
                value={newRue}
                onChange={(e) => setNewRue(e.target.value)}
                className="text-xs p-2 rounded-lg border border-slate-300 bg-white"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1.5 rounded-lg text-xs"
              >
                Enregistrer & Associer Bac
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 bg-gray-200 text-gray-700 font-bold py-1.5 rounded-lg text-xs"
              >
                Annuler
              </button>
            </div>
          </form>
        ) : (
          <div className="p-3 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
            <span className="text-xs text-gray-500 font-semibold">
              Géoréférencement Bukavu
            </span>
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nouveau Point</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
