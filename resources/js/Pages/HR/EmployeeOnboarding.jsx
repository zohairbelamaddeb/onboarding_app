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
    Activity,
    ChevronRight,
    Sparkles,
    UserCircle,
} from 'lucide-react';

function Stepper({ steps }) {
    const visualLabels = [
        "profil créé",
        "email de bienvenue",
        "configuration it",
        "accès envoyés",
        "formations",
        "validation finale"
    ];

    return (
        <div className="rounded-[2.5rem] border border-slate-100 bg-white/70 backdrop-blur-xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.02)] mb-8 overflow-hidden relative border-white/50 lowercase">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 via-pink-500 to-emerald-500 opacity-30"></div>
            
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-[12px] font-black text-slate-700 tracking-[0.1em] flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-ping"></div>
                    progression en temps réel
                </h2>
                <div className="px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-[9px] font-bold text-slate-900 flex items-center gap-1.5">
                    <Activity size={10} className="text-indigo-500" />
                    synchronisé
                </div>
            </div>

            <div className="flex items-center justify-between mx-auto max-w-4xl relative px-2">
                {/* Background Connection Line */}
                <div className="absolute top-[24px] left-10 right-10 h-[1.5px] bg-slate-100 z-0"></div>

                {visualLabels.map((label, index) => {
                    const stepData = steps[index]; 
                    const done = stepData?.status === 'completed';
                    const active = !done && (index === 0 || steps[index-1]?.status === 'completed');
                    
                    const IconSvg = index === 0 ? CheckCircle2 : 
                                    index === 1 ? Send :
                                    index === 2 ? Monitor :
                                    index === 3 ? Mail :
                                    index === 4 ? BookOpen :
                                    ShieldCheck;

                    return (
                        <div key={index} className="flex flex-col items-center gap-4 relative z-10">
                            {/* Icon Container */}
                            <div className={`
                                flex h-12 w-12 items-center justify-center rounded-[1rem] transition-all duration-700 ease-in-out
                                ${done 
                                    ? 'bg-emerald-500 text-white shadow-[0_10px_20px_rgba(16,185,129,0.2)] rotate-[360deg]' 
                                    : active 
                                    ? 'bg-indigo-600 text-white shadow-[0_10px_20px_rgba(79,70,229,0.2)] scale-110 ring-4 ring-indigo-50/50' 
                                    : 'bg-white border border-slate-200 text-slate-300'}
                            `}>
                                <IconSvg size={20} strokeWidth={done||active ? 2.5 : 1.5} className={active ? 'animate-pulse' : ''} />
                            </div>

                            {/* Label & Status */}
                            <div className="text-center w-20">
                                <p className={`text-[12px] font-black leading-tight mb-1 ${done ? 'text-emerald-600' : active ? 'text-indigo-600 font-black' : 'text-slate-900 font-bold'}`}>
                                    {label}
                                </p>
                                {done ? (
                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 px-1.5 py-0.5 rounded-full bg-emerald-50">
                                        validé
                                    </span>
                                ) : active ? (
                                    <span className="inline-flex items-center gap-1 text-[8px] font-bold text-indigo-600 px-1.5 py-0.5 rounded-full bg-indigo-50 animate-bounce">
                                        en cours
                                    </span>
                                ) : (
                                    <span className="text-[8px] font-bold text-slate-400">en attente</span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function PhaseSection({ title, icon: Icon, children, accentColor }) {
    const colorClasses = {
        indigo: 'bg-indigo-500 text-indigo-600 border-indigo-100',
        purple: 'bg-purple-500 text-purple-600 border-purple-100',
        emerald: 'bg-emerald-500 text-emerald-600 border-emerald-100',
        rose: 'bg-rose-500 text-rose-600 border-rose-100',
    };

    return (
        <div className="space-y-4 lowercase">
            <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${colorClasses[accentColor].split(' ')[0]} text-white shadow-md`}>
                    <Icon size={20} />
                </div>
                <div>
                    <h3 className="text-[15px] font-extrabold text-slate-900 tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                        {title}
                    </h3>
                    <div className={`h-1 w-10 rounded-full mt-1.5 ${colorClasses[accentColor].split(' ')[0]} opacity-30`}></div>
                </div>
            </div>
            <div className="grid grid-cols-1 gap-3">
                {children}
            </div>
        </div>
    );
}

function CheckCard({ title, subtitle, done, active }) {
    return (
        <div className={`
            group flex items-center gap-4 rounded-2xl border p-4 transition-all duration-500 relative overflow-hidden lowercase
            ${done 
                ? 'border-emerald-100 bg-emerald-50/20 shadow-sm' 
                : active
                ? 'border-indigo-100 bg-white shadow-md shadow-indigo-100/40 scale-[1.01]'
                : 'border-slate-50 bg-white/50 grayscale opacity-60'}
        `}>
            {active && <div className="absolute top-0 left-0 h-full w-1 bg-indigo-500"></div>}
            
            <div className={`
                flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl transition-all duration-500
                ${done ? 'bg-emerald-500 text-white rotate-[360deg]' : active ? 'bg-indigo-600 text-white scale-110' : 'bg-slate-50 text-slate-300'}
            `}>
                {done ? <CheckCircle2 size={18} strokeWidth={3} /> : active ? <Sparkles size={18} strokeWidth={2.5} className="animate-pulse" /> : <Circle size={18} strokeWidth={1.5} />}
            </div>
            
            <div className="flex-1">
                <div className="flex items-center justify-between">
                    <p className={`text-xs font-black tracking-tight ${done ? 'text-slate-900' : active ? 'text-indigo-900' : 'text-slate-600'}`}>
                        {title}
                    </p>
                    {done && <span className="text-[12px] font-black text-emerald-600">ok</span>}
                </div>
                {subtitle && (
                    <p className={`mt-0.5 text-[10px] font-bold ${done ? 'text-slate-500' : active ? 'text-indigo-500' : 'text-slate-400'}`}>
                        {subtitle}
                    </p>
                )}
            </div>
            
            {!done && !active && <Clock size={14} className="text-slate-300" />}
            {active && <ChevronRight size={16} className="text-indigo-300 group-hover:translate-x-1 transition-transform" />}
        </div>
    );
}

export default function EmployeeOnboarding({ employee, steps }) {
    const [loading, setLoading] = useState(false);
    
    const getStep = (num) => steps.find(s => s.step_number === num);
    const isDone = (num) => getStep(num)?.status === 'completed';
    const isActive = (num) => !isDone(num) && (num === 1 || isDone(num - 1));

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
            <Head title={`onboarding — ${employee.name?.toLowerCase()}`} />

            {/* ── Minimal Transparent Header ── */}
            <div className="px-8 pt-8 pb-4 flex items-center justify-between z-30 lowercase relative">
                <div className="flex items-center gap-4">
                    <Link
                        href={route('hr.workflows')}
                        className="group flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-500 transition-all hover:border-indigo-500 hover:text-indigo-600 shadow-sm"
                    >
                        <ArrowLeft size={18} strokeWidth={2.5} className="transition-transform group-hover:-translate-x-1" />
                    </Link>
                    <div>
                        <h1 className="text-xl font-black text-slate-900 tracking-tight leading-none">{employee.name}</h1>
                    </div>
                </div>
            </div>

            {/* ── Scaled Down Content ── */}
            <div className="mx-auto max-w-5xl px-8 pb-12">
                
                {/* ── Progress Stepper ─────────────────────── */}
                <Stepper steps={steps} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-10">
                    
                    {/* LEFT COLUMN: Initiation & Setup */}
                    <div className="space-y-10">
                        
                        {/* PHASE 1: Initiation (HR) */}
                        <PhaseSection title="phase 1 : lancement hr" icon={Send} accentColor="indigo">
                            <CheckCard 
                                title="création du profil" 
                                subtitle="informations de base enregistrées" 
                                done={isDone(1)} 
                                active={isActive(1)}
                            />
                            <CheckCard 
                                title="email de bienvenue" 
                                subtitle={isDone(2) ? "envoyé avec succès" : "attente validation profil"} 
                                done={isDone(2)} 
                                active={isActive(2)}
                            />
                        </PhaseSection>

                        {/* PHASE 2: Configuration IT (IT) */}
                        <PhaseSection title="phase 2 : configuration it" icon={Monitor} accentColor="purple">
                            <CheckCard 
                                title="compte professionnel & pc" 
                                subtitle={isDone(3) ? "équipement configuré" : "en attente du service it"} 
                                done={isDone(3)} 
                                active={isActive(3)}
                            />
                            <CheckCard 
                                title="envoi des accès" 
                                subtitle={isDone(4) ? "identifiants transmis" : "validation it requise"} 
                                done={isDone(4)} 
                                active={isActive(4)}
                            />
                        </PhaseSection>
                    </div>

                    {/* RIGHT COLUMN: Training & Finalization */}
                    <div className="space-y-10">
                        
                        {/* PHASE 3: Parcours Collaborateur */}
                        <PhaseSection title="phase 3 : intégration & formation" icon={BookOpen} accentColor="emerald">
                             {/* Progress Tracker Card */}
                             <div className={`rounded-2xl border p-6 transition-all duration-700 ${isDone(5) ? 'bg-emerald-50/30 border-emerald-100 shadow-sm' : isActive(5) ? 'bg-white border-indigo-100 shadow-md shadow-indigo-100/30' : 'bg-slate-50/50 border-slate-100 grayscale opacity-60'} lowercase`}>
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-[12px] font-black text-slate-600 tracking-[0.1em]">progression formations</span>
                                    <span className={`text-xl font-black ${isDone(5) ? 'text-emerald-500' : 'text-indigo-600'}`}>{isDone(5) ? '100%' : '0%'}</span>
                                </div>
                                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden mb-5 border border-slate-200/50">
                                    <div className={`h-full bg-gradient-to-r from-indigo-500 to-indigo-600 transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(79,70,229,0.4)] ${isDone(5) ? 'w-full' : 'w-0'}`} />
                                </div>
                                <div className="space-y-3">
                                    <CheckCard 
                                        title="modules de formation" 
                                        subtitle={isDone(5) ? "tous les modules validés" : "en cours d'apprentissage"} 
                                        done={isDone(5)} 
                                        active={isActive(5)}
                                    />
                                </div>
                            </div>
                        </PhaseSection>

                        {/* PHASE 4: Clôture Administrative */}
                        <PhaseSection title="phase 4 : clôture hr" icon={ShieldCheck} accentColor="rose">
                            <CheckCard 
                                title="validation administrative" 
                                subtitle={isDone(6) ? "dossier clôturé avec succès" : "vérification finale des documents"} 
                                done={isDone(6)} 
                                active={isActive(6)}
                            />

                            {isActive(6) && (
                                <div className="mt-4 p-6 rounded-2xl bg-slate-900 shadow-xl relative overflow-hidden group lowercase">
                                    <div className="absolute -top-16 -right-16 h-32 w-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-2 mb-4">
                                            <div className="h-8 w-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                                                <Activity size={16} />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black text-indigo-400 leading-none mb-1">action requise</p>
                                                <p className="text-xs font-bold text-white">vérification du dossier terminée ?</p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={handleValidateAdmin}
                                            disabled={loading}
                                            className="w-full py-3 rounded-xl bg-white text-slate-900 text-[11px] font-black tracking-tight shadow-md hover:bg-indigo-50 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                                        >
                                            {loading ? <Activity size={14} className="animate-spin" /> : 'clôturer l\'onboarding'}
                                            {!loading && <ChevronRight size={14} />}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </PhaseSection>
                    </div>
                </div>
            </div>
            
        </HRLayout>
    );
}
