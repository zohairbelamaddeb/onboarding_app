import { Head, Link, router } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { useState } from 'react';
import {
    ArrowLeft,
    CheckCircle2,
    Monitor,
    Send,
    BookOpen,
    Mail,
    ShieldCheck,
    Clock,
    Circle,
} from 'lucide-react';

function Stepper({ steps }) {
    const visualLabels = [
        "Profil Créé",
        "Email Bienvenue",
        "Configuration IT",
        "Accès Envoyés",
        "Formations",
        "Validation Finale"
    ];

    return (
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] mb-6">
            <h2 className="mb-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-left">
                Flux de travail Onboarding
            </h2>
            <div className="flex items-center justify-between mx-auto max-w-5xl px-4">
                {visualLabels.map((label, index) => {
                   const stepData = steps[index]; 
                   const done = stepData?.status === 'completed';
                   const active = !done && (index === 0 || steps[index-1]?.status === 'completed');
                   
                   const iconColorClass = done 
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-200' 
                        : active 
                        ? 'bg-white border-2 border-indigo-600 text-indigo-600' 
                        : 'bg-white border-2 border-slate-100 text-slate-300';
                   
                   const textColorClass = done ? 'text-emerald-500' : active ? 'text-indigo-600' : 'text-slate-300';

                   const IconSvg = index === 0 ? CheckCircle2 : 
                                   index === 1 ? Send :
                                   index === 2 ? Monitor :
                                   index === 3 ? Mail :
                                   index === 4 ? BookOpen :
                                   ShieldCheck;

                   return (
                       <div key={index} className="flex items-center flex-1 last:flex-none">
                            <div className="flex flex-col items-center gap-2 w-20">
                                <div className={`flex h-[48px] w-[48px] items-center justify-center rounded-full transition-all duration-300 ${iconColorClass}`}>
                                    <IconSvg size={22} strokeWidth={done||active ? 2.5 : 2} />
                                </div>
                                <span className={`text-[10px] font-bold uppercase tracking-widest leading-tight text-center ${textColorClass}`}>
                                    {label}
                                </span>
                            </div>
                            {index < visualLabels.length - 1 && (
                                <div className="flex-1 px-1 mb-6">
                                    <div className={`h-[2px] w-full transition-all duration-500 ${done ? 'bg-emerald-500' : 'bg-slate-200'}`} />
                                </div>
                            )}
                       </div>
                   );
                })}
            </div>
        </div>
    );
}

function CheckItem({ title, subtitle, done }) {
    return (
        <div className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3.5 shadow-sm mb-2">
            <div className={`flex-shrink-0 ${done ? 'text-emerald-500' : 'text-slate-300'}`}>
                {done ? <CheckCircle2 size={20} strokeWidth={2.5} /> : <Circle size={20} strokeWidth={2} />}
            </div>
            <div>
                <p className={`text-sm font-bold ${done ? 'text-slate-800' : 'text-slate-800'}`}>{title}</p>
                {subtitle && <p className={`mt-0.5 text-[11px] font-semibold text-slate-400`}>{subtitle}</p>}
            </div>
        </div>
    );
}

