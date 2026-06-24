'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { motion } from 'framer-motion';
import { Globe, Smartphone, ArrowRight, ArrowLeft, Palette, Box, Brain, Cloud } from 'lucide-react';

export default function ServicesPage() {
    const { t, dir } = useLanguage();

    const serviceIcons = [
        <Globe key="web" className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />,
        <Smartphone key="mobile" className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />,
        <Palette key="design" className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />,
        <Box key="branding" className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />,
        <Brain key="ai" className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />,
        <Cloud key="saas" className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
    ];

    return (
        <div className="py-24 bg-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
                        {t.services.title}
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400">
                        {t.services.intro}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {t.services.items.map((service: any, index: number) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{ scale: 1.02 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{
                                delay: index * 0.1,
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                            className="p-8 rounded-[2.5rem] bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(99,102,241,0.1)] transition-all duration-500 group overflow-hidden hover:-translate-y-2 cursor-pointer flex flex-col"
                        >
                            <div className="w-16 h-16 bg-white/50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-all duration-500 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]">
                                {serviceIcons[index]}
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{service.title}</h3>
                            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-4">{service.tech}</p>
                            <p className="text-slate-600 dark:text-slate-400 mb-8 grow">{service.desc}</p>

                            <Link
                                href="/start-project"
                                className="mt-auto inline-flex items-center text-indigo-600 dark:text-indigo-400 font-bold hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                            >
                                {t.services.orderNow}
                                {dir === 'rtl' ? <ArrowLeft className="ml-2 w-5 h-5" /> : <ArrowRight className="ml-2 w-5 h-5" />}
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
