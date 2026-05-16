import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { Laptop, Smartphone, Package, Pencil, X, Check } from 'lucide-react';

const defaultStock = [
    { id: 'win_laptop', label: 'Laptops Windows (Dell / Lenovo)', icon: Laptop, color: 'bg-gradient-to-br from-blue-500 to-cyan-500 shadow-blue-500/20 text-white', gradient: 'from-blue-500 to-cyan-500', count: 14 },
    { id: 'mac_laptop', label: 'MacBooks (Apple Silicon)', icon: Laptop, color: 'bg-gradient-to-br from-slate-700 to-slate-900 shadow-slate-800/20 text-white', gradient: 'from-slate-700 to-slate-900', count: 8 },
    { id: 'smartphone', label: 'Smartphones (iPhone / Pixel)', icon: Smartphone, color: 'bg-gradient-to-br from-purple-500 to-pink-500 shadow-purple-500/20 text-white', gradient: 'from-purple-500 to-pink-500', count: 25 },
    { id: 'peripherals', label: 'Périphériques (Souris, Clavier)', icon: Package, color: 'bg-gradient-to-br from-emerald-400 to-teal-500 shadow-emerald-500/20 text-white', gradient: 'from-emerald-400 to-teal-500', count: 32 },
];

function StockCard({ item }) {
    const [editing, setEditing] = useState(false);
    const [count, setCount] = useState(item.count);
    const [draftCount, setDraftCount] = useState(item.count);

    return (
        <div className="group relative flex flex-col items-center text-center rounded-3xl border border-slate-200/60 bg-white/70 backdrop-blur-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-indigo-300/50">
            {/* Decoration blur */}
            <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${item.gradient} rounded-full blur-3xl opacity-10 group-hover:opacity-30 transition-opacity duration-500`}></div>

            <div className={`relative z-10 h-16 w-16 flex items-center justify-center rounded-2xl mb-5 shadow-lg ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                <item.icon size={28} strokeWidth={2.5} />
            </div>
            <h3 className="relative z-10 font-black text-black text-sm mb-2 px-2 group-hover:text-indigo-600 transition-colors">{item.label}</h3>

            {editing ? (
                <div className="relative z-10 mt-3 flex items-center gap-2">
                    <input
                        type="number"
                        min="0"
                        value={draftCount}
                        onChange={e => setDraftCount(parseInt(e.target.value) || 0)}
                        className="w-20 text-center rounded-xl border border-indigo-200 bg-indigo-50/50 px-2 py-2 text-sm font-black text-indigo-900 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                        autoFocus
                    />
                    <button
                        onClick={() => { setCount(draftCount); setEditing(false); }}
                        className="p-2 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/30 transition-all"
                    >
                        <Check size={16} strokeWidth={3} />
                    </button>
                    <button
                        onClick={() => { setDraftCount(count); setEditing(false); }}
                        className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 transition-all"
                    >
                        <X size={16} strokeWidth={3} />
                    </button>
                </div>
            ) : (
                <div className="relative z-10 mt-3 flex items-center gap-2">
                    <span className="px-5 py-2 bg-slate-50/80 border border-slate-100 text-slate-700 rounded-xl text-[13px] font-black group-hover:bg-white transition-colors">
                        {count} disponibles
                    </span>
                    <button
                        onClick={() => setEditing(true)}
                        className="p-2 rounded-xl text-slate-400 bg-slate-50 border border-transparent hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50 hover:shadow-sm transition-all"
                        title="Modifier le stock"
                    >
                        <Pencil size={14} strokeWidth={2.5} />
                    </button>
                </div>
            )}
        </div>
    );
}

export default function Assets() {
    return (
        <ITLayout>
            <Head title="Parc Informatique | IT" />

            <div className="mx-auto max-w-6xl px-8 py-10">
                <div className="mb-8">
                    <h1 className="text-[28px] font-black text-black tracking-tight">
                        Parc Informatique
                    </h1>
                    <p className="mt-1.5 text-[15px] font-bold text-slate-600">
                        Inventaire du matériel disponible. Modifiez les quantités en cliquant sur l'icône crayon.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {defaultStock.map(item => (
                        <StockCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </ITLayout>
    );
}
