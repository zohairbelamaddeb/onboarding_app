import { Head, Link, useForm } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { UserPlus, Mail, Users, Briefcase, CalendarDays, ChevronDown, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const EMPLOYMENT_TYPES = [
    { value: 'cdi',      label: 'CDI — Contrat à Durée Indéterminée' },
    { value: 'cdd',      label: 'CDD — Contrat à Durée Déterminée' },
    { value: 'stagiaire', label: 'Stage' },
];

function FormField({ label, icon: Icon, error, children }) {
    return (
        <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-600">
                {Icon && <Icon size={14} />}
                {label}
            </label>
            {children}
            {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
        </div>
    );
}

function Input({ className = '', ...props }) {
    return (
        <input
            className={`w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 ${className}`}
            {...props}
        />
    );
}

function Select({ children, className = '', ...props }) {
    return (
        <div className="relative">
            <select
                className={`w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 ${className}`}
                {...props}
            >
                {children}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
        </div>
    );
}

export default function CreateEmployee({ managers = [], departments = [] }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name:            '',
        personal_email:  '',
        department_id:   '',
        employment_type: 'cdi',
        manager_id:      '',
        start_date:      '',
    });

    const [filteredManagers, setFilteredManagers] = useState([]);

    useEffect(() => {
        if (data.department_id) {
            const filtered = managers.filter(m => String(m.department_id) === String(data.department_id));
            setFilteredManagers(filtered);
            
            // Auto-reset manager if not in department anymore
            if (data.manager_id && !filtered.some(m => String(m.id) === String(data.manager_id))) {
                setData('manager_id', '');
            }
        } else {
            setFilteredManagers([]);
            setData('manager_id', '');
        }
    }, [data.department_id, managers]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('hr.employees.store'), {
            onSuccess: () => reset()
        });
    };

    return (
        <HRLayout>
            <Head title="Créer un Employé" />

            <div className="mx-auto max-w-5xl px-8 py-10">
                {/* Title */}
                <div className="mb-10 flex items-center gap-5">
                    <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm"
                        style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}
                    >
                        <UserPlus size={26} className="text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Nouveau collaborateur</h1>
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Personal Information */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                        <div className="grid grid-cols-2 gap-8">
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
                    </div>

                    {/* Professional Information */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                        <div className="grid grid-cols-2 gap-8 gap-y-8">
                            <FormField label="Département" icon={Briefcase} error={errors.department_id}>
                                <Select
                                    id="department_id"
                                    value={data.department_id}
                                    onChange={e => setData('department_id', e.target.value)}
                                    required
                                >
                                    <option value="">— Choisir un département —</option>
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

                            <FormField label="Manager direct (Filtre par département)" icon={Users} error={errors.manager_id}>
                                <Select
                                    id="manager_id"
                                    value={data.manager_id}
                                    onChange={e => setData('manager_id', e.target.value)}
                                    disabled={!data.department_id}
                                >
                                    <option value="">{data.department_id ? '— Aucun manager —' : '— Choisissez d\'abord un département —'}</option>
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

                    {/* Submit & Cancel Actions */}
                    <div className="flex justify-end gap-4 pt-2">
                        <Link
                            href={route('hr.dashboard')}
                            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            Annuler
                        </Link>
                        <button
                            id="submit-create-employee"
                            type="submit"
                            disabled={processing}
                            className={`flex items-center gap-2 rounded-xl px-8 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${processing ? 'cursor-not-allowed opacity-70' : ''}`}
                            style={{
                                background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                                boxShadow: !processing ? '0 4px 14px rgba(99,102,241,0.4)' : 'none',
                            }}
                        >
                            {processing ? <Loader2 size={16} className="animate-spin" /> : <UserPlus size={16} />}
                            {processing ? 'Envoi asynchrone...' : 'Créer le collaborateur'}
                        </button>
                    </div>
                </form>
            </div>
        </HRLayout>
    );
}
