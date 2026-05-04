import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import ITLayout from '@/Layouts/ITLayout';
import { Laptop, Smartphone, Package, Pencil, X, Check } from 'lucide-react';

const defaultStock = [
    { id: 'win_laptop', label: 'Laptops Windows (Dell / Lenovo)', icon: Laptop, color: 'bg-blue-50 text-blue-600', count: 14 },
    { id: 'mac_laptop', label: 'MacBooks (Apple Silicon)', icon: Laptop, color: 'bg-slate-800 text-white', count: 8 },
    { id: 'smartphone', label: 'Smartphones (iPhone / Pixel)', icon: Smartphone, color: 'bg-purple-50 text-purple-600', count: 25 },
    { id: 'peripherals', label: 'Périphériques (Souris, Clavier)', icon: Package, color: 'bg-emerald-50 text-emerald-600', count: 32 },
];

function StockCard({ item }) {
    const [editing, setEditing] = useState(false);
    const [count, setCount] = useState(item.count);
    const [draftCount, setDraftCount] = useState(item.count);

    return (
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col items-center text-center">
            <div className={`h-14 w-14 flex items-center justify-center rounded-full mb-4 shadow-sm ${item.color}`}>
                <item.icon size={26} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm mb-1">{item.label}</h3>

            {editing ? (
                <div className="mt-3 flex items-center gap-2">
                    <input
                        type="number"
                        min="0"
                        value={draftCount}
                        onChange={e => setDraftCount(parseInt(e.target.value) || 0)}
                        className="w-20 text-center rounded-lg border border-slate-300 bg-slate-50 px-2 py-1.5 text-sm font-bold text-slate-900 focus:border-indigo-500 outline-none"
                    />
                    <button
                        onClick={() => { setCount(draftCount); setEditing(false); }}
                        className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                    >
                        <Check size={16} strokeWidth={2.5} />
                    </button>
                    <button
                        onClick={() => { setDraftCount(count); setEditing(false); }}
                        className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                    >
                        <X size={16} strokeWidth={2.5} />
                    </button>
                </div>
            ) : (
                <div className="mt-3 flex items-center gap-2">
                    <span className="px-4 py-1.5 bg-slate-100 text-slate-800 rounded-full text-[13px] font-black">
                        {count} disponibles
                    </span>
                    <button
                        onClick={() => setEditing(true)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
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
                    <h1 className="text-[26px] font-black text-slate-900 tracking-tight">
                        Parc Informatique
                    </h1>
                    <p className="mt-1.5 text-sm font-medium text-slate-500">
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
