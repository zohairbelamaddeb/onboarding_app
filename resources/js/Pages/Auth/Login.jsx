import { Head, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';
import { Mail, Lock, Loader2, LogIn } from 'lucide-react';

export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Connexion" />

            {status && (
                <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-center text-sm font-medium text-green-700">
                    {status}
                </div>
            )}

            <div className="mb-6 text-center">
                <p className="text-sm text-slate-500">
                    Entrez vos identifiants professionnels pour vous connecter.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                {/* Email Field */}
                <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                        <Mail size={14} /> Adresse Email
                    </label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="rh@entreprise.com"
                        required
                        autoComplete="username"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:ring-2 bg-slate-50 ${errors.email ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'}`}
                    />
                    {errors.email && (
                        <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>
                    )}
                </div>

                {/* Password Field */}
                <div>
                    <div className="mb-1.5 flex items-center justify-between">
                        <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-600">
                            <Lock size={14} /> Mot de passe
                        </label>
                        <a href={route('password.request')} className="text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-500">
                            Oublié ?
                        </a>
                    </div>
                    <input
                        type="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder="••••••••"
                        required
                        autoComplete="current-password"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:ring-2 bg-slate-50 ${errors.password ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'}`}
                    />
                    {errors.password && (
                        <p className="mt-1.5 text-xs text-red-500">{errors.password}</p>
                    )}
                </div>

                {/* Submit */}
                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white transition-all hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:opacity-70"
                    >
                        {processing ? <Loader2 size={18} className="animate-spin" /> : <LogIn size={18} />}
                        {processing ? 'Connexion en cours...' : 'Se connecter'}
                    </button>
                </div>
            </form>

            <div className="mt-8 rounded-xl border border-slate-100 bg-slate-50 p-4 text-center">
                <p className="text-xs font-bold text-slate-600 mb-2">Identifiants de test (Seeder)</p>
                <div className="flex justify-center gap-6 text-xs mt-2">
                    <div className="text-left text-slate-500">
                        <span className="block text-indigo-600 font-semibold">rh@entreprise.com</span>
                        <span>mdp: password</span>
                    </div>
                    <div className="w-px bg-slate-200"></div>
                    <div className="text-left text-slate-500">
                        <span className="block text-sky-600 font-semibold">it@entreprise.com</span>
                        <span>mdp: password</span>
                    </div>
                </div>
            </div>
        </GuestLayout>
    );
}
