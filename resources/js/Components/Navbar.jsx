import React from 'react';
import { Search, Bell, User, LogOut, Settings, Activity } from 'lucide-react';
import { Link, usePage } from '@inertiajs/react';
import Dropdown from '@/Components/Dropdown';

/**
 * Navbar Centrale NexusBoard - Version Robuste
 * Gestion des rôles insensible à la casse et correction du logo.
 */
export default function Navbar() {
    const { auth } = usePage().props;
    const user = auth.user;

    // Normalisation du rôle (case-insensitive)
    const userRole = user.role?.toLowerCase();

    // Logique RBAC étendue : RH, Admin et IT ont accès à la recherche
    const canSearch = ['hr', 'rh', 'admin', 'it'].includes(userRole);

    // Initiales pour l'avatar
    const initials = user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);

    return (
        <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
            <div className="flex h-16 items-center justify-between px-6 lg:px-8 relative z-50">
                
                {/* Section Gauche : Recherche (Admin RH/IT uniquement) */}
                <div className="flex flex-1 items-center relative z-50">
                    {/* Barre de Recherche (Affichage Conditionnel) */}
                    {canSearch && (
                        <div className="relative w-[400px] group hidden md:block">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                <Search className="h-4 w-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                            </div>
                            <input
                                type="text"
                                placeholder="Rechercher un employé..."
                                className="block w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl bg-slate-50/50 text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all"
                            />
                        </div>
                    )}
                </div>

                {/* Section Droite : Notifications & User Dropdown */}
                <div className="flex items-center gap-4 relative z-50">
                    
                    {/* Paramètres (Accès Rapide) */}
                    <Link href="#" className="p-2.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all cursor-pointer">
                        <Settings size={20} />
                    </Link>

                    {/* Notifications */}
                    <Dropdown>
                        <Dropdown.Trigger>
                            <button className="p-2.5 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all relative outline-none cursor-pointer">
                                <Bell size={20} />
                                <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                                    3
                                </span>
                            </button>
                        </Dropdown.Trigger>

                        <Dropdown.Content width="w-80" contentClasses="py-2 bg-white rounded-2xl shadow-2xl border border-slate-100 z-[100]">
                            <div className="px-4 py-2 border-b border-slate-50 mb-1 font-bold text-sm text-slate-800">
                                Notifications
                            </div>
                            <div className="max-h-[300px] overflow-y-auto px-4 py-3 text-xs text-slate-500 italic text-center">
                                Aucune nouvelle notification pour le moment.
                            </div>
                        </Dropdown.Content>
                    </Dropdown>

                    <div className="h-8 w-px bg-slate-200 mx-1 hidden sm:block"></div>

                    {/* Menu Profil (User Dropdown) */}
                    <Dropdown>
                        <Dropdown.Trigger>
                            <button className="flex items-center gap-3 p-1.5 pr-3 hover:bg-slate-100/80 rounded-2xl transition-all outline-none group cursor-pointer">
                                <div className="h-9 w-9 flex items-center justify-center rounded-xl bg-indigo-600 text-white font-bold text-sm shadow-md shadow-indigo-100 group-hover:scale-105 transition-transform">
                                    {initials}
                                </div>
                                <div className="hidden sm:block text-left">
                                    <p className="text-xs font-bold text-slate-800 leading-none mb-1">{user.name}</p>
                                    <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest leading-none">
                                        {userRole === 'hr' || userRole === 'rh' ? 'Admin RH' : 
                                         userRole === 'it' ? 'Technicien IT' : 
                                         userRole === 'admin' ? 'Administrateur' : 'Nouvel Employé'}
                                    </p>
                                </div>
                            </button>
                        </Dropdown.Trigger>

                        <Dropdown.Content width="w-56" contentClasses="py-2 bg-white rounded-2xl shadow-2xl border border-slate-100 z-[100]">
                            <div className="px-4 py-3 border-b border-slate-50 mb-1">
                                <p className="text-xs font-medium text-slate-500 italic">Connecté :</p>
                                <p className="text-sm font-bold text-slate-800 truncate">{user.email}</p>
                            </div>
                            
                            <Dropdown.Link href={route('profile.edit')} className="flex items-center gap-2.5 px-4 py-2.5 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 transition-colors font-semibold">
                                <User size={16} />
                                Mon Profil
                            </Dropdown.Link>

                            <div className="border-t border-slate-50 my-1"></div>
                            
                            <Dropdown.Link 
                                method="post" 
                                href={route('logout')} 
                                as="button" 
                                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-red-500 hover:bg-red-50 transition-colors font-bold outline-none cursor-pointer"
                            >
                                <LogOut size={16} />
                                Déconnexion
                            </Dropdown.Link>
                        </Dropdown.Content>
                    </Dropdown>
                </div>
            </div>
        </header>
    );
}
