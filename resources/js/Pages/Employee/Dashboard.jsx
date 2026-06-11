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
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-blue-200 group"
        >
            <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${bgColor}`}>
                <Icon size={20} strokeWidth={2} className={color} />
            </div>
            <h3 className="font-bold text-slate-900 text-[16px] mb-1">{label}</h3>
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
    
    const progressVal = progress ?? 0;
    const trainingsLeft = pendingTrainings ?? 0;

    return (
        <EmployeeLayout>
            <Head title="Espace Employé | NexusBoard" />

            <div className="mx-auto max-w-6xl px-8 py-6">
                
                {/* ── Welcome Banner (Restored Default Style) ── */}
                <div className="mb-8 relative overflow-hidden rounded-3xl bg-blue-700 px-10 py-10 shadow-lg">
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white">
                        <div className="flex items-center gap-6">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 font-black text-2xl backdrop-blur-sm">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-white text-[10px] font-black uppercase tracking-widest mb-2 border border-white/10">
                                    <Star size={10} fill="currentColor" /> Bienvenue
                                </div>
                                <h1 className="text-3xl font-black tracking-tight mb-1">
                                    Bonjour, {user.name} ! 🚀
                                </h1>
                                <p className="text-sm font-medium text-blue-100 opacity-90 max-w-md">
                                    Nous sommes ravis de vous compter parmi nous ! Votre parcours d'intégration est prêt.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 backdrop-blur-md text-center">
                                <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1">Progression</p>
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl font-black">{progressVal}%</span>
                                    <div className="w-16 h-1.5 bg-white/20 rounded-full overflow-hidden">
                                        <div className="h-full bg-white rounded-full" style={{ width: `${progressVal}%` }} />
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 backdrop-blur-md text-center">
                                <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1">Formations</p>
                                <p className="text-2xl font-black">{trainingsLeft}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Quick Actions Grid ── */}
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
                        href={route('profile.edit')}
                        color="text-indigo-600"
                        bgColor="bg-indigo-50"
                    />
                </div>

                {/* ── Tip / Support ── */}
                <div className="mt-8 flex items-center justify-between p-6 rounded-2xl border border-dashed border-slate-200 bg-white/50 text-slate-500 text-xs font-medium">
                    <div className="flex items-center gap-2">
                        <Star size={14} className="text-amber-500 fill-current" />
                        <span>Astuce : Terminez vos formations pour débloquer l'étape de validation finale.</span>
                    </div>
                    <Link href="#" className="font-bold text-blue-700 hover:underline">Besoin d'aide ?</Link>
                </div>

            </div>
        </EmployeeLayout>
    );
}
