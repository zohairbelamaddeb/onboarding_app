import { Head, Link } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import {
    Users,
    Activity,
    CreditCard,
    PieChart,
    ChevronRight,
} from 'lucide-react';
import { router } from '@inertiajs/react';

// ── Stat Card Compact ──────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, color, bgColor }) {
    return (
        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className={`mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl ${bgColor}`}>
                <Icon size={20} strokeWidth={2} className={color} />
            </div>
            <p className="text-xl font-black text-slate-900 tracking-tight">{value}</p>
            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-slate-500 whitespace-nowrap">{label}</p>
        </div>
    );
}

// ── Employee Row Compact ──────────────────────────────────────────
function EmployeeRow({ employee }) {
    const isComplete = employee.progress === 100;
    const isNotStarted = employee.total_steps === 0;

    const statusLabel = isComplete ? 'Active' : isNotStarted ? 'Pending' : 'Onboarding';
    
    const statusClasses = isComplete 
        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/50' 
        : isNotStarted 
        ? 'bg-slate-50 text-slate-700 border border-slate-200' 
        : 'bg-indigo-50 text-indigo-700 border border-indigo-200/50';

    return (
        <div 
            onClick={() => router.visit(route('hr.employees.show', employee.id))}
            className="group flex cursor-pointer items-center justify-between border-b border-slate-100 py-2.5 last:border-0 hover:bg-slate-50/80 px-4 -mx-4 rounded-xl transition-all"
        >
            <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 shadow-sm">
                    {employee.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-900 text-sm">{employee.name}</p>
                    <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                        {typeof employee.department === 'object' ? employee.department?.name : employee.department || 'Sans département'}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className={`flex items-center justify-center rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest ${statusClasses}`}>
                    {statusLabel}
                </div>
                <div className="flex h-7 w-7 items-center justify-center text-slate-300 group-hover:text-indigo-600 transition-colors">
                    <ChevronRight size={16} strokeWidth={2.5} />
                </div>
            </div>
        </div>
    );
}

// ── Dashboard (Zero Scroll) ───────────────────────────────────────
export default function Dashboard({ employees }) {
    const totalEmployees  = employees.length;
    const completed       = employees.filter((e) => e.progress === 100).length;
    const inProgress      = employees.filter((e) => e.progress > 0 && e.progress < 100).length;
    const avgProgress     =
        totalEmployees > 0
            ? Math.round(employees.reduce((sum, e) => sum + e.progress, 0) / totalEmployees)
            : 0;

    // Limit to 4 for Zero Scroll compatibility
    const recentEmployees = employees.slice(0, 4);

    return (
        <HRLayout>
            <Head title="Tableau de Bord | RH" />

            {/* Container restricted to viewport height to avoid scroll */}
            <div className="mx-auto max-w-6xl px-8 h-[calc(100vh-80px)] overflow-hidden flex flex-col pt-1 pb-4">
                
                {/* ── Page header (Compacted) ── */}
                <div className="mb-4 flex items-start justify-between">
                    <div>
                        <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                            Tableau de Bord
                        </h1>
                        <p className="mt-1 text-xs font-medium text-slate-500 italic">
                            Vue globale de vos effectifs.
                        </p>
                    </div>
                </div>

                {/* ── Stat Cards (Compacted) ── */}
                <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard icon={Users}       label="Total Employés"     value={totalEmployees} color="text-indigo-600" bgColor="bg-indigo-50" />
                    <StatCard icon={Activity}    label="En Intégration"     value={inProgress}     color="text-amber-600" bgColor="bg-amber-50" />
                    <StatCard icon={CreditCard}  label="Dossiers Complets"  value={completed}      color="text-emerald-600" bgColor="bg-emerald-50" />
                    <StatCard icon={PieChart}    label="Progression"        value={`${avgProgress}%`} color="text-violet-600" bgColor="bg-violet-50" />
                </div>

                {/* ── Employee List (Flexible) ── */}
                <div className="flex-1 min-h-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col">
                    <div className="mb-3 flex items-center justify-between">
                        <h2 className="text-[13px] font-bold text-slate-900 uppercase tracking-widest">
                            Intégrations Récentes
                        </h2>
                        <Link href={route('hr.employees')} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
                            Voir tout &rarr;
                        </Link>
                    </div>

                    <div className="flex-1 overflow-hidden">
                        {recentEmployees.length === 0 ? (
                            <div className="h-full flex items-center justify-center">
                                <p className="text-slate-400 font-medium text-xs italic">
                                    Aucun employé pour le moment.
                                </p>
                            </div>
                        ) : (
                            <div className="flex flex-col">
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
