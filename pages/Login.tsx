
import React, { useState } from 'react';
import { Icon } from '../components/Icon';

// ============================================================
// Types
// ============================================================
export type UserRole = 'admin' | 'gerant' | 'conducteur' | 'chef_chantier' | 'client';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  organization: string;
}

// ============================================================
// Mock users database
// ============================================================
const MOCK_USERS: (AuthUser & { password: string })[] = [
  {
    id: 'user-1',
    name: 'Kofi Mensah',
    email: 'admin@chronochantier.ci',
    password: 'admin123',
    role: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
    organization: 'ChronoChantier Abidjan',
  },
  {
    id: 'user-2',
    name: 'Amadou Koné',
    email: 'gerant@chronochantier.ci',
    password: 'gerant123',
    role: 'gerant',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80',
    organization: 'ChronoChantier Abidjan',
  },
  {
    id: 'user-3',
    name: 'Moussa Traoré',
    email: 'conducteur@chronochantier.ci',
    password: 'travaux123',
    role: 'conducteur',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80',
    organization: 'ChronoChantier Abidjan',
  },
  {
    id: 'user-4',
    name: 'Carole Petit',
    email: 'chef@chronochantier.ci',
    password: 'chantier123',
    role: 'chef_chantier',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80',
    organization: 'ChronoChantier Abidjan',
  },
  {
    id: 'user-5',
    name: 'Jean-Baptiste Okou',
    email: 'client@ministere.gouv.ci',
    password: 'client123',
    role: 'client',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80',
    organization: 'Ministère de la Construction',
  },
];

// ============================================================
// Role config
// ============================================================
export const ROLE_CONFIG: Record<UserRole, { label: string; color: string; gradient: string; description: string; permissions: string[] }> = {
  admin: {
    label: 'Administrateur',
    color: 'text-indigo-700 dark:text-indigo-300',
    gradient: 'from-indigo-500 to-purple-600',
    description: 'Accès complet à tous les modules',
    permissions: ['dashboard', 'projets', 'devis', 'finance', 'equipes', 'membres', 'pointage', 'materiel', 'fournisseurs', 'rapports', 'ia', 'portail_client', 'settings'],
  },
  gerant: {
    label: 'Gérant / Directeur',
    color: 'text-sky-700 dark:text-sky-300',
    gradient: 'from-sky-500 to-blue-600',
    description: 'Projets, BOQ, planning, facturation',
    permissions: ['dashboard', 'projets', 'devis', 'finance', 'equipes', 'membres', 'fournisseurs', 'rapports', 'ia', 'portail_client'],
  },
  conducteur: {
    label: 'Conducteur de Travaux',
    color: 'text-amber-700 dark:text-amber-300',
    gradient: 'from-amber-500 to-orange-600',
    description: 'Projets, BOQ, planning, chantier',
    permissions: ['dashboard', 'projets', 'devis', 'equipes', 'membres', 'materiel', 'fournisseurs', 'rapports', 'ia'],
  },
  chef_chantier: {
    label: 'Chef de Chantier',
    color: 'text-emerald-700 dark:text-emerald-300',
    gradient: 'from-emerald-500 to-teal-600',
    description: 'Terrain, lecture BOQ/planning, mise à jour chantier',
    permissions: ['dashboard', 'projets', 'materiel', 'rapports'],
  },
  client: {
    label: 'Client Final',
    color: 'text-rose-700 dark:text-rose-300',
    gradient: 'from-rose-500 to-pink-600',
    description: 'Portail lecture seule — chantier partagé',
    permissions: ['portail_client'],
  },
};

// ============================================================
// Login Page Component
// ============================================================
interface LoginPageProps {
  onLogin: (user: AuthUser) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(r => setTimeout(r, 800)); // simulate auth

