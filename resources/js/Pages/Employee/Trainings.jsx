import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import EmployeeLayout from '@/Layouts/EmployeeLayout';
import { 
    CheckCircle2, 
    Clock, 
    BookOpen, 
    Loader2, 
    PlayCircle, 
    CheckCircle, 
    FileText, 
    ExternalLink, 
    Type, 
    X,
    Eye,
    Download,
    MessageSquareText,
    Search
} from 'lucide-react';

function TrainingViewer({ training, onClose, onComplete }) {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4 lg:p-10 animate-fade-in">
            <div className="w-full max-w-[1300px] bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[85vh] lg:h-[90vh]">
                
                {/* Header */}
                <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center bg-white shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="h-10 w-10 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-100">
                            {training.content_type === 'link' ? <Search size={20} /> : <BookOpen size={20} />}
                        </div>
                        <div>
                            <h3 className="text-lg font-black text-slate-900 tracking-tight lowercase">{training.title}</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                                {training.content_type === 'link' ? 'Module de Recherche' : 'Support de formation interactif'}
                            </p>
                        </div>
                    </div>
                    <button 
                        onClick={onClose} 
                        className="text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-xl p-2 transition-all"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Main Content Area (Split Screen) */}
                <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-slate-50">
                    
                    {/* Media Viewer (Left) */}
                    <div className="flex-[1.5] bg-slate-800 overflow-hidden flex flex-col relative border-r border-slate-200/10">
                        {training.content_type === 'video' ? (
                            <iframe 
                                src={training.content_url}
                                className="w-full h-full"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowFullScreen
                            />
                        ) : training.content_type === 'pdf' ? (
                            <div className="flex flex-col h-full">
                                <div className="bg-white/10 p-4 border-b border-white/5 flex justify-between items-center shrink-0">
                                    <div className="flex items-center gap-3 text-white">
                                        <FileText size={18} className="text-blue-400" />
                                        <span className="text-xs font-bold opacity-80 uppercase tracking-widest">Document PDF</span>
                                    </div>
                                    <a 
                                        href={training.content_url}
                                        download
                                        target="_blank"
                                        className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg font-bold text-[11px] uppercase tracking-widest hover:bg-blue-700 shadow-lg shadow-blue-900/40 transition-all active:scale-95"
                                    >
                                        <Download size={14} strokeWidth={3} /> Télécharger le PDF
                                    </a>
                                </div>
                                <iframe 
                                    src={training.content_url}
                                    className="w-full h-full"
                                    frameBorder="0"
                                />
                            </div>
                        ) : training.content_type === 'link' ? (
                            <div className="flex flex-col items-center justify-center h-full text-white p-10 text-center">
                                <div className="h-20 w-20 bg-white/10 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-xl border border-white/10">
                                    <Search size={40} className="text-blue-400" />
                                </div>
                                <h4 className="text-2xl font-black mb-4 lowercase tracking-tight">Espace de recherche requis</h4>
                                <p className="text-slate-400 max-w-md mb-8 text-sm leading-relaxed lowercase">
                                    Veuillez effectuer vos recherches sur le site externe configuré ci-dessous.
                                </p>
                                <a 
                                    href={training.content_url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-blue-700 transition-all uppercase tracking-widest"
                                >
                                    Ouvrir le site de recherche <ExternalLink size={16} className="ml-2 inline" />
                                </a>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-white p-10">
                                <Type size={48} className="text-blue-400 opacity-20 mb-4" />
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Lecture textuelle uniquement</p>
                            </div>
                        )}
                    </div>

                    {/* Instructions (Right) */}
                    <div className="flex-1 flex flex-col bg-white overflow-hidden lg:max-w-[400px]">
                        <div className="px-8 py-5 border-b border-slate-50 flex items-center gap-2 bg-slate-50/50">
                            <MessageSquareText size={18} className="text-blue-600" />
                            <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Instructions de recherche</h4>
                        </div>
                        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                            <div className="prose prose-slate prose-sm max-w-none">
                                <div className="text-slate-700 font-medium whitespace-pre-wrap leading-relaxed lowercase">
                                    {training.content_body || "Veuillez suivre les instructions de ce module."}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="px-8 py-5 border-t border-slate-100 bg-white flex items-center justify-between shrink-0">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        Marquez comme terminé une fois votre recherche effectuée
                    </p>
                    <button
                        onClick={onComplete}
                        className={`px-8 py-3.5 rounded-xl text-[11px] font-black transition-all flex items-center gap-2 uppercase tracking-widest active:scale-95 shadow-lg ${
                            training.status === 'completed'
                                ? 'bg-emerald-500 text-white shadow-emerald-100'
                                : 'bg-blue-700 text-white shadow-blue-100 hover:bg-blue-800'
                        }`}
                    >
                        {training.status === 'completed' ? (
                            <><CheckCircle2 size={16} strokeWidth={3} /> Recherche validée</>
                        ) : (
                            <><CheckCircle size={16} strokeWidth={3} /> Valider le module</>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

function TrainingCard({ training, onView }) {
    const isCompleted = training.status === 'completed';
    
    const getIcon = () => {
        switch(training.content_type) {
            case 'video': return <PlayCircle size={24} />;
            case 'pdf':   return <FileText size={24} />;
            case 'link':  return <Search size={24} />;
            default:      return <BookOpen size={24} />;
        }
    };

    return (
        <div className={`group relative flex flex-col rounded-3xl border p-8 transition-all duration-300 ${
            isCompleted 
                ? 'bg-emerald-50/20 border-emerald-100' 
                : 'bg-white border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-100/50 hover:border-blue-200 hover:-translate-y-1'
        }`}>
            <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl transition-all ${
                isCompleted ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
            }`}>
                {getIcon()}
            </div>

            <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-[9px] font-black uppercase tracking-widest text-blue-500">
                        {training.content_type === 'link' ? 'cherche' : training.content_type}
                    </span>
                    {isCompleted && <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">• Terminé</span>}
                </div>
                <h3 className={`text-lg font-black tracking-tight mb-2 transition-colors lowercase [font-family:'Outfit'] ${isCompleted ? 'text-slate-500' : 'text-slate-900'}`}>
                    {training.title}
                </h3>
                <p className={`text-xs font-medium leading-relaxed mb-8 line-clamp-2 lowercase ${isCompleted ? 'text-slate-400' : 'text-slate-500'}`}>
                    {training.description}
                </p>
            </div>

            <button
                onClick={onView}
                className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-[10px] font-black transition-all duration-300 uppercase tracking-widest ${
                    isCompleted 
                        ? 'bg-emerald-50 text-emerald-600 cursor-default font-bold' 
                        : 'bg-slate-900 text-white hover:bg-blue-700 shadow-lg shadow-slate-200 transform active:scale-95'
                }`}
            >
                {isCompleted ? (
                    <><CheckCircle2 size={14} strokeWidth={3} /> Module validé</>
                ) : (
                    <><Eye size={14} strokeWidth={3} /> {training.content_type === 'link' ? 'Chercher & Apprendre' : 'Voir & Apprendre'}</>
                )}
            </button>
        </div>
    );
}

export default function Trainings({ trainings }) {
    const [selectedTraining, setSelectedTraining] = useState(null);
    const [filter, setFilter] = useState('all');

    const filteredTrainings = trainings.filter(t => filter === 'all' || t.content_type === filter);
    const completedCount = trainings.filter((t) => t.status === 'completed').length;

    const handleComplete = (id) => {
        router.post(
            `/employee/trainings/${id}/complete`,
            {},
            {
                preserveScroll: true,
                onSuccess: () => setSelectedTraining(null),
            }
        );
    };

    return (
        <EmployeeLayout>
            <Head title="Mes Formations | NexusBoard" />

            <div className="mx-auto max-w-7xl px-4 py-6 animate-fade-in-up">
                
                {/* Header & Filter */}
                <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <div className="flex h-16 w-16 items-center justify-center rounded-[1.5rem] bg-blue-700 text-white shadow-2xl shadow-blue-100">
                            <BookOpen size={32} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-slate-900 tracking-tight lowercase [font-family:'Outfit']">votre apprentissage</h1>
                            <div className="mt-2 flex items-center gap-2">
                                {['all', 'video', 'pdf', 'link'].map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => setFilter(type)}
                                        className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${
                                            filter === type
                                                ? 'bg-blue-700 text-white shadow-lg'
                                                : 'bg-white text-slate-400 border border-slate-100 hover:text-slate-600'
                                        }`}
                                    >
                                        {type === 'all' ? 'Tous' : type === 'link' ? 'Cherche' : type}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4 bg-white border border-slate-100 px-6 py-3 rounded-2xl shadow-sm">
                        <div className="text-center">
                            <p className="text-xl font-black text-slate-900">{filteredTrainings.length}</p>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Affichés</p>
                        </div>
                        <div className="h-8 w-px bg-slate-100" />
                        <div className="text-center">
                            <p className="text-xl font-black text-emerald-500">{completedCount}</p>
                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Finis</p>
                        </div>
                    </div>
                </div>

                {/* Grid */}
                {filteredTrainings.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-[2.5rem] border-2 border-dashed border-slate-200 py-20 bg-white/50 text-center">
                        <div className="h-20 w-20 bg-white rounded-2xl shadow-xl flex items-center justify-center text-slate-200 mb-6 mx-auto border border-slate-50">
                            <BookOpen size={40} />
                        </div>
                        <p className="text-slate-900 font-black text-xl tracking-tight lowercase">aucun module trouvé</p>
                        <p className="text-slate-400 font-medium mt-1 text-sm lowercase">essayez de changer de filtre.</p>
                    </div>
                ) : (
                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredTrainings.map((training) => (
                            <TrainingCard 
                                key={training.id} 
                                training={training} 
                                onView={() => setSelectedTraining(training)}
                            />
                        ))}
                    </div>
                )}

                {/* Viewer Modal */}
                {selectedTraining && (
                    <TrainingViewer 
                        training={selectedTraining} 
                        onClose={() => setSelectedTraining(null)}
                        onComplete={() => handleComplete(selectedTraining.id)}
                    />
                )}
            </div>
        </EmployeeLayout>
    );
}
