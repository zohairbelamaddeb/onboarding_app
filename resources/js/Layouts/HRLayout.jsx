import { Link, usePage } from '@inertiajs/react';
import TypewriterLogo from '@/Components/TypewriterLogo';
import Navbar from '@/Components/Navbar';
import { useState, useEffect } from 'react';
import {
    Home,
    UserPlus,
    Users,
    Activity,
    BookOpen,
    Archive,
    CheckCircle2,
    AlertCircle,
    X
} from 'lucide-react';

function FlashNotification() {
    const { props } = usePage();
    const flash = props.flash || {};
    const [visible, setVisible] = useState(false);
    const [message, setMessage] = useState(null);
    const [type, setType] = useState('success');

    useEffect(() => {
        if (flash && (flash.success || flash.error)) {
            setMessage(flash.success || flash.error);
            setType(flash.success ? 'success' : 'error');
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [flash]);

    if (!visible || !message) return null;

    return (
        <div className="fixed top-24 right-8 z-[100] animate-slide-in-right lowercase">
            <div className={`
                flex items-center gap-4 px-6 py-4 rounded-2xl shadow-2xl backdrop-blur-xl border
                ${type === 'success'
                    ? 'bg-emerald-500/90 border-emerald-400 text-white'
                    : 'bg-rose-500/90 border-rose-400 text-white'}
            `}>
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/20">
                    {type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                </div>
                <div className="pr-4">
                    <p className="text-[13px] font-black tracking-tight leading-none mb-1">
                        {type === 'success' ? 'succès' : 'attention'}
                    </p>
                    <p className="text-[11px] font-bold opacity-90">{message}</p>
                </div>
                <button
                    onClick={() => setVisible(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                >
                    <X size={16} />
                </button>
            </div>
        </div>
    );
}

function NavItem({ href, text, icon: Icon, active }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3.5 px-8 py-3.5 text-sm font-bold border-l-4 transition-all duration-300 lowercase ${active
                ? 'border-indigo-600 bg-indigo-50/80 text-indigo-800'
                : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-black'
                }`}
        >
            <Icon size={18} className={`transition-transform duration-300 ${active ? 'text-indigo-600 scale-110' : 'text-slate-400 group-hover:scale-110'}`} />
            {text}
        </Link>
    );
}

export default function HRLayout({ children }) {
    const { component } = usePage();

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
            <FlashNotification />

            {/* Sidebar */}
            <aside className="w-[280px] bg-white border-r border-slate-200/60 flex flex-col shrink-0 z-20 shadow-[10px_0_40px_rgba(0,0,0,0.01)] lowercase">

                {/* Logo */}
                <div className="h-[80px] flex items-center px-8 border-b border-slate-50">
                    <Link href={route('hr.dashboard')} className="flex items-center gap-3.5 group">
                        <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-800 text-white rounded-2xl shadow-lg shadow-indigo-100 group-hover:rotate-6 transition-all duration-500">
                            <Activity size={22} strokeWidth={2.5} />
                        </div>
                        <TypewriterLogo />
                    </Link>
                </div>

                {/* Menu */}
                <nav className="flex-1 py-10 space-y-2 overflow-y-auto custom-scrollbar">

                    <NavItem
                        href={route('hr.dashboard')}
                        text="tableau de bord"
                        icon={Home}
                        active={
                            component === 'HR/Dashboard' ||
                            component === 'HR/EmployeeOnboarding' ||
                            component === 'HR/EditEmployee'
                        }
                    />

                    <NavItem
                        href={route('hr.employees.create')}
                        text="nouvelle recrue"
                        icon={UserPlus}
                        active={component === 'HR/CreateEmployee'}
                    />

                    <NavItem
                        href={route('hr.employees')}
                        text="liste employés"
                        icon={Users}
                        active={component === 'HR/EmployeesList'}
                    />

                    <NavItem
                        href={route('hr.workflows')}
                        text="workflow"
                        icon={Activity}
                        active={component === 'HR/Workflows'}
                    />

                    <NavItem
                        href={route('hr.trainings')}
                        text="centre de formation"
                        icon={BookOpen}
                        active={component === 'HR/Trainings'}
                    />

                    <NavItem
                        href={route('hr.archives')}
                        text="archives & historique"
                        icon={Archive}
                        active={component === 'HR/Archives'}
                    />

                </nav>

                {/* Sidebar Footer */}
                <div className="p-6 border-t border-slate-50">
                    <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/50">
                        <p className="text-[10px] font-black text-indigo-400 tracking-widest mb-1">système</p>
                        <p className="text-[11px] font-bold text-indigo-900">version 2.4.0 — stable</p>
                    </div>
                </div>
            </aside>

            {/* Content */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#fbfcfd]">
                <div className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-slate-200/50 shadow-sm">
                    <Navbar />
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50/20 via-transparent to-pink-50/10 pointer-events-none" />
                    <div className="relative z-0 animate-fade-in-up">
                        {children}
                    </div>
                </div>
            </main>

        </div>
    );
}