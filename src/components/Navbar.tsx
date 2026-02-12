'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 8);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { title: 'Institución', href: '/institucion' },
        { title: 'Niveles', href: '/niveles' },
        { title: 'Admisiones', href: '/admisiones' },
        { title: 'Trámites', href: '/tramites' },
        { title: 'Contacto', href: '/contacto' },
    ];

    return (
        <nav
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-black/5 ${scrolled ? 'shadow-md py-1' : 'py-2'
                }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 sm:h-20 transition-all duration-300">
                {/* Brand Block */}
                <Link href="/" className="flex items-center gap-2.5 transition-transform hover:scale-[1.01] active:scale-[0.99] group">
                    <img
                        src="/img/logo.png"
                        alt="Logo Fe y Alegría 27"
                        className="h-9 w-9 object-contain"
                    />
                    <div className="flex flex-col">
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5">
                            <span className="text-ink text-base sm:text-lg font-bold tracking-tight leading-none">I.E. Santa Lucía</span>
                            <span className="text-brand text-sm sm:text-base font-bold tracking-tight leading-none mt-1 sm:mt-0">Fe y Alegría N° 27</span>
                        </div>
                        <span className="text-ink/60 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] leading-none mt-1.5 font-medium">
                            {siteConfig.location}
                        </span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-1">
                    <div className="flex items-center gap-1 mr-6">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.title}
                                    href={link.href}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={`relative text-[13px] font-bold px-3 py-2 transition-colors focus-visible:ring-2 focus-visible:ring-brand/40 outline-none rounded-lg ${isActive ? 'text-ink' : 'text-ink/70 hover:text-brand'
                                        }`}
                                >
                                    {link.title}
                                    {isActive && (
                                        <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand rounded-full mt-1" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href="/plataforma">
                            <button className="text-sm font-bold border border-brand text-brand hover:bg-brand-soft px-4 py-2 rounded-xl transition-all focus-visible:ring-2 focus-visible:ring-brand/40 outline-none active:scale-[0.98]">
                                Plataforma
                            </button>
                        </Link>
                        <Link href="/admisiones">
                            <button className="text-sm font-bold bg-brand text-white hover:bg-brand-deep px-5 py-2 rounded-xl shadow-sm transition-all focus-visible:ring-2 focus-visible:ring-brand/40 outline-none active:scale-[0.98]">
                                Admisión
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsMobileMenuOpen(true)}
                    className="lg:hidden p-2 text-ink/80 hover:text-brand hover:bg-brand-soft rounded-lg transition-colors border-none outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                    aria-label="Abrir menú"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                    </svg>
                </button>
            </div>

            {/* Mobile Drawer (Mimicking Sheet behavior) */}
            <div
                className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={() => setIsMobileMenuOpen(false)}
            />
            <div
                className={`fixed inset-y-0 right-0 z-[70] w-full max-w-[300px] bg-white shadow-2xl transform transition-transform duration-300 ease-out lg:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full text-ink">
                    <div className="flex items-center justify-between p-5 border-b border-black/5">
                        <div className="flex items-center gap-2">
                            <img src="/img/logo.png" alt="" className="h-6 w-auto" />
                            <span className="text-sm font-black tracking-tight uppercase">Menú Principal</span>
                        </div>
                        <button
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="p-2 text-ink/40 hover:text-ink/80 hover:bg-black/5 rounded-lg transition-all outline-none"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex-grow py-8 px-6 space-y-2 overflow-y-auto">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.title}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`block px-4 py-3.5 rounded-xl text-base font-bold transition-all ${isActive
                                        ? 'bg-brand-soft text-brand shadow-sm'
                                        : 'text-ink/70 hover:bg-black/5'
                                        }`}
                                >
                                    {link.title}
                                </Link>
                            );
                        })}
                        <div className="pt-10 space-y-3">
                            <Link href="/plataforma" onClick={() => setIsMobileMenuOpen(false)} className="block">
                                <button className="w-full font-bold px-4 py-4 text-brand border-2 border-brand/10 rounded-xl hover:bg-brand-soft transition-all outline-none">
                                    Plataforma Virtual
                                </button>
                            </Link>
                            <Link href="/admisiones" onClick={() => setIsMobileMenuOpen(false)} className="block">
                                <button className="w-full font-bold px-4 py-4 bg-brand text-white rounded-xl shadow-lg shadow-brand/20 hover:bg-brand-deep transition-all active:scale-[0.98] outline-none">
                                    Proceso de Admisión
                                </button>
                            </Link>
                        </div>
                    </div>
                    <div className="p-6 border-t border-black/5 bg-gray-50/50">
                        <p className="text-[10px] uppercase tracking-widest text-ink/40 font-bold text-center">
                            Santa Lucía Fe y Alegría 27
                        </p>
                    </div>
                </div>
            </div>
        </nav>
    );
}
