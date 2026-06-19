
import React, { useState } from 'react';
import { Icon } from '../components/Icon';

// ============================================================
// Types
// ============================================================
interface BoqItem {
  id: string;
  designation: string;
  unite: string;
  quantite: number;
  prixUnitaire: number;
  total: number;
  source?: 'manual' | 'ai';
  aiPending?: boolean;
}

interface DevisData {
  id: string;
  numero: string;
  client: string;
  projet: string;
  date: string;
  validite: string;
  status: 'Brouillon' | 'Envoyé' | 'Accepté' | 'Refusé';
  items: BoqItem[];
  tva: number;
}

// ============================================================
// Mock Data
// ============================================================
const initialDevis: DevisData[] = [
  {
    id: 'devis-1',
    numero: 'DEV-2024-001',
    client: 'Ministère de la Construction',
    projet: 'Rénovation Tour Administrative',
    date: '2024-08-01',
    validite: '2024-09-01',
    status: 'Accepté',
    tva: 18,
    items: [
      { id: 'i1', designation: 'Terrassement général', unite: 'm³', quantite: 500, prixUnitaire: 15000, total: 7500000, source: 'manual' },
      { id: 'i2', designation: 'Béton armé fondations', unite: 'm³', quantite: 120, prixUnitaire: 250000, total: 30000000, source: 'manual' },
      { id: 'i3', designation: 'Maçonnerie parpaing 15cm', unite: 'm²', quantite: 800, prixUnitaire: 35000, total: 28000000, source: 'manual' },
      { id: 'i4', designation: 'Enduit façade', unite: 'm²', quantite: 600, prixUnitaire: 18000, total: 10800000, source: 'manual' },
      { id: 'i5', designation: 'Peinture intérieure (2 couches)', unite: 'm²', quantite: 1200, prixUnitaire: 8000, total: 9600000, source: 'manual' },
    ],
  },
  {
    id: 'devis-2',
    numero: 'DEV-2024-002',
    client: 'Groupe Bolloré Afrique',
    projet: 'Construction Siège "Le Futur"',
    date: '2024-09-10',
    validite: '2024-10-10',
    status: 'Envoyé',
    tva: 18,
    items: [
      { id: 'j1', designation: 'Études et plans d\'exécution', unite: 'Forfait', quantite: 1, prixUnitaire: 5000000, total: 5000000, source: 'manual' },
      { id: 'j2', designation: 'Pieux forés dia 60cm', unite: 'ml', quantite: 200, prixUnitaire: 120000, total: 24000000, source: 'manual' },
    ],
  },
  {
    id: 'devis-3',
    numero: 'DEV-2024-003',
    client: 'Mairie d\'Abobo',
    projet: 'Réhabilitation Centre de Santé',
    date: '2024-11-01',
    validite: '2024-12-01',
    status: 'Brouillon',
    tva: 18,
    items: [],
  },
];

