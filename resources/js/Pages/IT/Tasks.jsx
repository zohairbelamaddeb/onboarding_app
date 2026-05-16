import { Head, router } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { Clock, ChevronRight } from 'lucide-react';

export default function Tasks({ employees }) {
    const avatarColors = [
        'bg-gradient-to-br from-blue-500 to-cyan-500 shadow-blue-500/20 text-white',
        'bg-gradient-to-br from-indigo-500 to-purple-500 shadow-indigo-500/20 text-white',
        'bg-gradient-to-br from-rose-400 to-red-500 shadow-rose-500/20 text-white',
        'bg-gradient-to-br from-emerald-400 to-teal-500 shadow-emerald-500/20 text-white',
        'bg-gradient-to-br from-orange-400 to-amber-500 shadow-orange-500/20 text-white',
    ];

    return (
        <ITLayout>
            <Head title="Tâches à traiter | IT" />

            <div className="mx-auto max-w-6xl px-8 py-10">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-[28px] font-black text-black tracking-tight">
                            Tâches à traiter
                        </h1>
                        <p className="mt-1.5 text-[15px] font-bold text-slate-600">
                            Collaborateurs en attente de leur configuration IT (Étape 3).
                        </p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 px-4 py-1.5 text-sm font-bold text-amber-700">
                        <Clock size={14} /> {employees.length} en attente
                    </span>
                </div>

                {employees.length === 0 ? (
                    <div className="py-16 text-center text-slate-600 font-medium text-sm bg-white/70 backdrop-blur-xl rounded-3xl border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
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
                                    className="group relative cursor-pointer flex flex-col rounded-3xl border border-slate-200/60 bg-white/70 backdrop-blur-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-indigo-300/50"
                                >
                                    {/* Decoration blur */}
                                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-500"></div>

                                    <div className="relative z-10 flex items-center gap-4 mb-5">
                                        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-[18px] font-black shadow-md ${colorClass} group-hover:scale-105 transition-transform duration-300`}>
                                            {employee.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="font-black text-black text-[16px] group-hover:text-indigo-600 transition-colors truncate">{employee.name}</p>
                                            <p className="text-xs font-bold text-slate-500 mt-0.5 truncate">{typeof employee.department === 'object' ? employee.department?.name : employee.department || 'Sans département'}</p>
                                        </div>
                                    </div>

                                    <div className="relative z-10 flex flex-col gap-3 mb-6 text-xs">
                                        <div className="flex items-center justify-between text-slate-500 bg-slate-50/60 p-2.5 rounded-xl border border-slate-100/60">
                                            <span className="font-bold flex-shrink-0">Email perso :</span>
                                            <span className="text-slate-700 font-bold truncate ml-2">{employee.personal_email}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-slate-500 bg-slate-50/60 p-2.5 rounded-xl border border-slate-100/60">
                                            <span className="font-bold">Arrivée :</span>
                                            <span className="text-slate-700 font-bold">{employee.start_date || '—'}</span>
                                        </div>
                                    </div>

                                    <div className="relative z-10 mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-[13px] font-bold text-white shadow-md shadow-indigo-600/20 transition-all group-hover:bg-indigo-700 group-hover:shadow-lg group-hover:shadow-indigo-600/40">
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
