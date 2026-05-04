import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import HRLayout from '@/Layouts/HRLayout';
import { BookOpen, Plus, Target, X, CheckCircle2 } from 'lucide-react';

export default function Trainings({ trainings }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        title: '',
        description: '',
        target_audience: 'all',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('hr.trainings.store'), {
            onSuccess: () => {
                reset();
                setIsModalOpen(false);
            },
        });
    };

    return (
        <HRLayout>
            <Head title="Catalogue Formations | RH" />

            <div className="mx-auto max-w-6xl px-8 py-10">
                <div className="mb-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-[26px] font-black text-slate-900 tracking-tight">
                            Catalogue Formations
                        </h1>
                        <p className="mt-1.5 text-sm font-medium text-slate-500">
                            Gérez les formations assignées automatiquement lors de l'intégration.
                        </p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30"
                    >
                        <Plus size={18} strokeWidth={2.5} />
                        Ajouter une formation
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {trainings.map(training => (
                        <div key={training.id} className="flex flex-col bg-white border border-slate-200 rounded-2xl p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-shadow hover:shadow-md hover:border-indigo-300">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                                    <BookOpen size={24} strokeWidth={2} />
                                </div>
                                <h2 className="font-bold text-slate-900 text-lg leading-tight">{training.title}</h2>
                            </div>
                            
                            <p className="flex-1 text-sm text-slate-600 mb-6 leading-relaxed">
                                {training.description}
                            </p>

                            <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-slate-500">
                                    <Target size={16} />
                                    <span className="text-xs font-semibold uppercase tracking-wider">
                                        Public : {training.target_audience === 'all' ? 'Tous' : training.target_audience}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-[11px] font-bold">
                                    <CheckCircle2 size={12} />
                                    <span>Active</span>
                                </div>
                            </div>
                        </div>
                    ))}
                    
                    {trainings.length === 0 && (
                        <div className="col-span-full py-16 text-center text-slate-600 font-medium tracking-wide text-sm bg-white rounded-2xl border border-slate-200">
                            Aucune formation disponible dans le catalogue.
                        </div>
                    )}
                </div>
            </div>

            {/* Modal de création */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4">
                    <div className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all">
                        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-slate-900">Nouvelle Formation</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-full p-2 transition-colors">
                                <X size={20} />
                            </button>
                        </div>
                        
                        <form onSubmit={submit} className="p-6 space-y-5">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Titre de la formation</label>
                                <input 
                                    type="text" 
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                    placeholder="Ex: Sécurité Informatique (Base)"
                                    required
                                />
                                {errors.title && <p className="text-sm text-red-500 mt-1">{errors.title}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description détaillée</label>
                                <textarea 
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm min-h-[100px] focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all resize-none"
                                    placeholder="Ce que l'employé apprendra durant cette formation..."
                                    required
                                />
                                {errors.description && <p className="text-sm text-red-500 mt-1">{errors.description}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Public Ciblé</label>
                                <select 
                                    value={data.target_audience}
                                    onChange={e => setData('target_audience', e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
                                >
                                    <option value="all">Tous les employés</option>
                                    <option value="cdi">CDI Uniquement</option>
                                    <option value="cdd">CDD Uniquement</option>
                                    <option value="stagiaire">Stagiaires Uniquement</option>
                                </select>
                                {errors.target_audience && <p className="text-sm text-red-500 mt-1">{errors.target_audience}</p>}
                            </div>

                            <div className="pt-4 flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-all shadow-md shadow-indigo-500/20 disabled:opacity-50"
                                >
                                    {processing ? 'Enregistrement...' : 'Enregistrer'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </HRLayout>
    );
}
