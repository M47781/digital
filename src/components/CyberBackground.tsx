'use client';

import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState, useMemo } from 'react';

export default function CyberBackground() {
    const [mounted, setMounted] = useState(false);
    
    // Mouse tracking for background parallax glow
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    
    const springX = useSpring(mouseX, { damping: 50, stiffness: 200 });
    const springY = useSpring(mouseY, { damping: 50, stiffness: 200 });

    // Memoize random values so they don't regenerate on every render
    const pixels = useMemo(() => Array.from({ length: 20 }, (_, i) => {
        const isLeft = i % 2 === 0;
        const color = isLeft
            ? (i % 4 === 0 ? '#00ffff' : '#ff00ff')
            : (i % 4 === 0 ? '#ffffff' : '#94a3b8');
        return {
            left: isLeft ? `${(i * 7.3) % 40}%` : `${60 + (i * 5.1) % 40}%`,
            top: `${(i * 13.7) % 100}%`,
            size: i % 3 === 0 ? '14px' : '8px',
            color,
            duration: 3 + (i % 5),
            delay: (i * 0.4) % 5,
        };
    }), []);

    useEffect(() => {
        setMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            // Normalize coordinates between -0.5 and 0.5
            const x = (e.clientX / window.innerWidth) - 0.5;
            const y = (e.clientY / window.innerHeight) - 0.5;
            mouseX.set(x * 100); // 100px max movement
            mouseY.set(y * 100);
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [mouseX, mouseY]);

    if (!mounted) return null;

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
            {/* Animated Grid System */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] dark:bg-[linear-gradient(to_right,rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.05)_1px,transparent_1px)]" />
            <motion.div 
                animate={{ y: [0, 64, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(217,70,239,0.02)_1px,transparent_1px)] bg-[size:100%_4rem] pointer-events-none"
            />

            {/* Mouse Follow Glow Orb */}
            <motion.div
                style={{
                    x: springX,
                    y: springY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
                className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-300/10 to-fuchsia-300/10 dark:from-indigo-500/5 dark:to-fuchsia-500/5 blur-[120px] rounded-full"
            />

            {/* Ambient Background Glows */}
            <motion.div 
                animate={{ 
                    opacity: [0.1, 0.25, 0.1], 
                    scale: [1, 1.15, 1],
                    x: [0, 30, 0],
                    y: [0, -30, 0]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-[10%] left-[20%] w-[350px] h-[350px] md:w-[650px] md:h-[650px] bg-cyan-200/20 dark:bg-cyan-500/15 blur-[100px] md:blur-[160px] rounded-full"
            />
            <motion.div 
                animate={{ 
                    opacity: [0.1, 0.25, 0.1], 
                    scale: [1, 1.2, 1],
                    x: [0, -40, 0],
                    y: [0, 40, 0]
                }}
                transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute bottom-[5%] left-[40%] w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-fuchsia-200/20 dark:bg-fuchsia-600/15 blur-[100px] md:blur-[160px] rounded-full"
            />
            <motion.div 
                animate={{ 
                    opacity: [0.05, 0.15, 0.05], 
                    scale: [1, 1.1, 1] 
                }}
                transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-[40%] right-[15%] w-[400px] h-[400px] md:w-[800px] md:h-[800px] bg-indigo-100/15 dark:bg-indigo-500/10 blur-[100px] md:blur-[180px] rounded-full"
            />

            {/* Giant Logo-Inspired Split Hexagon & Circuits */}
            <div className="absolute inset-0 flex items-center justify-center opacity-15 dark:opacity-[0.85] mix-blend-multiply dark:mix-blend-screen mt-10 md:mt-20">
                <svg viewBox="-250 -250 500 500" className="w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] lg:w-[1400px] lg:h-[1400px] max-w-none">
                    <defs>
                        <linearGradient id="cyanMagenta" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#00ffff" />
                            <stop offset="100%" stopColor="#ff00ff" />
                        </linearGradient>
                        <linearGradient id="silverGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#ffffff" />
                            <stop offset="100%" stopColor="#64748b" />
                        </linearGradient>
                        <filter id="glowCyanMagenta" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="4" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                        <filter id="glowSilver" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                    </defs>

                    {/* Left Half Hexagon - Cyan/Magenta */}
                    <g filter="url(#glowCyanMagenta)">
                        <motion.path 
                            d="M 0,-150 L -129.9,-75 L -129.9,75 L 0,150" 
                            fill="none" stroke="url(#cyanMagenta)" strokeWidth="8" 
                            strokeLinecap="round" strokeLinejoin="round"
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                        />
                        <motion.path 
                            d="M -129.9,-75 L -170,-95 L -170,-140 L -200,-140" 
                            fill="none" stroke="#00ffff" strokeWidth="3" 
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse' }}
                        />
                        <rect x="-204" y="-144" width="10" height="10" fill="#00ffff" className="animate-pulse" />

                        <motion.path 
                            d="M -129.9,0 L -180,0 L -210,-30 L -210,-60" 
                            fill="none" stroke="url(#cyanMagenta)" strokeWidth="3" 
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 4.5, repeat: Infinity, repeatType: 'reverse' }}
                        />
                        <rect x="-215" y="-65" width="10" height="10" fill="#00ffff" className="animate-pulse" />

                        <motion.path 
                            d="M -129.9,75 L -160,95 L -160,150 L -190,180" 
                            fill="none" stroke="#ff00ff" strokeWidth="3" 
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }}
                        />
                        <rect x="-195" y="175" width="10" height="10" fill="#ff00ff" className="animate-pulse" />
                        
                        <motion.path 
                            d="M -65,112.5 L -100,150 L -100,200" 
                            fill="none" stroke="#ff00ff" strokeWidth="2.5" 
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 5.5, repeat: Infinity, repeatType: 'reverse' }}
                        />
                        <rect x="-104" y="200" width="8" height="8" fill="#ff00ff" className="animate-pulse" />
                    </g>

                    {/* Right Half Hexagon - Silver */}
                    <g filter="url(#glowSilver)">
                        <motion.path 
                            d="M 0,-150 L 129.9,-75 L 129.9,75 L 0,150" 
                            fill="none" stroke="url(#silverGradient)" strokeWidth="8" 
                            strokeLinecap="round" strokeLinejoin="round"
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                        />
                        <motion.path 
                            d="M 129.9,-75 L 170,-95 L 200,-95 L 200,-130" 
                            fill="none" stroke="#ffffff" strokeWidth="3" 
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 4.5, repeat: Infinity, repeatType: 'reverse' }}
                        />
                        <rect x="195" y="-135" width="10" height="10" fill="#ffffff" className="animate-pulse" />

                        <motion.path 
                            d="M 129.9,0 L 180,0 L 200,20 L 200,60" 
                            fill="none" stroke="#cbd5e1" strokeWidth="3" 
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 5.5, repeat: Infinity, repeatType: 'reverse' }}
                        />
                        <rect x="195" y="60" width="10" height="10" fill="#cbd5e1" className="animate-pulse" />

                        <motion.path 
                            d="M 129.9,75 L 160,95 L 160,140 L 130,170" 
                            fill="none" stroke="#94a3b8" strokeWidth="2.5" 
                            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }}
                        />
                        <rect x="126" y="170" width="8" height="8" fill="#94a3b8" className="animate-pulse" />
                    </g>

                    {/* Central Animated Logo Initials (D) */}
                    <motion.text 
                        x="0" y="35" 
                        fontSize="120" 
                        fontWeight="900" 
                        fontFamily="sans-serif"
                        fill="currentColor" 
                        textAnchor="middle" 
                        className="text-slate-900 dark:text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] dark:drop-shadow-[0_0_20px_rgba(255,255,255,0.5)] opacity-10 dark:opacity-10"
                        animate={{ opacity: [0.05, 0.15, 0.05] }}
                        transition={{ duration: 6, repeat: Infinity }}
                    >
                        D
                    </motion.text>
                </svg>
            </div>
            
            {/* Floating Pixel Squares — 20 memoized instances (was 40 with Math.random() on each render) */}
            <div className="absolute inset-0">
                {pixels.map((p, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-sm"
                        initial={{ opacity: 0, y: 0 }}
                        animate={{ opacity: [0, 0.8, 0], y: [0, -60, 0] }}
                        transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
                        style={{ 
                            left: p.left, 
                            top: p.top,
                            width: p.size,
                            height: p.size,
                            backgroundColor: p.color,
                            boxShadow: `0 0 10px ${p.color}`
                        }}
                    />
                ))}
            </div>

            {/* Dark/Light overlays to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/80 to-slate-50 dark:via-[#030712]/80 dark:to-[#030712] transition-colors duration-300" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#f8fafc_80%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_0%,#030712_80%)] transition-colors duration-300" />
        </div>
    );
}
