import { Head, Link } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { ChevronRight } from 'lucide-react';

export default function Workflows({ employees }) {
    return (
        <HRLayout>
            <Head title="Workflows d'Intégration | RH" />

            <div className="mx-auto max-w-6xl px-8 py-10">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-[26px] font-black text-slate-900 tracking-tight">
                            Workflows d'Intégration
                        </h1>
                        <p className="mt-1.5 text-sm font-medium text-slate-500">
                            Supervisez l'avancement global de tous les collaborateurs en cours d'intégration.
                        </p>
                    </div>
                </div>

                {employees.length === 0 ? (
                        <div className="py-16 text-center text-slate-600 font-medium tracking-wide text-sm bg-white rounded-2xl border border-slate-200">
                            Aucun workflow en cours.
                        </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {employees.map(employee => {
                            const isComplete = employee.progress === 100;

                            return (
                                <div key={employee.id} className="flex flex-col bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-shadow hover:shadow-lg hover:border-slate-300">
                                    <div className="flex items-start justify-between mb-5">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 border border-slate-200 text-sm font-bold text-slate-700 shadow-sm">
                                                {employee.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-900 text-[15px]">{employee.name}</p>
                                                <p className="text-xs font-medium text-slate-500 mt-0.5">{typeof employee.department === 'object' ? employee.department?.name : employee.department || 'Sans département'}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col mb-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Progression</span>
                                            <span className="text-sm font-bold text-slate-900">{employee.progress}%</span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-5">
                                            <div 
                                                className={`h-full rounded-full ${isComplete ? 'bg-emerald-500' : 'bg-blue-500'}`}
                                                style={{ width: `${employee.progress}%`, transition: 'width 0.5s ease-in-out' }}
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1.5 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Étape Actuelle</span>
                                            <span className="text-sm font-semibold text-slate-700">{employee.current_step}</span>
                                        </div>
                                    </div>

                                    <div className="mt-auto">
                                        <Link 
                                            href={route('hr.employees.show', employee.id)}
                                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-white border border-blue-600 py-2.5 text-[13px] font-bold text-blue-600 transition-colors hover:bg-blue-50"
                                        >
                                            Gérer le Workflow <ChevronRight size={16} strokeWidth={2.5} />
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </HRLayout>
    );
}
