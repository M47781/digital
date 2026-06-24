'use client';

import React from 'react';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { motion } from 'motion/react';
import { Users, Target, Eye, Briefcase } from 'lucide-react';

export default function AboutPage() {
    const { t } = useLanguage();

    const sections = [
        { icon: <Users className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />, title: t.about.whoWeAre, desc: t.about.whoWeAreDesc },
        { icon: <Briefcase className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />, title: t.about.whatWeDo, desc: t.about.whatWeDoDesc },
        { icon: <Target className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />, title: t.about.whoWeServe, desc: t.about.whoWeServeDesc },
        { icon: <Eye className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />, title: t.about.vision, desc: t.about.visionDesc },
    ];

    return (
        <div className="py-24 bg-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
                        {t.about.title}
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400">
                        {t.about.whoWeAreDesc}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
                    {sections.map((section, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            className="p-8 rounded-[2.5rem] bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(99,102,241,0.1)] transition-all duration-500 group overflow-hidden hover:-translate-y-2"
                        >
                            <div className="w-16 h-16 bg-white/50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-all duration-500 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]">
                                {section.icon}
                            </div>
                            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">{section.title}</h3>
                            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{section.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="bg-gradient-to-br from-indigo-600 via-fuchsia-600 to-indigo-800 rounded-[2.5rem] p-12 text-center text-white shadow-[0_0_40px_rgba(217,70,239,0.3)] relative overflow-hidden group">
                    <h2 className="text-3xl font-bold mb-6">{t.about.mission}</h2>
                    <p className="text-xl text-indigo-100 max-w-2xl mx-auto">{t.about.missionDesc}</p>
                </div>
            </div>
        </div>
    );
}
