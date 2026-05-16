import { Head } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { Clock, CheckCircle2, ArrowRight, ClipboardList, MonitorSmartphone, Activity, Zap } from 'lucide-react';
import { Link } from '@inertiajs/react';

function StatCard({ value, label, icon: Icon, gradient, shadowColor, linkHref, linkLabel }) {
    return (
        <div className="group relative flex flex-col rounded-3xl border border-slate-200/60 bg-white/70 backdrop-blur-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            {/* Decoration blur */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${gradient} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>

            <div className="relative z-10 flex items-center justify-between mb-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} text-white shadow-lg ${shadowColor} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={24} strokeWidth={2.5} />
                </div>
            </div>
            <p className="relative z-10 mt-2 text-3xl font-black text-black tracking-tight">{value}</p>
            <p className="relative z-10 mt-1 text-[11px] font-bold uppercase tracking-widest text-slate-600">{label}</p>
            {linkHref && (
                <Link
                    href={linkHref}
                    className="relative z-10 mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/60 bg-white/50 backdrop-blur-sm py-2.5 text-[11px] font-black text-slate-600 transition-all duration-300 hover:bg-indigo-600 hover:text-white hover:border-indigo-600 hover:shadow-lg hover:shadow-indigo-500/25"
                >
                    {linkLabel} <ArrowRight size={14} strokeWidth={3} />
                </Link>
            )}
        </div>
    );
}

export default function Dashboard({ stats }) {
    return (
        <ITLayout>
            <Head title="Tableau de Bord | IT" />

            <div className="mx-auto max-w-6xl px-8 py-10">

                {/* Header */}
                <div className="mb-10 flex items-center justify-between">
                    <div>
                        <h1 className="text-[28px] font-black text-black tracking-tight">
                            Tableau de Bord IT
                        </h1>
                        <p className="mt-1.5 text-[15px] font-bold text-slate-600">
                            Vue globale de l'activité technique du département.
                        </p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-2xl border border-indigo-100">
                        <Activity size={16} className="text-indigo-600" />
                        <span className="text-[11px] font-black text-indigo-600 uppercase tracking-widest">Système opérationnel</span>
                    </div>
                </div>

                {/* KPI Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <StatCard
                        value={stats.pending}
                        label="Configurations en attente"
                        icon={Clock}
                        gradient="from-amber-400 to-orange-500"
                        shadowColor="shadow-amber-500/30"
                        linkHref={route('it.tasks.index')}
                        linkLabel="Voir les tâches"
                    />
                    <StatCard
                        value={stats.completed_this_month}
                        label="Clôturées ce mois"
                        icon={CheckCircle2}
                        gradient="from-emerald-400 to-teal-500"
                        shadowColor="shadow-emerald-500/30"
                    />
                    <StatCard
                        value={stats.total_completed}
                        label="total configurés"
                        icon={Zap}
                        gradient="from-indigo-500 to-indigo-800"
                        shadowColor="shadow-indigo-200"
                    />
                </div>

                {/* Info Block */}
                <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm flex items-start gap-6">
                    <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-100">
                        <ClipboardList size={24} />
                    </div>
                    <div className="flex-1">
                        <p className="font-black text-black text-lg tracking-tight">Prêt à configurer ?</p>
                        <p className="mt-2 text-sm font-bold text-slate-600 leading-relaxed">
                            Rendez-vous dans <strong className="text-black">Tâches à traiter</strong> pour attribuer les accès IT aux nouveaux collaborateurs et les faire avancer dans leur processus d'intégration.
                        </p>
                        <Link
                            href={route('it.tasks.index')}
                            className="mt-4 inline-flex items-center gap-2 text-sm font-black text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-widest"
                        >
                            Accéder aux tâches <ArrowRight size={14} strokeWidth={3} />
                        </Link>
                    </div>
                    {stats.pending > 0 && (
                        <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 border border-amber-100">
                            <span className="text-2xl font-black text-amber-600">{stats.pending}</span>
                        </div>
                    )}
                </div>
            </div>
        </ITLayout>
    );
}
