import { Head, Link } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import {
    Users,
    Activity,
    CreditCard,
    PieChart,
    ChevronRight,
    TrendingUp,
    Briefcase,
    Calendar,
    ArrowRight
} from 'lucide-react';
import { router } from '@inertiajs/react';

// ── Stat Card Premium ──────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, gradient, shadowColor, trend }) {
    return (
        <div className="group relative flex flex-col rounded-3xl border border-slate-200/60 bg-white/70 backdrop-blur-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            {/* Decoration blur */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${gradient} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
            
            <div className="relative z-10 flex items-center justify-between mb-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg ${shadowColor} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={24} strokeWidth={2.5} />
                </div>
                {trend && (
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-bold">
                        <TrendingUp size={12} strokeWidth={3} />
                        {trend}
                    </div>
                )}
            </div>
            <p className="relative z-10 mt-2 text-3xl font-black text-slate-900 tracking-tight">{value}</p>
            <p className="relative z-10 mt-1 text-[11px] font-bold uppercase tracking-widest text-slate-500">{label}</p>
        </div>
    );
}

// ── Employee Row Premium ──────────────────────────────────────────
function EmployeeRow({ employee }) {
    const isComplete = employee.progress === 100;
    const isNotStarted = employee.total_steps === 0;

    const statusLabel = isComplete ? 'Actif' : isNotStarted ? 'En attente' : 'Onboarding';
    
    const statusClasses = isComplete 
        ? 'bg-emerald-100/80 text-emerald-700 border border-emerald-200' 
        : isNotStarted 
        ? 'bg-amber-100/80 text-amber-700 border border-amber-200' 
        : 'bg-indigo-100/80 text-indigo-700 border border-indigo-200';

    const avatarColors = [
        'from-blue-500 to-cyan-500 shadow-blue-500/20',
        'from-indigo-500 to-purple-500 shadow-indigo-500/20',
        'from-rose-400 to-red-500 shadow-rose-500/20',
        'from-emerald-400 to-teal-500 shadow-emerald-500/20',
        'from-orange-400 to-amber-500 shadow-orange-500/20'
    ];
    const colorClass = avatarColors[employee.id % avatarColors.length];

    return (
        <div 
            onClick={() => router.visit(route('hr.employees.show', employee.id))}
            className="group flex cursor-pointer items-center justify-between border-b border-slate-100 py-4 last:border-0 hover:bg-white px-5 -mx-5 rounded-2xl transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)]"
        >
            <div className="flex items-center gap-4">
                <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${colorClass} text-sm font-bold text-white shadow-md group-hover:scale-105 transition-transform duration-300`}>
                    {employee.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 text-[15px] group-hover:text-indigo-600 transition-colors">{employee.name}</p>
                    <p className="text-[12px] font-semibold text-slate-500 mt-0.5 flex items-center gap-1.5">
                        <Briefcase size={12} />
                        {typeof employee.department === 'object' ? employee.department?.name : employee.department || 'Sans département'}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden sm:flex flex-col items-end">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Progression</span>
                    <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${isComplete ? 'bg-emerald-500' : 'bg-indigo-500'}`} style={{ width: `${employee.progress}%` }}></div>
                        </div>
                        <span className="text-xs font-bold text-slate-700">{employee.progress}%</span>
                    </div>
                </div>

                <div className={`flex items-center justify-center rounded-xl px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest ${statusClasses}`}>
                    {statusLabel}
                </div>
                
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all duration-300">
                    <ChevronRight size={18} strokeWidth={2.5} />
                </div>
            </div>
        </div>
    );
}

// ── Dashboard Premium ───────────────────────────────────────
export default function Dashboard({ employees }) {
    const totalEmployees  = employees.length;
    const completed       = employees.filter((e) => e.progress === 100).length;
    const inProgress      = employees.filter((e) => e.progress > 0 && e.progress < 100).length;
    const avgProgress     =
        totalEmployees > 0
            ? Math.round(employees.reduce((sum, e) => sum + e.progress, 0) / totalEmployees)
            : 0;

    const recentEmployees = employees.slice(0, 5);

    // Current Date formatting
    const today = new Date();
    const formattedDate = today.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });

    return (
        <HRLayout>
            <Head title="Tableau de Bord | RH" />

            <div className="mx-auto max-w-7xl px-8 py-8 space-y-8">
                
                {/* ── Page Header ── */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                            Tableau de Bord
                        </h1>
                        <p className="mt-1.5 text-sm font-medium text-slate-500">
                            Vue globale de vos effectifs et de l'état d'avancement des intégrations.
                        </p>
                    </div>
                    <Link 
                        href={route('hr.employees.create')}
                        className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/25"
                    >
                        Ajouter un collaborateur
                        <ArrowRight size={16} strokeWidth={2.5} />
                    </Link>
                </div>

                {/* ── Stat Cards ── */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard 
                        icon={Users} 
                        label="Total Effectif" 
                        value={totalEmployees} 
                        gradient="from-blue-500 to-indigo-600" 
                        shadowColor="shadow-blue-500/30"
                        trend="+12% ce mois"
                    />
                    <StatCard 
                        icon={Activity} 
                        label="En Intégration" 
                        value={inProgress} 
                        gradient="from-amber-400 to-orange-500" 
                        shadowColor="shadow-amber-500/30"
                    />
                    <StatCard 
                        icon={CreditCard} 
                        label="Dossiers Validés" 
                        value={completed} 
                        gradient="from-emerald-400 to-teal-500" 
                        shadowColor="shadow-emerald-500/30"
                    />
                    <StatCard 
                        icon={PieChart} 
                        label="Progression Moyenne" 
                        value={`${avgProgress}%`} 
                        gradient="from-purple-500 to-pink-600" 
                        shadowColor="shadow-purple-500/30"
                        trend="+5% vs Hier"
                    />
                </div>

                {/* ── Employee List ── */}
                <div className="rounded-3xl border border-slate-200/60 bg-white/70 backdrop-blur-xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-black text-slate-900 tracking-tight">
                                Intégrations Récentes
                            </h2>
                            <p className="text-sm font-medium text-slate-500 mt-1">Derniers employés ajoutés à la plateforme</p>
                        </div>
                        <Link 
                            href={route('hr.employees')} 
                            className="group flex items-center gap-1.5 text-sm font-bold text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl hover:bg-indigo-600 hover:text-white transition-all duration-300"
                        >
                            Voir tout l'effectif
                            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="mt-4">
                        {recentEmployees.length === 0 ? (
                            <div className="py-16 flex flex-col items-center justify-center bg-slate-50 rounded-2xl border border-slate-100 dashed">
                                <Users size={48} className="text-slate-300 mb-4" />
                                <p className="text-slate-500 font-bold text-lg">Aucun employé pour le moment</p>
                                <p className="text-slate-400 text-sm mt-1">Commencez par ajouter votre premier collaborateur.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-1">
                                {recentEmployees.map((emp) => (
                                    <EmployeeRow key={emp.id} employee={emp} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </HRLayout>
    );
}
