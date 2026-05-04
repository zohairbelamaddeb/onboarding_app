import { Head, Link, router } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

export default function Archives({ employees }) {
    const handleRestore = (id, name) => {
        if (confirm(`Êtes-vous sûr de vouloir restaurer l'employé ${name} ?`)) {
            router.post(route('hr.employees.restore', id));
        }
    };

    return (
        <HRLayout>
            <Head title="Archives | RH" />

            <div className="mx-auto max-w-6xl px-8 py-10">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-[26px] font-black text-slate-900 tracking-tight">
                            Archives des Intégrations
                        </h1>
                        <p className="mt-1.5 text-sm font-medium text-slate-500">
                            Consultez l'historique des intégrations terminées ou restaurez les profils supprimés.
                        </p>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)] overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-widest text-slate-500 font-bold">
                                <tr>
                                    <th className="px-6 py-4">Collaborateur</th>
                                    <th className="px-6 py-4">Période</th>
                                    <th className="px-6 py-4">Statut</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {employees.map(employee => {
                                    const isDeleted = employee.status === 'deleted';

                                    return (
                                        <tr 
                                            key={employee.id} 
                                            className="group hover:bg-slate-50 transition-colors"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-500 shadow-sm">
                                                        {employee.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className={`font-bold text-[14px] ${isDeleted ? 'text-slate-500 line-through' : 'text-slate-900'}`}>{employee.name}</p>
                                                        <p className="text-xs font-medium text-slate-400 mt-0.5">{employee.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 font-medium text-slate-700">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-slate-500">{employee.start_date}</span>
                                                    <span className="text-slate-300">➔</span>
                                                    <span className={`${isDeleted ? 'text-red-500 font-semibold' : 'text-slate-900 font-semibold'}`}>{employee.completed_date}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {isDeleted ? (
                                                    <span className="inline-flex items-center gap-1.5 justify-center rounded-full bg-red-50 text-red-700 px-3 py-1 text-xs font-medium border border-red-200/50">
                                                        <XCircle size={14} />
                                                        Archivé/Supprimé
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1.5 justify-center rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-medium border border-emerald-200/50">
                                                        <CheckCircle size={14} />
                                                        Terminé
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-end gap-3">
                                                    {isDeleted ? (
                                                        <button 
                                                            onClick={() => handleRestore(employee.id, employee.name)}
                                                            className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-[13px] font-semibold text-emerald-600 bg-white border border-emerald-600 rounded-lg hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                                                        >
                                                            <RotateCcw size={14} strokeWidth={2.5} /> Restaurer
                                                        </button>
                                                    ) : (
                                                        <Link 
                                                            href={route('hr.employees.show', employee.id)} 
                                                            title="Consulter l'historique des validations"
                                                            className="px-3 py-1.5 text-[13px] font-semibold text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:text-slate-900 transition-colors"
                                                        >
                                                            Voir le Dossier
                                                        </Link>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {employees.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-16 text-center text-slate-600 font-medium tracking-wide text-sm">
                                            Aucun dossier archivé (aucun profil clôturé ou supprimé).
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </HRLayout>
    );
}
