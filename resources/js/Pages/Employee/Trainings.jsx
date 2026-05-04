import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import EmployeeLayout from '@/Layouts/EmployeeLayout';
import { CheckCircle2, Clock, BookOpen, Loader2, PlayCircle, CheckCircle } from 'lucide-react';

function TrainingCard({ training }) {
    const isCompleted = training.status === 'completed';
    const [loading, setLoading] = useState(false);

    // Mock detection for video vs book
    const isVideo = training.description?.toLowerCase().includes('vidéo') || training.title?.toLowerCase().includes('vidéo');

    const handleComplete = () => {
        if (isCompleted || loading) return;
        setLoading(true);
        router.post(
            `/employee/trainings/${training.id}/complete`,
            {},
            {
                preserveScroll: true,
                onFinish: () => setLoading(false),
            }
        );
    };

    return (
        <div className={`group relative flex flex-col rounded-[24px] border p-8 transition-all duration-300 ${
            isCompleted 
                ? 'bg-emerald-50/30 border-emerald-100' 
                : 'bg-white border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:border-indigo-200 hover:-translate-y-1'
        }`}>
            {/* Type Icon */}
            <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl transition-colors ${
                isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-50 text-indigo-600'
            }`}>
                {isVideo ? <PlayCircle size={28} /> : <BookOpen size={28} />}
            </div>

            {/* Content */}
            <div className="flex-1">
                <div className="flex items-center justify-between mb-3">
                    <h3 className={`text-lg font-bold transition-colors ${isCompleted ? 'text-slate-500' : 'text-slate-900'}`}>
                        {training.title}
                    </h3>
                </div>
                {training.description && (
                    <p className={`text-sm font-medium leading-relaxed mb-8 ${isCompleted ? 'text-slate-400' : 'text-slate-500'}`}>
                        {training.description}
                    </p>
                )}
            </div>

            {/* Action Button */}
            <button
                onClick={handleComplete}
                disabled={isCompleted || loading}
                className={`flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-black transition-all duration-300 ${
                    isCompleted 
                        ? 'bg-emerald-500 text-white cursor-default shadow-lg shadow-emerald-500/30' 
                        : loading
                        ? 'bg-indigo-100 text-indigo-400 cursor-wait'
                        : 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 hover:shadow-indigo-600/40 transform active:scale-95'
                }`}
            >
                {loading ? (
                    <>
                        <Loader2 size={18} className="animate-spin" />
                        Traitement...
                    </>
                ) : isCompleted ? (
                    <>
                        <CheckCircle size={18} strokeWidth={3} />
                        Complétée
                    </>
                ) : (
                    'Marquer comme complétée'
                )}
            </button>
        </div>
    );
}

export default function Trainings({ trainings }) {
    const completedCount = trainings.filter((t) => t.status === 'completed').length;
    const pendingCount = trainings.length - completedCount;

    return (
        <EmployeeLayout>
            <Head title="Mes Formations | Mon Espace" />

            <div className="mx-auto max-w-6xl px-8 py-12">
                
                {/* ── Header ── */}
                <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight leading-tight">Mes Formations</h1>
                        <p className="mt-2 text-slate-500 font-medium text-lg">Développez vos compétences et validez votre intégration.</p>
                    </div>
                    
                    <div className="flex items-center gap-4 bg-white border border-slate-100 p-2 rounded-3xl shadow-sm">
                        <div className="px-6 py-3 text-center">
                            <p className="text-2xl font-black text-slate-900">{trainings.length}</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</p>
                        </div>
                        <div className="h-10 w-px bg-slate-100" />
                        <div className="px-6 py-3 text-center">
                            <p className="text-2xl font-black text-emerald-600">{completedCount}</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Finies</p>
                        </div>
                    </div>
                </div>

                {/* ── Grid ── */}
                {trainings.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-slate-200 py-24 bg-white/50">
                        <div className="h-20 w-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6">
                            <BookOpen size={40} />
                        </div>
                        <p className="text-slate-500 font-bold text-lg">Aucune formation assignée pour le moment.</p>
                        <p className="text-slate-400 font-medium mt-1">Revenez plus tard quand votre profil sera totalement prêt.</p>
                    </div>
                ) : (
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {trainings.map((training) => (
                            <TrainingCard key={training.id} training={training} />
                        ))}
                    </div>
                )}

                {/* ── Footer / Support ── */}
                {trainings.length > 0 && (
                    <div className="mt-16 p-8 rounded-[32px] bg-slate-50 border border-slate-100 flex flex-col items-center text-center">
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Besoin d'aide ?</p>
                        <h4 className="text-lg font-bold text-slate-800 mb-4">Un problème avec l'un des modules de formation ?</h4>
                        <button className="px-8 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-all shadow-sm">
                            Contacter le support RH
                        </button>
                    </div>
                )}
            </div>
        </EmployeeLayout>
    );
}
