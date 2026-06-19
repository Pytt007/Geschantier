
import React from 'react';
import type { Page } from '../types';
import { Icon } from './Icon';

interface SidebarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  isCollapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const NavLink: React.FC<{
  page: Page;
  label: string;
  icon: string;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isCollapsed: boolean;
  badge?: string;
}> = ({ page, label, icon, currentPage, setCurrentPage, isCollapsed, badge }) => {
  const isActive = currentPage === page;
  return (
    <button
      onClick={() => setCurrentPage(page)}
      title={isCollapsed ? label : undefined}
      className={`group flex items-center w-full py-2.5 text-sm font-medium transition-all duration-200 ease-in-out rounded-lg relative ${isActive
          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/30'
          : 'text-slate-300 hover:bg-slate-700/70 hover:text-white'
        } ${isCollapsed ? 'justify-center px-2' : 'px-3'}`}
    >
      <Icon name={icon} className={`w-5 h-5 shrink-0 transition-transform group-hover:scale-110 ${isCollapsed ? '' : 'mr-3'} ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
      {!isCollapsed && <span className="truncate">{label}</span>}
      {badge && !isCollapsed && (
        <span className="ml-auto bg-indigo-400 text-white text-xs font-bold px-1.5 py-0.5 rounded-full leading-none">{badge}</span>
      )}
      {badge && isCollapsed && (
        <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-400 rounded-full" />
      )}
      {isActive && !isCollapsed && (
        <span className="absolute right-2 w-1.5 h-1.5 rounded-full bg-white/60" />
      )}
    </button>
  );
};

const SectionLabel: React.FC<{ label: string; isCollapsed: boolean }> = ({ label, isCollapsed }) =>
  !isCollapsed ? (
    <p className="px-3 mb-2 mt-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
  ) : (
    <div className="border-t border-slate-700/60 my-3" />
  );

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, setCurrentPage, isOpen, setOpen, isCollapsed, setCollapsed }) => {
  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-20 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`absolute md:relative z-30 md:z-auto flex flex-col h-screen bg-slate-900 text-white transition-all duration-300 ease-in-out shadow-2xl ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'} md:translate-x-0 ${isCollapsed ? 'md:w-20' : 'md:w-64'}`}>

        {/* Header / Logo */}
        <div className={`flex items-center h-[72px] border-b border-slate-700/60 flex-shrink-0 ${isCollapsed ? 'justify-center px-2' : 'justify-between px-5'}`}>
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg flex-shrink-0">
                <Icon name="briefcase" className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-base font-black text-white leading-tight tracking-tight">ChronoChantier</h2>
                <p className="text-xs text-slate-400 leading-tight">ERP BTP · Côte d'Ivoire</p>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg animate-pulse-ring">
              <Icon name="briefcase" className="w-5 h-5 text-white" />
            </div>
          )}
          <button onClick={() => setOpen(false)} className="md:hidden text-slate-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-slate-700">
            <Icon name="close" />
          </button>
        </div>

        {/* Navigation */}
        <nav className={`flex-1 space-y-1 overflow-y-auto py-4 ${isCollapsed ? 'px-2' : 'px-3'}`}>

          <SectionLabel label="Principal" isCollapsed={isCollapsed} />
          <NavLink page="Dashboard" label="Tableau de Bord" icon="dashboard" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
          <NavLink page="Projects" label="Projets" icon="projects" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
          <NavLink page="Planning" label="Planning" icon="calendar" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />

          <SectionLabel label="Commercial" isCollapsed={isCollapsed} />
          <NavLink page="Devis" label="Devis & BOQ" icon="clipboard-list" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
          <NavLink page="Finance" label="Finance" icon="wallet" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
          <NavLink page="ClientPortal" label="Portail Client" icon="users" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />

          <SectionLabel label="Équipes & Chantiers" isCollapsed={isCollapsed} />
          <NavLink page="Team" label="Équipes" icon="team" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
          <NavLink page="Members" label="Membres" icon="users" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
          <NavLink page="Clocking" label="Pointage" icon="clock" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
          <NavLink page="Material" label="Matériel" icon="archive" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
          <NavLink page="Suppliers" label="Fournisseurs" icon="users" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />

          <SectionLabel label="Outils & IA" isCollapsed={isCollapsed} />
          <NavLink page="AIAssistant" label="Assistant IA" icon="report" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} badge="IA" />
          <NavLink page="Reports" label="Rapports" icon="chart-bar" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
          <NavLink page="DailyReportGenerator" label="Rapport Quotidien" icon="report" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />

        </nav>

        {/* Footer */}
        <div className={`py-4 border-t border-slate-700/60 flex-shrink-0 ${isCollapsed ? 'px-2' : 'px-3'}`}>
          <div className="space-y-1">
            <NavLink page="Settings" label="Paramètres" icon="cog" currentPage={currentPage} setCurrentPage={setCurrentPage} isCollapsed={isCollapsed} />
            <button
              onClick={() => setCollapsed(!isCollapsed)}
              className="hidden md:flex items-center w-full p-2.5 text-sm font-medium transition-all duration-200 ease-in-out rounded-lg text-slate-400 hover:bg-slate-700/70 hover:text-white"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <Icon name={isCollapsed ? 'arrowRight' : 'arrowLeft'} className={`w-5 h-5 shrink-0 transition-transform ${isCollapsed ? 'mx-auto' : 'mr-3'}`} />
              {!isCollapsed && <span className="truncate text-xs">Réduire le menu</span>}
            </button>
          </div>

          {!isCollapsed && (
            <div className="mt-4 p-4 bg-gradient-to-r from-indigo-900/60 to-purple-900/60 rounded-xl border border-indigo-800/40">
              <p className="text-xs font-semibold text-indigo-300 mb-1">BTP · Côte d'Ivoire</p>
              <p className="text-xs text-slate-400 leading-relaxed">ERP léger pour PME du bâtiment</p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};