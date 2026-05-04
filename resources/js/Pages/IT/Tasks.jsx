import { Head, router } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { Clock, ChevronRight } from 'lucide-react';

export default function Tasks({ employees }) {
    const avatarColors = [
        'bg-blue-100 text-blue-700',
        'bg-emerald-100 text-emerald-700',
        'bg-purple-100 text-purple-700',
        'bg-amber-100 text-amber-700',
        'bg-rose-100 text-rose-700',
        'bg-indigo-100 text-indigo-700',
    ];

    return (
        <ITLayout>
            <Head title="Tâches à traiter | IT" />

            <div className="mx-auto max-w-6xl px-8 py-10">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-[26px] font-black text-slate-900 tracking-tight">
                            Tâches à traiter
                        </h1>
                        <p className="mt-1.5 text-sm font-medium text-slate-500">
                            Collaborateurs en attente de leur configuration IT (Étape 3).
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-4 py-1.5 text-sm font-bold text-amber-700">
                        <Clock size={14} /> {employees.length} en attente
                    </span>
                </div>

                {employees.length === 0 ? (
                    <div className="py-16 text-center text-slate-600 font-medium text-sm bg-white rounded-2xl border border-slate-200 shadow-sm">
                        🎉 Aucune tâche en attente. Tout est à jour !
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {employees.map((employee) => {
                            const colorClass = avatarColors[employee.name.charCodeAt(0) % avatarColors.length];

                            return (
                                <div
                                    key={employee.id}
                                    onClick={() => router.visit(route('it.employees.configure', employee.id))}
                                    className="group cursor-pointer flex flex-col bg-white border border-slate-200 rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60 hover:border-indigo-300 hover:-translate-y-1"
                                >
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className={`flex h-12 w-12 items-center justify-center rounded-full text-[15px] font-black shadow-sm ${colorClass}`}>
                                            {employee.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 text-[15px]">{employee.name}</p>
                                            <p className="text-xs font-semibold text-slate-400 mt-0.5">{typeof employee.department === 'object' ? employee.department?.name : employee.department || 'Sans département'}</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2 mb-6 text-xs">
                                        <div className="flex items-center justify-between text-slate-500">
                                            <span className="font-semibold">Email perso :</span>
                                            <span className="text-slate-700 font-medium truncate ml-2">{employee.personal_email}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-slate-500">
                                            <span className="font-semibold">Arrivée :</span>
                                            <span className="text-slate-700 font-medium">{employee.start_date || '—'}</span>
                                        </div>
                                    </div>

                                    <div className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-[13px] font-bold text-white shadow-md shadow-indigo-600/20 transition-all group-hover:bg-indigo-700 group-hover:shadow-lg group-hover:shadow-indigo-600/30">
                                        Configurer maintenant <ChevronRight size={16} strokeWidth={3} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </ITLayout>
    );
}
