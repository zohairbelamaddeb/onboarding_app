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
                <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-medium text-emerald-700 shadow-sm">
                    {status}
                </div>
            )}

            <div className="mb-10 text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-gradient-to-tr from-indigo-600 to-indigo-500 shadow-xl shadow-indigo-600/30 group-hover:scale-105 transition-transform duration-500">
                    <LogIn size={36} strokeWidth={2.5} className="text-white ml-1" />
                </div>
                <h1 className="text-[2rem] font-black tracking-tight text-slate-900 mb-2 lowercase leading-none">bienvenue</h1>
                <p className="text-sm font-semibold text-slate-500 lowercase">
                    entrez vos identifiants pour accéder à votre espace
                </p>
            </div>

            <form onSubmit={submit} className="space-y-6">
                {/* Email Field */}
                <div>
                    <label className="mb-2 flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-slate-500">
                        <Mail size={14} className="text-indigo-500" /> adresse email
                    </label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        placeholder="votre.email@entreprise.com"
                        required
                        autoComplete="username"
                        className={`w-full rounded-2xl border-2 px-5 py-3.5 text-sm font-bold text-slate-900 placeholder-slate-400 outline-none transition-all focus:ring-4 bg-slate-50/50 ${errors.email ? 'border-red-200 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-100 focus:border-indigo-500 focus:ring-indigo-500/10 hover:border-slate-300 focus:bg-white'}`}
                    />
                    {errors.email && (
                        <p className="mt-2 text-xs font-bold text-red-500 flex items-center gap-1">
                            <span className="h-1 w-1 rounded-full bg-red-500"></span>
                            {errors.email}
                        </p>
                    )}
                </div>

                {/* Password Field */}
                <div>
                    <div className="mb-2 flex items-center justify-between">
                        <label className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-slate-500">
                            <Lock size={14} className="text-indigo-500" /> mot de passe
                        </label>
                        <a href={route('password.request')} className="text-[11px] font-black uppercase tracking-widest text-indigo-500 transition-colors hover:text-indigo-600">
                            oublié ?
                        </a>
                    </div>
                    <input
                        type="password"
                        value={data.password}
                        onChange={(e) => setData('password', e.target.value)}
                        placeholder="••••••••"
                        required
                        autoComplete="current-password"
                        className={`w-full rounded-2xl border-2 px-5 py-3.5 text-sm font-bold text-slate-900 placeholder-slate-400 outline-none transition-all focus:ring-4 bg-slate-50/50 ${errors.password ? 'border-red-200 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-100 focus:border-indigo-500 focus:ring-indigo-500/10 hover:border-slate-300 focus:bg-white'}`}
                    />
                    {errors.password && (
                        <p className="mt-2 text-xs font-bold text-red-500 flex items-center gap-1">
                            <span className="h-1 w-1 rounded-full bg-red-500"></span>
                            {errors.password}
                        </p>
                    )}
                </div>

                {/* Submit */}
                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-4 text-sm font-black lowercase tracking-wide text-white shadow-lg shadow-indigo-600/20 transition-all hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-600/30 hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-indigo-500/30 disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
                    >
                        {processing ? <Loader2 size={18} className="animate-spin" /> : <LogIn size={18} />}
                        {processing ? 'connexion en cours...' : 'se connecter'}
                    </button>
                </div>
            </form>
        </GuestLayout>
    );
}
