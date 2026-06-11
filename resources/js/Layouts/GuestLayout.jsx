import { Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function GuestLayout({ children }) {
    const [mousePos, setMousePos] = useState({ x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500, y: typeof window !== 'undefined' ? window.innerHeight / 2 : 500 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({
                x: e.clientX,
                y: e.clientY
            });
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center bg-slate-50 overflow-hidden pt-6 sm:pt-0">
            
            <style>
                {`
                @keyframes gridBreathe {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.15); }
                }
                .animate-grid-breathe {
                    animation: gridBreathe 3.5s ease-in-out infinite;
                }
                `}
            </style>

            {/* Grille de base très discrète (Statique) */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

            {/* Grille éclairée par la souris avec animation (Respiration / 3D) plus visible */}
            <div 
                className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#6366f160_1px,transparent_1px),linear-gradient(to_bottom,#6366f160_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none animate-grid-breathe"
                style={{
                    WebkitMaskImage: `radial-gradient(circle 250px at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`,
                    maskImage: `radial-gradient(circle 250px at ${mousePos.x}px ${mousePos.y}px, black 0%, transparent 100%)`
                }}
            />

            {/* Effet lumineux doux sous la souris */}
            <div 
                className="absolute z-0 rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none"
                style={{
                    left: mousePos.x - 150,
                    top: mousePos.y - 150,
                    width: '300px',
                    height: '300px'
                }}
            />

            {/* Card */}
            <div className="relative z-20 w-full overflow-hidden px-12 py-14 shadow-2xl shadow-indigo-900/5 sm:max-w-[480px] sm:rounded-[2.5rem] border border-white bg-white/80 backdrop-blur-2xl animate-fade-in-up">
                {children}
            </div>

            {/* Footer */}
            <div className="relative z-20 mt-10 text-center text-[11px] font-bold tracking-wider uppercase text-slate-400 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
                <p>&copy; {new Date().getFullYear()} NexusBoard. Accès sécurisé.</p>
            </div>
        </div>
    );
}
