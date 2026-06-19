
import React, { useState, useRef, useEffect } from 'react';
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
}

interface Devis {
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
// Données initiales
// ============================================================
const initialDevis: Devis[] = [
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
      { id: 'i1', designation: 'Terrassement général', unite: 'm³', quantite: 500, prixUnitaire: 15000, total: 7500000 },
      { id: 'i2', designation: 'Béton armé fondations', unite: 'm³', quantite: 120, prixUnitaire: 250000, total: 30000000 },
      { id: 'i3', designation: 'Maçonnerie parpaing 15cm', unite: 'm²', quantite: 800, prixUnitaire: 35000, total: 28000000 },
      { id: 'i4', designation: 'Enduit façade', unite: 'm²', quantite: 600, prixUnitaire: 18000, total: 10800000 },
      { id: 'i5', designation: 'Peinture intérieure (2 couches)', unite: 'm²', quantite: 1200, prixUnitaire: 8000, total: 9600000 },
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
      { id: 'j1', designation: 'Études et plans d\'exécution', unite: 'Forfait', quantite: 1, prixUnitaire: 5000000, total: 5000000 },
      { id: 'j2', designation: 'Pieux forés dia 60cm', unite: 'ml', quantite: 200, prixUnitaire: 120000, total: 24000000 },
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
// Sub-components
// ============================================================

const StatusBadge: React.FC<{ status: Devis['status'] }> = ({ status }) => {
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
// BOQ Editor
// ============================================================
const BoqEditor: React.FC<{
  devis: Devis;
  onSave: (d: Devis) => void;
  onBack: () => void;
}> = ({ devis: initialDevisData, onSave, onBack }) => {
  const [devis, setDevis] = useState<Devis>(initialDevisData);
  const [editingCell, setEditingCell] = useState<{ row: string; col: string } | null>(null);

  const subtotal = devis.items.reduce((s, i) => s + i.total, 0);
  const tvaAmount = subtotal * (devis.tva / 100);
  const total = subtotal + tvaAmount;

  const formatFCFA = (n: number) => new Intl.NumberFormat('fr-FR').format(Math.round(n)) + ' FCFA';

  const addRow = () => {
    const newItem: BoqItem = {
      id: `item-${Date.now()}`,
      designation: 'Nouvelle prestation',
      unite: 'u',
      quantite: 1,
      prixUnitaire: 0,
      total: 0,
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

  const statusOptions: Devis['status'][] = ['Brouillon', 'Envoyé', 'Accepté', 'Refusé'];

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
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
            onChange={e => setDevis(d => ({ ...d, status: e.target.value as Devis['status'] }))}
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
        <div className="px-6 py-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">Détail du Devis / BOQ</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Cliquez sur une cellule pour modifier</p>
          </div>
          <button
            onClick={addRow}
            className="btn-ripple flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 px-4 py-2 rounded-lg transition-colors"
          >
            <Icon name="plus" className="w-4 h-4" />
            Ajouter ligne
          </button>
        </div>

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
                <th className="w-10 px-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {devis.items.map((item, idx) => (
                <tr key={item.id} className="boq-row group hover:bg-indigo-50/40 dark:hover:bg-indigo-900/10 transition-all" style={{ animationDelay: `${idx * 40}ms` }}>
                  <td className="px-4 py-3 text-slate-400 dark:text-slate-600 font-mono text-xs">{idx + 1}</td>
                  <td className="px-4 py-3">
                    <input
                      type="text"
                      value={item.designation}
                      onFocus={() => setEditingCell({ row: item.id, col: 'designation' })}
                      onBlur={() => setEditingCell(null)}
                      onChange={e => updateItem(item.id, 'designation', e.target.value)}
                      className="w-full bg-transparent text-slate-800 dark:text-slate-100 font-medium border-b border-transparent focus:border-indigo-400 outline-none transition-colors py-0.5"
                    />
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
                    <button
                      onClick={() => removeItem(item.id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                    >
                      <Icon name="trash" className="w-4 h-4" />
                    </button>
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
                      <p>Aucune ligne. Cliquez sur «&nbsp;Ajouter ligne&nbsp;» pour commencer.</p>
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
  const [devisList, setDevisList] = useState<Devis[]>(initialDevis);
  const [selected, setSelected] = useState<Devis | null>(null);
  const [search, setSearch] = useState('');

  const filtered = devisList.filter(d =>
    d.numero.toLowerCase().includes(search.toLowerCase()) ||
    d.client.toLowerCase().includes(search.toLowerCase()) ||
    d.projet.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (updated: Devis) => {
    setDevisList(prev => prev.map(d => d.id === updated.id ? updated : d));
    setSelected(null);
  };

  const handleNew = () => {
    const newDevis: Devis = {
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
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center gap-3">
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
