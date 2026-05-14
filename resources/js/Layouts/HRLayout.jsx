import { Link, usePage } from '@inertiajs/react';
import TypewriterLogo from '@/Components/TypewriterLogo';
import Navbar from '@/Components/Navbar';
import {
    Home,
    UserPlus,
    Users,
    Activity,
    BookOpen,
    Archive
} from 'lucide-react';

function NavItem({ href, text, icon: Icon, active }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3.5 px-8 py-3.5 text-sm font-semibold border-l-4 transition-all duration-200 ${
                active
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
        >
            <Icon size={18} className={active ? 'text-indigo-600' : 'text-slate-400'} />
            {text}
        </Link>
    );
}

export default function HRLayout({ children }) {
    const { component } = usePage();

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">

            {/* Sidebar */}
            <aside className="w-[260px] bg-white border-r border-slate-200/60 flex flex-col shrink-0 z-20 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">

                {/* Logo */}
                <div className="h-[72px] flex items-center px-6 border-b border-slate-100">
                    <Link href={route('hr.dashboard')} className="flex items-center gap-3 group">
                        <div className="w-9 h-9 flex items-center justify-center bg-gradient-to-br from-indigo-500 to-indigo-700 text-white rounded-xl shadow-md shadow-indigo-200 group-hover:scale-105 transition-transform duration-300">
                            <Activity size={18} strokeWidth={2.5} />
                        </div>
                        <TypewriterLogo />
                    </Link>
                </div>

                {/* Menu */}
                <nav className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto custom-scrollbar">

                    <NavItem
                        href={route('hr.dashboard')}
                        text="Dashboard"
                        icon={Home}
                        active={
                            component === 'HR/Dashboard' ||
                            component === 'HR/EmployeeOnboarding' ||
                            component === 'HR/EditEmployee'
                        }
                    />

                    <NavItem
                        href={route('hr.employees.create')}
                        text="Nouveau employé"
                        icon={UserPlus}
                        active={component === 'HR/CreateEmployee'}
                    />

                    <NavItem
                        href={route('hr.employees')}
                        text="Employés"
                        icon={Users}
                        active={component === 'HR/EmployeesList'}
                    />

                    <NavItem
                        href={route('hr.workflows')}
                        text="Workflows"
                        icon={Activity}
                        active={component === 'HR/Workflows'}
                    />

                    <NavItem
                        href={route('hr.trainings')}
                        text="Formations"
                        icon={BookOpen}
                        active={component === 'HR/Trainings'}
                    />

                    <NavItem
                        href={route('hr.archives')}
                        text="Archives"
                        icon={Archive}
                        active={component === 'HR/Archives'}
                    />

                </nav>
            </aside>

            {/* Content */}
            <main className="flex-1 flex flex-col min-w-0 bg-[#f8fafc]">
                <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm">
                    <Navbar />
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/40 via-transparent to-transparent pointer-events-none" />
                    <div className="relative z-0">
                        {children}
                    </div>
                </div>
            </main>

        </div>
    );
}