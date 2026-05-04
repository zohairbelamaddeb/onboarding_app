import { Link, usePage } from '@inertiajs/react';
import TypewriterLogo from '@/Components/TypewriterLogo';
import Navbar from '@/Components/Navbar';
import { 
    Home, 
    UserPlus, 
    Users,
    Activity,
    LogOut,
    BookOpen,
    Archive
} from 'lucide-react';

function NavItem({ href, text, icon: Icon, active }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-3.5 rounded-l-none rounded-r-full px-8 py-3.5 text-sm font-semibold transition-all duration-300 border-l-4 ${
                active 
                    ? 'border-indigo-600 bg-indigo-50/60 text-indigo-700' 
                    : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
        >
            <Icon size={18} strokeWidth={active ? 2.5 : 2} className={active ? 'text-indigo-600' : 'text-slate-400'} />
            {text}
        </Link>
    );
}

export default function HRLayout({ children }) {
    const { component, props } = usePage();
    const user = props.auth.user;

    return (
        <div className="flex h-screen overflow-hidden font-sans bg-[#f8fafc]">
            {/* Sidebar */}
            <aside className="fixed inset-y-0 left-0 w-[260px] flex flex-col border-r border-slate-200 bg-white shadow-[2px_0_15px_rgba(0,0,0,0.02)]">
                {/* Logo Area */}
                <div className="flex h-20 items-center px-8 border-b border-slate-100/60">
                    <Link href={route('hr.dashboard')} className="flex items-center gap-2.5 transition-transform hover:scale-[1.02]">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white shadow-lg shadow-blue-700/20">
                            <Activity size={18} />
                        </div>
                        <TypewriterLogo />
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 py-4 overflow-y-auto">
                    <NavItem 
                        href={route('hr.dashboard')} 
                        text="Accueil RH" 
                        icon={Home} 
                        active={component === 'HR/Dashboard' || component === 'HR/EmployeeOnboarding' || component === 'HR/EditEmployee'} 
                    />
                    <NavItem 
                        href={route('hr.profile.create')} 
                        text="Nouveau profil" 
                        icon={UserPlus} 
                        active={component === 'HR/CreateEmployee'} 
                    />
                    <NavItem 
                        href={route('hr.employees')} 
                        text="Liste des employés" 
                        icon={Users} 
                        active={component === 'HR/EmployeesList'} 
                    />
                    <NavItem 
                        href={route('hr.workflows')} 
                        text="Workflow Intégration" 
                        icon={Activity} 
                        active={component === 'HR/Workflows'} 
                    />
                    <NavItem 
                        href={route('hr.trainings')} 
                        text="Catalogue Formations" 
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

            {/* Main Content Area */}
            <main className="ml-[260px] flex-1">
                <Navbar />
                <div className="pt-2 px-8 pb-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
