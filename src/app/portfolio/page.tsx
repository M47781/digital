'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink } from 'lucide-react';

export default function PortfolioPage() {
    const { t } = useLanguage();
    const [filter, setFilter] = useState('All');
    const [isOpen, setIsOpen] = useState(false); // état pour le lightbox

    const projects = [
        { id: 1, title: 'Safari', category: 'UI UX', img: 'https://res.cloudinary.com/dv664dogt/image/upload/v1772375574/__scene_tourism_website_showcase__subject_modern_l_2a657e67d1_hwyv06.jpg', url: 'https://www.figma.com/design/WhsR7PImlRxADuuT19bLHF/Untitled?node-id=0-1&t=JbwyKP7EKQyX2mGI-1' },
        { id: 2, title: 'Techinnov', category: 'Web', img: 'https://res.cloudinary.com/dv664dogt/image/upload/v1772375579/Laptop_displaying_startup_platform_8c13e6c604_yixwcf.jpg', url: 'https://techinnov.vercel.app' },
        { id: 3, title: 'Embroidery dz', category: 'UI UX', img: 'https://res.cloudinary.com/dv664dogt/image/upload/v1772375575/__scene_custom_embroidery_website_showcase__subjec_462b4ed2da_dnukyc.jpg', url: 'https://www.figma.com/design/mK5ZE4MVClTGaS8QzIF11f/Untitled?node-id=0-1&t=6WgExmLzAX4wIUVL-1' },
        { id: 4, title: 'Tab Star', category: 'UI UX', img: 'https://res.cloudinary.com/dv664dogt/image/upload/v1772375576/Smartphone_displaying_tab_star_app_8ba4009048_los6sc.jpg', url: 'https://www.figma.com/design/j2xDfPAw2d3Q6Y5CusVJ6W/TabStar?node-id=0-1&t=NyrjgdNAkLulVyHv-1' },
        { id: 5, title: 'Boutique Rital', category: 'Web', img: 'https://res.cloudinary.com/dv664dogt/image/upload/v1772375576/__scene_luxury_fashion_ecommerce_website_showcase__9f63d78c86_ebi4kf.jpg', url: 'https://boutiquerital25.com' },
        { id: 6, title: 'luxury location', category: 'Web', img: 'https://res.cloudinary.com/dv664dogt/image/upload/v1772375577/__scene_luxury_car_rental_website_showcase__subjec_00dcbefc57_uxareq.jpg', url: 'https://www.luxurylocationdz.com/' },
    ];

    const categories = ['All', 'Web', 'UI UX'];
    const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

    return (
        <div className="py-24 bg-transparent min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Section texte avec titre et intro */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-bold text-slate-900 dark:text-white mb-6"
                    >
                        {t.portfolio.title}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-600 dark:text-slate-400"
                    >
                        {t.portfolio.intro}
                    </motion.p>
                </div>

                {/* Grande image cliquable */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                    <img
                        src="https://res.cloudinary.com/dszv7mttx/image/upload/q_auto/f_auto/v1775059131/Frame_1_zt38xy.png"
                        alt="Grande illustration"
                        className="w-full h-auto rounded-2xl shadow-lg object-cover cursor-pointer"
                        referrerPolicy="no-referrer"
                        onClick={() => setIsOpen(true)}
                    />
                </div>

                {/* Lightbox */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)} // clic sur le fond ferme
                        >
                            <motion.img
                                src="https://res.cloudinary.com/dszv7mttx/image/upload/q_auto/f_auto/v1775059131/Frame_1_zt38xy.png"
                                alt="Grande illustration"
                                className="max-w-full max-h-full rounded-2xl shadow-2xl"
                                initial={{ scale: 0.8 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0.8 }}
                                onClick={(e) => e.stopPropagation()} // clic sur image ne ferme pas
                            />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Boutons de filtre */}
                <div className="flex justify-center gap-4 mb-12 flex-wrap">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                                filter === cat
                                    ? 'bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white shadow-lg shadow-indigo-500/30'
                                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-200/80 dark:border-slate-800'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grille des projets */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
                            >
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block group"
                                >
                                    <div className="relative overflow-hidden rounded-2xl bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(99,102,241,0.1)] transition-all duration-500 group overflow-hidden hover:-translate-y-2">
                                        <div className="aspect-4/3 overflow-hidden">
                                            <img
                                                src={project.img}
                                                alt={project.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                referrerPolicy="no-referrer"
                                            />
                                        </div>
                                        <div className="p-6">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2">
                                                        {project.category}
                                                    </p>
                                                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                                                        {project.title}
                                                    </h3>
                                                </div>
                                                <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-full text-gray-400 group-hover:text-indigo-600 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors">
                                                    <ExternalLink className="w-5 h-5" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </a>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

            </div>
        </div>
    );
}