    const user = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...authUser } = user;
      onLogin(authUser);
    } else {
      setError('Email ou mot de passe incorrect.');
    }
    setLoading(false);
  };

  const handleDemoLogin = async (mockUser: typeof MOCK_USERS[0]) => {
    setSelectedDemo(mockUser.id);
    setEmail(mockUser.email);
    setPassword(mockUser.password);
    await new Promise(r => setTimeout(r, 600));
    const { password: _, ...authUser } = mockUser;
    onLogin(authUser);
  };

  const demoAccounts = MOCK_USERS.slice(0, 4); // no client in demo shortcuts

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-sky-500/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="w-full max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-0 relative">

        {/* Left Panel — Branding */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-600 to-purple-700 rounded-l-3xl p-10 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 right-10 w-40 h-40 border-4 border-white rounded-full" />
            <div className="absolute bottom-20 left-5 w-24 h-24 border-2 border-white rounded-full" />
            <div className="absolute top-1/2 left-1/2 w-60 h-60 border border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          </div>

          <div className="relative animate-slideInLeft">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center shadow-lg">
                <Icon name="briefcase" className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight">ChronoChantier</h1>
                <p className="text-indigo-200 text-sm">ERP BTP · Côte d'Ivoire</p>
              </div>
            </div>

            <h2 className="text-4xl font-black leading-tight mb-4">
              Gérez vos<br />
              <span className="text-yellow-300">chantiers</span><br />
              avec intelligence
            </h2>
            <p className="text-indigo-200 text-sm leading-relaxed">
              ERP léger pour les PME du BTP en Afrique de l'Ouest.
              Devis, planning, équipes, facturation et IA — tout en un.
            </p>
          </div>

          <div className="relative space-y-3 animate-slideInLeft delay-200">
            {[
              { icon: 'clipboard-list', text: 'BOQ & Devis en FCFA avec TVA 18%' },
              { icon: 'report', text: 'Assistant IA spécialisé BTP' },
              { icon: 'users', text: 'Portail client avec suivi en temps réel' },
              { icon: 'chart-bar', text: 'Rapports et exports PDF/CSV' },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-indigo-100">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center flex-shrink-0">
                  <Icon name={icon} className="w-3.5 h-3.5 text-white" />
                </div>
                {text}
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel — Login Form */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl lg:rounded-l-none lg:rounded-r-3xl p-8 shadow-2xl animate-scaleIn">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Icon name="briefcase" className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-800 dark:text-white">ChronoChantier</h1>
              <p className="text-xs text-slate-500">ERP BTP · Côte d'Ivoire</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-black text-slate-800 dark:text-white">Connexion</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Bienvenue ! Connectez-vous pour accéder à votre espace.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Adresse email</label>
              <div className="relative">
                <Icon name="mail" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError(''); }}
                  placeholder="vous@example.com"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition text-sm"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Mot de passe</label>
              <div className="relative">
                <Icon name="shield" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition text-sm"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                >
                  <Icon name={showPassword ? 'visibility_off' : 'visibility'} className="w-4 h-4" />
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2.5 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm px-4 py-3 rounded-xl animate-slideInDown">
                <Icon name="warning" className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 transition-all hover:shadow-indigo-500/50 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none text-sm btn-ripple"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Connexion...
                </span>
              ) : (
                'Se connecter'
              )}
            </button>
          </form>

          {/* Demo accounts */}
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
              <span className="text-xs text-slate-400 font-medium px-2">Comptes de démonstration</span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map((user, idx) => {
                const config = ROLE_CONFIG[user.role];
                const isSelected = selectedDemo === user.id;
                return (
                  <button
                    key={user.id}
                    onClick={() => handleDemoLogin(user)}
                    disabled={loading}
                    className={`group flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left hover-lift animate-slideInUp ${
                      isSelected
                        ? 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                        : 'border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800 bg-slate-50 dark:bg-slate-800/50'
                    }`}
                    style={{ animationDelay: `${idx * 80 + 200}ms` }}
                  >
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${config.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <span className="text-white text-xs font-black">{user.name.charAt(0)}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">{user.name.split(' ')[0]}</p>
                      <p className={`text-[10px] font-semibold truncate ${config.color}`}>{config.label}</p>
                    </div>
                    {isSelected && (
                      <div className="ml-auto w-4 h-4 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-3">
              Cliquez sur un compte pour vous connecter instantanément
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
