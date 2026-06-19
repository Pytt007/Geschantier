
import React, { useState } from 'react';
import { Icon } from './Icon';
import { useAuth } from '../contexts/AuthContext';
import { ROLE_CONFIG } from '../pages/Login';

interface HeaderProps {
  toggleSidebar: () => void;
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ toggleSidebar, title }) => {
  const { user, logout } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  const roleConfig = user ? ROLE_CONFIG[user.role] : null;

  return (
    <header className="sticky top-0 z-20 bg-white/90 dark:bg-card-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 px-4 py-3 flex items-center justify-between transition-colors duration-300">
      <div className="flex items-center gap-3">
        <button
          onClick={toggleSidebar}
          className="text-slate-600 dark:text-slate-300 md:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
        >
          <Icon name="menu" className="w-6 h-6" />
        </button>

        {/* Mobile title */}
        <h1 className="text-base font-bold text-slate-800 dark:text-white sm:hidden truncate max-w-[180px]">
          {title}
        </h1>

        {/* Desktop search */}
        <div className="relative hidden sm:block">
          <Icon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            className="bg-slate-100 dark:bg-slate-800 dark:text-white border border-transparent focus:bg-white dark:focus:bg-slate-700 focus:border-indigo-300 dark:focus:border-indigo-600 rounded-xl py-2 pl-10 pr-4 w-60 text-sm transition-all outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>
      </div>

      {/* Desktop title */}
      <h1 className="hidden sm:block text-base font-bold text-slate-700 dark:text-slate-200 absolute left-1/2 -translate-x-1/2">
        {title}
      </h1>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Role badge */}
        {roleConfig && (
          <span className={`hidden md:inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 ${roleConfig.color}`}>
            <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${roleConfig.gradient} opacity-80`} />
            {roleConfig.label}
          </span>
        )}

        {/* User avatar + dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <img
              className="h-9 w-9 rounded-xl object-cover ring-2 ring-indigo-100 dark:ring-indigo-900 shadow-sm"
              src={user?.avatarUrl || 'https://picsum.photos/seed/user/200'}
              alt={user?.name || 'User'}
            />
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-tight">{user?.name || 'Utilisateur'}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">{user?.organization}</p>
            </div>
            <Icon name="arrowDown" className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </button>

          {/* Dropdown */}
          {showDropdown && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
              <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 z-50 overflow-hidden animate-scaleIn">
                {/* User info */}
                <div className="px-4 py-4 border-b border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-3">
                    <img
                      className="h-12 w-12 rounded-xl object-cover"
                      src={user?.avatarUrl}
                      alt={user?.name}
                    />
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-100">{user?.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
                      {roleConfig && (
                        <span className={`inline-block text-xs font-semibold mt-1 ${roleConfig.color}`}>
                          {roleConfig.label}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Menu items */}
                <div className="py-2 px-2">
                  <button
                    onClick={() => { setShowDropdown(false); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-colors"
                  >
                    <Icon name="cog" className="w-4 h-4 text-slate-400" />
                    Paramètres du compte
                  </button>
                  <button
                    onClick={() => { setShowDropdown(false); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition-colors"
                  >
                    <Icon name="shield" className="w-4 h-4 text-slate-400" />
                    Permissions & Rôles
                  </button>
                </div>

                {/* Logout */}
                <div className="px-2 pb-2 border-t border-slate-100 dark:border-slate-700 pt-2">
                  <button
                    onClick={() => { setShowDropdown(false); logout(); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                  >
                    <Icon name="logout" className="w-4 h-4" />
                    Se déconnecter
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
