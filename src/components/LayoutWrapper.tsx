'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { Language } from '@/src/i18n/translations';
import { Menu, X, Globe, ChevronDown, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CyberBackground from './CyberBackground';
import ThemeToggle from './ThemeToggle';
import MouseFollower from './MouseFollower';
import Lenis from 'lenis';

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const { dir } = useLanguage();
    const pathname = usePathname();

    useEffect(() => {
        const lenisInstance = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });

        function raf(time: number) {
            lenisInstance.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
            lenisInstance.destroy();
        };
    }, []);

    return (
        <div className="min-h-screen flex flex-col font-sans bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-50 selection:bg-fuchsia-500/30 selection:text-fuchsia-100 transition-colors duration-300" dir={dir}>
            <CyberBackground />
            <MouseFollower />
            <Navbar />
            <main className="grow">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={pathname}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </main>
            <Footer />
        </div>
    );
}

function Navbar() {
    const { t, language, setLanguage } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
    const pathname = usePathname();

    const links = [
        { path: '/', label: t.nav.home },
        { path: '/about', label: t.nav.about },
        { path: '/services', label: t.nav.services },
        { path: '/process', label: t.nav.process },
        { path: '/portfolio', label: t.nav.portfolio },
        { path: '/join-us', label: t.nav.joinUs },
        { path: '/contact', label: t.nav.contact },
    ];

    const languages: { code: Language; label: string }[] = [
        { code: 'en', label: 'English' },
        { code: 'ar', label: 'العربية' },
        { code: 'fr', label: 'Français' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="sticky top-0 z-50 bg-white/70 dark:bg-[#030712]/70 backdrop-blur-2xl border-b border-black/5 dark:border-slate-200 dark:border-white/5 shadow-sm dark:shadow-[0_4px_30px_rgba(0,0,0,0.3)] transition-colors duration-300"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link href="/" className="shrink-0 flex items-center gap-2 group">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_25px_rgba(217,70,239,0.6)] transition-all duration-300 group-hover:scale-105">
                                <Sparkles className="w-5 h-5 text-slate-900 dark:text-white" />
                            </div>
                            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-tight transition-colors">
                                Digital<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-fuchsia-500 dark:from-indigo-400 dark:to-fuchsia-400">Agency</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden xl:flex xl:items-center xl:space-x-2 lg:space-x-4 rtl:space-x-reverse">
                        {links.map((link) => (
                            <Link
                                key={link.path}
                                href={link.path}
                                className={`relative px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 ${pathname === link.path
                                    ? 'text-indigo-600 dark:text-white bg-indigo-50 dark:bg-white/10 shadow-inner'
                                    : 'text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/10'
                                    }`}
                            >
                                {link.label}
                                {pathname === link.path && (
                                    <motion.div layoutId="nav-pill" className="absolute inset-0 border border-indigo-100 dark:border-slate-200 dark:border-white/10 rounded-full pointer-events-none" />
                                )}
                            </Link>
                        ))}
                        <div className="w-px h-6 bg-slate-200 dark:bg-white/10 mx-2 transition-colors"></div>
                        <Link
                            href="/start-project"
                            className="ml-2 rtl:mr-2 rtl:ml-0 group relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden transition-all duration-300 hover:-translate-y-0.5 shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(217,70,239,0.5)] whitespace-nowrap"
                        >
                            <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#6366f1_0%,#d946ef_50%,#6366f1_100%)] opacity-80 group-hover:opacity-100 transition-opacity duration-300"></span>
                            <span className="relative flex items-center justify-center w-full px-6 py-2 rounded-full bg-white dark:bg-slate-950 text-slate-900 dark:text-white backdrop-blur-3xl transition-colors duration-300 text-sm font-bold">
                                {t.nav.startProject}
                            </span>
                        </Link>
                        <div className="relative ml-2 rtl:mr-2 rtl:ml-0 flex items-center gap-2">
                            <ThemeToggle />
                            <button
                                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                                className="flex items-center gap-2 p-2 px-3 text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-white transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-white/10 border border-transparent hover:border-slate-200 dark:border-white/10"
                                aria-label="Select Language"
                            >
                                <Globe className="w-4 h-4" />
                                <span className="text-sm font-bold uppercase">{language}</span>
                                <ChevronDown className="w-4 h-4" />
                            </button>

                            <AnimatePresence>
                                {isLangMenuOpen && (
                                    <>
                                        <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setIsLangMenuOpen(false)}
                                        />
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute top-full right-0 rtl:right-auto rtl:left-0 mt-2 w-36 bg-white/95 dark:bg-[#0f172a]/90 backdrop-blur-xl rounded-2xl shadow-xl dark:shadow-2xl border border-slate-100 dark:border-slate-200 dark:border-white/10 py-2 z-50 overflow-hidden"
                                        >
                                            {languages.map((lang) => (
                                                <button
                                                    key={lang.code}
                                                    onClick={() => {
                                                        setLanguage(lang.code);
                                                        setIsLangMenuOpen(false);
                                                    }}
                                                    className={`w-full text-left rtl:text-right px-5 py-2.5 text-sm transition-colors ${language === lang.code
                                                        ? 'text-indigo-600 dark:text-white bg-indigo-50 dark:bg-white/10 font-bold'
                                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/10 hover:text-indigo-600 dark:hover:text-white font-medium'
                                                        }`}
                                                >
                                                    {lang.label}
                                                </button>
                                            ))}
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center gap-2 xl:hidden">
                        <ThemeToggle />
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-full text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-100 dark:bg-white/5 focus:outline-none transition-colors"
                        >
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="xl:hidden overflow-hidden bg-white/95 dark:bg-[#030712]/95 backdrop-blur-2xl border-b border-slate-200 dark:border-white/10"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {links.map((link) => (
                                <Link
                                    key={link.path}
                                    href={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${pathname === link.path
                                        ? 'text-indigo-600 dark:text-white bg-indigo-50 dark:bg-white/10'
                                        : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-100 dark:bg-white/5'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link
                                href="/start-project"
                                onClick={() => setIsOpen(false)}
                                className="block w-full text-center px-4 py-3 rounded-xl shadow-[0_0_20px_rgba(99,102,241,0.3)] text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 mt-6"
                            >
                                {t.nav.startProject}
                            </Link>

                            <div className="px-2 py-4 border-t border-slate-200 dark:border-white/10 mt-6">
                                <div className="flex items-center gap-2 mb-4">
                                    <Globe className="w-5 h-5 text-slate-900 dark:text-slate-500" />
                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-400 uppercase">{(t.nav as any).language || 'Language'}</span>
                                </div>
                                <div className="flex gap-2">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => {
                                                setLanguage(lang.code);
                                                setIsOpen(false);
                                            }}
                                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-colors border ${language === lang.code
                                                ? 'bg-indigo-50 dark:bg-white/10 border-indigo-100 dark:border-slate-300 dark:border-white/20 text-indigo-600 dark:text-white shadow-inner'
                                                : 'bg-transparent border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-100 dark:bg-white/5 hover:text-indigo-600 dark:hover:text-slate-900 dark:text-white'
                                                }`}
                                        >
                                            {lang.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}

function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="bg-white/40 dark:bg-[#030712]/40 backdrop-blur-xl border-t border-slate-200 dark:border-white/5 pt-16 pb-8 relative overflow-hidden transition-colors duration-300">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <span className="text-2xl font-black bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent mb-6 block tracking-tight flex items-center gap-2 drop-shadow-sm">
                            <Sparkles className="w-6 h-6 text-indigo-400 inline-block drop-shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
                            DigitalAgency
                        </span>
                        <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed">
                            {t.footer.desc}
                        </p>
                        <div className="flex space-x-4 rtl:space-x-reverse">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/20 hover:text-emerald-500 dark:hover:text-emerald-400 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all" aria-label="WhatsApp">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-50 dark:hover:bg-blue-500/20 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-[0_0_15px_rgba(37,99,235,0.3)] transition-all" aria-label="LinkedIn">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/20 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all" aria-label="Facebook">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-pink-50 dark:hover:bg-pink-500/20 hover:text-pink-600 dark:hover:text-pink-400 hover:shadow-[0_0_15px_rgba(219,39,119,0.3)] transition-all" aria-label="Instagram">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-50 dark:hover:bg-blue-500/20 hover:text-blue-600 dark:hover:text-blue-400 hover:shadow-[0_0_15px_rgba(37,99,235,0.3)] transition-all" aria-label="Behance">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 14h4.5c1.5 0 2.5-1 2.5-2.5 0-1.5-1-2.5-2.5-2.5H2v5Z" /><path d="M2 9h4.5c1.5 0 2.5-1 2.5-2.5 0-1.5-1-2.5-2.5-2.5H2v5Z" /><path d="M2 4v16" /><path d="M12 4h4" /><path d="M16 14h6" /><path d="M16 11c1.5-1 3.5-1 5 0 1.5 1 2 2.5 2 4s-.5 3-2 4c-1.5 1-3.5 1-5 0-1.5-1-2-2.5-2-4s.5-3 2-4Z" /></svg>
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">{t.nav.services}</h3>
                        <ul className="space-y-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                            <li><Link href="/services" className="hover:text-indigo-400 transition-colors drop-shadow-sm">{t.services.items[0].title}</Link></li>
                            <li><Link href="/services" className="hover:text-indigo-400 transition-colors drop-shadow-sm">{t.services.items[1].title}</Link></li>
                            <li><Link href="/services" className="hover:text-indigo-400 transition-colors drop-shadow-sm">{t.services.items[2].title}</Link></li>
                            <li><Link href="/services" className="hover:text-indigo-400 transition-colors drop-shadow-sm">{t.services.items[3].title}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">{t.nav.about}</h3>
                        <ul className="space-y-3 text-sm font-medium text-slate-600 dark:text-slate-400">
                            <li><Link href="/about" className="hover:text-indigo-400 transition-colors drop-shadow-sm">{t.nav.about}</Link></li>
                            <li><Link href="/process" className="hover:text-indigo-400 transition-colors drop-shadow-sm">{t.nav.process}</Link></li>
                            <li><Link href="/portfolio" className="hover:text-indigo-400 transition-colors drop-shadow-sm">{t.nav.portfolio}</Link></li>
                            <li><Link href="/join-us" className="hover:text-indigo-400 transition-colors drop-shadow-sm">{t.nav.joinUs}</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">{t.contact.title}</h3>
                        <ul className="space-y-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                            <li className="flex items-center gap-3 group cursor-pointer">
                                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/20 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <span className="group-hover:text-indigo-600 dark:group-hover:text-slate-900 dark:text-white transition-colors">digitalagency801@gmail.com</span>
                            </li>
                            <li className="flex items-center gap-3 group cursor-pointer">
                                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/20 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all">
                                    <Phone className="w-4 h-4" />
                                </div>
                                <span dir="ltr" className="group-hover:text-indigo-600 dark:group-hover:text-slate-900 dark:text-white transition-colors">+213778612190</span>
                            </li>
                            <li className="flex items-center gap-3 group">
                                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-500/20 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all">
                                    <MapPin className="w-4 h-4" />
                                </div>
                                <span className="group-hover:text-indigo-600 dark:group-hover:text-slate-900 dark:text-white transition-colors">{t.contact.algeria}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-200 dark:border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-slate-900 dark:text-slate-500">
                    <p>{t.footer.copyright}</p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="hover:text-indigo-400 transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-indigo-400 transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
