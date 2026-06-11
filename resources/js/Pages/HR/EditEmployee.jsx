import { Head, Link, useForm } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { Edit2, Mail, Users, Briefcase, CalendarDays, ChevronDown, Loader2, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const EMPLOYMENT_TYPES = [
    { value: 'cdi',      label: 'cdi' },
    { value: 'cdd',      label: 'cdd' },
    { value: 'stagiaire', label: 'stage' },
];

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
                <p className="flex items-center gap-1.5 text-[11px] font-bold text-rose-500 animate-fade-in">
                    <span className="h-1 w-1 rounded-full bg-rose-500" />
                    {error}
                </p>
            )}
        </div>
    );
}

function Input({ className = '', ...props }) {
    return (
        <input
            className={`w-full rounded-2xl border border-slate-200 bg-slate-50/30 px-5 py-3.5 text-sm font-bold text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-50 lowercase ${className}`}
            {...props}
        />
    );
}

function Select({ children, className = '', ...props }) {
    return (
        <div className="relative lowercase">
            <select
                className={`w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50/30 px-5 py-3.5 text-sm font-bold text-slate-900 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-50 ${className}`}
                {...props}
            >
                {children}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
        </div>
    );
}

export default function EditEmployee({ employee, managers = [], departments = [] }) {
    const { data, setData, put, processing, errors } = useForm({
        name:            employee.name || '',
        personal_email:  employee.personal_email || '',
        department_id:   employee.department_id || '',
        employment_type: employee.employment_type || '',
        manager_id:      employee.manager_id || '',
        start_date:      employee.start_date || '',
    });

    const [filteredManagers, setFilteredManagers] = useState([]);

    useEffect(() => {
        if (data.department_id) {
            const filtered = managers.filter(m => String(m.department_id) === String(data.department_id));
            setFilteredManagers(filtered);
        } else {
            setFilteredManagers([]);
        }
    }, [data.department_id, managers]);

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('hr.employees.update', employee.id));
    };

    return (
        <HRLayout>
            <Head title={`modifier ${employee.name} | hr`} />

            <div className="mx-auto max-w-6xl px-10 py-12 animate-fade-in-up lowercase">
                
                {/* Premium Header */}
                <div className="mb-12 flex items-end justify-between">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="h-10 w-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-xl shadow-slate-200">
                                <Edit2 size={20} />
                            </div>
                            <h1 className="text-3xl font-black text-slate-900 tracking-tight">modification profil</h1>
                        </div>
                        <p className="text-sm font-bold text-slate-500">mise à jour des informations professionnelles de {employee.name}.</p>
                    </div>
                    <Link 
                        href={route('hr.employees')} 
                        className="px-6 py-2.5 rounded-xl border border-slate-200 text-xs font-black text-slate-500 hover:bg-slate-50 hover:text-indigo-600 transition-all flex items-center gap-2"
                    >
                        <ArrowLeft size={14} />
                        annuler & retour
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="bg-white border border-slate-200/60 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 overflow-hidden relative">
                    
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-slate-900 via-indigo-600 to-slate-900" />

                    <div className="p-12 lg:p-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                            
                            {/* Section Header */}
                            <div className="col-span-full">
                                <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-indigo-500 flex items-center gap-4">
                                    <span className="flex-shrink-0">identité du collaborateur</span>
                                    <div className="h-px w-full bg-slate-100" />
                                </h2>
                            </div>

                            <FormField label="nom et prénom" icon={Users} error={errors.name}>
                                <Input
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="ex: yassine el amrani"
                                    required
                                />
                            </FormField>

                            <FormField label="email de contact" icon={Mail} error={errors.personal_email}>
                                <Input
                                    type="email"
                                    value={data.personal_email}
                                    onChange={e => setData('personal_email', e.target.value)}
                                    placeholder="yassine.e@gmail.com"
                                    required
                                />
                            </FormField>

                            {/* Section Header */}
                            <div className="col-span-full pt-4">
                                <h2 className="text-[14px] font-black uppercase tracking-[0.2em] text-indigo-500 flex items-center gap-4">
                                    <span className="flex-shrink-0">affectation & contrat</span>
                                    <div className="h-px w-full bg-slate-100" />
                                </h2>
                            </div>

                            <FormField label="département" icon={Briefcase} error={errors.department_id}>
                                <Select
                                    value={data.department_id}
                                    onChange={e => setData('department_id', e.target.value)}
                                    required
                                >
                                    <option value="" disabled hidden>sélectionner un département</option>
                                    {departments.map(d => (
                                        <option key={d.id} value={d.id}>{d.name}</option>
                                    ))}
                                </Select>
                            </FormField>

                            <FormField label="type de contrat" error={errors.employment_type}>
                                <Select
                                    value={data.employment_type}
                                    onChange={e => setData('employment_type', e.target.value)}
                                    required
                                >
                                    <option value="" disabled hidden>type de contrat</option>
                                    {EMPLOYMENT_TYPES.map(t => (
                                        <option key={t.value} value={t.value}>{t.label}</option>
                                    ))}
                                </Select>
                            </FormField>

                            <FormField label="responsable hiérarchique" icon={Users} error={errors.manager_id}>
                                <Select
                                    value={data.manager_id}
                                    onChange={e => setData('manager_id', e.target.value)}
                                    disabled={!data.department_id}
                                >
                                    <option value="" disabled hidden>{data.department_id ? 'choisir un manager' : 'choisir un département...'}</option>
                                    {filteredManagers.map(m => (
                                        <option key={m.id} value={m.id}>{m.name}</option>
                                    ))}
                                </Select>
                            </FormField>

                            <FormField label="date d'intégration" icon={CalendarDays} error={errors.start_date}>
                                <Input
                                    type="date"
                                    value={data.start_date}
                                    onChange={e => setData('start_date', e.target.value)}
                                />
                            </FormField>

                        </div>
                    </div>

                    {/* Actions Footer */}
                    <div className="bg-slate-50/80 backdrop-blur-sm border-t border-slate-100 px-12 py-10 flex items-center justify-end gap-8">
                        <Link
                            href={route('hr.employees')}
                            className="text-xs font-black text-slate-400 hover:text-slate-900 transition-colors uppercase tracking-widest"
                        >
                            annuler
                        </Link>
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-3 rounded-2xl bg-slate-900 px-12 py-4 text-xs font-black text-white shadow-2xl shadow-slate-200 hover:bg-indigo-600 hover:shadow-indigo-100 transition-all active:scale-95 disabled:opacity-50"
                        >
                            {processing ? (
                                <Loader2 size={16} className="animate-spin" />
                            ) : (
                                <>
                                    <span>enregistrer les modifications</span>
                                    <CheckCircle2 size={16} />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </HRLayout>
    );
}
