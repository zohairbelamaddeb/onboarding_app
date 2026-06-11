import { Head, Link, useForm } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { ArrowLeft, Monitor, Key, Mail, Cpu, Loader2, CheckCircle2 } from 'lucide-react';

function FormField({ label, icon: Icon, error, children }) {
    return (
        <div className="space-y-2.5 lowercase">
            <label className="text-[11px] font-black uppercase tracking-widest text-slate-900 flex items-center gap-2">
                {Icon && <Icon size={12} className="text-indigo-600" />}
                {label}
            </label>
            <div className="relative group">
                {children}
            </div>
            {error && (
                <p className="flex items-center gap-1.5 text-[11px] font-bold text-rose-600 animate-fade-in">
                    <span className="h-1 w-1 rounded-full bg-rose-600" />
                    {error}
                </p>
            )}
        </div>
    );
}

function Input({ className = '', ...props }) {
    return (
        <input
            className={`w-full rounded-2xl border border-slate-200 bg-slate-50/30 px-5 py-3.5 text-sm font-bold text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-50 lowercase ${className}`}
            {...props}
        />
    );
}

export default function ConfigureEmployee({ employee, suggestedEmail, it_equipment }) {
    const { data, setData, post, processing, errors } = useForm({
        professional_email: suggestedEmail || '',
        pc_type: it_equipment?.pc_type || '',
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
            <Head title={`configuration: ${employee.name} | it`} />

            <div className="mx-auto max-w-5xl px-4 py-8 animate-fade-in-up lowercase">

                {/* Header Section */}
                <div className="mb-12 flex items-end justify-between">
                    <div className="flex items-center gap-5">
                        <div className="flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-slate-900 text-white text-2xl font-black shadow-2xl shadow-slate-200">
                            {employee.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-slate-900 tracking-tight [font-family:'Outfit']">configuration technique</h1>
                            <p className="text-sm font-bold text-slate-600 mt-1">
                                environnement de <span className="text-slate-900">{employee.name}</span> — {employee.department?.name || 'it support'}
                            </p>
                        </div>
                    </div>
                    <Link
                        href={route('it.tasks.index')}
                        className="px-6 py-2.5 rounded-xl border border-slate-200 text-xs font-black text-slate-900 hover:bg-slate-50 hover:text-indigo-600 transition-all flex items-center gap-2"
                    >
                        <ArrowLeft size={14} />
                        retour
                    </Link>
                </div>

                <form onSubmit={submit} className="bg-white border border-slate-200/60 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden relative">

                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

                    <div className="p-10 lg:p-14 space-y-12">

                        {/* Section 1: Email */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                            <div className="lg:col-span-1">
                                <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">adresse mail</h3>
                                <p className="text-xs font-bold text-slate-500 leading-relaxed italic">générer l'adresse mail interne pour le collaborateur.</p>
                            </div>

                            <div className="lg:col-span-2">
                                <FormField label="email assigné" icon={Mail} error={errors.professional_email}>
                                    <Input
                                        type="email"
                                        value={data.professional_email}
                                        onChange={e => setData('professional_email', e.target.value)}
                                        placeholder="ex: prenom.nom@company.com"
                                        required
                                    />
                                    <div className="mt-3 flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                                        <div className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                                        <p className="text-[11px] font-bold text-slate-500 italic">source email personnel : {employee.personal_email}</p>
                                    </div>
                                </FormField>
                            </div>
                        </div>

                        <div className="h-px w-full bg-slate-100" />

                        {/* Section 2: Matériel */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                            <div className="lg:col-span-1">
                                <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">poste & session</h3>
                                <p className="text-xs font-bold text-slate-500 leading-relaxed italic">configuration du matériel et des accès de session.</p>
                            </div>

                            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                                <FormField label="type de poste" icon={Monitor} error={errors.pc_type}>
                                    <Input
                                        type="text"
                                        value={data.pc_type}
                                        onChange={e => setData('pc_type', e.target.value)}
                                        placeholder="ex: laptop standard, poste dev..."
                                    />
                                </FormField>

                                <FormField label="nom de la machine" icon={Cpu} error={errors.pc_name}>
                                    <Input
                                        type="text"
                                        value={data.pc_name}
                                        onChange={e => setData('pc_name', e.target.value)}
                                        placeholder="ex: pc-dev-01"
                                    />
                                </FormField>

                                <FormField label="utilisateur session" icon={Key} error={errors.pc_username}>
                                    <Input
                                        type="text"
                                        value={data.pc_username}
                                        onChange={e => setData('pc_username', e.target.value)}
                                        placeholder="ex: nom.prenom"
                                    />
                                </FormField>

                                <FormField label="mot de passe" icon={Key} error={errors.pc_password}>
                                    <Input
                                        type="password"
                                        value={data.pc_password}
                                        onChange={e => setData('pc_password', e.target.value)}
                                        placeholder="mot de passe provisoire"
                                    />
                                </FormField>
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="bg-slate-50/80 backdrop-blur-sm border-t border-slate-100 px-12 py-10 flex items-center justify-end gap-8">
                        <Link
                            href={route('it.tasks.index')}
                            className="text-xs font-black text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-widest"
                        >
                            annuler
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-3 rounded-2xl bg-slate-900 px-12 py-4 text-xs font-black text-white shadow-2xl shadow-slate-200 hover:bg-indigo-600 transition-all active:scale-95 disabled:opacity-50"
                        >
                            {processing ? (
                                <Loader2 size={16} className="animate-spin" />
                            ) : (
                                <>
                                    <span>valider la configuration it</span>
                                    <CheckCircle2 size={16} />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </ITLayout>
    );
}
