'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowLeft, Globe, Smartphone, Palette, Box, Brain, Cloud, Rocket, Star, Quote, Sparkles, Zap, Layers, TrendingUp, Headphones, Monitor, Laptop, Tablet, MessageSquare, Play, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ProcessCanvas from '../components/ProcessCanvas';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

export default function HomePage() {
    const { t, dir } = useLanguage();
    const [showLoader, setShowLoader] = useState(true);
    const [loaderText, setLoaderText] = useState('');
    const [activeDevice, setActiveDevice] = useState<'mac' | 'iphone' | 'tablet'>('mac');
    const [activeProjectIdx, setActiveProjectIdx] = useState(0);
    const [selectedPreview, setSelectedPreview] = useState<string | null>(null);

    // Refs for GSAP & Scroll Parallax
    const mainContainerRef = useRef<HTMLDivElement>(null);
    const processPinRef = useRef<HTMLDivElement>(null);
    const portfolioPinRef = useRef<HTMLDivElement>(null);
    const horizScrollRef = useRef<HTMLDivElement>(null);
    const techRef = useRef<HTMLDivElement>(null);

    // Canvas references
    const introCanvasRef = useRef<HTMLCanvasElement>(null);
    const spaceCanvasRef = useRef<HTMLCanvasElement>(null);

    // Scroll Storytelling state
    const [storyProgress, setStoryProgress] = useState(0);
    const [hoveredTech, setHoveredTech] = useState<string | null>(null);

    // Marquee scroll-linked parallax
    const { scrollYProgress: techScrollY } = useScroll({
        target: techRef,
        offset: ["start end", "end start"]
    });
    const marqueeParallaxX = useTransform(techScrollY, [0, 1], [200, -200]);

    const portfolioItems = [
        {
            id: 'startupdz',
            name: 'StartupDZ',
            type: 'SaaS Platform',
            desc: 'Connecting Algerian startups with local and global venture capitals.',
            tech: '',
            color: 'from-blue-600 to-indigo-600',
            bg: 'rgba(59, 130, 246, 0.1)',
            liveUrl: 'https://startupdz.example.com'
        },
        {
            id: 'eduligne',
            name: 'EduLigne',
            type: 'E-learning LMS',
            desc: 'Interactive online learning platform featuring video modules and live sessions.',
            tech: 'React • Supabase • Node.js',
            color: 'from-fuchsia-600 to-pink-600',
            bg: 'rgba(217, 70, 239, 0.1)',
            liveUrl: 'https://eduligne.example.com'
        },
        {
            id: 'oumouma',
            name: 'OUMOUMA',
            type: 'Healthcare App',
            desc: 'Specialized digital support app for pregnant mothers and newborns.',
            tech: 'Flutter • Firebase • Python AI',
            color: 'from-rose-500 to-orange-500',
            bg: 'rgba(244, 63, 94, 0.1)',
            liveUrl: 'https://oumouma.example.com'
        },
        {
            id: 'returny',
            name: 'Returny',
            type: 'Logistics SaaS',
            desc: 'Automating product return cycles and refund processing for top retail e-commerce.',
            tech: 'Next.js • TailwindCSS • Stripe',
            color: 'from-emerald-500 to-teal-500',
            bg: 'rgba(16, 185, 129, 0.1)',
            liveUrl: 'https://returny.example.com'
        }
    ];



    const techColors: Record<string, { gradient: string; glow: string; brandColor: string }> = {
        'Next.js': { gradient: 'from-slate-800 to-slate-500 dark:from-white dark:to-slate-400', glow: 'rgba(255,255,255,0.4)', brandColor: 'text-slate-950 dark:text-white' },
        'React': { gradient: 'from-cyan-400 to-blue-500', glow: 'rgba(34,211,238,0.5)', brandColor: 'text-cyan-400' },
        'TypeScript': { gradient: 'from-blue-500 to-indigo-600', glow: 'rgba(59,130,246,0.5)', brandColor: 'text-blue-500' },
        'Supabase': { gradient: 'from-emerald-400 to-teal-500', glow: 'rgba(52,211,153,0.5)', brandColor: 'text-emerald-400' },
        'PostgreSQL': { gradient: 'from-indigo-400 to-cyan-500', glow: 'rgba(99,102,241,0.5)', brandColor: 'text-indigo-400' },
        'Flutter': { gradient: 'from-sky-400 to-blue-600', glow: 'rgba(56,189,248,0.5)', brandColor: 'text-sky-400' },
        'Kotlin': { gradient: 'from-purple-500 to-pink-500', glow: 'rgba(168,85,247,0.5)', brandColor: 'text-purple-400' },
        'Tailwind CSS': { gradient: 'from-teal-400 to-cyan-400', glow: 'rgba(45,212,191,0.5)', brandColor: 'text-teal-400' },
        'Figma': { gradient: 'from-rose-500 to-orange-500', glow: 'rgba(244,63,94,0.5)', brandColor: 'text-rose-400' },
        'Vercel': { gradient: 'from-slate-900 to-slate-700 dark:from-white dark:to-slate-300', glow: 'rgba(255,255,255,0.3)', brandColor: 'text-slate-950 dark:text-white' }
    };

    const techIcons: Record<string, React.ReactNode> = {
        'Next.js': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M9 16.5V7.5L14.5 15.5V7.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        'React': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle animate-[spin_12s_linear_infinite] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(90 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(150 12 12)" />
                <circle cx="12" cy="12" r="1" fill="currentColor" />
            </svg>
        ),
        'TypeScript': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M7 8h4M9 8v8M14 11.5c.8-1 2.2-1 2.2.8s-1.2 1.5-2.2 1.5c-1 0-2.2-.5-2.2-1.5" />
            </svg>
        ),
        'Supabase': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        'PostgreSQL': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" />
            </svg>
        ),
        'Flutter': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.5 2L6.5 10l8 8M14.5 10l-4 4 4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        'Kotlin': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 21L21 3M3 12h9M12 12v9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        'Tailwind CSS': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3c-1.2 0-2.4.6-3.2 1.6C7.2 6.2 6 9 6 12s1.2 5.8 2.8 7.4c.8 1 2 1.6 3.2 1.6s2.4-.6 3.2-1.6c1.6-1.6 2.8-4.4 2.8-7.4s-1.2-5.8-2.8-7.4c-.8-1-2-1.6-3-1.6z" />
            </svg>
        ),
        'Figma': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 5a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0V5z" />
                <path d="M8 12a3 3 0 0 1 3-3h3v6h-3a3 3 0 0 1-3-3z" />
                <path d="M8 19a3 3 0 0 1 3-3h3v3a3 3 0 1 1-6 0z" />
            </svg>
        ),
        'Vercel': (
            <svg className="w-7 h-7 mr-3 inline-block align-middle shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 22h20L12 2z" />
            </svg>
        )
    };

    // 1. OPENING LOADER AND LOGO PARTICLES
    useEffect(() => {
        // Only run loader if not loaded in this session
        const hasLoaded = sessionStorage.getItem('hasLoadedIntro');
        if (hasLoaded === 'true') {
            setShowLoader(false);
            return;
        }

        const words = ['Build.', 'Scale.', 'Dominate.'];
        let wordIdx = 0;

        // Faster pacing: 400ms per word, 400ms exit delay => ~1.6s total
        const interval = setInterval(() => {
            if (wordIdx < words.length) {
                setLoaderText(words[wordIdx]);
                wordIdx++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    setShowLoader(false);
                    sessionStorage.setItem('hasLoadedIntro', 'true');
                }, 400);
            }
        }, 400);

        // Intro Particles Canvas — reduced count + batched draws
        const canvas = introCanvasRef.current;
        if (!canvas) {
            // ⚠️ interval already started — must clean it up before returning
            return () => clearInterval(interval);
        }
        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) {
            // ⚠️ same — interval must be cleared
            return () => clearInterval(interval);
        }

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        // 120 particles is visually indistinguishable from 200 at 60fps
        const particles: Array<{ x: number, y: number, tx: number, ty: number, alpha: number }> = [];
        for (let i = 0; i < 120; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                tx: width / 2 + (Math.random() - 0.5) * 300,
                ty: height / 2 + (Math.random() - 0.5) * 300,
                alpha: 0.4 + Math.random() * 0.6,
            });
        }

        let animId: number;
        let active = true;
        const render = () => {
            if (!active) return;
            ctx.fillStyle = 'rgba(3, 7, 18, 0.2)';
            ctx.fillRect(0, 0, width, height);

            // Batch all particles into a single path for fewer GPU state changes
            ctx.fillStyle = 'rgba(99, 102, 241, 0.75)';
            ctx.beginPath();
            particles.forEach((p) => {
                p.x += (p.tx - p.x) * 0.05;
                p.y += (p.ty - p.y) * 0.05;
                ctx.moveTo(p.x + 2, p.y);
                ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            });
            ctx.fill();

            animId = requestAnimationFrame(render);
        };
        render();

        return () => {
            active = false;
            clearInterval(interval);
            cancelAnimationFrame(animId);
        };
    }, []);

    // 2. SPACE DIGITAL CTA CANVAS BACKGROUND
    useEffect(() => {
        const canvas = spaceCanvasRef.current;
        if (!canvas) return;
        // alpha:false skips per-pixel compositing — significant speedup
        const ctx = canvas.getContext('2d', { alpha: false });
        if (!ctx) return;

        let width = (canvas.width = canvas.offsetWidth);
        let height = (canvas.height = canvas.offsetHeight);

        // 150 stars is plenty for a subtle warp effect
        const stars: Array<{ x: number, y: number, z: number }> = [];
        for (let i = 0; i < 150; i++) {
            stars.push({
                x: Math.random() * width - width / 2,
                y: Math.random() * height - height / 2,
                z: Math.random() * width,
            });
        }

        let animId: number;
        const renderSpace = () => {
            // Solid fill since alpha:false (no transparency compositing needed)
            ctx.fillStyle = '#030712';
            ctx.fillRect(0, 0, width, height);

            // Group stars into 3 brightness tiers to minimize fillStyle changes
            const nearStars: [number, number, number][] = [];
            const midStars: [number, number, number][] = [];
            const farStars: [number, number, number][] = [];

            stars.forEach((s) => {
                s.z -= 2;
                if (s.z <= 0) {
                    s.z = width;
                    s.x = Math.random() * width - width / 2;
                    s.y = Math.random() * height - height / 2;
                }
                const progress = 1 - s.z / width;
                const k = 128.0 / s.z;
                const px = s.x * k + width / 2;
                const py = s.y * k + height / 2;
                if (px >= 0 && px <= width && py >= 0 && py <= height) {
                    const size = progress * 2;
                    if (progress > 0.66) nearStars.push([px, py, size]);
                    else if (progress > 0.33) midStars.push([px, py, size]);
                    else farStars.push([px, py, size]);
                }
            });

            // Draw each tier with one beginPath/fill call
            const drawTier = (list: [number, number, number][], alpha: number) => {
                if (!list.length) return;
                ctx.fillStyle = `rgba(255,255,255,${alpha})`;
                ctx.beginPath();
                list.forEach(([px, py, r]) => {
                    ctx.moveTo(px + r, py);
                    ctx.arc(px, py, r, 0, Math.PI * 2);
                });
                ctx.fill();
            };
            drawTier(nearStars, 0.9);
            drawTier(midStars, 0.5);
            drawTier(farStars, 0.2);

            animId = requestAnimationFrame(renderSpace);
        };
        renderSpace();

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        };
        window.addEventListener('resize', handleResize);

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    // 3. GSAP SCROLL TRIGGER PINNING FOR PROCESS AND PORTFOLIO
    useGSAP(() => {
        if (showLoader) return;

        // Process Storytelling Pinned Section
        const processTrigger = ScrollTrigger.create({
            trigger: processPinRef.current,
            start: 'top top',
            end: '+=400%',
            pin: true,
            scrub: 1,
            onUpdate: (self) => {
                setStoryProgress(self.progress);
            }
        });

        // Portfolio Horizontal scroll pinning
        const totalSlides = portfolioItems.length;
        const horizAnim = gsap.to(horizScrollRef.current, {
            x: () => -(horizScrollRef.current?.scrollWidth || 0) + window.innerWidth * 0.8,
            ease: 'none',
            scrollTrigger: {
                trigger: portfolioPinRef.current,
                pin: true,
                start: 'top top',
                end: () => `+=${horizScrollRef.current?.scrollWidth || 1000}`,
                scrub: 1,
                invalidateOnRefresh: true,
            }
        });

        // Cycle active project preview inside devices based on scroll percentage in horizontal portfolio
        ScrollTrigger.create({
            trigger: portfolioPinRef.current,
            start: 'top top',
            end: () => `+=${horizScrollRef.current?.scrollWidth || 1000}`,
            scrub: 0.5,
            onUpdate: (self) => {
                const currentIdx = Math.min(
                    totalSlides - 1,
                    Math.floor(self.progress * totalSlides)
                );
                setActiveProjectIdx(currentIdx);
            }
        });

        return () => {
            processTrigger.kill();
            horizAnim.scrollTrigger?.kill();
            horizAnim.kill();
        };
    }, [showLoader]);

    // Active project layout screens to display inside CSS 3D devices
    const currentProject = portfolioItems[activeProjectIdx];

    const services = [
        { id: 'web', icon: <Globe className="w-8 h-8 text-cyan-400" />, tech: ['Next.js', 'React', 'Supabase'] },
        { id: 'mobile', icon: <Smartphone className="w-8 h-8 text-fuchsia-400" />, tech: ['Flutter', 'Kotlin', 'Firebase'] },
        { id: 'design', icon: <Palette className="w-8 h-8 text-pink-400" />, tech: ['Figma', 'UI/UX Design', 'Systems'] },
        { id: 'branding', icon: <Box className="w-8 h-8 text-orange-400" />, tech: ['Brand Book', 'Packaging', 'Logo'] },
        { id: 'ai', icon: <Brain className="w-8 h-8 text-emerald-400" />, tech: ['OpenAI', 'Agents', 'Python'] },
        { id: 'saas', icon: <Cloud className="w-8 h-8 text-blue-400" />, tech: ['SaaS Build', 'Stripe', 'Node.js'] },
    ];

    const whyUsIcons = [
        <Zap key="1" className="w-6 h-6 text-yellow-400" />,
        <Sparkles key="2" className="w-6 h-6 text-fuchsia-400" />,
        <Layers key="3" className="w-6 h-6 text-blue-400" />,
        <TrendingUp key="4" className="w-6 h-6 text-emerald-400" />,
        <Brain key="5" className="w-6 h-6 text-cyan-400" />,
        <Headphones key="6" className="w-6 h-6 text-rose-400" />
    ];

    return (
        <div ref={mainContainerRef} className="overflow-hidden bg-transparent text-slate-900 dark:text-slate-50 relative selection:bg-indigo-500/40">

            {/* INTRO ANIMATION LOADER */}
            <AnimatePresence>
                {showLoader && (
                    <motion.div
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.8, ease: 'easeInOut' }}
                        className="fixed inset-0 z-[100] bg-[#030712] flex flex-col items-center justify-center pointer-events-auto"
                    >
                        <canvas ref={introCanvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
                        <div className="relative z-10 text-center">
                            <motion.h2
                                key={loaderText}
                                initial={{ opacity: 0, y: 30, letterSpacing: '4px' }}
                                animate={{ opacity: 1, y: 0, letterSpacing: '0px' }}
                                transition={{ duration: 0.5, type: 'spring' }}
                                className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase select-none drop-shadow-[0_0_30px_rgba(99,102,241,0.5)]"
                            >
                                {loaderText || 'Digital Agency'}
                            </motion.h2>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* HERO SECTION */}
            <section className="relative min-h-screen flex flex-col justify-center pt-32 pb-16 overflow-hidden">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">

                    {/* Centered Hero Headline */}
                    <div className="flex flex-col items-center justify-center h-full">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-indigo-600 dark:text-indigo-300 rounded-full font-bold text-xs tracking-wider uppercase mb-8 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
                        >
                            <Sparkles className="w-4 h-4 text-indigo-500 animate-spin" />
                            <span>Digital Agency</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] text-slate-900 dark:text-white mb-6"
                        >
                            Build. Scale. <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400">Dominate.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
                        >
                            {t.home.heroDesc}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="flex flex-col sm:flex-row gap-5 justify-center"
                        >
                            <Link href="/start-project" data-cursor="start" data-cursor-text="GO!" className="group relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 shadow-[0_0_25px_rgba(99,102,241,0.4)] w-full sm:w-auto">
                                <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#6366f1_0%,#d946ef_50%,#6366f1_100%)]"></span>
                                <span className="relative flex items-center justify-center w-full px-10 py-4 rounded-full bg-white dark:bg-slate-950 text-slate-900 dark:text-white backdrop-blur-3xl transition-colors duration-300 font-black tracking-wide text-lg">
                                    {t.home.primaryCta}
                                    {dir === 'rtl' ? <ArrowLeft className="mr-3 w-6 h-6 group-hover:-translate-x-1 transition-transform" /> : <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />}
                                </span>
                            </Link>
                            <Link href="/portfolio" className="group inline-flex items-center justify-center px-10 py-4 text-lg font-bold rounded-full text-slate-800 dark:text-white bg-white/75 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 backdrop-blur-xl transition-all duration-300 hover:scale-105 w-full sm:w-auto">
                                {t.home.secondaryCta}
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* SERVICES SECTION: 3D FLIP ON HOVER */}
            <section className="py-32 relative z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">{t.home.servicesTitle}</motion.h2>
                        <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6, delay: 0.1 }} className="text-xl text-slate-600 dark:text-slate-400">{t.home.servicesDesc}</motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[1500px]">
                        {t.services.items.map((service: any, idx: number) => (
                            <div key={idx} className="w-full h-[320px] relative group cursor-pointer" style={{ transformStyle: 'preserve-3d' }}>
                                <motion.div
                                    className="absolute inset-0 w-full h-full rounded-[2.5rem] bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 p-8 flex flex-col justify-between transition-all duration-700 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.05)] group-hover:[transform:rotateY(180deg)]"
                                    style={{ backfaceVisibility: 'hidden', transformStyle: 'preserve-3d' }}
                                >
                                    <div className="w-16 h-16 bg-indigo-500/10 dark:bg-white/5 rounded-2xl flex items-center justify-center shadow-inner">
                                        {services[idx]?.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-2">{service.title}</h3>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{service.desc}</p>
                                    </div>
                                </motion.div>

                                {/* Back of card - Shows tech details with heavy neon glowing glow */}
                                <div
                                    className="absolute inset-0 w-full h-full rounded-[2.5rem] bg-[#0c1222] border-2 border-indigo-500/50 p-8 flex flex-col justify-between [transform:rotateY(180deg)] transition-all duration-700 shadow-[0_0_40px_rgba(99,102,241,0.3)]"
                                    style={{ backfaceVisibility: 'hidden' }}
                                >
                                    <div>
                                        <span className="text-[10px] uppercase tracking-wider font-bold text-fuchsia-400">{service.tech}</span>
                                        <h4 className="text-xl font-black text-white mt-2 mb-4">{service.title}</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {services[idx]?.tech.map((t: string) => (
                                                <span key={t} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-slate-300 font-semibold">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <Link href="/start-project" className="flex items-center gap-2 text-indigo-400 font-bold hover:text-indigo-300 text-sm">
                                        <span>{t.services.orderNow}</span>
                                        {dir === 'rtl' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROCESS SECTION: SCROLL STORYTELLING PINNED WITH CANVA */}
            <div ref={processPinRef} className="h-screen w-full relative overflow-hidden bg-slate-900 flex items-center justify-center z-20">
                <div className="absolute inset-0 bg-[#030712] opacity-80" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">

                    {/* Left Sticky Panel: Active phase contents */}
                    <div className="flex flex-col justify-center h-full relative">
                        <div className="relative h-[250px] overflow-hidden flex flex-col justify-center">
                            {t.home.processSteps.map((step: any, idx: number) => {
                                const stepProgressStart = idx * 0.16;
                                const stepProgressEnd = (idx + 1) * 0.16;
                                const isVisible = storyProgress >= stepProgressStart && storyProgress < stepProgressEnd;

                                return (
                                    <AnimatePresence key={idx}>
                                        {isVisible && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                                exit={{ opacity: 0, y: -50, filter: 'blur(10px)' }}
                                                transition={{ duration: 0.6 }}
                                                className="absolute inset-0 flex flex-col justify-center text-left rtl:text-right"
                                            >
                                                <div className="text-fuchsia-500 font-black text-6xl tracking-widest mb-2">{step.id}</div>
                                                <h3 className="text-white text-4xl md:text-5xl font-black mb-4">{step.title}</h3>
                                                <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed max-w-md">{step.desc}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Sticky Panel: Morphing WebGL/Canvas Globe */}
                    <div className="w-full aspect-square max-w-[500px] mx-auto relative flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500/10 to-fuchsia-500/10 blur-xl pointer-events-none" />
                        <ProcessCanvas progress={storyProgress} />
                    </div>

                </div>
            </div>

            {/* PORTFOLIO SECTION: HORIZONTAL SCROLL GALLERY PINNED BY GSAP */}
            <div ref={portfolioPinRef} className="h-screen w-full relative z-20 overflow-hidden bg-slate-50 dark:bg-[#030712] flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center">

                    <div className="mb-12 flex justify-between items-end relative z-10">
                        <div>
                            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{t.home.portfolioTitle}</span>
                            <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mt-2 tracking-tight">Horizontal Works</h2>
                        </div>
                        <span className="text-slate-400 text-sm hidden md:block select-none font-medium">Scroll Down to Move Gallery →</span>
                    </div>

                    <div className="relative overflow-visible w-full">
                        <div
                            ref={horizScrollRef}
                            className="flex gap-8 whitespace-nowrap overflow-visible py-4 pl-4"
                            style={{ width: 'max-content' }}
                        >
                            {portfolioItems.map((project, idx) => (
                                <motion.div
                                    key={project.id}
                                    whileHover={{ y: -10 }}
                                    onClick={() => setSelectedPreview(project.liveUrl)}
                                    data-cursor="view"
                                    data-cursor-text="PREVIEW"
                                    className="w-[380px] md:w-[480px] rounded-[2.5rem] bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 p-8 flex flex-col justify-between inline-block cursor-pointer group shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.08)] transition-all duration-300"
                                >
                                    <div>
                                        <div className="w-full aspect-[1.6] rounded-3xl bg-slate-950 overflow-hidden mb-6 relative">
                                            <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} opacity-40 group-hover:scale-105 transition-transform duration-700`} />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <Play className="w-12 h-12 text-white/80 group-hover:scale-110 transition-transform duration-300 drop-shadow-lg" />
                                            </div>
                                        </div>
                                        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{project.type}</span>
                                        <h3 className="text-3xl font-black text-slate-900 dark:text-white mt-1 mb-3">{project.name}</h3>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm whitespace-normal leading-relaxed">{project.desc}</p>
                                    </div>
                                    <div className="mt-8 flex justify-between items-center border-t border-slate-200 dark:border-white/10 pt-4">
                                        <span className="text-[11px] font-bold text-indigo-500 uppercase tracking-wider">{project.tech}</span>
                                        <span className="text-slate-400 group-hover:text-indigo-500 transition-colors">→</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* LIVE PORTFOLIO PREVIEW OVERLAY */}
            <AnimatePresence>
                {selectedPreview && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 30 }}
                            className="bg-slate-900 border border-white/10 rounded-[2.5rem] w-full max-w-5xl h-[80vh] overflow-hidden flex flex-col relative"
                        >
                            <button
                                onClick={() => setSelectedPreview(null)}
                                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors z-10"
                            >
                                <X className="w-5 h-5" />
                            </button>
                            <div className="flex-1 bg-slate-950 p-2 pt-16 relative flex items-center justify-center">
                                <iframe src={selectedPreview} className="w-full h-full rounded-2xl border-none bg-slate-900" title="Live Preview" />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* WHY CHOOSE US */}
            <section className="py-32 relative z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">{t.home.whyUsTitle}</motion.h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {t.home.whyUs.map((item: any, idx: number) => (
                            <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.5, delay: idx * 0.08 }} className="flex items-start gap-4 p-8 rounded-3xl bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.05)] transition-all duration-300 group">
                                <div className="w-12 h-12 rounded-xl bg-white dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                                    {whyUsIcons[idx]}
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h4>
                                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TECHNOLOGIES SECTION: INTERACTIVE HOVER DESCRIPTION */}
            <section ref={techRef} className="py-24 relative z-20 border-y border-slate-200 dark:border-white/10 bg-white/30 dark:bg-[#030712]/30 backdrop-blur-md overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 text-center mb-12">
                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">{t.home.techTitle}</p>
                </div>
                <div className="relative flex overflow-x-hidden group">
                    <motion.div
                        style={{ x: marqueeParallaxX }}
                        className="py-4 animate-[marquee_30s_linear_infinite] group-hover:[animation-play-state:paused] flex whitespace-nowrap"
                    >
                        {[...t.home.techTags, ...t.home.techTags, ...t.home.techTags].map((tech: string, i: number) => (
                            <span
                                key={i}
                                onMouseEnter={() => setHoveredTech(tech)}
                                onMouseLeave={() => setHoveredTech(null)}
                                className="mx-8 text-3xl md:text-5xl font-black inline-flex items-center gap-3 transition-all cursor-pointer"
                                style={{
                                    filter: hoveredTech === tech
                                        ? `drop-shadow(0 0 15px ${techColors[tech]?.glow || 'rgba(99,102,241,0.5)'})`
                                        : hoveredTech !== null
                                            ? 'opacity(0.15) blur(2px)'
                                            : 'opacity(0.4) saturate(0.6)',
                                    transform: hoveredTech === tech ? 'scale(1.1)' : 'scale(0.95)',
                                    transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)'
                                }}
                            >
                                <span className={`shrink-0 transition-colors duration-300 ${hoveredTech === tech
                                    ? techColors[tech]?.brandColor
                                    : 'text-slate-400 dark:text-white/20'
                                    }`}>
                                    {techIcons[tech]}
                                </span>
                                <span className={`bg-clip-text text-transparent bg-gradient-to-r ${techColors[tech]?.gradient || 'from-slate-400 to-slate-500'
                                    }`}>
                                    {tech}
                                </span>
                            </span>
                        ))}
                    </motion.div>
                </div>

                {/* Tech tooltip info details */}

            </section>

            {/* TESTIMONIALS: FLOATING ELEMENTS */}
            <section className="py-32 relative z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.6 }} className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">{t.home.testimonialsTitle}</motion.h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {t.home.testimonials.map((test: any, idx: number) => {
                            // Define custom slow floating variations
                            const yFloatRange = idx === 0 ? [-8, 8, -8] : idx === 1 ? [8, -8, 8] : [-12, 12, -12];

                            return (
                                <motion.div
                                    key={idx}
                                    animate={{ y: yFloatRange }}
                                    transition={{ duration: 6 + idx * 2, repeat: Infinity, ease: 'easeInOut' }}
                                    whileHover={{ scale: 1.03, y: 0 }}
                                    className="p-8 rounded-[2.5rem] bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 relative group shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.05)] transition-all duration-300"
                                >
                                    <Quote className="absolute top-8 right-8 w-12 h-12 text-indigo-500/10 group-hover:text-indigo-500/20 transition-colors" />
                                    <div className="flex items-center gap-1 mb-6">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                        ))}
                                    </div>
                                    <p className="text-lg text-slate-700 dark:text-slate-300 font-medium mb-8 italic">"{test.text}"</p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-white font-bold text-xl">
                                            {test.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-slate-900 dark:text-white">{test.name}</h5>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{test.role}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* SPACE DIGITAL UNIVERS CTA SECTION */}
            <section className="py-32 px-4 sm:px-6 lg:px-8 relative z-20 min-h-[50vh] flex items-center justify-center">
                <div className="absolute inset-0 rounded-[3rem] overflow-hidden m-4 md:m-8">
                    <canvas ref={spaceCanvasRef} className="absolute inset-0 w-full h-full block" />
                    <div className="absolute inset-0 bg-[#030712]/70 mix-blend-multiply" />
                </div>

                <div className="relative z-10 text-center max-w-4xl mx-auto py-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tight drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    >
                        Ready To Build<br />The Future?
                    </motion.h2>
                    <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-xl mx-auto font-light leading-relaxed">{t.home.ctaDesc}</p>

                    <Link
                        href="/start-project"
                        className="group relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_50px_rgba(217,70,239,0.5)]"
                    >
                        <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#ffffff_0%,#d946ef_50%,#ffffff_100%)]"></span>
                        <span className="relative flex items-center justify-center px-12 py-5 rounded-full bg-slate-950 text-white backdrop-blur-3xl transition-colors duration-300 font-black tracking-wide text-xl animate-pulse">
                            {t.home.primaryCta}
                            <Sparkles className="ml-3 w-6 h-6 text-indigo-400" />
                        </span>
                    </Link>
                </div>
            </section>

        </div>
    );
}
