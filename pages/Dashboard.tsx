
import React, { useEffect, useState } from 'react';
import type { Page, Project } from '../types';
import { ProjectStatus, TaskStatus } from '../types';
import { Icon } from '../components/Icon';
import { LineChart } from '../components/LineChart';
import { DoughnutChart } from '../components/DoughnutChart';

interface DashboardProps {
    projects: Project[];
    setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
    onNavigate: (page: Page) => void;
    onNewProject: () => void;
    userName?: string;
}

// ============================================================
// Animated counter hook
// ============================================================
const useCounter = (target: number, duration = 1200, delay = 0) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
        const timer = setTimeout(() => {
            if (target === 0) return;
            const step = Math.ceil(target / (duration / 16));
            let current = 0;
            const interval = setInterval(() => {
                current = Math.min(current + step, target);
                setCount(current);
                if (current >= target) clearInterval(interval);
            }, 16);
            return () => clearInterval(interval);
        }, delay);
        return () => clearTimeout(timer);
    }, [target, duration, delay]);
    return count;
};

// ============================================================
// Animated Stat Card
// ============================================================
const StatCard: React.FC<{
    title: string;
    value: number | string;
    rawValue?: number;
    suffix?: string;
    percentage: string;
    isPositive: boolean;
    icon: string;
    iconBg: string;
    delay?: number;
}> = ({ title, value, rawValue, suffix = '', percentage, isPositive, icon, iconBg, delay = 0 }) => {
    const animatedVal = typeof rawValue === 'number' ? useCounter(rawValue, 1200, delay) : null;
    
    return (
        <div className={`hover-lift bg-white dark:bg-card-dark p-5 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700/50 flex justify-between items-center animate-slideInUp`} style={{ animationDelay: `${delay}ms` }}>
            <div>
                <p className="text-sm font-medium text-slate-500 dark:text-text-secondary-dark">{title}</p>
                <p className="text-2xl font-black text-slate-900 dark:text-text-primary-dark mt-1 counter-animate">
                    {animatedVal !== null ? `${animatedVal}${suffix}` : value}
                </p>
                <div className={`flex items-center text-xs mt-2 font-semibold ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    <Icon name={isPositive ? 'arrowUp' : 'arrowDown'} className="w-3 h-3 mr-1" />
                    <span>{percentage} vs mois dernier</span>
                </div>
            </div>
            <div className={`p-4 rounded-2xl ${iconBg} shadow-lg animate-scaleInBounce flex-shrink-0`} style={{ animationDelay: `${delay + 200}ms` }}>
                <Icon name={icon} className="w-6 h-6 text-white" />
            </div>
        </div>
    );
};

// ============================================================
// Activity Feed Item
// ============================================================
const ActivityItem: React.FC<{ icon: string; iconBg: string; title: string; sub: string; time: string; delay?: number }> = ({ icon, iconBg, title, sub, time, delay = 0 }) => (
    <div className="flex items-start gap-4 py-3 animate-slideInLeft" style={{ animationDelay: `${delay}ms` }}>
        <div className={`w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm`}>
            <Icon name={icon} className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{title}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{sub}</p>
        </div>
        <span className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0 mt-0.5">{time}</span>
    </div>
);

// ============================================================
// Project Progress Card  
// ============================================================
const ProjectCard: React.FC<{ project: Project; onClick: () => void; delay?: number }> = ({ project, onClick, delay = 0 }) => {
    const total = project.tasks.length;
    const done = project.tasks.filter(t => t.status === TaskStatus.Done).length;
    const progress = total === 0 ? 0 : Math.round((done / total) * 100);

    const statusColor = {
        [ProjectStatus.InProgress]: 'bg-sky-500',
        [ProjectStatus.Completed]: 'bg-green-500',
        [ProjectStatus.Planning]: 'bg-amber-500',
        [ProjectStatus.OnHold]: 'bg-slate-400',
    }[project.status] || 'bg-slate-400';

    const statusTextColor = {
        [ProjectStatus.InProgress]: 'text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-900/30',
        [ProjectStatus.Completed]: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30',
        [ProjectStatus.Planning]: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30',
        [ProjectStatus.OnHold]: 'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800',
    }[project.status] || 'text-slate-600 bg-slate-50';

    const formatBudget = (amount: number) => {
        if (amount >= 1_000_000_000) return `${(amount / 1_000_000_000).toFixed(1)} Mrd`;
        return `${(amount / 1_000_000).toFixed(0)} M`;
    };

    return (
        <div
            onClick={onClick}
            className="hover-lift cursor-pointer bg-white dark:bg-card-dark rounded-xl border border-slate-100 dark:border-slate-700 p-4 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all group animate-slideInCard"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-800 dark:text-slate-100 text-sm truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{project.name}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 truncate">{project.address}</p>
                </div>
                <span className={`ml-3 text-xs font-semibold px-2 py-1 rounded-full flex-shrink-0 ${statusTextColor}`}>
                    {project.status}
                </span>
            </div>
            
            <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>{done}/{total} tâches</span>
                    <span className="font-bold text-slate-700 dark:text-slate-300">{progress}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div
                        className={`h-full rounded-full ${statusColor} progress-bar-animated transition-all`}
                        style={{ '--progress-target': `${progress}%`, width: `${progress}%` } as React.CSSProperties}
                    />
                </div>
            </div>

            <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-50 dark:border-slate-800">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{formatBudget(project.budget)} FCFA</span>
                </p>
                <p className="text-xs text-slate-400 dark:text-slate-500">
                    Fin : {new Date(project.endDate).toLocaleDateString('fr-FR')}
                </p>
            </div>
        </div>
    );
};

// ============================================================
// Main Dashboard
// ============================================================
export const Dashboard: React.FC<DashboardProps> = ({ projects, onNavigate, onNewProject, userName }) => {
    const inProgressProjects = projects.filter(p => p.status === ProjectStatus.InProgress).length;
    const totalBudget = projects.reduce((acc, p) => acc + p.budget, 0);
    const tasksToDo = projects.flatMap(p => p.tasks).filter(t => t.status === TaskStatus.ToDo).length;
    const completedTasks = projects.flatMap(p => p.tasks).filter(t => t.status === TaskStatus.Done).length;

    const upcomingTasks = projects
        .flatMap(p => p.tasks.map(task => ({ ...task, projectName: p.name })))
        .filter(t => t.status !== TaskStatus.Done)
        .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
        .slice(0, 4);

    const performanceData = [
        { label: 'Jan', value: 15 }, { label: 'Fév', value: 25 },
        { label: 'Mar', value: 40 }, { label: 'Avr', value: 35 },
        { label: 'Mai', value: 50 }, { label: 'Juin', value: 70 },
        { label: 'Juil', value: 65 },
    ];

    const statusCounts = projects.reduce((acc, project) => {
        acc[project.status] = (acc[project.status] || 0) + 1;
        return acc;
    }, {} as Record<ProjectStatus, number>);

    const statusColors: Record<ProjectStatus, string> = {
        [ProjectStatus.InProgress]: '#3b82f6',
        [ProjectStatus.Completed]: '#22c55e',
        [ProjectStatus.Planning]: '#f59e0b',
        [ProjectStatus.OnHold]: '#64748b',
    };

    const doughnutData = (Object.keys(ProjectStatus) as Array<keyof typeof ProjectStatus>)
        .map(key => ProjectStatus[key])
        .filter(status => statusCounts[status] > 0)
        .map(status => ({
            label: status,
            value: statusCounts[status],
            color: statusColors[status] || '#9ca3af',
        }));

    const formatBudgetBig = (amount: number) => {
        if (amount >= 1_000_000_000) return `${(amount / 1_000_000_000).toFixed(1)} Mrd FCFA`;
        return `${(amount / 1_000_000).toFixed(1)} M FCFA`;
    };

    const activityFeed = [
        { icon: 'check', iconBg: 'bg-green-500', title: 'Vérification structurelle terminée', sub: 'Tour Administrative · Bureau Veritas', time: 'Il y a 2h' },
        { icon: 'cash', iconBg: 'bg-emerald-500', title: 'Acompte client reçu', sub: 'FAC-2024-001 · 319 M FCFA', time: 'Il y a 4h' },
        { icon: 'users', iconBg: 'bg-indigo-500', title: 'Équipe Alpha assignée', sub: 'Rénovation Tour Administrative', time: 'Il y a 1j' },
        { icon: 'report', iconBg: 'bg-pink-500', title: 'Rapport journalier généré', sub: 'Chantier "Le Futur" · 12 nov.', time: 'Il y a 1j' },
        { icon: 'calendar', iconBg: 'bg-amber-500', title: 'Permis de construire obtenu', sub: 'Siège Le Futur · Diamniadio', time: 'Il y a 2j' },
    ];

    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="animate-slideInDown">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-slate-800 dark:text-slate-100">
                            {greeting},&nbsp;
                            <span className="gradient-text">{userName || 'Utilisateur'}</span>&nbsp;👋
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">
                            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => onNavigate('AIAssistant')}
                            className="btn-glow flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold px-4 py-2.5 rounded-xl shadow-sm text-sm transition-all hover:shadow-indigo-500/30"
                        >
                            <span className="text-base">🤖</span>
                            Assistant IA
                        </button>
                        <button
                            onClick={onNewProject}
                            className="flex items-center gap-2 bg-white dark:bg-card-dark border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold px-4 py-2.5 rounded-xl shadow-sm text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                        >
                            <Icon name="plus" className="w-4 h-4" />
                            Nouveau Projet
                        </button>
                    </div>
                </div>
            </div>

            {/* KPI Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard title="Projets en cours" value={inProgressProjects} rawValue={inProgressProjects} percentage="+5.2%" isPositive={true} icon="briefcase" iconBg="bg-sky-500" delay={50} />
                <StatCard title="Budget Total" value={formatBudgetBig(totalBudget)} percentage="+12.5%" isPositive={true} icon="cash" iconBg="bg-emerald-500" delay={100} />
                <StatCard title="Tâches à faire" value={tasksToDo} rawValue={tasksToDo} percentage="-2.1%" isPositive={false} icon="clipboard-list" iconBg="bg-amber-500" delay={150} />
                <StatCard title="Tâches terminées" value={completedTasks} rawValue={completedTasks} percentage="+8.0%" isPositive={true} icon="check" iconBg="bg-indigo-500" delay={200} />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Line Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-card-dark p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 animate-slideInLeft delay-200">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Performance des Chantiers</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Avancement cumulé 2024 (en %)</p>
                        </div>
                        <span className="text-xs px-3 py-1.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-semibold flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                            En hausse
                        </span>
                    </div>
                    <div className="h-72">
                        <LineChart data={performanceData} />
                    </div>
                </div>

                {/* Right column */}
                <div className="space-y-5 animate-slideInRight delay-200">
                    {/* Donut chart */}
                    <div className="bg-white dark:bg-card-dark p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4">Répartition Projets</h3>
                        <div className="flex flex-col items-center gap-4">
                            <DoughnutChart data={doughnutData} />
                            <div className="w-full space-y-1.5">
                                {doughnutData.map(item => (
                                    <div key={item.label} className="flex items-center justify-between text-xs">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                                            <span className="text-slate-600 dark:text-slate-400">{item.label}</span>
                                        </div>
                                        <span className="font-bold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 px-2 py-0.5 rounded-full">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white dark:bg-card-dark p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                        <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-3">Actions Rapides</h3>
                        <div className="space-y-2">
                            {[
                                { label: 'Nouveau Devis', icon: 'clipboard-list', page: 'Devis' as Page, bg: 'bg-indigo-600 hover:bg-indigo-700' },
                                { label: 'Rapport Quotidien', icon: 'report', page: 'DailyReportGenerator' as Page, bg: 'bg-pink-600 hover:bg-pink-700' },
                                { label: 'Portail Client', icon: 'users', page: 'ClientPortal' as Page, bg: 'bg-emerald-600 hover:bg-emerald-700' },
                            ].map(({ label, icon, page, bg }) => (
                                <button
                                    key={page}
                                    onClick={() => onNavigate(page)}
                                    className={`btn-ripple w-full text-left flex items-center ${bg} text-white font-semibold px-4 py-3 rounded-xl shadow-sm transition-all hover:shadow-md text-sm`}
                                >
                                    <Icon name={icon} className="w-4 h-4 mr-3 flex-shrink-0" />
                                    {label}
                                    <Icon name="arrowRight" className="w-4 h-4 ml-auto opacity-60" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row: Projects + Tasks + Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Active Projects mini-cards */}
                <div className="lg:col-span-2 space-y-4 animate-slideInUp delay-300">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Chantiers Actifs</h3>
                        <button onClick={() => onNavigate('Projects')} className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium flex items-center gap-1">
                            Voir tous <Icon name="arrowRight" className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {projects.slice(0, 4).map((p, idx) => (
                            <ProjectCard
                                key={p.id}
                                project={p}
                                onClick={() => onNavigate('Projects')}
                                delay={idx * 80}
                            />
                        ))}
                    </div>
                </div>

                {/* Activité Récente */}
                <div className="bg-white dark:bg-card-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 p-5 animate-slideInRight delay-300">
                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-3">Activité Récente</h3>
                    <div className="divide-y divide-slate-50 dark:divide-slate-800">
                        {activityFeed.map((item, idx) => (
                            <ActivityItem key={idx} {...item} delay={idx * 60} />
                        ))}
                    </div>
                    <button
                        onClick={() => onNavigate('Reports')}
                        className="w-full mt-4 py-2 text-sm text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-xl transition-colors font-medium"
                    >
                        Voir tous les rapports →
                    </button>
                </div>
            </div>

            {/* Upcoming Tasks */}
            <div className="bg-white dark:bg-card-dark rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden animate-slideInUp delay-400">
                <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">Tâches à Venir</h3>
                    <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 font-semibold px-3 py-1 rounded-full">
                        {upcomingTasks.length} urgentes
                    </span>
                </div>
                {upcomingTasks.length > 0 ? (
                    <div className="divide-y divide-slate-50 dark:divide-slate-800">
                        {upcomingTasks.map((task, idx) => (
                            <div
                                key={task.id}
                                className="flex items-center justify-between px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors animate-slideInLeft"
                                style={{ animationDelay: `${idx * 60 + 400}ms` }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${task.status === TaskStatus.InProgress ? 'bg-sky-500 animate-pulse' : 'bg-amber-400'}`} />
                                    <div>
                                        <p className="font-semibold text-sm text-slate-800 dark:text-slate-200">{task.title}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{task.projectName} · {task.assignedTo}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                                        task.status === TaskStatus.InProgress
                                            ? 'bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300'
                                            : 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
                                    }`}>{task.status}</span>
                                    <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                                        {new Date(task.dueDate).toLocaleDateString('fr-FR')}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-16 text-center text-slate-500 dark:text-slate-400">
                        <div className="w-14 h-14 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center mx-auto mb-3 animate-float">
                            <Icon name="check" className="w-7 h-7 text-green-500" />
                        </div>
                        <p className="font-semibold text-slate-700 dark:text-slate-300">Tout est à jour !</p>
                        <p className="text-sm mt-1">Aucune tâche en attente.</p>
                    </div>
                )}
            </div>
        </div>
    );
};
