
import React, { useState } from 'react';
import { Icon } from '../components/Icon';

// ============================================================
// Types
// ============================================================
interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  avatarInitials: string;
  avatarColor: string;
  projects: ClientProject[];
  portalEnabled: boolean;
  lastLogin?: string;
}

interface ClientProject {
  id: string;
  name: string;
  status: 'En Cours' | 'Terminé' | 'Planification' | 'En Attente';
  progress: number;
  budget: number;
  startDate: string;
  endDate: string;
  invoices: ClientInvoice[];
  milestones: Milestone[];
}

interface ClientInvoice {
  id: string;
  number: string;
  date: string;
  amount: number;
  status: 'Payée' | 'En attente' | 'En retard';
}

interface Milestone {
  id: string;
  label: string;
  date: string;
  done: boolean;
}

// ============================================================
// Data
// ============================================================
const clients: Client[] = [
  {
    id: 'cli-1',
    name: 'Jean-Baptiste Okou',
    company: 'Ministère de la Construction',
    email: 'jb.okou@construction.gouv.ci',
    phone: '+225 27 20 30 40 50',
    avatarInitials: 'JO',
    avatarColor: 'from-indigo-500 to-purple-600',
    portalEnabled: true,
    lastLogin: '2024-11-09T14:23:00',
    projects: [
      {
        id: 'cp-1',
        name: 'Rénovation Tour Administrative',
        status: 'En Cours',
        progress: 65,
        budget: 32750000000,
        startDate: '2024-08-01',
        endDate: '2025-06-30',
        invoices: [
          { id: 'ci-1', number: 'FAC-2024-001', date: '2024-08-05', amount: 319583333, status: 'Payée' },
          { id: 'ci-2', number: 'FAC-2024-002', date: '2024-09-01', amount: 163750000, status: 'En attente' },
        ],
        milestones: [
          { id: 'm1', label: 'Démarrage chantier', date: '2024-08-01', done: true },
          { id: 'm2', label: 'Fondations terminées', date: '2024-09-15', done: true },
          { id: 'm3', label: 'Gros œuvre R+3', date: '2024-12-01', done: false },
          { id: 'm4', label: 'Second œuvre', date: '2025-03-01', done: false },
          { id: 'm5', label: 'Livraison', date: '2025-06-30', done: false },
        ],
      },
    ],
  },
  {
    id: 'cli-2',
    name: 'Adama Coulibaly',
    company: 'Groupe Bolloré Afrique',
    email: 'adama.c@bollore.com',
    phone: '+225 07 22 33 44 55',
    avatarInitials: 'AC',
    avatarColor: 'from-emerald-500 to-teal-600',
    portalEnabled: true,
    lastLogin: '2024-11-05T09:10:00',
    projects: [
      {
        id: 'cp-2',
        name: 'Construction Siège "Le Futur"',
        status: 'Planification',
        progress: 12,
        budget: 78600000000,
        startDate: '2024-09-01',
        endDate: '2026-12-31',
        invoices: [
          { id: 'ci-3', number: 'FAC-2024-003', date: '2024-09-05', amount: 786000000, status: 'Payée' },
        ],
        milestones: [
          { id: 'm6', label: 'Permis de construire', date: '2024-08-30', done: true },
          { id: 'm7', label: 'Terrassement', date: '2024-11-30', done: false },
          { id: 'm8', label: 'Fondations', date: '2025-04-30', done: false },
        ],
      },
    ],
  },
  {
    id: 'cli-3',
    name: 'Marie-Claude Bamba',
    company: 'Mairie d\'Abobo',
    email: 'mc.bamba@mairie-abobo.ci',
    phone: '+225 05 11 22 33 44',
    avatarInitials: 'MB',
    avatarColor: 'from-amber-500 to-orange-600',
    portalEnabled: false,
    projects: [
      {
        id: 'cp-3',
        name: 'Réhabilitation Centre de Santé',
        status: 'En Attente',
        progress: 0,
        budget: 4500000000,
        startDate: '2025-01-15',
        endDate: '2025-08-31',
        invoices: [],
        milestones: [],
      },
    ],
  },
];

