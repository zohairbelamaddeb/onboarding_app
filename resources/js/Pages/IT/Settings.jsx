import { Head, Link } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { History, CheckCircle2, ShieldCheck, Monitor, Clock, Pencil, Mail, ChevronLeft, ChevronRight } from 'lucide-react';

function Pagination({ links }) {
    if (links.length <= 3) return null;
    
    return (
        <div className="flex items-center justify-center gap-1.5 py-8">
            {links.map((link, i) => {
                const isPrev = link.label.includes('Previous');
                const isNext = link.label.includes('Next');
                
                return (
                    <Link
                        key={i}
                        href={link.url || '#'}
                        className={`
                            flex h-10 min-w-[40px] items-center justify-center rounded-xl px-3 text-[13px] font-black transition-all
                            ${link.active 
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                                : link.url 
                                    ? 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-600 hover:text-indigo-600' 
                                    : 'text-slate-300 pointer-events-none'
                            }
                        `}
                        dangerouslySetInnerHTML={{ 
                            __html: isPrev ? '<' : isNext ? '>' : link.label 
                        }}
                    />
                );
            })}
        </div>
    );
}

function HistoryRow({ employee }) {
    const itEquipment = employee.it_equipment || {};
    
    return (
        <tr className="group hover:bg-slate-50/30 transition-colors lowercase">
            <td className="px-8 py-5">
                <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white font-black text-sm shadow-lg shadow-indigo-100">
                        {employee.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p className="font-black text-slate-900 leading-none mb-1">{employee.name}</p>
                        <p className="text-[11px] font-bold text-slate-500">
                            {employee.email}
                        </p>
                    </div>
                </div>
            </td>
            <td className="px-8 py-5">
                <p className="text-sm font-bold text-slate-600">{employee.department?.name || 'it support'}</p>
            </td>
            <td className="px-8 py-5">
                <div className="flex items-center gap-2">
                    <Monitor size={14} className="text-indigo-400" />
                    <p className="text-sm font-bold text-slate-600">{itEquipment.pc_type || '—'}</p>
                </div>
            </td>
            <td className="px-8 py-5 text-right">
                <div className="flex items-center justify-end gap-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-100 text-emerald-600">
                        <CheckCircle2 size={14} />
                        <span className="text-[11px] font-black uppercase tracking-widest">configuré</span>
                    </div>
                    <Link
                        href={route('it.employees.configure', employee.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-600 hover:shadow-xl hover:shadow-indigo-500/10 transition-all"
                    >
                        <Pencil size={16} />
                    </Link>
                </div>
            </td>
        </tr>
    );
}

export default function ArchivesPage({ history }) {
    return (
        <ITLayout>
            <Head title="archives & historique | it" />

            <div className="mx-auto max-w-6xl px-4 py-8 animate-fade-in-up lowercase">
                
                {/* Header */}
                <div className="mb-10 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tighter [font-family:'Outfit']">archives & historique</h1>
                        <p className="text-sm font-bold text-slate-500 mt-1">historique complet des collaborateurs configurés par le département it.</p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-2xl border border-indigo-100">
                        <Clock size={16} className="text-indigo-600" />
                        <span className="text-[11px] font-black text-indigo-600 uppercase tracking-widest">{history.total} entrées</span>
                    </div>
                </div>

                {/* Info Card - Modern Blue Style */}
                <div className="mb-10 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
                    <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        <div className="h-20 w-20 rounded-3xl bg-white/20 backdrop-blur-2xl flex items-center justify-center border border-white/30 shadow-2xl">
                            <ShieldCheck size={40} className="text-white" />
                        </div>
                        <div className="text-center md:text-left">
                            <h2 className="text-2xl font-black tracking-tight">traçabilité technique garantie</h2>
                            <p className="text-indigo-50 text-base font-medium mt-2 leading-relaxed max-w-xl">
                                visualisez les accès accordés et modifiez les configurations si nécessaire. les managers sont automatiquement exclus pour une gestion simplifiée des recrues.
                            </p>
                        </div>
                    </div>
                </div>

                {/* History Table */}
                <div className="bg-white border border-slate-200/60 rounded-[2.5rem] shadow-[0_10px_40px_rgba(0,0,0,0.02)] overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-slate-50/50 border-b border-slate-100">
                                    <th className="px-8 py-5 text-[11px] font-black uppercase tracking-widest text-slate-400">collaborateur / email</th>
                                    <th className="px-8 py-5 text-[11px] font-black uppercase tracking-widest text-slate-400">département</th>
                                    <th className="px-8 py-5 text-[11px] font-black uppercase tracking-widest text-slate-400">type de poste</th>
                                    <th className="px-8 py-5 text-right text-[11px] font-black uppercase tracking-widest text-slate-400">actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {history.data.length > 0 ? (
                                    history.data.map((employee) => (
                                        <HistoryRow key={employee.id} employee={employee} />
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="4" className="px-8 py-24 text-center">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="h-16 w-16 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-300">
                                                    <Mail size={32} />
                                                </div>
                                                <p className="text-[15px] font-bold text-slate-400">aucun historique de configuration trouvé.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                    
                    {/* Pagination */}
                    <Pagination links={history.links} />
                </div>
            </div>
        </ITLayout>
    );
}
