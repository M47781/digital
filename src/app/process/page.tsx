'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { motion } from 'framer-motion';
import { Search, Compass, Palette, Code2, Rocket, Headphones, ArrowRight, ArrowLeft } from 'lucide-react';

export default function ProcessPage() {
    const { t, dir } = useLanguage();

    const processIcons = [
        <Search key="1" className="w-8 h-8 text-white" />,
        <Compass key="2" className="w-8 h-8 text-white" />,
        <Palette key="3" className="w-8 h-8 text-white" />,
        <Code2 key="4" className="w-8 h-8 text-white" />,
        <Rocket key="5" className="w-8 h-8 text-white" />,
        <Headphones key="6" className="w-8 h-8 text-white" />
    ];

    return (
        <div className="py-24 bg-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
                        {t.process.title}
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400">
                        {t.process.outro}
                    </p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-indigo-100 dark:bg-white/5 hidden md:block"></div>

                    <div className="space-y-24">
                        {t.home.processSteps.map((step: any, index: number) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ delay: index * 0.1, duration: 0.6 }}
                                className={`flex flex-col md:flex-row items-center justify-between w-full relative z-10 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className="w-full md:w-5/12 mb-8 md:mb-0">
                                    <div className={`p-8 rounded-[2.5rem] bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(99,102,241,0.1)] transition-all duration-500 group overflow-hidden hover:-translate-y-2 ${index % 2 === 0 ? 'md:text-left rtl:md:text-right' : 'md:text-right rtl:md:text-left'}`}>
                                        <div className="text-5xl font-black text-slate-200 dark:text-white/5 mb-4 group-hover:text-indigo-500/10 transition-colors">
                                            {step.id}
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{step.title}</h3>
                                        <p className="text-slate-600 dark:text-slate-400 text-lg">{step.desc}</p>
                                    </div>
                                </div>

                                <div className="z-10 flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-fuchsia-500 rounded-full shadow-[0_0_20px_rgba(217,70,239,0.4)] mb-8 md:mb-0 transform hover:scale-110 transition-transform duration-300">
                                    {processIcons[index]}
                                </div>

                                <div className="w-full md:w-5/12"></div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="mt-32 text-center">
                    <Link
                        href="/start-project"
                        className="group relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(99,102,241,0.15)] hover:shadow-[0_0_40px_rgba(217,70,239,0.35)]"
                    >
                        <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#6366f1_0%,#d946ef_50%,#6366f1_100%)] opacity-80 group-hover:opacity-100 transition-opacity duration-300"></span>
                        <span className="relative flex items-center justify-center w-full px-10 py-4 rounded-full bg-white dark:bg-slate-950 text-slate-900 dark:text-white backdrop-blur-3xl transition-colors duration-300 font-bold text-lg">
                            {t.process.startNow}
                            {dir === 'rtl' ? <ArrowLeft className="mr-3 w-5 h-5 transition-transform group-hover:-translate-x-2" /> : <ArrowRight className="ml-3 w-5 h-5 transition-transform group-hover:translate-x-2" />}
                        </span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
