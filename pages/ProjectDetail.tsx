import React, { useState, useRef, useEffect } from 'react';
import type { Project, Task, Document, Team, TeamMember, Page } from '../types';
import { ProjectStatus, TaskStatus } from '../types';
import { Icon } from '../components/Icon';
import { TaskFormModal } from '../components/TaskFormModal';
import { ReportGenerationModal } from '../components/ReportGenerationModal';
import { useToast } from '../contexts/ToastContext';
import { useConfirmation } from '../contexts/ConfirmationContext';

interface ProjectDetailProps {
    project: Project;
    onBack: () => void;
    setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
    teams: Team[];
    setTeams: React.Dispatch<React.SetStateAction<Team[]>>;
    teamMembers: TeamMember[];
    onEditProject: () => void;
    onDeleteProject: () => void;
    onNavigate: (page: Page) => void;
}

// ============================================================
// Team Assignment Modal
// ============================================================
const TeamAssignmentModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    teams: Team[];
    currentTeamId?: string;
    onAssign: (teamId: string) => void;
}> = ({ isOpen, onClose, teams, currentTeamId, onAssign }) => {
    const [selectedTeamId, setSelectedTeamId] = useState(currentTeamId || '');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedTeamId) {
            onAssign(selectedTeamId);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex justify-center items-center p-4" onClick={onClose}>
            <div className="bg-white dark:bg-card-dark rounded-xl shadow-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Assigner une équipe</h3>
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Choisir une équipe</label>
                        <select
                            value={selectedTeamId}
                            onChange={(e) => setSelectedTeamId(e.target.value)}
                            className="w-full p-2 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg dark:text-white focus:ring-indigo-500 focus:border-indigo-500"
                            required
                        >
                            <option value="">-- Sélectionner --</option>
                            {teams.map(team => (
                                <option key={team.id} value={team.id}>
                                    {team.name} {team.projectId && team.projectId !== currentTeamId ? '(Déjà assignée)' : ''}
                                </option>
                            ))}
                        </select>
                        <p className="text-xs text-slate-500 mt-2">
                            Note : Si l'équipe sélectionnée est déjà sur un autre chantier, elle sera déplacée sur celui-ci.
                        </p>
                    </div>
                    <div className="flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">Annuler</button>
                        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">Assigner</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// ============================================================
// Circular Progress Ring
// ============================================================
const ProgressRing: React.FC<{ progress: number; size?: number; strokeWidth?: number }> = ({ progress, size = 100, strokeWidth = 10 }) => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => { const t = setTimeout(() => setMounted(true), 100); return () => clearTimeout(t); }, []);
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (Math.min(progress, 100) / 100) * circumference;

    return (
        <div className="progress-ring-container" style={{ width: size, height: size }}>
            <svg width={size} height={size}>
                <circle className="progress-ring-bg" cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth} />
                <circle
                    className="progress-ring-fill"
                    cx={size / 2} cy={size / 2} r={radius}
                    stroke={progress >= 75 ? '#10B981' : progress >= 40 ? '#6366F1' : '#F59E0B'}
                    strokeDasharray={circumference}
                    strokeDashoffset={mounted ? offset : circumference}
                />
            </svg>
            <div className="progress-ring-text">
                <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{progress}</span>
                <span className="text-xs text-slate-400 dark:text-slate-500">%</span>
            </div>
        </div>
    );
};

// ============================================================
// Task status helpers
// ============================================================
const getStatusClass = (status: ProjectStatus) => {
    switch (status) {
        case ProjectStatus.InProgress: return { bg: 'bg-sky-100 dark:bg-sky-900/50', text: 'text-sky-800 dark:text-sky-300', border: 'border-sky-200 dark:border-sky-800' };
        case ProjectStatus.Completed: return { bg: 'bg-green-100 dark:bg-green-900/50', text: 'text-green-800 dark:text-green-300', border: 'border-green-200 dark:border-green-800' };
        case ProjectStatus.Planning: return { bg: 'bg-amber-100 dark:bg-amber-900/50', text: 'text-amber-800 dark:text-amber-300', border: 'border-amber-200 dark:border-amber-800' };
        case ProjectStatus.OnHold: return { bg: 'bg-slate-100 dark:bg-slate-700/50', text: 'text-slate-800 dark:text-slate-300', border: 'border-slate-200 dark:border-slate-600' };
        default: return { bg: 'bg-gray-100', text: 'text-gray-800', border: 'border-gray-200' };
    }
};

const getTaskStatusClass = (status: TaskStatus) => {
    switch (status) {
        case TaskStatus.Done: return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-200 dark:border-green-800';
        case TaskStatus.InProgress: return 'bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800';
        case TaskStatus.ToDo: return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700';
        default: return 'bg-gray-100 text-gray-800';
    }
};

