import { Head, Link, router } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { UserPlus, Pencil, Trash2, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function EmployeesList({ employees, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm !== (filters?.search || '')) {
                router.get(route('hr.employees'), { search: searchTerm }, {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                });
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const handleDelete = (id, name) => {
        if (confirm(`Êtes-vous sûr de vouloir supprimer l'employé ${name} ?`)) {
            router.delete(route('hr.employees.destroy', id));
        }
    };

    return (
        <HRLayout>
            <Head title="Liste des Employés | RH" />

            <div className="mx-auto max-w-7xl px-8 py-10">
                <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-[28px] font-black text-slate-900 tracking-tight">
                            Liste des Employés
                        </h1>
                        <p className="mt-1.5 text-[15px] font-medium text-slate-500">
                            Gérez tous les collaborateurs et suivez leur intégration.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="relative w-full sm:w-72">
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
                        <Link
                            href={route('hr.employees.create')}
                            className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-[15px] font-semibold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30"
                        >
                            <UserPlus size={20} strokeWidth={2.5} />
                            Nouveau Profil
                        </Link>
                    </div>
                </div>

                <div className="rounded-3xl border border-slate-200/60 bg-white/70 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="bg-slate-50/80 text-xs uppercase tracking-wider text-slate-500 font-bold border-b border-slate-200/60">
                                <tr>
                                    <th className="px-6 py-5">Employé</th>
                                    <th className="px-6 py-5">Département</th>
                                    <th className="px-6 py-5 hidden lg:table-cell">Contrat</th>
                                    <th className="px-6 py-5">Statut</th>
                                    <th className="px-6 py-5">Progression</th>
                                    <th className="px-6 py-5 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {employees.data.map((employee, index) => {
                                    const isComplete = employee.progress === 100;
                                    const isNotStarted = employee.total_steps === 0;
                                    const statusLabel = isComplete ? 'Active' : isNotStarted ? 'Pending' : 'Onboarding';

                                    const statusClasses = isComplete
                                        ? 'bg-emerald-100/80 text-emerald-700 border-emerald-200'
                                        : isNotStarted
                                            ? 'bg-amber-100/80 text-amber-700 border-amber-200'
                                            : 'bg-indigo-100/80 text-indigo-700 border-indigo-200';

                                    // Dynamic avatar colors based on name length or id
                                    const avatarColors = [
                                        'from-blue-500 to-cyan-500',
                                        'from-indigo-500 to-purple-500',
                                        'from-rose-400 to-red-500',
                                        'from-emerald-400 to-teal-500',
                                        'from-orange-400 to-amber-500'
                                    ];
                                    const colorClass = avatarColors[employee.id % avatarColors.length];

                                    return (
                                        <tr
                                            key={employee.id}
                                            className="group hover:bg-slate-50/50 transition-all duration-300"
                                        >
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-4">
                                                    <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${colorClass} text-sm font-bold text-white shadow-md group-hover:scale-105 transition-transform duration-300`}>
                                                        {employee.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-slate-900 text-[15px] group-hover:text-indigo-600 transition-colors">{employee.name}</p>
                                                        <p className="text-xs font-medium text-slate-500 mt-1">{employee.email || employee.personal_email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2">
                                                    <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
                                                    <span className="font-semibold text-slate-700">
                                                        {typeof employee.department === 'object' ? employee.department?.name : employee.department || '—'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5 hidden lg:table-cell">
                                                <span className="inline-flex items-center rounded-lg bg-slate-100 px-3 py-1.5 text-[13px] font-bold text-slate-600 border border-slate-200/60 uppercase tracking-wide shadow-sm">
                                                    {employee.employment_type || '—'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <span className={`inline-flex items-center justify-center rounded-xl px-4 py-1.5 text-[13px] font-bold border shadow-sm ${statusClasses}`}>
                                                    {statusLabel}
                                                </span>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden w-32 border border-slate-200/60 shadow-inner">
                                                        <div
                                                            className={`h-full rounded-full ${isComplete ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-blue-500'}`}
                                                            style={{ width: `${employee.progress}%`, transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' }}
                                                        />
                                                    </div>
                                                    <span className="text-[13px] font-black text-slate-700 w-8">{employee.progress}%</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-5">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <Link
                                                        href={route('hr.employees.show', employee.id)}
                                                        title="Voir Workflow"
                                                        className="px-4 py-2 text-[13px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-xl hover:bg-indigo-600 hover:text-white transition-colors shadow-sm"
                                                    >
                                                        Workflow
                                                    </Link>
                                                    <Link
                                                        href={route('hr.employees.edit', employee.id)}
                                                        title="Éditer le profil"
                                                        className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-400 bg-white border border-slate-200 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50 transition-colors shadow-sm"
                                                    >
                                                        <Pencil size={18} strokeWidth={2.5} />
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(employee.id, employee.name)}
                                                        title="Supprimer l'employé"
                                                        className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-400 bg-white border border-slate-200 hover:text-red-600 hover:border-red-300 hover:bg-red-50 transition-colors shadow-sm"
                                                    >
                                                        <Trash2 size={18} strokeWidth={2.5} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {employees.data.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="px-6 py-24 text-center">
                                            <div className="flex flex-col items-center justify-center text-slate-400">
                                                <Search size={48} strokeWidth={1} className="mb-4 text-slate-300" />
                                                <p className="text-lg font-bold text-slate-600">Aucun employé trouvé.</p>
                                                <p className="text-sm mt-1">Essayez une autre recherche.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {employees.links && employees.links.length > 3 && (
                        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-200/60 px-6 py-4 bg-slate-50/50 gap-4">
                            <div className="text-sm font-medium text-slate-500">
                                Affichage de <span className="font-bold text-slate-900">{employees.from || 0}</span> à <span className="font-bold text-slate-900">{employees.to || 0}</span> sur <span className="font-bold text-slate-900">{employees.total}</span> employés
                            </div>
                            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto">
                                {employees.links.map((link, k) => {
                                    if (link.url === null) {
                                        return (
                                            <div
                                                key={k}
                                                className="px-4 py-2.5 text-[13px] font-bold text-slate-400 bg-white border border-slate-200/60 rounded-xl cursor-not-allowed shadow-sm"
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
                </div>
            </div>
        </HRLayout>
    );
}