// ============================================================
// AI BOQ Generation (simulated)
// ============================================================
const generateAiBOQ = async (description: string): Promise<BoqItem[]> => {
  await new Promise(r => setTimeout(r, 1800 + Math.random() * 800));
  const lower = description.toLowerCase();

  if (lower.includes('villa') || lower.includes('maison') || lower.includes('r+') || lower.includes('fondation')) {
    return [
      { id: `ai-${Date.now()}-1`, designation: 'Installation chantier (clôture, baraquements)', unite: 'Forfait', quantite: 1, prixUnitaire: 2500000, total: 2500000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-2`, designation: 'Implantation et piquetage', unite: 'Forfait', quantite: 1, prixUnitaire: 800000, total: 800000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-3`, designation: 'Terrassement général', unite: 'm³', quantite: 150, prixUnitaire: 18000, total: 2700000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-4`, designation: 'Béton de propreté dosé à 150 kg/m³', unite: 'm³', quantite: 12, prixUnitaire: 120000, total: 1440000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-5`, designation: 'Fouilles en tranchées (fondations)', unite: 'm³', quantite: 80, prixUnitaire: 25000, total: 2000000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-6`, designation: 'Béton armé semelles filantes (dosé 350 kg)', unite: 'm³', quantite: 35, prixUnitaire: 320000, total: 11200000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-7`, designation: 'Maçonnerie parpaing 15 cm (RDC)', unite: 'm²', quantite: 280, prixUnitaire: 38000, total: 10640000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-8`, designation: 'Dalle pleine béton armé épaisseur 15 cm', unite: 'm²', quantite: 120, prixUnitaire: 95000, total: 11400000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-9`, designation: 'Enduit ciment façade (2 couches)', unite: 'm²', quantite: 300, prixUnitaire: 22000, total: 6600000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-10`, designation: 'Carrelage sol grès cérame 60x60', unite: 'm²', quantite: 110, prixUnitaire: 45000, total: 4950000, source: 'ai', aiPending: true },
    ];
  }

  if (lower.includes('réhabilit') || lower.includes('rénov') || lower.includes('réfect')) {
    return [
      { id: `ai-${Date.now()}-1`, designation: 'Démolition cloisons existantes', unite: 'm²', quantite: 60, prixUnitaire: 15000, total: 900000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-2`, designation: 'Dépose et évacuation gravats', unite: 'm³', quantite: 20, prixUnitaire: 35000, total: 700000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-3`, designation: 'Ragréage sol béton existant', unite: 'm²', quantite: 200, prixUnitaire: 12000, total: 2400000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-4`, designation: 'Reprise maçonnerie fissures structurelles', unite: 'ml', quantite: 45, prixUnitaire: 28000, total: 1260000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-5`, designation: 'Peinture intérieure (décapage + 2 couches)', unite: 'm²', quantite: 400, prixUnitaire: 9500, total: 3800000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-6`, designation: 'Remplacement menuiseries bois (portes)', unite: 'u', quantite: 8, prixUnitaire: 185000, total: 1480000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-7`, designation: 'Installation électrique mise aux normes', unite: 'Forfait', quantite: 1, prixUnitaire: 3500000, total: 3500000, source: 'ai', aiPending: true },
    ];
  }

  if (lower.includes('route') || lower.includes('voirie') || lower.includes('bitum') || lower.includes('chaussée')) {
    return [
      { id: `ai-${Date.now()}-1`, designation: 'Débroussaillage et nettoyage emprise', unite: 'ha', quantite: 0.5, prixUnitaire: 1200000, total: 600000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-2`, designation: 'Décapage terre végétale e=20cm', unite: 'm²', quantite: 3000, prixUnitaire: 5500, total: 16500000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-3`, designation: 'Terrassement remblai compacté', unite: 'm³', quantite: 800, prixUnitaire: 22000, total: 17600000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-4`, designation: 'Couche de forme grave latérite e=20cm', unite: 'm²', quantite: 2500, prixUnitaire: 18000, total: 45000000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-5`, designation: 'Couche de base grave concassée e=15cm', unite: 'm²', quantite: 2500, prixUnitaire: 28000, total: 70000000, source: 'ai', aiPending: true },
      { id: `ai-${Date.now()}-6`, designation: 'Enduit superficiel bi-couche', unite: 'm²', quantite: 2500, prixUnitaire: 15000, total: 37500000, source: 'ai', aiPending: true },
    ];
  }

  return [
    { id: `ai-${Date.now()}-1`, designation: 'Installation et repliement de chantier', unite: 'Forfait', quantite: 1, prixUnitaire: 1500000, total: 1500000, source: 'ai', aiPending: true },
    { id: `ai-${Date.now()}-2`, designation: 'Travaux préparatoires', unite: 'Forfait', quantite: 1, prixUnitaire: 800000, total: 800000, source: 'ai', aiPending: true },
    { id: `ai-${Date.now()}-3`, designation: 'Gros œuvre (à détailler)', unite: 'Forfait', quantite: 1, prixUnitaire: 10000000, total: 10000000, source: 'ai', aiPending: true },
    { id: `ai-${Date.now()}-4`, designation: 'Second œuvre (à détailler)', unite: 'Forfait', quantite: 1, prixUnitaire: 5000000, total: 5000000, source: 'ai', aiPending: true },
    { id: `ai-${Date.now()}-5`, designation: 'VRD — Voirie et réseaux divers', unite: 'Forfait', quantite: 1, prixUnitaire: 3000000, total: 3000000, source: 'ai', aiPending: true },
  ];
};

// ============================================================
// Sub-components
// ============================================================
const StatusBadge: React.FC<{ status: DevisData['status'] }> = ({ status }) => {
  const config = {
    Brouillon: { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-600 dark:text-slate-400', dot: 'bg-slate-400' },
    Envoyé:    { bg: 'bg-blue-100 dark:bg-blue-900/40',  text: 'text-blue-700 dark:text-blue-300',  dot: 'bg-blue-500'  },
    Accepté:   { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-700 dark:text-green-300', dot: 'bg-green-500' },
    Refusé:    { bg: 'bg-red-100 dark:bg-red-900/40',   text: 'text-red-700 dark:text-red-300',   dot: 'bg-red-500'   },
  }[status];

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} ${status === 'Envoyé' ? 'animate-pulse' : ''}`} />
      {status}
    </span>
  );
};

// ============================================================
// AI Modal
// ============================================================
const AiBoqModal: React.FC<{ onClose: () => void; onGenerate: (items: BoqItem[]) => void }> = ({ onClose, onGenerate }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const examples = [
    'Villa R+1 à Cocody, Abidjan — 200 m², 4 chambres',
    'Réhabilitation centre de santé à Abobo — 500 m²',
    'Route bitumée 1 km à Yamoussoukro',
    'Immeuble R+3 à Plateau — 800 m²',
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const items = await generateAiBOQ(prompt);
      onGenerate(items);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl w-full max-w-lg p-8 animate-scaleIn">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center animate-pulse-ring">
              <span className="text-white font-black text-sm">✨</span>
            </div>
            <div>
              <h3 className="text-lg font-black text-slate-800 dark:text-white">Génération BOQ par IA</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Décrivez votre projet pour générer des lignes BOQ</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <Icon name="close" className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Description du projet</label>
            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              rows={4}
              placeholder="Ex: Villa R+1 à Cocody, Abidjan — 200 m², 4 chambres..."
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 p-3.5 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition resize-none"
            />
          </div>
          <div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-2 font-medium">Exemples :</p>
            <div className="flex flex-wrap gap-2">
              {examples.map(ex => (
                <button
                  key={ex}
                  onClick={() => setPrompt(ex)}
                  className="text-xs px-3 py-1.5 rounded-full border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>
          <div className="p-3.5 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl flex gap-2.5">
            <Icon name="warning" className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 dark:text-amber-300">Les lignes IA resteront en <strong>brouillon</strong> (✨). Vous devrez accepter ou modifier chaque ligne avant validation.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm">
              Annuler
            </button>
            <button
              onClick={handleGenerate}
              disabled={!prompt.trim() || loading}
              className="flex-1 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-indigo-500/30 transition-all disabled:opacity-60 disabled:cursor-not-allowed text-sm"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Génération en cours…
                </span>
              ) : '✨ Générer les lignes BOQ'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// BOQ Editor
// ============================================================
const BoqEditor: React.FC<{
  devis: DevisData;
  onSave: (d: DevisData) => void;
  onBack: () => void;
}> = ({ devis: initialDevisData, onSave, onBack }) => {
  const [devis, setDevis] = useState<DevisData>(initialDevisData);
  const [editingCell, setEditingCell] = useState<{ row: string; col: string } | null>(null);
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiAdded, setAiAdded] = useState(false);

  const subtotal = devis.items.reduce((s, i) => s + i.total, 0);
  const tvaAmount = subtotal * (devis.tva / 100);
  const total = subtotal + tvaAmount;
  const pendingCount = devis.items.filter(i => i.aiPending).length;

  const formatFCFA = (n: number) => new Intl.NumberFormat('fr-FR').format(Math.round(n)) + ' FCFA';

  const addRow = () => {
    const newItem: BoqItem = {
      id: `item-${Date.now()}`,
      designation: 'Nouvelle prestation',
      unite: 'u',
      quantite: 1,
      prixUnitaire: 0,
      total: 0,
      source: 'manual',
    };
    setDevis(d => ({ ...d, items: [...d.items, newItem] }));
  };

  const updateItem = (id: string, field: keyof BoqItem, value: string | number) => {
    setDevis(d => ({
      ...d,
      items: d.items.map(item => {
        if (item.id !== id) return item;
        const updated = { ...item, [field]: value };
        updated.total = updated.quantite * updated.prixUnitaire;
        return updated;
      }),
    }));
  };

  const removeItem = (id: string) => {
    setDevis(d => ({ ...d, items: d.items.filter(i => i.id !== id) }));
  };

  const acceptAiLine = (id: string) => {
    setDevis(d => ({
      ...d,
      items: d.items.map(i => i.id === id ? { ...i, aiPending: false } : i),
    }));
  };

  const acceptAllAiLines = () => {
    setDevis(d => ({
      ...d,
      items: d.items.map(i => ({ ...i, aiPending: false })),
    }));
  };

  const rejectAiLine = (id: string) => removeItem(id);

  const rejectAllAiLines = () => {
    setDevis(d => ({ ...d, items: d.items.filter(i => !i.aiPending) }));
  };

  const handleAiGenerate = (items: BoqItem[]) => {
    setDevis(d => ({ ...d, items: [...d.items, ...items] }));
    setShowAiModal(false);
    setAiAdded(true);
    setTimeout(() => setAiAdded(false), 4000);
  };

  const statusOptions: DevisData['status'][] = ['Brouillon', 'Envoyé', 'Accepté', 'Refusé'];

  return (
    <div className="space-y-6 animate-fadeIn">
      {showAiModal && <AiBoqModal onClose={() => setShowAiModal(false)} onGenerate={handleAiGenerate} />}

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            <Icon name="arrowLeft" className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{devis.numero}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{devis.projet}</p>
          </div>
          <StatusBadge status={devis.status} />
        </div>
        <div className="flex gap-3">
          <select
            value={devis.status}
            onChange={e => setDevis(d => ({ ...d, status: e.target.value as DevisData['status'] }))}
            className="text-sm px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500"
          >
            {statusOptions.map(s => <option key={s}>{s}</option>)}
          </select>
          <button
            onClick={() => onSave(devis)}
            className="btn-glow flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2 rounded-lg transition-all"
          >
            <Icon name="check" className="w-4 h-4" />
            Sauvegarder
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-slideInUp">
        {[
          { label: 'Client', value: devis.client, field: 'client' },
          { label: 'Date du devis', value: devis.date, field: 'date', type: 'date' },
          { label: 'Validité', value: devis.validite, field: 'validite', type: 'date' },
        ].map(({ label, value, field, type }) => (
          <div key={field} className="bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-100 dark:border-slate-700 hover-lift">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide block mb-2">{label}</label>
            <input
              type={type || 'text'}
              value={value}
              onChange={e => setDevis(d => ({ ...d, [field]: e.target.value }))}
              className="w-full text-sm font-semibold text-slate-800 dark:text-slate-100 bg-transparent border-none outline-none focus:ring-0 p-0"
            />
          </div>
        ))}
      </div>

      {/* BOQ Table */}
      <div className="bg-white dark:bg-card-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden animate-slideInUp delay-100">
        <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Détail du Devis / BOQ</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Cliquez sur une cellule pour modifier · Les lignes ✨ sont générées par IA</p>
          </div>
          <div className="flex items-center gap-2">
            {pendingCount > 0 && (
              <>
                <button onClick={rejectAllAiLines} className="text-xs font-semibold px-3 py-2 rounded-lg border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                  ✕ Refuser tout ({pendingCount})
                </button>
                <button onClick={acceptAllAiLines} className="text-xs font-semibold px-3 py-2 rounded-lg bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/30 transition-colors">
                  ✓ Accepter tout ({pendingCount})
                </button>
              </>
            )}
            <button
              onClick={() => setShowAiModal(true)}
              className="btn-glow flex items-center gap-2 text-sm font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg shadow-sm hover:shadow-indigo-500/30 transition-all"
            >
              ✨ Générer par IA
            </button>
            <button
              onClick={addRow}
              className="btn-ripple flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 px-4 py-2 rounded-lg transition-colors border border-indigo-200 dark:border-indigo-800"
            >
              <Icon name="plus" className="w-4 h-4" />
              Ajouter
            </button>
          </div>
        </div>

        {aiAdded && (
          <div className="px-6 py-3 bg-indigo-50 dark:bg-indigo-900/20 border-b border-indigo-100 dark:border-indigo-900/30 flex items-center gap-2 animate-slideInDown">
            <span>✨</span>
            <p className="text-sm text-indigo-700 dark:text-indigo-300 font-medium">
              Lignes BOQ générées par IA ajoutées. Vérifiez et acceptez/refusez chaque ligne.
            </p>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                <th className="text-left px-4 py-3 w-8">#</th>
                <th className="text-left px-4 py-3">Désignation</th>
                <th className="text-center px-4 py-3 w-24">Unité</th>
                <th className="text-right px-4 py-3 w-28">Quantité</th>
                <th className="text-right px-4 py-3 w-36">P.U. (FCFA)</th>
                <th className="text-right px-4 py-3 w-36">Total (FCFA)</th>
                <th className="w-16 px-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {devis.items.map((item, idx) => (
                <tr
                  key={item.id}
                  className={`boq-row group transition-all ${
                    item.aiPending
                      ? 'bg-indigo-50/60 dark:bg-indigo-900/10 border-l-4 border-l-indigo-400'
                      : 'hover:bg-indigo-50/40 dark:hover:bg-indigo-900/10'
                  }`}
                  style={{ animationDelay: `${idx * 40}ms` }}
                >
                  <td className="px-4 py-3 text-slate-400 dark:text-slate-600 font-mono text-xs">{idx + 1}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {item.source === 'ai' && (
                        <span title="Généré par IA" className="text-indigo-500 flex-shrink-0 animate-pulse text-sm">✨</span>
                      )}
                      <input
                        type="text"
                        value={item.designation}
                        onFocus={() => setEditingCell({ row: item.id, col: 'designation' })}
                        onBlur={() => setEditingCell(null)}
                        onChange={e => updateItem(item.id, 'designation', e.target.value)}
                        className="w-full bg-transparent text-slate-800 dark:text-slate-100 font-medium border-b border-transparent focus:border-indigo-400 outline-none transition-colors py-0.5"
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="text"
                      value={item.unite}
                      onChange={e => updateItem(item.id, 'unite', e.target.value)}
                      className="w-full bg-transparent text-center text-slate-600 dark:text-slate-400 border-b border-transparent focus:border-indigo-400 outline-none transition-colors py-0.5"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      value={item.quantite}
                      onChange={e => updateItem(item.id, 'quantite', parseFloat(e.target.value) || 0)}
                      className="w-full bg-transparent text-right text-slate-700 dark:text-slate-300 border-b border-transparent focus:border-indigo-400 outline-none transition-colors py-0.5"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      value={item.prixUnitaire}
                      onChange={e => updateItem(item.id, 'prixUnitaire', parseFloat(e.target.value) || 0)}
                      className="w-full bg-transparent text-right text-slate-700 dark:text-slate-300 border-b border-transparent focus:border-indigo-400 outline-none transition-colors py-0.5"
                    />
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900 dark:text-slate-100">
                    {new Intl.NumberFormat('fr-FR').format(item.total)}
                  </td>
                  <td className="px-2 py-3">
                    {item.aiPending ? (
                      <div className="flex items-center gap-1">
                        <button onClick={() => acceptAiLine(item.id)} title="Accepter" className="p-1.5 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-all">
                          <Icon name="check" className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => rejectAiLine(item.id)} title="Refuser" className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all">
                          <Icon name="close" className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => removeItem(item.id)}
                        className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                      >
                        <Icon name="trash" className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {devis.items.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center text-slate-400 dark:text-slate-500">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center animate-float">
                        <Icon name="clipboard-list" className="w-7 h-7 text-slate-400" />
                      </div>
                      <p>Aucune ligne. Cliquez «&nbsp;Ajouter&nbsp;» ou «&nbsp;✨ Générer par IA&nbsp;».</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="border-t border-slate-100 dark:border-slate-700 px-6 py-5">
          <div className="flex justify-end">
            <div className="space-y-2 min-w-72">
              <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                <span>Sous-total HT</span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{formatFCFA(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  TVA
                  <input
                    type="number"
                    value={devis.tva}
                    onChange={e => setDevis(d => ({ ...d, tva: parseFloat(e.target.value) || 0 }))}
                    className="w-12 text-center text-xs border border-slate-300 dark:border-slate-600 rounded bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 py-0.5"
                  />
                  %
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200">{formatFCFA(tvaAmount)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-slate-200 dark:border-slate-700">
                <span className="font-bold text-slate-900 dark:text-slate-100 text-lg">Total TTC</span>
                <span className="font-bold text-2xl gradient-text">{formatFCFA(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// Main Devis Page
// ============================================================
export const Devis: React.FC = () => {
  const [devisList, setDevisList] = useState<DevisData[]>(initialDevis);
  const [selected, setSelected] = useState<DevisData | null>(null);
  const [search, setSearch] = useState('');

  const filtered = devisList.filter(d =>
    d.numero.toLowerCase().includes(search.toLowerCase()) ||
    d.client.toLowerCase().includes(search.toLowerCase()) ||
    d.projet.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (updated: DevisData) => {
    setDevisList(prev => prev.map(d => d.id === updated.id ? updated : d));
    setSelected(null);
  };

  const handleNew = () => {
    const newDevis: DevisData = {
      id: `devis-${Date.now()}`,
      numero: `DEV-${new Date().getFullYear()}-${String(devisList.length + 1).padStart(3, '0')}`,
      client: 'Nouveau Client',
      projet: 'Nouveau Projet',
      date: new Date().toISOString().split('T')[0],
      validite: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      status: 'Brouillon',
      tva: 18,
      items: [],
    };
    setDevisList(prev => [newDevis, ...prev]);
    setSelected(newDevis);
  };

  const totalMontant = devisList.reduce((s, d) => {
    const sub = d.items.reduce((a, i) => a + i.total, 0);
    return s + sub * (1 + d.tva / 100);
  }, 0);

  const formatBig = (n: number) => {
    if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)} Mrd`;
    return `${(n / 1_000_000).toFixed(1)} M`;
  };

  if (selected) {
    return (
      <BoqEditor
        devis={selected}
        onSave={handleSave}
        onBack={() => setSelected(null)}
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-slideInDown">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Devis & BOQ</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Gérez vos devis et bordereaux de quantités</p>
        </div>
        <button
          onClick={handleNew}
          className="btn-glow btn-ripple flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl shadow-sm transition-all"
        >
          <Icon name="plus" className="w-5 h-5" />
          Nouveau Devis
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Devis', value: String(devisList.length), icon: 'clipboard-list', bg: 'bg-indigo-500', delay: 'delay-50' },
          { label: 'Acceptés', value: String(devisList.filter(d => d.status === 'Accepté').length), icon: 'check', bg: 'bg-green-500', delay: 'delay-100' },
          { label: 'En attente', value: String(devisList.filter(d => d.status === 'Envoyé').length), icon: 'clock', bg: 'bg-amber-500', delay: 'delay-150' },
          { label: 'Montant total', value: `${formatBig(totalMontant)} FCFA`, icon: 'cash', bg: 'bg-sky-500', delay: 'delay-200' },
        ].map(({ label, value, icon, bg, delay }) => (
          <div key={label} className={`hover-lift bg-white dark:bg-card-dark p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4 animate-slideInUp ${delay}`}>
            <div className={`p-3 rounded-lg ${bg} flex-shrink-0`}>
              <Icon name={icon} className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
              <p className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search + List */}
      <div className="bg-white dark:bg-card-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden animate-slideInUp delay-300">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2">
              <Icon name="search" className="w-4 h-4 text-slate-400" />
            </span>
            <input
              type="text"
              placeholder="Rechercher un devis, client, projet..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center text-slate-400 dark:text-slate-500">
            <div className="animate-float inline-block mb-4">
              <Icon name="clipboard-list" className="w-12 h-12 mx-auto opacity-40" />
            </div>
            <p>Aucun devis trouvé.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {filtered.map((d, idx) => {
              const subtotal = d.items.reduce((s, i) => s + i.total, 0);
              const ttc = subtotal * (1 + d.tva / 100);
              return (
                <div
                  key={d.id}
                  onClick={() => setSelected(d)}
                  className="px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 cursor-pointer transition-colors group list-item-enter"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                      <Icon name="report" className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-slate-800 dark:text-slate-100">{d.numero}</span>
                        <StatusBadge status={d.status} />
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                        {d.client} · {d.projet}
                      </p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                        Émis le {new Date(d.date).toLocaleDateString('fr-FR')} · Valide jusqu'au {new Date(d.validite).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-6">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{d.items.length} ligne{d.items.length > 1 ? 's' : ''}</p>
                      <p className="font-bold text-lg text-slate-900 dark:text-slate-100">
                        {ttc > 0 ? `${new Intl.NumberFormat('fr-FR').format(Math.round(ttc))} FCFA` : '—'}
                      </p>
                    </div>
                    <Icon name="arrowRight" className="w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
