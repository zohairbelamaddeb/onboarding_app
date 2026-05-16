import { Head, Link } from '@inertiajs/react';
import EmployeeLayout from '@/Layouts/EmployeeLayout';
import { 
    CheckCircle2, 
    Circle, 
    Lock, 
    Rocket, 
    Laptop, 
    Key, 
    BookOpen, 
    FileText, 
    CheckCircle,
    ArrowRight
} from 'lucide-react';

export default function Workflow({ steps }) {
    const getStatus = (backendStepIndices) => {
        const relevantSteps = steps.filter(s => backendStepIndices.includes(s.step_number));
        if (relevantSteps.every(s => s.status === 'completed')) return 'completed';
        if (relevantSteps.some(s => s.status === 'completed')) return 'current';
        
        const firstUnfinished = steps.find(s => s.status !== 'completed');
        if (firstUnfinished && backendStepIndices.includes(firstUnfinished.step_number)) return 'current';
        
        return 'upcoming';
    };

    const employeeSteps = [
        {
            id: 1,
            title: "Accueil & Bienvenue",
            desc: "Votre dossier est validé et l'équipe vous attend.",
            icon: Rocket,
            status: getStatus([1, 2]),
            color: "emerald"
        },
        {
            id: 2,
            title: "Préparation technique",
            desc: "L'IT configure votre poste et vos accès réseaux.",
            icon: Laptop,
            status: getStatus([3]),
            color: "indigo"
        },
        {
            id: 3,
            title: "Réception des accès",
            desc: "Vos identifiants pro sont prêts à l'utilisation.",
            icon: Key,
            status: getStatus([4]),
            color: "purple"
        },
        {
            id: 4,
            title: "Parcours de Formation",
            desc: "Modules d'apprentissage pour bien démarrer.",
            icon: BookOpen,
            status: getStatus([5]),
            color: "blue"
        },
        {
            id: 5,
            title: "Documents Administratifs",
            desc: "Signature des derniers documents et badges.",
            icon: FileText,
            status: getStatus([6]),
            color: "rose"
        },
        {
            id: 6,
            title: "Finalisation & Intégration",
            desc: "Vous êtes officiellement prêt ! Bienvenue.",
            icon: CheckCircle,
            status: getStatus([7]),
            color: "amber"
        },
    ];

    const completedUserSteps = employeeSteps.filter(s => s.status === 'completed').length;
    const progressPercent = Math.round((completedUserSteps / employeeSteps.length) * 100);

    return (
        <EmployeeLayout>
            <Head title="Mon Intégration | Workflow" />

            <div className="mx-auto max-w-5xl px-8 py-12">
                
                {/* ── Header ── */}
                <div className="mb-12 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-tight">Mon Onboarding</h1>
                        <p className="mt-2 text-slate-500 font-medium text-lg">Votre voyage vers l'excellence commence ici.</p>
                    </div>
                    <div className="hidden md:flex h-16 w-16 items-center justify-center rounded-[2rem] bg-indigo-600 text-white shadow-2xl shadow-indigo-100 rotate-12">
                        <Rocket size={32} />
                    </div>
                </div>

                {/* ── Progress Overview ── */}
                <div className="mb-16 overflow-hidden rounded-[2.5rem] bg-slate-900 p-10 shadow-2xl relative">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                    <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
                        <div className="relative h-32 w-32 flex-shrink-0">
                             <svg className="h-32 w-32 transform -rotate-90">
                                <circle
                                    className="text-slate-800"
                                    strokeWidth="10"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="55"
                                    cx="64"
                                    cy="64"
                                />
                                <circle
                                    className="text-indigo-500 transition-all duration-[1500ms] ease-out"
                                    strokeWidth="10"
                                    strokeDasharray={2 * Math.PI * 55}
                                    strokeDashoffset={2 * Math.PI * 55 * (1 - progressPercent / 100)}
                                    strokeLinecap="round"
                                    stroke="currentColor"
                                    fill="transparent"
                                    r="55"
                                    cx="64"
                                    cy="64"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-black text-white">{progressPercent}%</span>
                            </div>
                        </div>
                        <div className="text-center md:text-left flex-1">
                            <h2 className="text-2xl font-black text-white mb-3">Progression de l'aventure</h2>
                            <p className="text-slate-400 text-lg font-medium max-w-lg leading-relaxed">
                                Vous avez complété <span className="text-indigo-400 font-black">{completedUserSteps} étapes clés</span> sur {employeeSteps.length}. 
                                L'équipe est ravie de vous voir avancer si vite !
                            </p>
                        </div>
                    </div>
                </div>

                {/* ── Stepper Cards ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {employeeSteps.map((step, idx) => {
                        const isCompleted = step.status === 'completed';
                        const isCurrent = step.status === 'current';
                        
                        return (
                            <div 
                                key={step.id} 
                                className={`group relative flex flex-col p-8 rounded-[2rem] border transition-all duration-500 ${
                                    isCompleted ? 'bg-white border-emerald-100 shadow-sm opacity-90' : 
                                    isCurrent ? 'bg-white border-indigo-200 shadow-2xl shadow-indigo-100 ring-2 ring-indigo-50 transform hover:scale-[1.02]' : 
                                    'bg-slate-50 border-slate-100 opacity-60'
                                }`}
                            >
                                {/* Step Icon */}
                                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl mb-6 transition-all duration-500 ${
                                    isCompleted ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-100' : 
                                    isCurrent ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 
                                    'bg-white border-2 border-slate-100 text-slate-300'
                                }`}>
                                    <step.icon size={28} strokeWidth={2.5} />
                                </div>

                                {/* Content */}
                                <div className="mb-6">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className={`text-xl font-black tracking-tight ${isCompleted ? 'text-slate-500 line-through decoration-emerald-500/30' : 'text-slate-900'}`}>
                                            {step.title}
                                        </h3>
                                        {isCurrent && (
                                            <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-ping"></span>
                                        )}
                                    </div>
                                    <p className={`text-base font-bold leading-relaxed ${isCompleted ? 'text-slate-400' : isCurrent ? 'text-slate-500' : 'text-slate-400'}`}>
                                        {step.desc}
                                    </p>
                                </div>

                                {/* Bottom Info/Actions */}
                                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                                    {isCompleted ? (
                                        <span className="flex items-center gap-2 text-emerald-600 font-black text-xs uppercase tracking-widest">
                                            <CheckCircle2 size={16} /> Étape validée
                                        </span>
                                    ) : isCurrent ? (
                                        <div className="flex items-center justify-between w-full">
                                            <span className="text-indigo-600 font-black text-xs uppercase tracking-widest animate-pulse">Action requise</span>
                                            {step.id === 4 && (
                                                <Link href={route('employee.trainings')} className="flex items-center gap-2 text-indigo-600 font-black text-sm group-hover:gap-3 transition-all">
                                                    Continuer <ArrowRight size={16} />
                                                </Link>
                                            )}
                                        </div>
                                    ) : (
                                        <span className="flex items-center gap-2 text-slate-300 font-black text-xs uppercase tracking-widest">
                                            <Lock size={16} /> En attente
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </EmployeeLayout>
    );
}
