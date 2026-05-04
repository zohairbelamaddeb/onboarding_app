import { useState } from 'react';
import { Head } from '@inertiajs/react';
import { useForm } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { Mail, Server, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

function SmtpForm() {
    const [open, setOpen] = useState(false);
    const { data, setData, processing, errors, post } = useForm({
        smtp_host: 'smtp.mailtrap.io',
        smtp_port: '587',
        smtp_user: '',
        smtp_password: '',
        from_email: 'no-reply@company.com',
        from_name: 'HR System',
    });

    const submit = (e) => {
        e.preventDefault();
        // In a real scenario: post(route('it.settings.save'));
        alert('Configuration sauvegardée localement (aucun backend SMTP implémenté pour cette démonstration).');
    };

    return (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <button
                onClick={() => setOpen(!open)}
                className="flex w-full items-center gap-4 p-6 text-left hover:bg-slate-50 transition-colors"
            >
                <div className="bg-blue-50 text-blue-600 p-3 rounded-xl flex-shrink-0">
                    <Mail size={22} />
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-slate-900">Configuration SMTP — Envoi Email</h3>
                    <p className="text-sm text-slate-500 mt-0.5">
                        Configurez le serveur d'envoi pour les emails d'identifiants (Étape 4).
                    </p>
                </div>
                <span className="text-slate-400">
                    {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </span>
            </button>

            {open && (
                <form onSubmit={submit} className="border-t border-slate-100 p-6 space-y-5 bg-slate-50/40">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Hôte SMTP</label>
                            <input
                                type="text"
                                value={data.smtp_host}
                                onChange={e => setData('smtp_host', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                                placeholder="smtp.example.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Port</label>
                            <input
                                type="number"
                                value={data.smtp_port}
                                onChange={e => setData('smtp_port', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                                placeholder="587"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Utilisateur SMTP</label>
                            <input
                                type="text"
                                value={data.smtp_user}
                                onChange={e => setData('smtp_user', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                                placeholder="username@company.com"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Mot de passe SMTP</label>
                            <input
                                type="password"
                                value={data.smtp_password}
                                onChange={e => setData('smtp_password', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                                placeholder="••••••••"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email d'expéditeur</label>
                            <input
                                type="email"
                                value={data.from_email}
                                onChange={e => setData('from_email', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nom d'expéditeur</label>
                            <input
                                type="text"
                                value={data.from_name}
                                onChange={e => setData('from_name', e.target.value)}
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-indigo-600/20 disabled:opacity-50"
                        >
                            <CheckCircle2 size={16} /> Sauvegarder la configuration
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}

export default function SettingsPage() {
    return (
        <ITLayout>
            <Head title="Paramètres Techniques | IT" />

            <div className="mx-auto max-w-4xl px-8 py-10">
                <div className="mb-8">
                    <h1 className="text-[26px] font-black text-slate-900 tracking-tight">
                        Paramètres Techniques
                    </h1>
                    <p className="mt-1.5 text-sm font-medium text-slate-500">
                        Configuration des services systèmes utilisés par la plateforme.
                    </p>
                </div>

                <div className="flex flex-col gap-6">
                    <SmtpForm />

                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-start gap-4 opacity-60">
                        <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl flex-shrink-0">
                            <Server size={22} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 mb-1">Intégration Active Directory</h3>
                            <p className="text-sm text-slate-500">Liaison LDAP pour automatisation des comptes (module à venir).</p>
                            <span className="mt-3 inline-block px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-xs font-bold">Bientôt disponible</span>
                        </div>
                    </div>
                </div>
            </div>
        </ITLayout>
    );
}
