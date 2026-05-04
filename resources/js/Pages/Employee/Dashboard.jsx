import { Head, Link } from '@inertiajs/react';
import EmployeeLayout from '@/Layouts/EmployeeLayout';
import { usePage } from '@inertiajs/react';
import { 
    Activity, 
    BookOpen, 
    User, 
    ChevronRight,
    Star,
    LayoutDashboard,
    GitCommitVertical
} from 'lucide-react';

function ActionCard({ icon: Icon, label, desc, href, color, bgColor }) {
    return (
        <Link 
            href={href}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-md hover:border-blue-200 group"
        >
            <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${bgColor}`}>
                <Icon size={20} strokeWidth={2} className={color} />
            </div>
            <h3 className="font-bold text-slate-900 text-[15px] mb-1">{label}</h3>
            <p className="text-xs font-medium text-slate-500 mb-4 flex-1">{desc}</p>
            <div className="flex items-center gap-1.5 text-xs font-black text-blue-700 uppercase tracking-wider group-hover:gap-2.5 transition-all">
                Ouvrir <ChevronRight size={14} strokeWidth={3} />
            </div>
        </Link>
    );
}

export default function Dashboard({ progress, completed, total, totalTrainings, pendingTrainings }) {
    const { props } = usePage();
    const user = props.auth.user;
    
    // Calculate display values
    const progressVal = progress ?? 0;
    const trainingsLeft = pendingTrainings ?? 0;

    return (
        <EmployeeLayout>
            <Head title="Espace Employé | NexusBoard" />

            <div className="mx-auto max-w-6xl px-8 pt-2 pb-6">
                
                {/* ── Hybrid Premium Banner (Compacted & Dynamic) ── */}
                <div className="mb-6 relative overflow-hidden rounded-[24px] bg-gradient-to-r from-blue-700 to-indigo-800 px-8 py-7 shadow-xl shadow-blue-200/20">
                    {/* Subtle aesthetic gradients */}
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />
                    
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        {/* Welcome Side */}
                        <div className="flex items-center gap-5">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 border border-white/20 text-white font-black text-xl backdrop-blur-sm shadow-inner">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/10 text-blue-100 text-[10px] font-black uppercase tracking-[0.15em] mb-1.5 border border-white/5">
                                    <Star size={10} fill="currentColor" /> Bienvenue
                                </div>
                                <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-none mb-2">
                                    Bonjour, <span className="text-white">{user.name.split(' ')[0]}</span> ! 🚀
                                </h1>
                                <p className="text-sm font-medium text-white/80 max-w-md">
                                    Nous sommes ravis de vous compter parmi nous ! Votre parcours d'intégration est prêt, commencez par consulter vos modules ci-dessous.
                                </p>
                            </div>
                        </div>

                        {/* Integrated Glass Stats */}
                        <div className="flex items-center gap-4">
                            <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 backdrop-blur-md">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Progression</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-xl font-black text-white">{progressVal}%</span>
                                    <div className="w-12 h-1.5 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${progressVal}%` }} />
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 backdrop-blur-md">
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Formations</p>
                                <p className="text-xl font-black text-white">
                                    {trainingsLeft} <span className="text-[10px] text-slate-500 font-bold uppercase ml-1">à suivre</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Quick Actions Grid (3 Columns) ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <ActionCard 
                        icon={BookOpen}
                        label="Mes Formations"
                        desc="Consultez et validez vos modules d'apprentissage."
                        href={route('employee.trainings')}
                        color="text-emerald-600"
                        bgColor="bg-emerald-50"
                    />
                    <ActionCard 
                        icon={GitCommitVertical}
                        label="Mon Workflow"
                        desc="Suivez l'état d'avancement de votre intégration."
                        href={route('employee.workflow')}
                        color="text-blue-600"
                        bgColor="bg-blue-50"
                    />
                    <ActionCard 
                        icon={User}
                        label="Mon Profil"
                        desc="Gérez vos informations et documents personnels."
                        href="#"
                        color="text-indigo-600"
                        bgColor="bg-indigo-50"
                    />
                </div>

                {/* ── Secondary Info / Tips (Optional, keep small for Zero Scroll) ── */}
                <div className="mt-6 flex items-center justify-between p-5 rounded-2xl border border-dashed border-slate-200 bg-white/50 text-slate-500 text-xs font-medium">
                    <div className="flex items-center gap-2">
                        <Star size={14} className="text-amber-500 fill-current" />
                        <span>Astuce : Terminez vos formations pour débloquer l'étape de validation finale.</span>
                    </div>
                    <Link href="#" className="font-bold text-slate-700 hover:text-blue-600">Besoin d'aide ?</Link>
                </div>

            </div>
        </EmployeeLayout>
    );
}
