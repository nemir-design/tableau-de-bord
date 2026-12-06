import React, { useState, useRef } from 'react';
import {
  X,
  FileCheck,
  QrCode,
  Download,
  Share2,
  CheckCircle2,
  PenTool,
  RotateCcw,
} from 'lucide-react';

interface BonCollecteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Bordereau {
  id: string;
  numero: string;
  client: string;
  date: string;
  typeDechet: string;
  quantite: string;
  destination: string;
  signe: boolean;
}

export function BonCollecteModal({ isOpen, onClose }: BonCollecteModalProps) {
  const [bordereaux, setBordereaux] = useState<Bordereau[]>([
    {
      id: 'BSD-01',
      numero: 'BSD-2026-0982',
      client: 'Hôtel Résidence Lac Kivu',
      date: '04/09/2026 08:35',
      typeDechet: 'Organique Fermentescible',
      quantite: '185 kg (4 bacs)',
      destination: 'Plateforme Compostage Nord',
      signe: true,
    },
    {
      id: 'BSD-02',
      numero: 'BSD-2026-0983',
      client: 'Supermarché Kivu Express',
      date: '04/09/2026 07:20',
      typeDechet: 'Plastiques & Emballages',
      quantite: '210 kg (Ballots)',
      destination: 'Centre de Tri & Broyage',
      signe: true,
    },
    {
      id: 'BSD-03',
      numero: 'BSD-2026-0984',
      client: 'Marché Central Kadutu',
      date: '04/09/2026 09:10',
      typeDechet: 'Biomasse Maraîchère',
      quantite: '340 kg (Conteneurs)',
      destination: 'Composteur Communautaire',
      signe: false,
    },
  ]);

  const [activeTab, setActiveTab] = useState<'liste' | 'nouveau'>('liste');
  const [selectedBsd, setSelectedBsd] = useState<Bordereau | null>(
    bordereaux[0]
  );
  const [clientName, setClientName] = useState('');
  const [wasteType, setWasteType] = useState('Plastique PET / Recyclable');
  const [quantity, setQuantity] = useState('120 kg');
  const [hasSigned, setHasSigned] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  if (!isOpen) return null;

  const handleStartDraw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0f1f38';

    const rect = canvas.getBoundingClientRect();
    let isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);

    const onMove = (moveEvent: MouseEvent) => {
      if (!isDrawing) return;
      ctx.lineTo(moveEvent.clientX - rect.left, moveEvent.clientY - rect.top);
      ctx.stroke();
      setHasSigned(true);
    };

    const onUp = () => {
      isDrawing = false;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSigned(false);
  };

  const handleCreateBordereau = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) return;

    const newDoc: Bordereau = {
      id: `BSD-${Date.now().toString().slice(-4)}`,
      numero: `BSD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      client: clientName,
      date: '04/09/2026 ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      typeDechet: wasteType,
      quantite: quantity,
      destination: 'Centre de Tri EcoCollect Kivu',
      signe: hasSigned,
    };

    setBordereaux([newDoc, ...bordereaux]);
    setSelectedBsd(newDoc);
    setActiveTab('liste');
    setClientName('');
    clearSignature();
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
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 leading-tight">
                Bons de Collecte & Suivi (BSD)
              </h2>
              <p className="text-xs text-slate-500">
                Traçabilité conforme réglementation ONEC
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

        {/* Tab switch */}
        <div className="flex border-b border-gray-100 px-5 pt-2 bg-white gap-2">
          <button
            onClick={() => setActiveTab('liste')}
            className={`pb-2 px-3 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'liste'
                ? 'border-[#00a86b] text-[#006241]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            Bordereaux émis ({bordereaux.length})
          </button>
          <button
            onClick={() => setActiveTab('nouveau')}
            className={`pb-2 px-3 text-xs font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'nouveau'
                ? 'border-[#00a86b] text-[#006241]'
                : 'border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            + Émettre un Bon sur site
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'liste' ? (
            <div className="space-y-4">
              {/* Selected BSD Certificate Preview */}
              {selectedBsd && (
                <div className="bg-[#fcfdfd] border-2 border-emerald-500/30 rounded-2xl p-4 shadow-sm relative">
                  <div className="flex items-start justify-between border-b border-gray-100 pb-3 mb-3">
                    <div>
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded uppercase">
                        Bordereau Officiel de Suivi
                      </span>
                      <h3 className="font-extrabold text-base text-slate-900 mt-1">
                        {selectedBsd.numero}
                      </h3>
                      <p className="text-xs text-gray-500">
                        Émis le {selectedBsd.date}
                      </p>
                    </div>
                    {/* QR Code Graphic */}
                    <div className="w-14 h-14 bg-white border border-gray-200 rounded-xl p-1 flex items-center justify-center text-slate-800">
                      <QrCode className="w-12 h-12 text-[#00a86b]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                    <div className="bg-white p-2 rounded-lg border border-gray-100">
                      <span className="text-gray-400 block text-[10px] uppercase">
                        Client / Producteur :
                      </span>
                      <span className="font-bold text-slate-800">
                        {selectedBsd.client}
                      </span>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-gray-100">
                      <span className="text-gray-400 block text-[10px] uppercase">
                        Transporteur :
                      </span>
                      <span className="font-bold text-slate-800">
                        EcoCollect Kivu (CAM-04)
                      </span>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-gray-100">
                      <span className="text-gray-400 block text-[10px] uppercase">
                        Nature du déchet :
                      </span>
                      <span className="font-bold text-emerald-700">
                        {selectedBsd.typeDechet}
                      </span>
                    </div>
                    <div className="bg-white p-2 rounded-lg border border-gray-100">
                      <span className="text-gray-400 block text-[10px] uppercase">
                        Quantité / Poids :
                      </span>
                      <span className="font-bold text-slate-800">
                        {selectedBsd.quantite}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white p-2.5 rounded-xl border border-gray-100 flex items-center justify-between text-xs mb-3">
                    <span className="text-gray-500">Destination :</span>
                    <span className="font-semibold text-slate-800">
                      {selectedBsd.destination}
                    </span>
                  </div>

                  {/* Signature badge */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Signature Numérique Validée</span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => alert(`Téléchargement du bordereau ${selectedBsd.numero} en cours...`)}
                        className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-slate-700 flex items-center gap-1 cursor-pointer"
                        title="Télécharger"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span className="text-[11px] font-semibold">PDF</span>
                      </button>
                      <button
                        onClick={() => alert(`Lien de traçabilité copié pour ${selectedBsd.client}`)}
                        className="p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 flex items-center gap-1 cursor-pointer"
                        title="Partager"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span className="text-[11px] font-semibold">Partager</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Other BSDs list */}
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 pt-2">
                Historique récent des enlèvements
              </h4>
              <div className="space-y-2">
                {bordereaux.map((b) => (
                  <div
                    key={b.id}
                    onClick={() => setSelectedBsd(b)}
                    className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                      selectedBsd?.id === b.id
                        ? 'bg-emerald-50 border-emerald-400'
                        : 'bg-white border-gray-200 hover:border-emerald-200'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-sm text-slate-900">
                        {b.client}
                      </p>
                      <p className="text-xs text-gray-500">
                        {b.numero} • {b.typeDechet} ({b.quantite})
                      </p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-emerald-700 bg-white px-2 py-1 rounded border border-gray-200">
                      {b.date.split(' ')[1]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* New BSD Form with Signature Canvas */
            <form onSubmit={handleCreateBordereau} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Nom du Client / Entreprise émettrice :
                </label>
                <input
                  type="text"
                  required
                  placeholder="ex: Brasserie, Résidence Panorama..."
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full text-sm p-2.5 rounded-xl border border-gray-300 focus:border-emerald-500 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Nature des Déchets :
                  </label>
                  <select
                    value={wasteType}
                    onChange={(e) => setWasteType(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-gray-300 focus:border-emerald-500"
                  >
                    <option value="Plastique PET / Recyclable">Plastique PET</option>
                    <option value="Plastique PEHD Flaconnage">Plastique PEHD</option>
                    <option value="Organique / Biodéchets">Organique / Biodéchets</option>
                    <option value="Carton & Papiers Bruts">Carton & Papiers</option>
                    <option value="Verre & Bouteilles">Verre & Bouteilles</option>
                    <option value="Déchets d’Équipements Électroniques">D3E / Électronique</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    Quantité / Bacs :
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex: 3 bacs (180 kg)"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full text-sm p-2.5 rounded-xl border border-gray-300 focus:border-emerald-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Digital Signature Box */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1">
                    <PenTool className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Signature électronique du client :</span>
                  </label>
                  <button
                    type="button"
                    onClick={clearSignature}
                    className="text-[11px] text-gray-500 hover:text-red-600 flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Effacer</span>
                  </button>
                </div>

                <div className="w-full h-28 border-2 border-dashed border-gray-300 rounded-2xl bg-[#fafafa] relative overflow-hidden flex items-center justify-center">
                  {!hasSigned && (
                    <span className="text-xs text-gray-400 pointer-events-none select-none">
                      Dessinez la signature ici avec le doigt ou la souris
                    </span>
                  )}
                  <canvas
                    ref={canvasRef}
                    width={400}
                    height={110}
                    onMouseDown={handleStartDraw}
                    className="absolute inset-0 w-full h-full cursor-crosshair"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#00a86b] hover:bg-[#00915c] text-white font-bold py-3.5 px-4 rounded-xl text-sm transition-all shadow-md shadow-emerald-600/20 cursor-pointer mt-3"
              >
                Générer & Valider le Bordereau
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
