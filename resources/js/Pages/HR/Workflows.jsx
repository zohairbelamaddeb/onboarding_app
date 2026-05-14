import { Head, Link, router } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { ChevronRight, Search } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Workflows({ employees, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm !== (filters?.search || '')) {
                router.get(route('hr.workflows'), { search: searchTerm }, {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                });
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    return (
        <HRLayout>
            <Head title="Workflows d'Intégration | RH" />

            <div className="mx-auto max-w-7xl px-8 py-10">
                <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-[28px] font-black text-slate-900 tracking-tight">
                            Workflows d'Intégration
                        </h1>
                        <p className="mt-1.5 text-[15px] font-medium text-slate-500">
                            Supervisez l'avancement global de tous les collaborateurs en cours d'intégration.
                        </p>
                    </div>
                    <div className="relative w-full sm:w-80">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                            <Search size={18} />
                        </div>
                        <input
                            type="text"
                            className="block w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all shadow-sm"
                            placeholder="Rechercher par nom ou email..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {employees.data.length === 0 ? (
                        <div className="py-20 text-center text-slate-600 font-medium tracking-wide text-[15px] bg-white rounded-2xl border border-slate-200 shadow-[0_2px_15px_rgba(0,0,0,0.03)]">
                            Aucun workflow en cours ou trouvé pour cette recherche.
                        </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
                            {employees.data.map(employee => {
                                const isComplete = employee.progress === 100;
                                const isNotStarted = employee.total_steps === 0;

                                // Dynamic avatar colors
                                const avatarColors = [
                                    'from-blue-500 to-cyan-500',
                                    'from-indigo-500 to-purple-500',
                                    'from-rose-400 to-red-500',
                                    'from-emerald-400 to-teal-500',
                                    'from-orange-400 to-amber-500'
                                ];
                                const colorClass = avatarColors[employee.id % avatarColors.length];

                                return (
                                    <div key={employee.id} className="group relative flex flex-col bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-3xl p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1">
                                        {/* Background Decoration */}
                                        <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-full blur-2xl opacity-50 pointer-events-none group-hover:opacity-100 transition-opacity"></div>
                                        
                                        <div className="relative z-10 flex items-start justify-between mb-8">
                                            <div className="flex items-center gap-4">
                                                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${colorClass} text-xl font-black text-white shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-300`}>
                                                    {employee.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-black text-slate-900 text-[17px] group-hover:text-indigo-600 transition-colors">{employee.name}</p>
                                                    <div className="flex items-center gap-1.5 mt-1">
                                                        <span className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-indigo-400 transition-colors"></span>
                                                        <p className="text-[13px] font-semibold text-slate-500">{typeof employee.department === 'object' ? employee.department?.name : employee.department || 'Sans département'}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="relative z-10 flex flex-col mb-8">
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Progression</span>
                                                <span className={`text-[16px] font-black ${isComplete ? 'text-emerald-500' : 'text-indigo-600'}`}>{employee.progress}%</span>
                                            </div>
                                            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden mb-6 border border-slate-200/60 shadow-inner">
                                                <div 
                                                    className={`h-full rounded-full ${isComplete ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-blue-500'}`}
                                                    style={{ width: `${employee.progress}%`, transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' }}
                                                />
                                            </div>

                                            <div className="flex items-start gap-3 p-4 bg-slate-50/80 rounded-2xl border border-slate-200/60 group-hover:bg-white transition-colors">
                                                <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${isComplete ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'}`}></div>
                                                <div className="flex flex-col gap-0.5">
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Étape Actuelle</span>
                                                    <span className="text-[14px] font-bold text-slate-700 leading-tight">{employee.current_step}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="relative z-10 mt-auto">
                                            <Link 
                                                href={route('hr.employees.show', employee.id)}
                                                className="group/btn flex w-full items-center justify-center gap-2 rounded-2xl bg-white border-2 border-slate-200 py-3 text-[14px] font-bold text-slate-600 transition-all hover:bg-gradient-to-r hover:from-indigo-600 hover:to-indigo-700 hover:text-white hover:border-transparent hover:shadow-lg hover:shadow-indigo-500/25"
                                            >
                                                Gérer le Workflow <ChevronRight size={18} strokeWidth={2.5} className="group-hover/btn:translate-x-1 transition-transform" />
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Pagination */}
                        {employees.links && employees.links.length > 3 && (
                            <div className="flex flex-col sm:flex-row items-center justify-between px-8 py-5 bg-white/70 backdrop-blur-xl rounded-3xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] gap-4">
                                <div className="text-sm font-medium text-slate-500">
                                    Affichage de <span className="font-bold text-slate-900">{employees.from || 0}</span> à <span className="font-bold text-slate-900">{employees.to || 0}</span> sur <span className="font-bold text-slate-900">{employees.total}</span> workflows
                                </div>
                                <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto">
                                    {employees.links.map((link, k) => {
                                        if (link.url === null) {
                                            return (
                                                <div
                                                    key={k}
                                                    className="px-4 py-2.5 text-[13px] font-bold text-slate-400 bg-slate-50 border border-slate-200/60 rounded-xl cursor-not-allowed"
                                                    dangerouslySetInnerHTML={{ __html: link.label.replace('Previous', 'Précédent').replace('Next', 'Suivant') }}
                                                />
                                            );
                                        }
                                        return (
                                            <Link
                                                key={k}
                                                href={link.url}
                                                className={`px-4 py-2.5 text-[13px] font-bold rounded-xl border transition-all shadow-sm whitespace-nowrap ${
                                                    link.active
                                                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white border-transparent shadow-indigo-500/30'
                                                        : 'bg-white text-slate-600 border-slate-200/60 hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-300'
                                                }`}
                                                dangerouslySetInnerHTML={{ __html: link.label.replace('Previous', 'Précédent').replace('Next', 'Suivant') }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </HRLayout>
    );
}
