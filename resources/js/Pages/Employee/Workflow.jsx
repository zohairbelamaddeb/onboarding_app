import { Head } from '@inertiajs/react';
import EmployeeLayout from '@/Layouts/EmployeeLayout';
import { CheckCircle2, Circle, Lock, Rocket, Laptop, Key, BookOpen, FileText, CheckCircle } from 'lucide-react';

export default function Workflow({ steps }) {
    // Backend steps mapping (7 steps) to Employee-friendly view (6 steps)
    // 1-2 (Accueil) -> Step 1
    // 3 (Tech) -> Step 2
    // 4 (Access) -> Step 3
    // 5 (Training) -> Step 4
    // 6 (Admin) -> Step 5
    // 7 (Final) -> Step 6

    const getStatus = (backendStepIndices) => {
        const relevantSteps = steps.filter(s => backendStepIndices.includes(s.step_number));
        if (relevantSteps.every(s => s.status === 'completed')) return 'completed';
        if (relevantSteps.some(s => s.status === 'completed')) return 'current'; // Partially done = current
        
        // Logical check for "current" (the first non-completed step)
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
        },
        {
            id: 2,
            title: "Préparation technique",
            desc: "L'IT configure votre poste et vos accès réseaux.",
            icon: Laptop,
            status: getStatus([3]),
        },
        {
            id: 3,
            title: "Réception des accès",
            desc: "Vos identifiants pro sont prêts à l'utilisation.",
            icon: Key,
            status: getStatus([4]),
        },
        {
            id: 4,
            title: "Parcours de Formation",
            desc: "Modules d'apprentissage pour bien démarrer.",
            icon: BookOpen,
            status: getStatus([5]),
        },
        {
            id: 5,
            title: "Documents Administratifs",
            desc: "Signature des derniers documents et badges.",
            icon: FileText,
            status: getStatus([6]),
        },
        {
            id: 6,
            title: "Finalisation & Intégration",
            desc: "Vous êtes officiellement prêt ! Bienvenue.",
            icon: CheckCircle,
            status: getStatus([7]),
        },
    ];

    const completedUserSteps = employeeSteps.filter(s => s.status === 'completed').length;
    const progressPercent = Math.round((completedUserSteps / employeeSteps.length) * 100);

    return (
        <EmployeeLayout>
            <Head title="Mon Intégration | Workflow" />

            <div className="mx-auto max-w-4xl px-8 py-12">
                
                {/* ── Header ── */}
                <div className="mb-12">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">Mon Parcours d'Intégration</h1>
                    <p className="mt-2 text-slate-500 font-medium text-lg">Suivez l'avancement de votre arrivée dans l'entreprise.</p>
                </div>

                {/* ── Progress Overview ── */}
                <div className="mb-16 bg-white rounded-3xl border border-slate-100 p-8 shadow-sm flex items-center gap-10">
                    <div className="relative h-24 w-24 flex-shrink-0">
                         <svg className="h-24 w-24 transform -rotate-90">
                            <circle
                                className="text-slate-100"
                                strokeWidth="8"
                                stroke="currentColor"
                                fill="transparent"
                                r="40"
                                cx="48"
                                cy="48"
                            />
                            <circle
                                className="text-indigo-600 transition-all duration-1000"
                                strokeWidth="8"
                                strokeDasharray={2 * Math.PI * 40}
                                strokeDashoffset={2 * Math.PI * 40 * (1 - progressPercent / 100)}
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="transparent"
                                r="40"
                                cx="48"
                                cy="48"
                            />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-xl font-black text-slate-900">
                            {progressPercent}%
                        </div>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900 mb-1">C'est presque prêt !</h2>
                        <p className="text-slate-500 font-medium">
                            Vous avez validé <span className="text-indigo-600 font-bold">{completedUserSteps} étapes sur {employeeSteps.length}</span>. 
                            Continuez ainsi pour finaliser votre arrivée.
                        </p>
                    </div>
                </div>

                {/* ── Stepper Cards ── */}
                <div className="grid grid-cols-1 gap-6">
                    {employeeSteps.map((step, idx) => {
                        const isCompleted = step.status === 'completed';
                        const isCurrent = step.status === 'current';
                        const isUpcoming = step.status === 'upcoming';

                        return (
                            <div 
                                key={step.id} 
                                className={`flex items-center gap-6 p-6 rounded-3xl border transition-all duration-300 ${
                                    isCompleted ? 'bg-white border-emerald-100 shadow-sm opacity-80' : 
                                    isCurrent ? 'bg-white border-indigo-200 shadow-xl ring-2 ring-indigo-50 transform hover:scale-[1.01]' : 
                                    'bg-slate-50/50 border-slate-100 grayscale-[0.8] opacity-60'
                                }`}
                            >
                                {/* Circle Icon */}
                                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl border-2 transition-colors ${
                                    isCompleted ? 'bg-emerald-50 border-emerald-50 text-emerald-600' : 
                                    isCurrent ? 'bg-indigo-600 border-indigo-600 text-white animate-pulse-subtle' : 
                                    'bg-white border-slate-200 text-slate-300'
                                }`}>
                                    {isCompleted ? <CheckCircle2 size={32} /> : <step.icon size={28} />}
                                </div>

                                {/* Content */}
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-1">
                                        <h3 className={`text-lg font-bold ${isCompleted ? 'text-slate-500' : isCurrent ? 'text-slate-900' : 'text-slate-400'}`}>
                                            {step.title}
                                        </h3>
                                        {isCurrent && (
                                            <span className="bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                                                En cours
                                            </span>
                                        )}
                                        {isCompleted && (
                                            <span className="text-emerald-500 font-bold text-xs flex items-center gap-1">
                                                <CheckCircle size={14} /> Validé
                                            </span>
                                        )}
                                    </div>
                                    <p className={`text-sm font-medium ${isCompleted ? 'text-slate-400' : isCurrent ? 'text-slate-500' : 'text-slate-300'}`}>
                                        {step.desc}
                                    </p>
                                </div>

                                {/* Link or Status Flag */}
                                {isCurrent && step.id === 4 && (
                                    <div className="flex-shrink-0">
                                        <a href={route('employee.trainings')} className="bg-white border border-indigo-200 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all text-xs font-bold px-5 py-2.5 rounded-xl shadow-sm">
                                            Aller aux formations
                                        </a>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

            </div>
            
            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes pulse-subtle {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.85; shadow: 0 0 20px rgba(99,102,241,0.4); }
                }
                .animate-pulse-subtle {
                    animation: pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
                }
            `}} />
        </EmployeeLayout>
    );
}