// ============================================================
// Sub-components
// ============================================================
const ClientAvatar: React.FC<{ initials: string; gradient: string; size?: 'sm' | 'md' | 'lg' }> = ({ initials, gradient, size = 'md' }) => {
  const sizeClass = { sm: 'w-9 h-9 text-xs', md: 'w-12 h-12 text-sm', lg: 'w-16 h-16 text-lg' }[size];
  return (
    <div className={`${sizeClass} rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-black shadow-md flex-shrink-0`}>
      {initials}
    </div>
  );
};

const StatusChip: React.FC<{ status: ClientProject['status'] | ClientInvoice['status'] }> = ({ status }) => {
  const cfg: Record<string, { bg: string; text: string }> = {
    'En Cours':     { bg: 'bg-sky-100 dark:bg-sky-900/40',    text: 'text-sky-700 dark:text-sky-300' },
    'Terminé':      { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-700 dark:text-green-300' },
    'Planification':{ bg: 'bg-amber-100 dark:bg-amber-900/40', text: 'text-amber-700 dark:text-amber-300' },
    'En Attente':   { bg: 'bg-slate-100 dark:bg-slate-800',    text: 'text-slate-600 dark:text-slate-400' },
    'Payée':        { bg: 'bg-green-100 dark:bg-green-900/40', text: 'text-green-700 dark:text-green-300' },
    'En attente':   { bg: 'bg-amber-100 dark:bg-amber-900/40', text: 'text-amber-700 dark:text-amber-300' },
    'En retard':    { bg: 'bg-red-100 dark:bg-red-900/40',     text: 'text-red-700 dark:text-red-300' },
  };
  const c = cfg[status] || cfg['En Attente'];
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${c.bg} ${c.text}`}>{status}</span>
  );
};

const ProgressBar: React.FC<{ value: number; color?: string }> = ({ value, color = 'bg-indigo-500' }) => (
  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
    <div
      className={`h-full rounded-full progress-bar-animated ${color} transition-all`}
      style={{ '--progress-target': `${value}%`, width: `${value}%` } as React.CSSProperties}
    />
  </div>
);

// ============================================================
// Client Detail View
// ============================================================
const ClientDetail: React.FC<{ client: Client; onBack: () => void }> = ({ client, onBack }) => {
  const [activeProject, setActiveProject] = useState(client.projects[0]);
  const [tab, setTab] = useState<'overview' | 'invoices' | 'milestones'>('overview');

  const formatFCFA = (n: number) => {
    if (n >= 1e9) return `${(n / 1e9).toFixed(1)} Mrd FCFA`;
    return `${(n / 1e6).toFixed(1)} M FCFA`;
  };

  const paidAmount = activeProject.invoices
    .filter(i => i.status === 'Payée')
    .reduce((s, i) => s + i.amount, 0);
  
  const pendingAmount = activeProject.invoices
    .filter(i => i.status !== 'Payée')
    .reduce((s, i) => s + i.amount, 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Back + Header */}
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
          <Icon name="arrowLeft" className="w-5 h-5 text-slate-600 dark:text-slate-300" />
        </button>
        <ClientAvatar initials={client.avatarInitials} gradient={client.avatarColor} size="lg" />
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{client.name}</h2>
          <p className="text-slate-500 dark:text-slate-400">{client.company}</p>
          <div className="flex items-center gap-3 mt-1 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1"><Icon name="mail" className="w-3 h-3" />{client.email}</span>
            <span className="flex items-center gap-1"><Icon name="phone" className="w-3 h-3" />{client.phone}</span>
          </div>
        </div>
        <div className="ml-auto">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
            client.portalEnabled
              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
              : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${client.portalEnabled ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`} />
            {client.portalEnabled ? 'Portail actif' : 'Portail inactif'}
          </span>
        </div>
      </div>

      {/* Project selector */}
      {client.projects.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {client.projects.map(p => (
            <button
              key={p.id}
              onClick={() => setActiveProject(p)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeProject.id === p.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white dark:bg-card-dark text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      )}

      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Budget Total', value: formatFCFA(activeProject.budget), icon: 'cash', color: 'text-indigo-500' },
          { label: 'Progression', value: `${activeProject.progress}%`, icon: 'chart-bar', color: 'text-sky-500' },
          { label: 'Facturé & Payé', value: formatFCFA(paidAmount), icon: 'check', color: 'text-green-500' },
          { label: 'En Attente', value: formatFCFA(pendingAmount), icon: 'clock', color: 'text-amber-500' },
        ].map(({ label, value, icon, color }, i) => (
          <div key={label} className={`hover-lift bg-white dark:bg-card-dark p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 animate-slideInUp`} style={{ animationDelay: `${i * 80}ms` }}>
            <Icon name={icon} className={`w-5 h-5 ${color} mb-2`} />
            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            <p className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">{value}</p>
          </div>
        ))}
      </div>

      {/* Progress Section */}
      <div className="bg-white dark:bg-card-dark rounded-2xl border border-slate-100 dark:border-slate-700 p-6 animate-slideInUp delay-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-100">{activeProject.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {new Date(activeProject.startDate).toLocaleDateString('fr-FR')} → {new Date(activeProject.endDate).toLocaleDateString('fr-FR')}
            </p>
          </div>
          <StatusChip status={activeProject.status} />
        </div>
        <div className="flex items-center gap-4">
          <ProgressBar value={activeProject.progress} />
          <span className="font-bold text-indigo-600 dark:text-indigo-400 text-lg flex-shrink-0">{activeProject.progress}%</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-card-dark rounded-2xl border border-slate-100 dark:border-slate-700 overflow-hidden animate-slideInUp delay-300">
        <div className="border-b border-slate-100 dark:border-slate-700 flex">
          {(['overview', 'invoices', 'milestones'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                tab === t
                  ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400'
                  : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {{ overview: 'Aperçu', invoices: 'Factures', milestones: 'Jalons' }[t]}
            </button>
          ))}
        </div>

        <div className="p-6 animate-fadeIn">
          {tab === 'overview' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">Contact Principal</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{client.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{client.company}</p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                  <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">Dernière connexion portail</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {client.lastLogin
                      ? new Date(client.lastLogin).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
                      : 'Jamais connecté'}
                  </p>
                </div>
              </div>
              <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800">
                <p className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 uppercase tracking-wide mb-2">Actions Portail Client</p>
                <div className="flex flex-wrap gap-2">
                  <button className="text-xs font-medium px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors btn-glow">
                    {client.portalEnabled ? 'Accès Portail Actif' : 'Activer le Portail'}
                  </button>
                  <button className="text-xs font-medium px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    Envoyer invitation
                  </button>
                  <button className="text-xs font-medium px-4 py-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    Rapport PDF client
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === 'invoices' && (
            <div className="space-y-3">
              {activeProject.invoices.length === 0 ? (
                <div className="py-12 text-center text-slate-400 dark:text-slate-500">
                  <Icon name="cash" className="w-10 h-10 mx-auto mb-3 opacity-40 animate-float" />
                  <p>Aucune facture émise</p>
                </div>
              ) : (
                activeProject.invoices.map((inv, idx) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors list-item-enter"
                    style={{ animationDelay: `${idx * 60}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <Icon name="report" className="w-4 h-4 text-red-500" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{inv.number}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(inv.date).toLocaleDateString('fr-FR')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <p className="font-bold text-slate-900 dark:text-slate-100">
                        {new Intl.NumberFormat('fr-FR').format(inv.amount)} FCFA
                      </p>
                      <StatusChip status={inv.status} />
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'milestones' && (
            <div className="space-y-0">
              {activeProject.milestones.length === 0 ? (
                <div className="py-12 text-center text-slate-400 dark:text-slate-500">
                  <Icon name="calendar" className="w-10 h-10 mx-auto mb-3 opacity-40 animate-float" />
                  <p>Aucun jalon défini</p>
                </div>
              ) : (
                <div className="relative">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700" />
                  {activeProject.milestones.map((ms, idx) => (
                    <div
                      key={ms.id}
                      className="relative flex items-center gap-4 pb-6 list-item-enter"
                      style={{ animationDelay: `${idx * 80}ms` }}
                    >
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 transition-all ${
                        ms.done
                          ? 'bg-green-500 border-green-500 text-white scale-110'
                          : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-slate-400'
                      }`}>
                        {ms.done ? <Icon name="check" className="w-4 h-4" /> : <span className="w-2 h-2 rounded-full bg-current" />}
                      </div>
                      <div className={`flex-1 p-3 rounded-xl transition-all ${ms.done ? 'bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/30' : 'bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700'}`}>
                        <p className={`font-semibold text-sm ${ms.done ? 'text-green-700 dark:text-green-300' : 'text-slate-700 dark:text-slate-300'}`}>{ms.label}</p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{new Date(ms.date).toLocaleDateString('fr-FR')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// Main Client Portal Page
// ============================================================
export const ClientPortal: React.FC = () => {
  const [selected, setSelected] = useState<Client | null>(null);
  const [search, setSearch] = useState('');

  if (selected) return <ClientDetail client={selected} onBack={() => setSelected(null)} />;

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-slideInDown">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Portail Client</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Gérez les accès et le suivi de vos clients</p>
        </div>
        <button className="btn-glow btn-ripple flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl shadow-sm transition-all">
          <Icon name="plus" className="w-5 h-5" />
          Nouveau Client
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Clients Total', value: clients.length, icon: 'users', color: 'bg-indigo-500', delay: 'delay-50' },
          { label: 'Portail Actif', value: clients.filter(c => c.portalEnabled).length, icon: 'check', color: 'bg-green-500', delay: 'delay-100' },
          { label: 'En Attente', value: clients.filter(c => !c.portalEnabled).length, icon: 'clock', color: 'bg-amber-500', delay: 'delay-150' },
        ].map(({ label, value, icon, color, delay }) => (
          <div key={label} className={`hover-lift bg-white dark:bg-card-dark p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-4 animate-slideInUp ${delay}`}>
            <div className={`p-3 rounded-lg ${color}`}>
              <Icon name={icon} className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search + List */}
      <div className="bg-white dark:bg-card-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden animate-slideInUp delay-200">
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-700">
          <div className="relative">
            <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher un client..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <div className="divide-y divide-slate-50 dark:divide-slate-800">
          {filtered.map((client, idx) => (
            <div
              key={client.id}
              onClick={() => setSelected(client)}
              className="px-6 py-5 flex items-center justify-between gap-4 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 cursor-pointer transition-colors group list-item-enter"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="flex items-center gap-4">
                <ClientAvatar initials={client.avatarInitials} gradient={client.avatarColor} />
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{client.name}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{client.company}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 flex items-center gap-1">
                    <Icon name="briefcase" className="w-3 h-3" />
                    {client.projects.length} projet{client.projects.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="hidden md:block text-right">
                  <p className="text-xs text-slate-400 dark:text-slate-500">Dernière connexion</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {client.lastLogin ? new Date(client.lastLogin).toLocaleDateString('fr-FR') : 'Jamais'}
                  </p>
                </div>
                <span className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                  client.portalEnabled
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${client.portalEnabled ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`} />
                  {client.portalEnabled ? 'Portail actif' : 'Inactif'}
                </span>
                <Icon name="arrowRight" className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
