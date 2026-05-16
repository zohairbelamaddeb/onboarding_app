import { Link, usePage } from '@inertiajs/react';
import { Home, BookOpen, GitCommitVertical, LogOut, Activity, Monitor } from 'lucide-react';
import Navbar from '@/Components/Navbar';
import TypewriterLogo from '@/Components/TypewriterLogo';

function NavItem({ href, text, icon: Icon, active }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3.5 px-8 py-3.5 text-sm font-semibold transition-all duration-300 border-l-4 ${
                active 
                    ? 'border-blue-700 bg-blue-50/60 text-blue-800' 
                    : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
        >
            <Icon size={18} strokeWidth={active ? 2.5 : 2} className={active ? 'text-blue-700' : 'text-slate-400'} />
            {text}
        </Link>
    );
}

export default function EmployeeLayout({ children }) {
    const { component, props } = usePage();
    const user = props.auth.user;

    return (
        <div className="flex h-screen overflow-hidden font-sans bg-[#f8fafc]">
            {/* Sidebar */}
            <aside className="fixed inset-y-0 left-0 w-[260px] flex flex-col border-r border-slate-200 bg-white shadow-[2px_0_15px_rgba(0,0,0,0.02)]">
                {/* Logo Area */}
                <div className="flex h-20 items-center px-8 border-b border-slate-100/60">
                    <Link href={route('employee.dashboard')} className="flex items-center gap-2.5 transition-transform hover:scale-[1.02]">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white shadow-lg shadow-blue-700/20">
                            <Activity size={18} />
                        </div>
                        <TypewriterLogo />
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 py-4 overflow-y-auto">
                    <NavItem
                        href={route('employee.dashboard')}
                        text="Accueil"
                        icon={Home}
                        active={component === 'Employee/Dashboard'}
                    />
                    <NavItem
                        href={route('employee.trainings')}
                        text="Mes Formations"
                        icon={BookOpen}
                        active={component === 'Employee/Trainings'}
                    />
                    <NavItem
                        href={route('employee.workflow')}
                        text="Mon Workflow"
                        icon={GitCommitVertical}
                        active={component === 'Employee/Workflow'}
                    />
                    <NavItem
                        href={route('employee.equipment')}
                        text="Mon Équipement"
                        icon={Monitor}
                        active={component === 'Employee/Equipment'}
                    />
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="ml-[260px] flex-1 overflow-y-auto relative">
                <div className="sticky top-0 z-10 bg-[#f8fafc]/90 backdrop-blur-md border-b border-slate-200/40">
                    <Navbar />
                </div>
                <div className="p-8 relative z-0">
                    {children}
                </div>
            </main>
        </div>
    );
}
