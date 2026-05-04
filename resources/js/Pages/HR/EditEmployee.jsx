import { Head, Link, useForm } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { Edit2, ArrowLeft, Mail, Users, Briefcase, CalendarDays, ChevronDown, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const EMPLOYMENT_TYPES = [
    { value: 'cdi',      label: 'CDI — Contrat à Durée Indéterminée' },
    { value: 'cdd',      label: 'CDD — Contrat à Durée Déterminée' },
    { value: 'stagiaire', label: 'Stage' },
];

function FormField({ label, icon: Icon, error, children }) {
    return (
        <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {Icon && <Icon size={12} />}
                {label}
            </label>
            {children}
            {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
        </div>
    );
}

function Input({ className = '', ...props }) {
    return (
        <input
            className={`w-full rounded-xl border bg-slate-800/60 px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 ${className}`}
            style={{ borderColor: 'rgb(51 65 85)' }}
            {...props}
        />
    );
}

function Select({ children, className = '', ...props }) {
    return (
        <div className="relative">
            <select
                className={`w-full appearance-none rounded-xl border bg-slate-800/60 px-4 py-2.5 text-sm text-white outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 ${className}`}
                style={{ borderColor: 'rgb(51 65 85)' }}
                {...props}
            >
                {children}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
    );
}

export default function EditEmployee({ employee, managers = [], departments = [] }) {
    const { data, setData, put, processing, errors } = useForm({
        name:            employee.name || '',
        personal_email:  employee.personal_email || '',
        department_id:   employee.department_id || '',
        employment_type: employee.employment_type || 'cdi',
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
            <Head title={`Modifier ${employee.name}`} />

            {/* Header */}
            <header
                className="sticky top-0 z-10 border-b px-8 py-4 flex items-center gap-4"
                style={{ background: 'rgba(15,23,42,0.95)', borderColor: 'rgb(30 41 59)', backdropFilter: 'blur(8px)' }}
            >
                <Link href={route('hr.dashboard')} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <ArrowLeft size={16} /> Retour au tableau de bord
                </Link>
                <span className="text-slate-700">›</span>
                <span className="text-sm font-medium text-white">Modification</span>
            </header>

            <div className="mx-auto max-w-2xl px-8 py-10">
                {/* Title */}
                <div className="mb-8 flex items-center gap-4">
                    <div
                        className="flex h-12 w-12 items-center justify-center rounded-2xl"
                        style={{ background: 'linear-gradient(135deg,#f59e0b,#d97706)' }}
                    >
                        <Edit2 size={22} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-white">Modifier le profil de {employee.name}</h1>
                        <p className="text-sm text-slate-400">
                            Ajustez les informations RH du collaborateur.
                        </p>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    <div
                        className="space-y-4 rounded-2xl border p-5"
                        style={{ background: 'rgb(15 23 42)', borderColor: 'rgb(30 41 59)' }}
                    >
                        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                            Informations personnelles
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <FormField label="Nom complet" icon={Users} error={errors.name}>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    placeholder="ex: Jean Dupont"
                                    required
                                />
                            </FormField>

                            <FormField label="Email personnel" icon={Mail} error={errors.personal_email}>
                                <Input
                                    id="personal_email"
                                    type="email"
                                    value={data.personal_email}
                                    onChange={e => setData('personal_email', e.target.value)}
                                    placeholder="jean.dupont@gmail.com"
                                    required
                                />
                            </FormField>
                        </div>

                        <div className="border-t pt-4" style={{ borderColor: 'rgb(30 41 59)' }}>
                            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-amber-400">
                                Informations professionnelles
                            </p>
                            
                            <div className="grid grid-cols-2 gap-4 gap-y-4">
                                <FormField label="Département" icon={Briefcase} error={errors.department_id}>
                                    <Select
                                        id="department_id"
                                        value={data.department_id}
                                        onChange={e => setData('department_id', e.target.value)}
                                        required
                                    >
                                        <option value="">— Choisir —</option>
                                        {departments.map(d => (
                                            <option key={d.id} value={d.id}>{d.name}</option>
                                        ))}
                                    </Select>
                                </FormField>

                                <FormField label="Type de contrat" error={errors.employment_type}>
                                    <Select
                                        id="employment_type"
                                        value={data.employment_type}
                                        onChange={e => setData('employment_type', e.target.value)}
                                    >
                                        {EMPLOYMENT_TYPES.map(t => (
                                            <option key={t.value} value={t.value}>{t.label}</option>
                                        ))}
                                    </Select>
                                </FormField>

                                <FormField label="Manager direct (Filtre par dépt.)" icon={Users} error={errors.manager_id}>
                                    <Select
                                        id="manager_id"
                                        value={data.manager_id}
                                        onChange={e => setData('manager_id', e.target.value)}
                                        disabled={!data.department_id}
                                    >
                                        <option value="">{data.department_id ? '— Aucun manager —' : '— Choisir dépt. d\'abord —'}</option>
                                        {filteredManagers.map(m => (
                                            <option key={m.id} value={m.id}>{m.name}</option>
                                        ))}
                                    </Select>
                                </FormField>

                                <FormField label="Date d'arrivée" icon={CalendarDays} error={errors.start_date}>
                                    <Input
                                        id="start_date"
                                        type="date"
                                        value={data.start_date}
                                        onChange={e => setData('start_date', e.target.value)}
                                    />
                                </FormField>
                            </div>
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="mt-6 flex justify-end">
                        <button
                            id="submit-edit-employee"
                            type="submit"
                            disabled={processing}
                            className={`flex items-center gap-2 rounded-xl px-8 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 ${processing ? 'cursor-not-allowed opacity-70' : ''}`}
                            style={{
                                background: 'linear-gradient(135deg,#f59e0b,#d97706)',
                                boxShadow: !processing ? '0 4px 14px rgba(245,158,11,0.4)' : 'none',
                            }}
                        >
                            {processing ? <Loader2 size={16} className="animate-spin" /> : <Edit2 size={16} />}
                            {processing ? 'Enregistrement asynchrone…' : 'Enregistrer les modifications'}
                        </button>
                    </div>
                </form>
            </div>
        </HRLayout>
    );
}