// ============================================================
// TaskRow component
// ============================================================
const TaskRow: React.FC<{ task: Task, onEdit: () => void, onDelete: () => void }> = ({ task, onEdit, onDelete }) => (
    <div className="group flex items-center justify-between p-4 bg-white dark:bg-card-dark border border-slate-100 dark:border-slate-700 rounded-xl hover:shadow-md transition-all mb-3">
        <div className="flex items-center gap-4 min-w-0">
            <div className={`w-2 h-12 rounded-full shrink-0 ${task.status === TaskStatus.Done ? 'bg-green-500' :
                task.status === TaskStatus.InProgress ? 'bg-sky-500' : 'bg-slate-300'
                }`}></div>
            <div className="min-w-0">
                <h4 className="font-semibold text-slate-800 dark:text-slate-100 truncate pr-4">{task.title}</h4>
                <div className="flex items-center gap-3 mt-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                        <Icon name="calendar" className="w-3 h-3" />
                        {new Date(task.dueDate).toLocaleDateString('fr-FR')}
                    </span>
                    <span className="flex items-center gap-1">
                        <Icon name="users" className="w-3 h-3" />
                        {task.assignedTo}
                    </span>
                </div>
            </div>
        </div>
        <div className="flex items-center gap-4 ml-4 shrink-0">
            <span className={`px-3 py-1 text-xs font-bold rounded-full ${getTaskStatusClass(task.status)}`}>
                {task.status}
            </span>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={onEdit} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
                    <Icon name="pencil" className="w-4 h-4" />
                </button>
                <button onClick={onDelete} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                    <Icon name="trash" className="w-4 h-4" />
                </button>
            </div>
        </div>
    </div>
);

