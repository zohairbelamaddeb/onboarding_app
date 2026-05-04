import { Head } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { Clock, CheckCircle2, ChevronRight, ClipboardList, ArrowRight } from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function Dashboard({ stats }) {
    return (
        <ITLayout>
            <Head title="Tableau de Bord | IT" />

            <div className="mx-auto max-w-6xl px-8 pt-2 pb-10">
                <div className="mb-8">
                    <h1 className="text-[26px] font-black text-slate-900 tracking-tight">
                        Tableau de bord IT
                    </h1>
                    <p className="mt-1.5 text-sm font-medium text-slate-500">
                        Vue globale de l'activité technique du département.
                    </p>
                </div>

                {/* KPI Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
                    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                                <Clock size={22} strokeWidth={2.5} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Configurations en attente</p>
                                <p className="text-3xl font-black text-slate-900 mt-1">{stats.pending}</p>
                            </div>
                        </div>
                        <Link
                            href={route('it.tasks.index')}
                            className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 py-2.5 text-[13px] font-bold text-amber-700 transition-colors hover:bg-amber-100"
                        >
                            Voir les tâches <ArrowRight size={14} strokeWidth={2.5} />
                        </Link>
                    </div>

                    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                                <CheckCircle2 size={22} strokeWidth={2.5} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Configurations clôturées</p>
                                <p className="text-3xl font-black text-slate-900 mt-1">
                                    <span className="text-slate-400 text-sm font-bold mr-1.5">Ce mois :</span>
                                    {stats.completed_this_month}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info Block */}
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-6 flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                        <ClipboardList size={20} />
                    </div>
                    <div>
                        <p className="font-bold text-slate-900">Prêt à configurer ?</p>
                        <p className="mt-1 text-sm font-medium text-slate-600">
                            Rendez-vous dans <strong>Tâches à traiter</strong> pour attribuer les accès IT aux nouveaux collaborateurs et les faire avancer dans leur processus d'intégration.
                        </p>
                        <Link
                            href={route('it.tasks.index')}
                            className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                        >
                            Accéder aux tâches <ArrowRight size={14} strokeWidth={2.5} />
                        </Link>
                    </div>
                </div>
            </div>
        </ITLayout>
    );
}
