import { Head, Link, useForm } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { ArrowLeft, Monitor, Key, Mail, Cpu } from 'lucide-react';

export default function ConfigureEmployee({ employee, suggestedEmail, it_equipment }) {
    const { data, setData, post, processing, errors } = useForm({
        professional_email: suggestedEmail || '',
        pc_type: it_equipment?.pc_type || 'Laptop standard (Windows)',
        pc_name: it_equipment?.pc_name || '',
        pc_username: it_equipment?.pc_username || '',
        pc_password: it_equipment?.pc_password || '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('it.employees.save', employee.id));
    };

    return (
        <ITLayout>
            <Head title={`Configuration: ${employee.name} | IT`} />

            <div className="mx-auto max-w-4xl px-8 py-10">
                <div className="mb-8">
                    <Link 
                        href={route('it.dashboard')}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors mb-6"
                    >
                        <ArrowLeft size={16} strokeWidth={2.5} /> Retour aux tâches
                    </Link>
                    
                    <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-xl font-black text-indigo-600 shadow-sm border border-indigo-100">
                            {employee.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h1 className="text-[26px] font-black text-slate-900 tracking-tight leading-tight">
                                Configuration Technique
                            </h1>
                            <p className="text-sm font-medium text-slate-500">
                                Préparez l'environnement de <strong className="text-slate-700">{employee.name}</strong> ({typeof employee.department === 'object' ? employee.department?.name : employee.department || '—'})
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-[0_2px_15px_rgba(0,0,0,0.03)] overflow-hidden">
                    <div className="border-b border-slate-100 bg-slate-50/50 px-8 py-5">
                        <h2 className="text-[15px] font-bold text-slate-800 flex items-center gap-2">
                            <Monitor size={18} className="text-indigo-500" /> Attributions & Paramètres
                        </h2>
                    </div>

                    <form onSubmit={submit} className="p-8 space-y-8">
                        {/* Section Email */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2">1. Adresse Professionnelle</h3>
                            
                            <div>
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <Mail size={16} className="text-slate-400" /> Email assigné
                                </label>
                                <input 
                                    type="email"
                                    value={data.professional_email}
                                    onChange={e => setData('professional_email', e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-slate-900 transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                    required
                                />
                                {errors.professional_email && <p className="mt-1 text-sm text-red-500">{errors.professional_email}</p>}
                                <p className="mt-1.5 text-xs text-slate-500">Email personnel source : {employee.personal_email}</p>
                            </div>
                        </div>

                        {/* Section Matériel */}
                        <div className="space-y-4 pt-4">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-100 pb-2">2. Matériel & Session</h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <Cpu size={16} className="text-slate-400" /> Type de Poste
                                    </label>
                                    <select 
                                        value={data.pc_type}
                                        onChange={e => setData('pc_type', e.target.value)}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-slate-900 transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                    >
                                        <option value="Laptop standard (Windows)">Laptop standard (Windows)</option>
                                        <option value="Laptop dev (Windows HighPerf)">Laptop dev (Windows HighPerf)</option>
                                        <option value="MacBook Air (Apple Silicon)">MacBook Air (Apple Silicon)</option>
                                        <option value="MacBook Pro (Apple Silicon)">MacBook Pro (Apple Silicon)</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Nom de la machine (Optionnel)</label>
                                    <input 
                                        type="text"
                                        value={data.pc_name}
                                        onChange={e => setData('pc_name', e.target.value)}
                                        placeholder="Ex: PC-DEV-042"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">Nom d'utilisateur de session</label>
                                    <input 
                                        type="text"
                                        value={data.pc_username}
                                        onChange={e => setData('pc_username', e.target.value)}
                                        placeholder="Ex: j.dupont"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                    />
                                    {errors.pc_username && <p className="mt-1 text-sm text-red-500">{errors.pc_username}</p>}
                                </div>

                                <div>
                                    <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                        <Key size={16} className="text-slate-400" /> Mot de passe provisoire
                                    </label>
                                    <input 
                                        type="text"
                                        value={data.pc_password}
                                        onChange={e => setData('pc_password', e.target.value)}
                                        placeholder="Généré ou manuel..."
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] transition-colors focus:border-indigo-500 focus:bg-white focus:ring-1 focus:ring-indigo-500 outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="pt-8 flex items-center justify-end border-t border-slate-100 gap-4">
                            <Link 
                                href={route('it.dashboard')}
                                className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
                            >
                                Annuler
                            </Link>
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-8 py-3 text-[15px] font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 disabled:opacity-50"
                            >
                                Valider la configuration IT
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </ITLayout>
    );
}
