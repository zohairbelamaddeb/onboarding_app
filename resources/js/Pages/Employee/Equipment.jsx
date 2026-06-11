import { Head } from '@inertiajs/react';
import EmployeeLayout from '@/Layouts/EmployeeLayout';
import { 
    Monitor, 
    Mail, 
    User, 
    Key, 
    Cpu, 
    ShieldCheck, 
    ArrowUpRight,
    Info
} from 'lucide-react';

export default function Equipment({ equipment, professional_email, itContact }) {
    const itEmail = itContact?.email ?? 'it@company.com';
    const itName  = itContact?.name  ?? 'Support IT';

    const infoBlocks = [
        {
            title: "Compte Professionnel",
            icon: Mail,
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            items: [
                { label: "Email Professionnel", value: professional_email || "En attente de création..." },
                { label: "Statut du compte", value: professional_email ? "Actif" : "En cours de configuration" }
            ]
        },
        {
            title: "Détails de l'équipement",
            icon: Monitor,
            color: "text-emerald-600",
            bgColor: "bg-emerald-50",
            items: [
                { label: "Type d'ordinateur", value: equipment?.pc_type || "Non assigné" },
                { label: "Nom de la machine", value: equipment?.pc_name || "Nexus-PC-XXXX" }
            ]
        },
        {
            title: "Identifiants de connexion",
            icon: Key,
            color: "text-amber-600",
            bgColor: "bg-amber-50",
            items: [
                { label: "Nom d'utilisateur", value: equipment?.pc_username || "Session locale" },
                { label: "Mot de passe initial", value: equipment?.pc_password ? "••••••••" : "Par défaut / Non défini" }
            ]
        }
    ];

    return (
        <EmployeeLayout>
            <Head title="Mes Équipements | NexusBoard" />

            <div className="mx-auto max-w-5xl px-8 py-10 animate-fade-in-up lowercase">
                
                {/* Header Section */}
                <div className="mb-12">
                    <div className="flex items-center gap-3 mb-2 text-indigo-600">
                        <ShieldCheck size={20} strokeWidth={2.5} />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">sécurité & matériel</span>
                    </div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                        mon équipement it
                    </h1>
                    <p className="mt-2 text-sm font-bold text-slate-500 max-w-2xl">
                        retrouvez ici toutes les informations relatives à votre matériel de travail et vos accès professionnels.
                    </p>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {infoBlocks.map((block, idx) => (
                        <div key={idx} className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.04)] transition-all duration-500 group">
                            <div className={`h-12 w-12 rounded-2xl ${block.bgColor} flex items-center justify-center ${block.color} mb-6 group-hover:scale-110 transition-transform duration-500 shadow-sm`}>
                                <block.icon size={24} strokeWidth={2.5} />
                            </div>
                            
                            <h3 className="text-lg font-black text-slate-900 mb-6 tracking-tight">
                                {block.title}
                            </h3>

                            <div className="space-y-6">
                                {block.items.map((item, i) => (
                                    <div key={i} className="relative pl-5 border-l-2 border-slate-100 group-hover:border-indigo-100 transition-colors">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">{item.label}</p>
                                        <p className="text-sm font-bold text-slate-800 break-words">{item.value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Support Card */}
                <div className="mt-12 bg-indigo-900 rounded-[3rem] p-10 relative overflow-hidden text-white shadow-2xl shadow-indigo-200">
                    <div className="absolute top-0 right-0 p-10 opacity-10">
                        <Cpu size={160} strokeWidth={1} />
                    </div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex-1">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] font-black uppercase tracking-widest mb-4 border border-white/10">
                                <Info size={12} /> support it
                            </div>
                            <h2 className="text-2xl font-black mb-2 tracking-tight">besoin d'assistance avec votre matériel ?</h2>
                            <p className="text-indigo-100 font-medium text-sm opacity-80">
                                notre équipe technique est disponible pour vous aider à configurer vos outils ou résoudre vos problèmes matériels.
                            </p>
                            <p className="mt-3 text-indigo-200 text-xs font-bold">
                                Responsable : <span className="text-white">{itName}</span> &mdash; <span className="text-indigo-300">{itEmail}</span>
                            </p>
                        </div>
                        <a
                            href={`mailto:${itEmail}?subject=Assistance matériel IT`}
                            className="px-8 py-4 bg-white text-indigo-900 rounded-2xl font-black text-sm hover:bg-indigo-50 transition-all flex items-center gap-2 shadow-xl whitespace-nowrap"
                        >
                            contacter le support <ArrowUpRight size={18} strokeWidth={3} />
                        </a>
                    </div>
                </div>

            </div>
        </EmployeeLayout>
    );
}
