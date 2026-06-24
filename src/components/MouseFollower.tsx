'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MouseFollower() {
    const [hoveredType, setHoveredType] = useState<string | null>(null);
    const [hoveredText, setHoveredText] = useState<string>('');
    const [mounted, setMounted] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        setMounted(true);
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        window.addEventListener('mousemove', moveCursor);

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const interactive = target.closest('[data-cursor]');
            if (interactive) {
                const type = interactive.getAttribute('data-cursor') || 'hover';
                const text = interactive.getAttribute('data-cursor-text') || '';
                setHoveredType(type);
                setHoveredText(text);
            } else {
                setHoveredType(null);
                setHoveredText('');
            }
        };

        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, [cursorX, cursorY]);

    if (!mounted) return null;

    // Different size/styles based on hover state
    const size = hoveredType === 'view' ? 90 : hoveredType === 'start' ? 100 : hoveredType === 'pointer' ? 40 : 16;
    const isBig = hoveredType !== null;

    return (
        <motion.div
            style={{
                left: cursorXSpring,
                top: cursorYSpring,
                translateX: '-50%',
                translateY: '-50%',
            }}
            animate={{
                width: size,
                height: size,
                backgroundColor: isBig 
                    ? 'rgba(99, 102, 241, 0.15)' 
                    : 'rgba(99, 102, 241, 0.8)',
                border: isBig 
                    ? '2px solid rgba(217, 70, 239, 0.6)' 
                    : '1px solid rgba(99, 102, 241, 0)',
                backdropFilter: isBig ? 'blur(4px)' : 'blur(0px)',
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed pointer-events-none z-50 rounded-full flex items-center justify-center text-center overflow-hidden hidden md:flex"
        >
            {hoveredText && (
                <motion.span 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-[10px] uppercase tracking-widest font-black text-indigo-600 dark:text-fuchsia-300"
                >
                    {hoveredText}
                </motion.span>
            )}
        </motion.div>
    );
}
