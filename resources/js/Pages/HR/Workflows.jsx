import { Head, Link, router } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import {
    Search,
    LayoutGrid,
    List,
    Activity,
    ArrowUpRight,
    ChevronRight,
    User
} from 'lucide-react';

import { useState, useEffect } from 'react';

export default function Workflows({ employees, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters?.search || '');
    const [viewMode, setViewMode] = useState('grid');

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

    const getAvatarColor = (id) => {
        const colors = [
            'from-blue-500 to-cyan-500',
            'from-indigo-500 to-purple-500',
            'from-rose-400 to-red-500',
            'from-emerald-400 to-teal-500',
            'from-orange-400 to-amber-500',
        ];
        return colors[id % colors.length];
    };

    return (
        <HRLayout>
            <Head title="suivi des workflows | hr" />

            <div className="mx-auto max-w-7xl px-10 py-12 animate-fade-in-up lowercase">

                {/* Header & Controls */}
                <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
                            suivi des workflows
                        </h1>
                        <p className="mt-1 text-sm font-bold text-slate-500">
                            visualisez l'avancement des {employees.total || 0} intégrations en cours.
                        </p>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* View Switcher */}
                        <div className="flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-2.5 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
                            >
                                <LayoutGrid size={18} />
                            </button>
                            <button
                                onClick={() => setViewMode('table')}
                                className={`p-2.5 rounded-xl transition-all ${viewMode === 'table' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
                            >
                                <List size={18} />
                            </button>
                        </div>

                        {/* Search */}
                        <div className="relative w-full sm:w-72">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
                                <Search size={18} />
                            </div>
                            <input
                                type="text"
                                className="block w-full rounded-2xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm font-bold focus:border-indigo-500 outline-none transition-all shadow-sm"
                                placeholder="rechercher..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {employees.data && employees.data.length === 0 ? (
                    <div className="py-24 text-center bg-white rounded-[2.5rem] border border-slate-200 border-dashed">
                        <div className="mx-auto w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-200 mb-4">
                            <Search size={32} />
                        </div>
                        <p className="text-sm font-bold text-slate-400">aucun workflow en cours ne correspond à votre recherche.</p>
                    </div>
                ) : (
                    <>
                        {viewMode === 'grid' ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {employees.data.map(employee => (
                                    <EmployeeCard key={employee.id} employee={employee} color={getAvatarColor(employee.id)} />
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/40">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-slate-50/50 border-b border-slate-100">
                                        <tr className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
                                            <th className="px-8 py-5">collaborateur</th>
                                            <th className="px-8 py-5">étape actuelle</th>
                                            <th className="px-8 py-5">progression</th>
                                            <th className="px-8 py-5 text-right">actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {employees.data.map(employee => (
                                            <EmployeeRow key={employee.id} employee={employee} color={getAvatarColor(employee.id)} />
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Pagination */}
                        {employees.links && employees.links.length > 3 && (
                            <div className="mt-12 flex justify-center gap-2">
                                {employees.links.map((link, i) => (
                                    <Link
                                        key={i}
                                        href={link.url}
                                        className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all ${link.active ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-500 hover:border-indigo-300'}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </HRLayout>
    );
}

function EmployeeCard({ employee, color }) {
    const isComplete = employee.progress === 100;
    const statusClasses = isComplete
        ? 'bg-emerald-100/80 text-emerald-700 border-emerald-200'
        : 'bg-indigo-100/80 text-indigo-700 border-indigo-200';

    return (
        <Link
            href={route('hr.employees.show', employee.id)}
            className="group relative bg-white/70 backdrop-blur-xl border border-slate-200/60 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:bg-white hover:shadow-[0_20px_60px_rgba(79,70,229,0.08)] hover:border-indigo-200 transition-all duration-300 flex flex-col"
        >
            <div className="flex items-center gap-4 mb-6">
                <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-sm font-bold text-white shadow-md group-hover:scale-105 transition-transform duration-300`}>
                    {employee.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-black text-[15px] truncate group-hover:text-indigo-600 transition-colors">
                        {employee.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                        <p className="text-xs font-medium text-slate-600 truncate">
                            {employee.department?.name || employee.department || '—'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {/* Current Step Badge */}
                <div>
                    <span className={`inline-flex items-center justify-center whitespace-nowrap rounded-xl px-4 py-1.5 text-[13px] font-bold border shadow-sm w-full truncate ${statusClasses}`}>
                        {employee.current_step}
                    </span>
                </div>

                {/* Progress Bar (Matching Employee List) */}
                <div className="flex items-center gap-3 bg-slate-50/50 p-3.5 rounded-2xl border border-slate-100">
                    <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60 shadow-inner">
                        <div
                            className={`h-full rounded-full ${isComplete ? 'bg-gradient-to-r from-emerald-400 to-emerald-500' : 'bg-gradient-to-r from-indigo-500 to-blue-500'}`}
                            style={{ width: `${employee.progress}%`, transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' }}
                        />
                    </div>
                    <span className="text-[13px] font-black text-black w-8 text-right">{employee.progress}%</span>
                </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 group-hover:text-indigo-600 transition-colors">Consulter le dossier</span>
                <div className="flex items-center justify-center w-8 h-8 rounded-xl text-indigo-600 bg-indigo-50 border border-indigo-200 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                    <ArrowUpRight size={16} strokeWidth={2.5} />
                </div>
            </div>
        </Link>
    );
}

function EmployeeRow({ employee, color }) {
    return (
        <tr className="group hover:bg-slate-50/50 transition-all">
            <td className="px-8 py-5">
                <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-sm`}>
                        <User size={18} strokeWidth={2.5} />
                    </div>
                    <div>
                        <p className="text-sm font-black text-slate-900">{employee.name}</p>
                        <p className="text-[11px] font-bold text-slate-400">{employee.department?.name || employee.department || '—'}</p>
                    </div>
                </div>
            </td>
            <td className="px-8 py-5">
                <div className="flex items-center gap-2">
                    <Activity size={14} className="text-indigo-400" />
                    <span className="text-xs font-bold text-slate-600">{employee.current_step}</span>
                </div>
            </td>
            <td className="px-8 py-5">
                <div className="flex items-center gap-3">
                    <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-slate-900 transition-all duration-1000" style={{ width: `${employee.progress}%` }} />
                    </div>
                    <span className="text-[11px] font-black text-slate-900">{employee.progress}%</span>
                </div>
            </td>
            <td className="px-8 py-5 text-right">
                <Link href={route('hr.employees.show', employee.id)} className="inline-flex p-2 rounded-lg text-slate-400 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
                    <ArrowUpRight size={18} />
                </Link>
            </td>
        </tr>
    );
}