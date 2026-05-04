import { Head, Link, router } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { UserPlus, Pencil, Trash2 } from 'lucide-react';

export default function EmployeesList({ employees }) {
    const handleDelete = (id, name) => {
        if (confirm(`Êtes-vous sûr de vouloir supprimer l'employé ${name} ?`)) {
            router.delete(route('hr.employees.destroy', id));
        }
    };

    return (
        <HRLayout>
            <Head title="Liste des Employés | RH" />

            <div className="mx-auto max-w-6xl px-8 py-10">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-[26px] font-black text-slate-900 tracking-tight">
                            Liste des Employés
                        </h1>
                        <p className="mt-1.5 text-sm font-medium text-slate-500">
                            Gérez tous les collaborateurs et suivez leur intégration.
                        </p>
                    </div>
                    <Link
                        href={route('hr.profile.create')}
                        className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30"
                    >
                        <UserPlus size={18} strokeWidth={2.5} />
                        Nouveau Profil
                    </Link>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)] overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs text-slate-600">
                            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-widest text-slate-500 font-bold">
                                <tr>
                                    <th className="px-2 py-3">Employé</th>
                                    <th className="px-2 py-3">Département</th>
                                    <th className="px-2 py-3 hidden lg:table-cell">Contrat</th>
                                    <th className="px-2 py-3 hidden xl:table-cell">Manager</th>
                                    <th className="px-2 py-3">Statut</th>
                                    <th className="px-2 py-3">Progression</th>
                                    <th className="px-2 py-3 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {employees.map(employee => {
                                    const isComplete = employee.progress === 100;
                                    const isNotStarted = employee.total_steps === 0;
                                    const statusLabel = isComplete ? 'Active' : isNotStarted ? 'Pending' : 'Onboarding';

                                    const statusClasses = isComplete
                                        ? 'bg-emerald-100 text-emerald-700'
                                        : isNotStarted
                                            ? 'bg-amber-100 text-amber-700'
                                            : 'bg-blue-100 text-blue-700';

                                    return (
                                        <tr
                                            key={employee.id}
                                            className="group hover:bg-slate-50 transition-colors"
                                        >
                                            <td className="px-2 py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 shadow-sm">
                                                        {employee.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900 text-[14px]">{employee.name}</p>
                                                        <p className="text-xs font-medium text-slate-400 mt-0.5">{employee.email || employee.personal_email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-2 py-3 font-medium text-slate-700">
                                                {typeof employee.department === 'object' ? employee.department?.name : employee.department || '—'}
                                            </td>
                                            <td className="px-2 py-3 hidden lg:table-cell">
                                                <span className="inline-flex items-center rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                                                    {employee.employment_type || '—'}
                                                </span>
                                            </td>
                                            <td className="px-2 py-3 font-medium text-slate-700 hidden xl:table-cell">
                                                {employee.manager_name || '—'}
                                            </td>
                                            <td className="px-2 py-3">
                                                <span className={`inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-medium ${statusClasses}`}>
                                                    {statusLabel}
                                                </span>
                                            </td>
                                            <td className="px-2 py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden w-24">
                                                        <div
                                                            className="h-full rounded-full bg-blue-500"
                                                            style={{ width: `${employee.progress}%`, transition: 'width 0.5s ease-in-out' }}
                                                        />
                                                    </div>
                                                    <span className="text-[12px] font-medium text-slate-600">{employee.progress}%</span>
                                                </div>
                                            </td>
                                            <td className="px-2 py-3">
                                                <div className="flex items-center justify-end gap-4">
                                                    <Link
                                                        href={route('hr.employees.show', employee.id)}
                                                        title="Voir Workflow"
                                                        className="px-3 py-1 text-[13px] font-semibold text-blue-600 bg-white border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                                                    >
                                                        Voir Workflow
                                                    </Link>
                                                    <Link
                                                        href={route('hr.employees.edit', employee.id)}
                                                        title="Éditer le profil"
                                                        className="flex items-center justify-center text-slate-400 hover:text-slate-600 transition-colors"
                                                    >
                                                        <Pencil size={18} strokeWidth={2} />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(employee.id, employee.name)}
                                                        title="Supprimer l'employé"
                                                        className="flex items-center justify-center text-red-500 hover:text-red-700 transition-colors"
                                                    >
                                                        <Trash2 size={18} strokeWidth={2} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {employees.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-16 text-center text-slate-600 font-medium tracking-wide text-sm">
                                            Aucun employé trouvé.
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