export default function EmployeeOnboarding({ employee, steps }) {
    const [loading, setLoading] = useState(false);
    
    // Quick helpers
    const getStep = (num) => steps.find(s => s.step_number === num);
    const isDone = (num) => getStep(num)?.status === 'completed';

    const handleValidateAdmin = () => {
        const step6 = getStep(6);
        if (!step6 || step6.status === 'completed' || loading) return;
        
        setLoading(true);
        router.patch(route('hr.steps.validate', step6.id), {}, {
            preserveScroll: true,
            onFinish: () => setLoading(false),
        });
    };

    return (
        <HRLayout>
            <Head title={`Intégration — ${employee.name}`} />

            {/* ── Top Header ─────────────── */}
            <div className="bg-white border-b border-slate-100 px-8 py-3 flex items-center justify-between">
                <Link
                    href={route('hr.dashboard')}
                    className="flex items-center gap-2 text-sm font-bold text-slate-400 hover:text-slate-800 transition-colors"
                >
                    <ArrowLeft size={16} />
                </Link>
                <div className="text-right">
                    <h1 className="text-base font-bold text-slate-800 tracking-tight">{employee.name}</h1>
                    <p className="text-[10px] font-semibold text-slate-400">{typeof employee.department === 'object' ? employee.department?.name : employee.department || 'Sans département'} · Full Time</p>
                </div>
            </div>

            <div className="mx-auto max-w-[1100px] px-8 py-6">
                {/* ── Workflow Stepper ─────────────────────── */}
                <Stepper steps={steps} />

                {/* ── 2-Column Grid ────────────────────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6">
                    
                    {/* LEFT COLUMN */}
                    <div className="space-y-6">
                        {/* Section: Statut Technique */}
                        <div>
                            <h3 className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                <Monitor size={14} /> Statut Technique (IT)
                            </h3>
                            <CheckItem 
                                title="Provisioning Pro" 
                                subtitle={isDone(3) ? 'Configuré par l\'IT' : "En attente de l'IT"} 
                                done={isDone(3)} 
                            />
                            <CheckItem 
                                title="Matériel Informatique" 
                                subtitle={isDone(3) ? 'Assigné' : "Non assigné"} 
                                done={isDone(3)} 
                            />
                        </div>

                        {/* Section: Communication */}
                        <div>
                            <h3 className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                <Mail size={14} /> Communication
                            </h3>
                            <CheckItem 
                                title="Email de Bienvenue" 
                                subtitle={isDone(2) ? 'Envoyé avec succès' : "En cours..."} 
                                done={isDone(2)} 
                            />
                            <CheckItem 
                                title="Identifiants Envoyés" 
                                subtitle={isDone(4) ? 'Transmis au collaborateur' : "En attente de validation IT"} 
                                done={isDone(4)} 
                            />
                        </div>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="space-y-6">
                        {/* Section: Formation & Intégration */}
                        <div>
                            <h3 className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                <BookOpen size={14} /> Formation & Intégration
                            </h3>
                            
                            {/* Progress card */}
                            <div className="rounded-xl border border-slate-100 bg-white p-3.5 shadow-sm mb-2">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-[10px] font-bold text-slate-800 tracking-wider">PROGRÈS</span>
                                    <span className="text-base font-black text-indigo-600">{isDone(5) ? '100%' : '0%'}</span>
                                </div>
                                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                                    <div className={`h-full bg-indigo-500 transition-all duration-700 ${isDone(5) ? 'w-full' : 'w-0'}`} />
                                </div>
                            </div>

                            <CheckItem 
                                title="Bienvenue dans l'entreprise" 
                                done={isDone(5)} 
                            />
                            <CheckItem 
                                title="Politique Avantages Sociaux" 
                                done={isDone(5)} 
                            />
                        </div>

                        {/* Section: Dossier RH */}
                        <div>
                            <h3 className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                                <ShieldCheck size={14} /> Dossier RH
                            </h3>
                            <CheckItem 
                                title="Validation Administrative" 
                                subtitle={isDone(6) ? 'Dossier validé par RH' : 'En attente de validation manuelle'} 
                                done={isDone(6)} 
                            />

                            {!isDone(6) && (
                                <div className="mt-4 rounded-2xl bg-[#f0f4ff] border border-indigo-100 p-5">
                                    <p className="text-[10px] font-bold text-indigo-800 mb-3 tracking-wide text-center">
                                        Une fois les documents vérifiés, validez le dossier administratif.
                                    </p>
                                    <button 
                                        type="button"
                                        onClick={handleValidateAdmin}
                                        disabled={loading}
                                        className="w-full rounded-xl bg-[#1e293b] py-3 text-xs font-bold text-white transition-transform hover:scale-[1.02] shadow-md flex justify-center uppercase tracking-widest"
                                    >
                                        {loading ? 'Validation...' : 'Valider le dossier administratif'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    
                </div>
            </div>
        </HRLayout>
    );
}