// ============================================================
// TeamCard component
// ============================================================
const TeamCard: React.FC<{ team: Team, members: TeamMember[], leader?: TeamMember, onUnassign: () => void, onChangeTeam: () => void, onNavigate: (page: Page) => void }> = ({ team, members, leader, onUnassign, onChangeTeam, onNavigate }) => {
    return (
        <div className="bg-white dark:bg-card-dark rounded-xl shadow-sm border border-slate-100 dark:border-slate-700/50 p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-slate-100 dark:border-slate-700 pb-6">
                <div className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onNavigate('Team')}>
                    <div className="p-3 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                        <Icon name="team" className="w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                            {team.name}
                            <Icon name="arrowRight" className="w-4 h-4 text-slate-400" />
                        </h3>
                        <p className="text-slate-500 dark:text-slate-400 text-sm">Équipe assignée au chantier</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button onClick={onChangeTeam} className="flex items-center px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <Icon name="pencil" className="w-4 h-4 mr-2" />Changer
                    </button>
                    <button onClick={onUnassign} className="flex items-center px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 hover:border-red-200 dark:hover:border-red-800 transition-colors">
                        <Icon name="logout" className="w-4 h-4 mr-2" />Retirer
                    </button>
                </div>
            </div>
            <div className="space-y-6">
                <div>
                    <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Chef d'équipe</h4>
                    {leader ? (
                        <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700">
                            <img src={leader.avatarUrl} alt={leader.name} className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-slate-600" />
                            <div>
                                <p className="font-bold text-slate-800 dark:text-slate-200">{leader.name}</p>
                                <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">{leader.role}</p>
                                <div className="flex gap-3 mt-1 text-xs text-slate-500 dark:text-slate-400">
                                    <span className="flex items-center gap-1"><Icon name="phone" className="w-3 h-3" /> {leader.phone}</span>
                                    <span className="flex items-center gap-1"><Icon name="mail" className="w-3 h-3" /> {leader.email}</span>
                                </div>
                            </div>
                        </div>
                    ) : (<p className="text-sm text-slate-400 italic">Aucun chef désigné</p>)}
                </div>
                <div>
                    <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Membres ({members.length})</h4>
                    {members.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {members.map(member => (
                                <div key={member.id} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                                    <img src={member.avatarUrl} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
                                    <div>
                                        <p className="font-medium text-slate-800 dark:text-slate-200">{member.name}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{member.role}</p>
                                    </div>
                                    <div className="ml-auto flex gap-2">
                                        <a href={`tel:${member.phone}`} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-full transition-colors">
                                            <span className="material-symbols-outlined text-lg">call</span>
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (<p className="text-sm text-slate-400 italic">Aucun membre dans cette équipe.</p>)}
                </div>
            </div>
        </div>
    );
};

// ============================================================
// Mini Activity Chart (right panel)
// ============================================================
const ActivityChart: React.FC<{ data: { label: string; done: number; inProgress: number; todo: number }[] }> = ({ data }) => {
    const maxVal = Math.max(...data.flatMap(d => [d.done + d.inProgress + d.todo]), 1);
    const barMaxH = 80;
    return (
        <div className="flex items-end justify-between gap-2 h-24 mt-2">
            {data.map((d, i) => {
                const total = d.done + d.inProgress + d.todo;
                const h = (total / maxVal) * barMaxH;
                const doneH = total > 0 ? (d.done / total) * h : 0;
                const progH = total > 0 ? (d.inProgress / total) * h : 0;
                const todoH = total > 0 ? (d.todo / total) * h : 0;
                return (
                    <div key={i} className="flex flex-col items-center gap-1 flex-1">
                        <div className="flex flex-col-reverse w-full max-w-[14px] rounded-t overflow-hidden" style={{ height: h }}>
                            <div className="bg-green-400 rounded-t-sm" style={{ height: doneH, animationDelay: `${i * 80}ms` }} />
                            <div className="bg-sky-400" style={{ height: progH }} />
                            <div className="bg-slate-200 dark:bg-slate-600" style={{ height: todoH }} />
                        </div>
                        <span className="text-[9px] text-slate-400 dark:text-slate-500">{d.label}</span>
                    </div>
                );
            })}
        </div>
    );
};

// ============================================================
// Format helpers
// ============================================================
const formatBudget = (amount: number) => {
    if (amount >= 1_000_000_000) return `${(amount / 1_000_000_000).toFixed(1)} Mrd`;
    if (amount >= 1_000_000) return `${(amount / 1_000_000).toFixed(1)}M`;
    if (amount >= 1_000) return `${(amount / 1_000).toFixed(0)}K`;
    return amount.toLocaleString('fr-FR');
};

// ============================================================
// MAIN COMPONENT
// ============================================================
export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack, setProjects, teams, setTeams, teamMembers, onEditProject, onDeleteProject, onNavigate }) => {
    const { showToast } = useToast();
    const { requestConfirmation } = useConfirmation();
    const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'team' | 'documents' | 'reports'>('overview');
    const [isTaskModalOpen, setTaskModalOpen] = useState(false);
    const [isAssignModalOpen, setAssignModalOpen] = useState(false);
    const [isReportModalOpen, setReportModalOpen] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const statusClasses = getStatusClass(project.status);

    // Progression
    const totalTasks = project.tasks.length;
    const completedTasks = project.tasks.filter(t => t.status === TaskStatus.Done).length;
    const inProgressTasks = project.tasks.filter(t => t.status === TaskStatus.InProgress).length;
    const todoTasks = project.tasks.filter(t => t.status === TaskStatus.ToDo).length;
    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    // Budget simulated breakdown
    const budgetSpent = Math.round(project.budget * (progress / 100) * 0.9);
    const budgetRemaining = project.budget - budgetSpent;
    const budgetSpentPercent = project.budget > 0 ? Math.round((budgetSpent / project.budget) * 100) : 0;

    // Days remaining
    const today = new Date();
    const endDate = new Date(project.endDate);
    const startDate = new Date(project.startDate);
    const totalDays = Math.max(1, Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)));
    const daysRemaining = Math.max(0, Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
    const isOverdue = today > endDate && project.status !== ProjectStatus.Completed;

    // Overdue tasks (alerts)
    const overdueTasks = project.tasks.filter(t => {
        if (t.status === TaskStatus.Done) return false;
        return new Date(t.dueDate) < today;
    });

    // Team
    const assignedTeam = teams.find(t => t.projectId === project.id);
    const teamLeader = assignedTeam ? teamMembers.find(m => m.id === assignedTeam.leaderId) : undefined;
    const teamMembersList = assignedTeam
        ? assignedTeam.memberIds.map(id => teamMembers.find(m => m.id === id)).filter(Boolean) as TeamMember[]
        : [];
    const teamSize = teamMembersList.length + (teamLeader ? 1 : 0);

    // Activity chart data (simulated weekly breakdown)
    const activityData = [
        { label: 'S1', done: Math.max(1, Math.round(completedTasks * 0.2)), inProgress: Math.round(inProgressTasks * 0.3), todo: Math.round(todoTasks * 0.5) },
        { label: 'S2', done: Math.max(1, Math.round(completedTasks * 0.3)), inProgress: Math.round(inProgressTasks * 0.4), todo: Math.round(todoTasks * 0.3) },
        { label: 'S3', done: Math.max(1, Math.round(completedTasks * 0.5)), inProgress: Math.round(inProgressTasks * 0.3), todo: Math.round(todoTasks * 0.2) },
        { label: 'S4', done: completedTasks, inProgress: inProgressTasks, todo: todoTasks },
    ];

    // --- Handlers (preserved from original) ---
    const handleAssignTeam = (teamId: string) => {
        setTeams(prevTeams => prevTeams.map(team => {
            if (team.id === teamId) return { ...team, projectId: project.id };
            if (team.projectId === project.id) return { ...team, projectId: undefined };
            return team;
        }));
        showToast('Équipe assignée avec succès', 'success');
    };

    const handleUnassignTeam = () => {
        if (!assignedTeam) return;
        requestConfirmation(
            () => {
                setTeams(prevTeams => prevTeams.map(team => {
                    if (team.id === assignedTeam.id) return { ...team, projectId: undefined };
                    return team;
                }));
                showToast('Équipe retirée du chantier', 'success');
            },
            { title: "Retirer l'équipe ?", message: `Voulez-vous vraiment retirer l'équipe "${assignedTeam.name}" de ce chantier ?`, isDangerous: true }
        );
    };

    const handleUpdateProject = (updatedProjectData: Project) => {
        setProjects(prev => prev.map(p => p.id === updatedProjectData.id ? updatedProjectData : p));
    };

    const handleTaskModalOpen = (task?: Task) => {
        setTaskToEdit(task || null);
        setTaskModalOpen(true);
    };

    const handleTaskSubmit = (taskData: Omit<Task, 'id'> | Task) => {
        let updatedTasks: Task[];
        if ('id' in taskData) {
            updatedTasks = project.tasks.map(t => t.id === taskData.id ? taskData : t);
            showToast('Tâche mise à jour', 'success');
        } else {
            const newTask: Task = { ...taskData, id: `task-${Date.now()}` };
            updatedTasks = [...project.tasks, newTask];
            showToast('Tâche créée', 'success');
        }
        handleUpdateProject({ ...project, tasks: updatedTasks });
    };

    const handleTaskDelete = (taskId: string) => {
        requestConfirmation(
            () => {
                handleUpdateProject({ ...project, tasks: project.tasks.filter(t => t.id !== taskId) });
                showToast('Tâche supprimée', 'success');
            },
            { title: "Supprimer la tâche ?", message: "Êtes-vous sûr de vouloir supprimer cette tâche ?", isDangerous: true }
        );
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                const isImage = file.type.startsWith('image/');
                const newDoc: Document = {
                    id: `doc-${Date.now()}`, name: file.name, type: isImage ? 'image' : 'pdf',
                    url: reader.result as string, uploadedAt: new Date().toISOString().split('T')[0],
                    size: `${(file.size / 1024 / 1024).toFixed(2)} MB`
                };
                handleUpdateProject({ ...project, documents: [...project.documents, newDoc] });
                showToast('Fichier ajouté avec succès', 'success');
            };
            reader.readAsDataURL(file);
        }
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleDeleteDocument = (docId: string) => {
        requestConfirmation(
            () => {
                handleUpdateProject({ ...project, documents: project.documents.filter(d => d.id !== docId) });
                showToast('Fichier supprimé', 'success');
            },
            { title: "Supprimer le fichier ?", message: "Voulez-vous vraiment supprimer ce fichier ?", isDangerous: true }
        );
    };

    const handleSaveReport = (document: Document) => {
        handleUpdateProject({ ...project, documents: [...project.documents, document] });
        showToast('Rapport enregistré avec succès', 'success');
    };

    // --- Tab Navigation Config ---
    const tabs = [
        { id: 'overview' as const, label: "Vue d'ensemble", icon: 'dashboard' },
        { id: 'tasks' as const, label: 'Tâches', icon: 'clipboard-list' },
        { id: 'team' as const, label: 'Équipe', icon: 'team' },
        { id: 'documents' as const, label: 'Documents', icon: 'archive' },
        { id: 'reports' as const, label: 'Rapports', icon: 'report' },
    ];

    // ============================================================
    // TAB CONTENT RENDERER
    // ============================================================
    const renderTabContent = () => {
        switch (activeTab) {
            case 'overview':
                return (
                    <div className="space-y-5 animate-fadeIn">
                        {/* Progress + status */}
                        <div className="panel-card">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Progression du chantier</h3>
                                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Basé sur les tâches terminées</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusClasses.bg} ${statusClasses.text} ${statusClasses.border}`}>
                                    {project.status}
                                </span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                                <div
                                    className="h-full rounded-full bg-indigo-500 transition-all duration-700"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                            <div className="flex justify-between mt-2 text-xs text-slate-400 dark:text-slate-500">
                                <span>{completedTasks}/{totalTasks} tâches</span>
                                <span className="font-bold text-indigo-600 dark:text-indigo-400">{progress}%</span>
                            </div>
                        </div>

                        {/* Key metrics */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="panel-card">
                                <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Chef de Projet</p>
                                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{project.manager}</p>
                            </div>
                            <div className="panel-card">
                                <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Budget</p>
                                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{formatBudget(project.budget)} FCFA</p>
                            </div>
                            <div className="panel-card">
                                <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Date de début</p>
                                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{new Date(project.startDate).toLocaleDateString('fr-FR')}</p>
                            </div>
                            <div className="panel-card">
                                <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Date de fin</p>
                                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{new Date(project.endDate).toLocaleDateString('fr-FR')}</p>
                                {isOverdue && <p className="text-xs text-red-500 font-medium mt-0.5">En retard</p>}
                            </div>
                        </div>

                        {/* Recent tasks */}
                        {project.tasks.length > 0 && (
                            <div className="panel-card">
                                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-3">Dernières tâches</h3>
                                {project.tasks.slice(0, 3).map(task => (
                                    <div key={task.id} className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-800 last:border-b-0">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${task.status === TaskStatus.Done ? 'bg-green-500' : task.status === TaskStatus.InProgress ? 'bg-sky-500' : 'bg-slate-300'}`} />
                                            <span className="text-sm text-slate-700 dark:text-slate-300 truncate">{task.title}</span>
                                        </div>
                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ml-2 ${getTaskStatusClass(task.status)}`}>{task.status}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            case 'tasks':
                return (
                    <div className="space-y-4 animate-fadeIn">
                        <div className="flex justify-between items-center panel-card !py-3">
                            <div>
                                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Tâches du projet</h3>
                                <p className="text-xs text-slate-400">{project.tasks.length} tâches • {completedTasks} terminées</p>
                            </div>
                            <button onClick={() => handleTaskModalOpen()} className="flex items-center bg-indigo-600 text-white font-semibold px-3 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm">
                                <Icon name="plus" className="w-4 h-4 mr-1.5" />Ajouter
                            </button>
                        </div>
                        {project.tasks.length > 0 ? (
                            project.tasks.map(task => (
                                <TaskRow key={task.id} task={task} onEdit={() => handleTaskModalOpen(task)} onDelete={() => handleTaskDelete(task.id)} />
                            ))
                        ) : (
                            <div className="panel-card p-12 text-center border border-dashed border-slate-300 dark:border-slate-700">
                                <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <Icon name="clipboard-list" className="w-7 h-7 text-slate-400" />
                                </div>
                                <h3 className="text-base font-medium text-slate-900 dark:text-slate-100">Aucune tâche</h3>
                                <p className="text-slate-500 text-sm mt-1 mb-4">Commencez par ajouter des tâches.</p>
                                <button onClick={() => handleTaskModalOpen()} className="text-indigo-600 font-semibold hover:underline text-sm">Créer une tâche</button>
                            </div>
                        )}
                    </div>
                );
            case 'team':
                return (
                    <div className="space-y-4 animate-fadeIn">
                        {assignedTeam ? (
                            <TeamCard team={assignedTeam} members={teamMembersList} leader={teamLeader} onUnassign={handleUnassignTeam} onChangeTeam={() => setAssignModalOpen(true)} onNavigate={onNavigate} />
                        ) : (
                            <div className="panel-card p-12 text-center border border-dashed border-slate-300 dark:border-slate-700">
                                <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <Icon name="team" className="w-7 h-7 text-slate-400" />
                                </div>
                                <h3 className="text-base font-medium text-slate-900 dark:text-slate-100">Aucune équipe assignée</h3>
                                <p className="text-slate-500 text-sm mt-1 mb-4">Assignez une équipe pour gérer ce chantier.</p>
                                <button onClick={() => setAssignModalOpen(true)} className="inline-flex items-center bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700 text-sm">
                                    <Icon name="plus" className="w-4 h-4 mr-1.5" />Assigner
                                </button>
                            </div>
                        )}
                    </div>
                );
            case 'documents': {
                const images = project.documents.filter(d => d.type === 'image');
                const files = project.documents.filter(d => d.type !== 'image');
                return (
                    <div className="space-y-5 animate-fadeIn">
                        <div className="flex justify-between items-center">
                            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Documents & Photos</h3>
                            <div>
                                <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*,application/pdf" />
                                <button onClick={() => fileInputRef.current?.click()} className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 rounded-lg font-semibold text-sm flex items-center">
                                    <Icon name="upload" className="w-4 h-4 mr-1.5" />Ajouter
                                </button>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Photos ({images.length})</h4>
                            {images.length > 0 ? (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                    {images.map(img => (
                                        <div key={img.id} className="group relative aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                                            <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                <a href={img.url} target="_blank" rel="noreferrer" className="p-2 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/40">
                                                    <Icon name="visibility" className="w-5 h-5" />
                                                </a>
                                                <button onClick={() => handleDeleteDocument(img.id)} className="p-2 bg-white/20 backdrop-blur rounded-full text-white hover:bg-red-500/60">
                                                    <Icon name="trash" className="w-5 h-5" />
                                                </button>
                                            </div>
                                            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                                                <p className="text-xs text-white truncate">{img.name}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (<div className="p-6 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-center text-slate-500 text-sm">Aucune photo</div>)}
                        </div>
                        <div>
                            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Fichiers ({files.length})</h4>
                            {files.length > 0 ? (
                                <div className="panel-card !p-0 overflow-hidden">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700">
                                            <tr>
                                                <th className="p-3 font-semibold text-slate-600 dark:text-slate-300">Nom</th>
                                                <th className="p-3 font-semibold text-slate-600 dark:text-slate-300">Date</th>
                                                <th className="p-3 text-right font-semibold text-slate-600 dark:text-slate-300">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                                            {files.map(file => (
                                                <tr key={file.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                                    <td className="p-3 flex items-center gap-2">
                                                        <Icon name="report" className="w-4 h-4 text-red-500" />
                                                        <span className="text-slate-800 dark:text-slate-200 font-medium truncate">{file.name}</span>
                                                    </td>
                                                    <td className="p-3 text-slate-500">{new Date(file.uploadedAt).toLocaleDateString('fr-FR')}</td>
                                                    <td className="p-3 text-right">
                                                        <button onClick={() => handleDeleteDocument(file.id)} className="text-slate-400 hover:text-red-600 transition-colors">
                                                            <Icon name="trash" className="w-4 h-4" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (<div className="p-6 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl text-center text-slate-500 text-sm">Aucun fichier</div>)}
                        </div>
                    </div>
                );
            }
            case 'reports': {
                const reports = project.documents.filter(d => d.name.startsWith('Rapport_') || d.name.includes('.md'));
                return (
                    <div className="space-y-4 animate-fadeIn">
                        <div className="flex justify-between items-center panel-card !py-3">
                            <div>
                                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Rapports</h3>
                                <p className="text-xs text-slate-400">{reports.length} rapports</p>
                            </div>
                            <button onClick={() => setReportModalOpen(true)} className="flex items-center bg-indigo-600 text-white font-semibold px-3 py-2 rounded-lg hover:bg-indigo-700 text-sm">
                                <Icon name="plus" className="w-4 h-4 mr-1.5" />Nouveau
                            </button>
                        </div>
                        {reports.length > 0 ? (
                            <div className="grid grid-cols-1 gap-3">
                                {reports.map(report => (
                                    <div key={report.id} className="panel-card group flex items-center gap-4">
                                        <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                                            <Icon name="report" className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100 truncate">{report.name.replace('.md', '').replace(/_/g, ' ')}</h4>
                                            <p className="text-xs text-slate-400">{new Date(report.uploadedAt).toLocaleDateString('fr-FR')} • {report.size}</p>
                                        </div>
                                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <a href={report.url} download={report.name} className="p-2 text-slate-400 hover:text-indigo-600 rounded-lg transition-colors">
                                                <Icon name="archive" className="w-4 h-4" />
                                            </a>
                                            <button onClick={() => handleDeleteDocument(report.id)} className="p-2 text-slate-400 hover:text-red-600 rounded-lg transition-colors">
                                                <Icon name="trash" className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="panel-card p-12 text-center border border-dashed border-slate-300 dark:border-slate-700">
                                <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <Icon name="report" className="w-7 h-7 text-slate-400" />
                                </div>
                                <h3 className="text-base font-medium text-slate-900 dark:text-slate-100">Aucun rapport</h3>
                                <p className="text-slate-500 text-sm mt-1 mb-4">Générez votre premier rapport.</p>
                                <button onClick={() => setReportModalOpen(true)} className="text-indigo-600 font-semibold hover:underline text-sm">Créer un rapport</button>
                            </div>
                        )}
                    </div>
                );
            }
            default: return null;
        }
    };

    // ============================================================
    // MAIN RENDER — 3-COLUMN MONITORING LAYOUT
    // ============================================================
    return (
        <>
            <TaskFormModal isOpen={isTaskModalOpen} onClose={() => setTaskModalOpen(false)} onSubmit={handleTaskSubmit} taskToEdit={taskToEdit} />
            <TeamAssignmentModal isOpen={isAssignModalOpen} onClose={() => setAssignModalOpen(false)} teams={teams} currentTeamId={assignedTeam?.id} onAssign={handleAssignTeam} />
            <ReportGenerationModal isOpen={isReportModalOpen} onClose={() => setReportModalOpen(false)} project={project} onSave={handleSaveReport} />

            <div className="h-full flex flex-col lg:flex-row gap-4 animate-fadeIn">

                {/* ===================== LEFT PANEL ===================== */}
                <div className="w-full lg:w-[280px] flex-shrink-0 space-y-4 lg:overflow-y-auto lg:max-h-[calc(100vh-120px)] panel-scroll">

                    {/* Circular Progress */}
                    <div className="panel-card flex flex-col items-center" style={{ background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)' }}>
                        <div className="flex items-center justify-between w-full mb-3">
                            <div>
                                <h3 className="text-sm font-bold text-white">Avancement</h3>
                                <p className="text-xs text-indigo-200">Mise à jour en temps réel</p>
                            </div>
                        </div>
                        <ProgressRing progress={progress} size={110} strokeWidth={10} />
                    </div>

                    {/* 2x2 Stat Grid */}
                    <div className="panel-card">
                        <div className="grid grid-cols-2 gap-2">
                            <div className="stat-grid-cell" style={{ background: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)', borderColor: '#F59E0B' }}>
                                <p className="text-xs text-amber-600">Budget</p>
                                <p className="text-base font-bold text-amber-800">{formatBudget(project.budget)}</p>
                                <p className="text-[10px] text-amber-500">FCFA</p>
                            </div>
                            <div className="stat-grid-cell" style={{ background: 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)', borderColor: '#10B981' }}>
                                <p className="text-xs text-emerald-600">Dépensé</p>
                                <p className="text-base font-bold text-emerald-800">{formatBudget(budgetSpent)}</p>
                                <p className="text-[10px] text-emerald-500">FCFA</p>
                            </div>
                            <div className="stat-grid-cell stat-grid-cell--active">
                                <p className="text-xs text-indigo-500 dark:text-indigo-400">Restant</p>
                                <p className="text-base font-bold text-indigo-600 dark:text-indigo-300">{formatBudget(budgetRemaining)}</p>
                                <p className="text-[10px] text-indigo-400">FCFA</p>
                            </div>
                            <div className="stat-grid-cell" style={{ background: 'linear-gradient(135deg, #CFFAFE 0%, #A5F3FC 100%)', borderColor: '#06B6D4' }}>
                                <p className="text-xs text-cyan-600">Effectif</p>
                                <p className="text-base font-bold text-cyan-800">{teamSize}</p>
                                <p className="text-[10px] text-cyan-500">personnes</p>
                            </div>
                        </div>
                    </div>

                    {/* Alerts */}
                    <div className="panel-card" style={{ background: overdueTasks.length > 0 ? 'linear-gradient(135deg, #FFF1F2 0%, #FFE4E6 100%)' : undefined, borderLeft: overdueTasks.length > 0 ? '3px solid #EF4444' : undefined }}>
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                                Alertes ({overdueTasks.length})
                            </h3>
                            {overdueTasks.length > 0 && (
                                <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                                    {overdueTasks.length}
                                </span>
                            )}
                        </div>
                        {overdueTasks.length > 0 ? (
                            overdueTasks.slice(0, 3).map(task => (
                                <div key={task.id} className="alert-item">
                                    <div className="alert-item-icon bg-red-50 dark:bg-red-900/20 text-red-500">
                                        <Icon name="warning" className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{task.title}</p>
                                        <p className="text-xs text-slate-400">En retard</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p className="text-xs text-slate-400 italic">Aucune alerte active ✓</p>
                        )}
                    </div>

                    {/* Key Indicators */}
                    <div className="panel-card" style={{ background: 'linear-gradient(135deg, #312E81 0%, #4338CA 100%)' }}>
                        <h3 className="text-sm font-bold text-white mb-4">Indicateurs Clés</h3>
                        <div className="flex justify-around">
                            <div className="flex flex-col items-center gap-1">
                                <div className="indicator-circle indicator-circle--green">
                                    <span className="text-lg font-bold text-white">{completedTasks}</span>
                                </div>
                                <span className="text-[10px] text-indigo-200 text-center mt-1">Tâches<br/>Terminées</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                                <div className="indicator-circle indicator-circle--blue">
                                    <span className="text-lg font-bold text-white">{teamSize}</span>
                                </div>
                                <span className="text-[10px] text-indigo-200 text-center mt-1">Taille<br/>Équipe</span>
                            </div>
                            <div className="flex flex-col items-center gap-1">
                                <div className={`indicator-circle ${isOverdue ? 'indicator-circle--amber' : 'indicator-circle--green'}`}>
                                    <span className="text-lg font-bold text-white">{daysRemaining}</span>
                                </div>
                                <span className="text-[10px] text-indigo-200 text-center mt-1">Jours<br/>Restants</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ===================== CENTER PANEL ===================== */}
                <div className="flex-1 flex flex-col min-w-0 space-y-4 lg:overflow-y-auto lg:max-h-[calc(100vh-120px)] panel-scroll">

                    {/* Project Header */}
                    <div className="panel-card">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-500 dark:text-slate-400 flex-shrink-0">
                                    <Icon name="arrowLeft" className="w-5 h-5" />
                                </button>
                                <div>
                                    <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">{project.name}</h1>
                                    <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                                        <Icon name="pin_drop" className="w-3 h-3" />
                                        <span>{project.address}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${statusClasses.bg} ${statusClasses.text} ${statusClasses.border}`}>
                                    {project.status}
                                </span>
                                <button onClick={onEditProject} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors text-slate-500">
                                    <Icon name="pencil" className="w-4 h-4" />
                                </button>
                                <button onClick={onDeleteProject} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors text-red-500">
                                    <Icon name="trash" className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="panel-card !p-0 overflow-hidden">
                        <div className="h-40 sm:h-52 lg:h-60 w-full relative">
                            {project.featuredImage ? (
                                <img src={project.featuredImage} alt={project.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-600">
                                    <div className="text-center">
                                        <Icon name="briefcase" className="w-16 h-16 text-white/20 mx-auto" />
                                        <p className="text-white/40 text-sm mt-2 font-medium">Photo du chantier</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Project Info Card */}
                    <div className="panel-card">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                            <div className="flex-1 min-w-0">
                                <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{project.name}</h2>
                                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">ID: {project.id}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                                <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{formatBudget(project.budget)}</p>
                                <p className="text-xs text-slate-400">FCFA</p>
                            </div>
                        </div>
                        <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                            <div>
                                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Responsable</p>
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{project.manager}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Début</p>
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{new Date(project.startDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-400 uppercase tracking-wide">Adresse</p>
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 mt-0.5">{project.address}</p>
                            </div>
                        </div>
                    </div>

                    {/* Tab Navigation (icon bar matching screenshot) */}
                    <div className="panel-card !py-2 !px-3">
                        <div className="flex items-center justify-center gap-2">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`tab-icon-btn ${activeTab === tab.id ? 'tab-icon-btn--active' : ''}`}
                                    title={tab.label}
                                >
                                    <Icon name={tab.icon} className="w-5 h-5" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="min-h-[300px]">
                        {renderTabContent()}
                    </div>
                </div>

                {/* ===================== RIGHT PANEL ===================== */}
                <div className="w-full lg:w-[280px] flex-shrink-0 space-y-4 lg:overflow-y-auto lg:max-h-[calc(100vh-120px)] panel-scroll">

                    {/* Avancement Travaux */}
                    <div className="panel-card" style={{ background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)' }}>
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-bold text-white">Avancement Travaux</h3>
                            <button className="p-1 hover:bg-white/20 rounded-lg transition-colors">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round">
                                    <path d="M4 10L10 4M10 4H5M10 4V9" />
                                </svg>
                            </button>
                        </div>
                        <p className="text-3xl font-bold text-white">{progress}<span className="text-base text-emerald-200 ml-1">%</span></p>
                        <div className="flex items-center gap-2 mt-2">
                            <span className="w-2 h-2 rounded-full bg-white" />
                            <span className="text-xs text-emerald-100">{completedTasks} terminées</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-200" />
                            <span className="text-xs text-emerald-100">{inProgressTasks} en cours</span>
                        </div>
                        <div className="budget-bar mt-3" style={{ background: 'rgba(255,255,255,0.2)' }}>
                            {totalTasks > 0 && (
                                <>
                                    <div className="budget-bar-segment bg-white" style={{ width: `${(completedTasks / totalTasks) * 100}%` }} />
                                    <div className="budget-bar-segment bg-emerald-200" style={{ width: `${(inProgressTasks / totalTasks) * 100}%` }} />
                                </>
                            )}
                        </div>
                    </div>

                    {/* Consommation Budget */}
                    <div className="panel-card" style={{ background: 'linear-gradient(135deg, #6D28D9 0%, #8B5CF6 100%)' }}>
                        <h3 className="text-sm font-bold text-white mb-3">Consommation Budget</h3>
                        <p className="text-3xl font-bold text-white">
                            {formatBudget(budgetSpent)}
                            <span className="text-base text-violet-200 ml-1">FCFA</span>
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                            <span className="w-2 h-2 rounded-full bg-white" />
                            <span className="text-xs text-violet-200">{formatBudget(budgetSpent)} dépensé</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="w-2 h-2 rounded-full bg-violet-300" />
                            <span className="text-xs text-violet-200">{formatBudget(budgetRemaining)} restant</span>
                        </div>
                        <div className="budget-bar mt-3" style={{ background: 'rgba(255,255,255,0.2)' }}>
                            <div className="budget-bar-segment bg-white" style={{ width: `${budgetSpentPercent}%` }} />
                            <div className="budget-bar-segment bg-violet-300" style={{ width: `${100 - budgetSpentPercent}%` }} />
                        </div>
                        <div className="flex justify-between mt-2 text-[10px] text-violet-200">
                            <span>{budgetSpentPercent}%</span>
                            <span>{100 - budgetSpentPercent}%</span>
                        </div>
                    </div>

                    {/* Activité Chantier */}
                    <div className="panel-card" style={{ background: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)', border: '1px solid #FDE68A' }}>
                        <div className="flex items-center justify-between mb-1">
                            <h3 className="text-sm font-bold text-amber-800">Activité Chantier</h3>
                            <div className="flex gap-1">
                                <span className="info-pill !py-1 !px-2 !text-[10px]">Tâches</span>
                            </div>
                        </div>
                        <ActivityChart data={activityData} />
                        <div className="flex items-center justify-center gap-4 mt-3 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400" /> Terminées</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-400" /> En cours</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-slate-600" /> À faire</span>
                        </div>
                    </div>

                    {/* Quick Info */}
                    <div className="panel-card" style={{ background: 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)' }}>
                        <p className="text-xs text-blue-100 flex items-center gap-1.5">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" />
                            </svg>
                            Durée totale du projet : <strong className="text-white">{totalDays} jours</strong>
                        </p>
                        <p className="text-xs text-blue-100 mt-2">
                            Fin prévue le <strong className="text-white">{new Date(project.endDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</strong>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};
