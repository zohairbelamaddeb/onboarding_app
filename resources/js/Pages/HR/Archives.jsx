import { Head, Link, router } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { CheckCircle, XCircle, RotateCcw, Trash2, Clock, User, History } from 'lucide-react';

export default function Archives({ employees }) {
    const handleRestore = (id, name) => {
        if (confirm(`êtes-vous sûr de vouloir restaurer l'employé ${name} ?`)) {
            router.post(route('hr.employees.restore', id));
        }
    };

    const handleForceDelete = (id, name) => {
        if (confirm(`attention : êtes-vous sûr de vouloir supprimer définitivement ${name} ? cette action est irréversible.`)) {
            router.delete(route('hr.employees.force_delete', id));
        }
    };

    const handleSoftDelete = (id, name) => {
        if (confirm(`voulez-vous archiver et supprimer temporairement ${name} ?`)) {
            router.delete(route('hr.employees.destroy', id));
        }
    };

    return (
        <HRLayout>
            <Head title="archives | hr" />

            <div className="mx-auto max-w-6xl px-10 py-12 animate-fade-in-up lowercase">
                
                {/* Header Section */}
                <div className="mb-12 flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg">
                                <History size={20} />
                            </div>
                            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                                archives des intégrations
                            </h1>
                        </div>
                        <p className="text-sm font-bold text-slate-500 max-w-2xl">
                            consultez l'historique des intégrations terminées ou gérez les profils archivés.
                        </p>
                    </div>
                </div>

                {/* Main Content Table */}
                <div className="rounded-[2.5rem] border border-slate-200 bg-white shadow-2xl shadow-slate-200/40 overflow-hidden animate-scale-in">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-slate-100 bg-slate-50/50 text-[11px] font-black text-slate-400 tracking-widest uppercase">
                                    <th className="px-8 py-5">collaborateur</th>
                                    <th className="px-8 py-5">période d'onboarding</th>
                                    <th className="px-8 py-5">statut final</th>
                                    <th className="px-8 py-5 text-right">actions de gestion</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {employees.map(employee => {
                                    const isDeleted = employee.status === 'deleted';

                                    return (
                                        <tr key={employee.id} className="group hover:bg-slate-50/50 transition-all duration-300">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-white border border-slate-200 text-slate-400 shadow-sm">
                                                        <User size={20} strokeWidth={2.5} />
                                                    </div>
                                                    <div>
                                                        <p className={`text-[15px] font-black tracking-tight ${isDeleted ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                                                            {employee.name}
                                                        </p>
                                                        <p className="text-[11px] font-bold text-slate-400 mt-0.5">{employee.personal_email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-3 font-bold text-xs">
                                                    <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-500 border border-slate-200/50">{employee.start_date}</span>
                                                    <span className="text-indigo-300">➔</span>
                                                    <span className={`px-2 py-1 rounded-lg border ${isDeleted ? 'bg-rose-50 text-rose-500 border-rose-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                                        {employee.completed_date || 'n/a'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                {isDeleted ? (
                                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 border border-rose-100/50 text-[10px] font-black tracking-tight">
                                                        <XCircle size={14} />
                                                        archivé & supprimé
                                                    </div>
                                                ) : (
                                                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100/50 text-[10px] font-black tracking-tight">
                                                        <CheckCircle size={14} />
                                                        intégration terminée
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center justify-end gap-3">
                                                    {isDeleted ? (
                                                        <>
                                                            <button 
                                                                onClick={() => handleRestore(employee.id, employee.name)}
                                                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-white text-[11px] font-black shadow-lg shadow-emerald-100 hover:bg-emerald-600 hover:scale-105 active:scale-95 transition-all"
                                                            >
                                                                <RotateCcw size={14} strokeWidth={3} />
                                                                restaurer
                                                            </button>
                                                            <button 
                                                                onClick={() => handleForceDelete(employee.id, employee.name)}
                                                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-rose-100 text-rose-500 text-[11px] font-black shadow-sm hover:bg-rose-500 hover:text-white hover:scale-105 active:scale-95 transition-all"
                                                            >
                                                                <Trash2 size={14} strokeWidth={2.5} />
                                                                supprimer
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Link 
                                                                href={route('hr.employees.show', employee.id)} 
                                                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-[11px] font-black shadow-lg shadow-slate-200 hover:bg-indigo-600 hover:shadow-indigo-100 hover:scale-105 active:scale-95 transition-all"
                                                            >
                                                                <Clock size={14} strokeWidth={3} />
                                                                voir dossier
                                                            </Link>
                                                            <button 
                                                                onClick={() => handleSoftDelete(employee.id, employee.name)}
                                                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-rose-100 text-rose-500 text-[11px] font-black shadow-sm hover:bg-rose-500 hover:text-white hover:scale-105 active:scale-95 transition-all"
                                                            >
                                                                <Trash2 size={14} strokeWidth={2.5} />
                                                                supprimer
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {employees.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-8 py-20 text-center">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="h-16 w-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-200">
                                                    <History size={32} />
                                                </div>
                                                <p className="text-sm font-bold text-slate-400">aucun dossier trouvé dans les archives.</p>
                                            </div>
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
