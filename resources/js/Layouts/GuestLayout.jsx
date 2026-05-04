import { Link } from '@inertiajs/react';
import { Fingerprint } from 'lucide-react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 pt-6 sm:pt-0">

            {/* Logo */}
            <div className="mb-8">
                <Link href="/" className="group flex flex-col items-center gap-4 transition-all duration-300 hover:scale-105">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-600/30">
                        <Fingerprint size={32} className="text-white" />
                    </div>
                    <div className="text-center">
                        <h1 className="text-xl font-bold tracking-tight text-slate-900">OnboardingApp</h1>
                        <p className="mt-0.5 text-xs font-bold tracking-widest text-indigo-600 uppercase">Secure Login</p>
                    </div>
                </Link>
            </div>

            {/* Card */}
            <div className="w-full overflow-hidden px-8 py-8 shadow-xl shadow-slate-200/50 sm:max-w-md sm:rounded-2xl border border-slate-200 bg-white">
                {children}
            </div>

            {/* Footer */}
            <div className="mt-8 text-center text-xs text-slate-500">
                <p>&copy; {new Date().getFullYear()} OnboardingApp. Accès sécurisé.</p>
            </div>
        </div>
    );
}
