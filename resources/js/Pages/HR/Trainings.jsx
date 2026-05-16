import { useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { 
    BookOpen, 
    Plus, 
    Target, 
    X, 
    CheckCircle2, 
    Video, 
    FileText, 
    Link as LinkIcon, 
    Type,
    ExternalLink,
    Upload,
    FileUp,
    Eye,
    MessageSquareText,
    ScreenShare,
    Download,
    CheckCircle
} from 'lucide-react';

// Reusable Viewer for HR Preview
function TrainingPreview({ training, onClose }) {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-4 lg:p-8 animate-fade-in">
            <div className="w-full max-w-[1300px] bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[90vh]">
                
                {/* Header */}
                <div className="px-10 py-6 border-b border-slate-100 flex justify-between items-center bg-white shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-100">
                            <BookOpen size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tight lowercase">{training.title}</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-0.5">Aperçu Administrateur (RH)</p>
                        </div>
                    </div>
                    <button 
                        onClick={onClose} 
                        className="text-slate-400 hover:text-rose-600 bg-slate-50 hover:bg-rose-50 rounded-2xl p-3 transition-all"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Main Content Viewer */}
                <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-slate-50">
                    
                    {/* Media Area */}
                    <div className="flex-[1.5] bg-slate-900 overflow-hidden flex flex-col relative border-r border-slate-200/10">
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
                                        className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg font-bold text-[11px] uppercase tracking-widest hover:bg-blue-700 transition-all"
                                    >
                                        <Download size={14} strokeWidth={3} /> Télécharger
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
                                    <ExternalLink size={40} className="text-blue-400" />
                                </div>
                                <h4 className="text-2xl font-black mb-4 lowercase">Site externe configuré</h4>
                                <p className="text-slate-400 max-w-md mb-8 text-sm leading-relaxed lowercase">
                                    L'employé sera redirigé vers ce lien pour son apprentissage.
                                </p>
                                <a 
                                    href={training.content_url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-blue-700 transition-all uppercase tracking-widest"
                                >
                                    Tester le lien <ExternalLink size={16} className="ml-2 inline" />
                                </a>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-white p-10">
                                <ScreenShare size={48} className="text-blue-400 opacity-20 mb-4" />
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Contenu Textuel uniquement</p>
                            </div>
                        )}
                    </div>

                    {/* Instructions Area */}
                    <div className="flex-1 flex flex-col bg-white overflow-hidden lg:max-w-[450px]">
                        <div className="px-8 py-6 border-b border-slate-50 flex items-center gap-3 bg-slate-50/50">
                            <MessageSquareText size={18} className="text-blue-600" />
                            <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest">Instructions (Aperçu)</h4>
                        </div>
                        <div className="flex-1 overflow-y-auto p-8">
                            <div className="prose prose-slate prose-sm max-w-none">
                                <div className="text-slate-700 font-medium whitespace-pre-wrap leading-relaxed lowercase">
                                    {training.content_body || "Aucune instruction supplémentaire."}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="px-10 py-5 border-t border-slate-100 bg-white flex items-center justify-end">
                    <button
                        onClick={onClose}
                        className="px-8 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all"
                    >
                        Fermer l'aperçu
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function Trainings({ trainings }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPreview, setSelectedPreview] = useState(null);
    const [filter, setFilter] = useState('all');

    const filteredTrainings = trainings.filter(t => filter === 'all' || t.content_type === filter);

    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        description: '',
        target_audience: 'all',
        content_type: 'text',
        content_url: '',
        content_body: '',
        content_file: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('hr.trainings.store'), {
            onSuccess: () => {
                reset();
                setIsModalOpen(false);
            },
            forceFormData: true,
        });
    };

    const getIcon = (type) => {
        switch(type) {
            case 'video': return <Video size={20} />;
            case 'pdf':   return <FileText size={20} />;
            case 'link':  return <ExternalLink size={20} />;
            default:      return <Type size={20} />;
        }
    };

    return (
        <HRLayout>
            <Head title="Catalogue Formations | NexusBoard" />

            <div className="mx-auto max-w-7xl px-8 py-10">
                <div className="mb-8 flex flex-wrap items-center justify-between gap-6 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2">
                        {['all', 'video', 'pdf', 'link'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                    filter === type
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-100'
                                        : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
                                }`}
                            >
                                {type === 'all' ? 'Tous' : type === 'link' ? 'Chercher' : type}
                            </button>
                        ))}
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="text-right px-4 border-r border-slate-100">
                            <p className="text-xs font-black text-slate-900">{filteredTrainings.length}</p>
                            <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Affichés</p>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-700 shadow-lg shadow-blue-200"
                        >
                            <Plus size={18} strokeWidth={2.5} />
                            Nouveau
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredTrainings.map(training => (
                        <div key={training.id} className="flex flex-col bg-white border border-slate-200 rounded-3xl p-6 shadow-sm transition-all hover:shadow-md hover:border-blue-300 group">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                    <BookOpen size={24} />
                                </div>
                                <h2 className="font-bold text-slate-900 text-lg leading-tight lowercase">{training.title}</h2>
                                <div className="flex items-center gap-1.5 mt-1 text-blue-500">
                                    {getIcon(training.content_type)}
                                    <span className="text-[10px] font-black uppercase tracking-widest">
                                        {training.content_type === 'link' ? 'Chercher' : training.content_type}
                                    </span>
                                </div>
                            </div>
                            
                            <p className="flex-1 text-sm text-slate-600 mb-6 line-clamp-3 leading-relaxed lowercase">
                                {training.description}
                            </p>

                            <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                                <div className="flex items-center gap-2 text-slate-400">
                                    <Target size={14} />
                                    <span className="text-[9px] font-black uppercase tracking-widest">
                                        {training.target_audience === 'all' ? 'Tous' : training.target_audience}
                                    </span>
                                </div>
                                <button 
                                    onClick={() => setSelectedPreview(training)}
                                    className="flex items-center gap-1.5 px-4 py-2 bg-slate-50 text-slate-700 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-50 hover:text-blue-600 transition-all border border-slate-100"
                                >
                                    <Eye size={14} /> Aperçu
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Preview Modal */}
            {selectedPreview && (
                <TrainingPreview 
                    training={selectedPreview} 
                    onClose={() => setSelectedPreview(null)} 
                />
            )}

            {/* Modal Creation */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
                    <div className="w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden">
                        <div className="px-10 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tight">Nouvelle Formation</h3>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Configurer le support et les instructions</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-rose-600 p-2 transition-colors">
                                <X size={24} />
                            </button>
                        </div>
                        
                        <form onSubmit={submit} className="p-10 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Titre de la formation</label>
                                    <input 
                                        type="text" 
                                        value={data.title}
                                        onChange={e => setData('title', e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:bg-white focus:border-blue-500 outline-none transition-all"
                                        placeholder="Ex: Culture d'entreprise"
                                        required
                                    />
                                    {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Description courte (carte)</label>
                                    <input 
                                        type="text" 
                                        value={data.description}
                                        onChange={e => setData('description', e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:bg-white focus:border-blue-500 outline-none transition-all"
                                        placeholder="Résumé en une phrase..."
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Public</label>
                                    <select 
                                        value={data.target_audience}
                                        onChange={e => setData('target_audience', e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:bg-white focus:border-blue-500 outline-none"
                                    >
                                        <option value="all">Tous</option>
                                        <option value="cdi">CDI</option>
                                        <option value="cdd">CDD</option>
                                        <option value="stagiaire">Stagiaire</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Support</label>
                                    <select 
                                        value={data.content_type}
                                        onChange={e => setData('content_type', e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:bg-white focus:border-blue-500 outline-none"
                                    >
                                        <option value="video">Vidéo (.mp4)</option>
                                        <option value="pdf">PDF (.pdf)</option>
                                        <option value="link">Chercher (Site externe)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Upload Area */}
                            {(data.content_type === 'video' || data.content_type === 'pdf') && (
                                <div className="p-8 bg-blue-50/50 border border-dashed border-blue-200 rounded-[2rem] flex flex-col items-center">
                                    <label className="block text-xs font-black text-blue-700 uppercase tracking-widest mb-4">Upload {data.content_type.toUpperCase()}</label>
                                    <input 
                                        type="file" 
                                        onChange={e => setData('content_file', e.target.files[0])}
                                        className="hidden" 
                                        id="file-upload"
                                        accept={data.content_type === 'pdf' ? '.pdf' : 'video/*'}
                                    />
                                    <label 
                                        htmlFor="file-upload"
                                        className="flex flex-col items-center gap-2 px-10 py-5 bg-white border border-blue-100 rounded-2xl cursor-pointer hover:shadow-xl hover:shadow-blue-500/10 transition-all text-blue-600 font-black text-xs uppercase tracking-widest"
                                    >
                                        <Upload size={24} /> {data.content_file ? data.content_file.name : 'Sélectionner le fichier'}
                                    </label>
                                </div>
                            )}

                            {data.content_type === 'link' && (
                                <div>
                                    <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Site de recherche (URL)</label>
                                    <input 
                                        type="url" 
                                        value={data.content_url}
                                        onChange={e => setData('content_url', e.target.value)}
                                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm focus:bg-white focus:border-blue-500 outline-none"
                                        placeholder="https://google.com..."
                                        required
                                    />
                                </div>
                            )}

                            <div>
                                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Contenu / Instructions</label>
                                <textarea 
                                    value={data.content_body}
                                    onChange={e => setData('content_body', e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-sm min-h-[150px] focus:bg-white focus:border-blue-500 outline-none transition-all resize-none"
                                    placeholder="Rédigez le texte ici..."
                                    required
                                />
                            </div>

                            <div className="pt-6 flex items-center justify-end gap-4 shrink-0">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-8 py-3 text-sm font-bold text-slate-400 hover:text-slate-600"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-10 py-4 text-xs font-black text-white bg-blue-700 hover:bg-blue-800 rounded-2xl transition-all shadow-xl shadow-blue-100 uppercase tracking-widest"
                                >
                                    {processing ? 'Chargement...' : 'Publier la formation'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </HRLayout>
    );
}
