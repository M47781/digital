'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { motion } from 'motion/react';
import {
    Send,
    CheckCircle,
    Code,
    Palette,
    Smartphone,
    Brain,
    Megaphone,
    Loader2,
} from 'lucide-react';
import { sendForm } from '@/src/lib/sendForm';

type FormData = {
    name: string;
    email: string;
    service: string;
    figma: string;
    specialty: string;
};

export default function JoinUsPage() {
    const { t, dir } = useLanguage();

    const roles = [
        { icon: <Code className="w-6 h-6" />, name: 'Web Development' },
        { icon: <Smartphone className="w-6 h-6" />, name: 'Mobile Development' },
        { icon: <Palette className="w-6 h-6" />, name: 'UI/UX Design' },
        { icon: <Brain className="w-6 h-6" />, name: 'AI & Automation' },
        { icon: <Megaphone className="w-6 h-6" />, name: 'Marketing' },
    ];

    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        service: roles[0].name, // default
        figma: '',
        specialty: '',
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const resetForm = () => {
        setFormData({
            name: '',
            email: '',
            service: roles[0].name,
            figma: '',
            specialty: '',
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading) return;

        setIsLoading(true);

        try {
            const data = {
                formType: 'apply',
                name: formData.name,
                email: formData.email,
                service: formData.service,
                link: formData.figma,
                specialty: formData.specialty,
                // optional fields on apply
                university: '', 
                level: ''
            };

            const response = await fetch(process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "", {
                method: "POST",
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to submit form");
            }

            setIsSubmitted(true);
            resetForm();

            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (err) {
            console.error('Apply form error:', err);
            alert('Failed to send application. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="py-24 bg-transparent min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* HEADER */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-bold text-slate-900 dark:text-white mb-6"
                    >
                        {t.joinUs.title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-600 dark:text-slate-400"
                    >
                        {t.joinUs.intro}
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* ROLES */}
                    <motion.div
                        initial={{ opacity: 0, x: dir === 'rtl' ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-5"
                    >
                        <div className="p-8 rounded-[2.5rem] bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.05)] transition-all duration-500 group overflow-hidden h-full">
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
                                {t.joinUs.roles}
                            </h3>

                            <div className="space-y-4">
                                {roles.map((role, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-4 p-4 bg-white/50 dark:bg-white/5 backdrop-blur-md rounded-xl border border-slate-200/60 dark:border-white/5 hover:border-indigo-500/30 hover:shadow-[0_4px_20px_rgba(0,0,0,0.02)] transition-all duration-300"
                                    >
                                        <div className="w-12 h-12 bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center shrink-0 group-hover:rotate-6 transition-all duration-500 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]">
                                            {role.icon}
                                        </div>
                                        <span className="font-medium text-slate-900 dark:text-white">
                                            {role.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* FORM */}
                    <motion.div
                        initial={{ opacity: 0, x: dir === 'rtl' ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-7"
                    >
                        <div className="p-8 md:p-12 rounded-[2.5rem] bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.05)] transition-all duration-500 group overflow-hidden">

                            {isSubmitted ? (
                                <div className="text-center py-16">
                                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10 text-emerald-600" />
                                    </div>

                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                        {t.joinUs.success}
                                    </h3>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">

                                    {/* NAME + EMAIL */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                {t.joinUs.name}
                                            </label>
                                            <input
                                                required
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                type="text"
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 outline-none transition-all duration-300 text-slate-900 dark:text-white"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                                {t.joinUs.email}
                                            </label>
                                            <input
                                                required
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                type="email"
                                                className="w-full px-4 py-3 rounded-xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 outline-none transition-all duration-300 text-slate-900 dark:text-white"
                                            />
                                        </div>
                                    </div>

                                    {/* SERVICE */}
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                            {t.joinUs.specialty}
                                        </label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200/80 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all"
                                        >
                                            {roles.map((r, i) => (
                                                <option key={i} value={r.name} className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">
                                                    {r.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* PORTFOLIO */}
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                            {t.joinUs.portfolioLink}
                                        </label>
                                        <input
                                            required
                                            name="figma"
                                            value={formData.figma}
                                            onChange={handleChange}
                                            type="url"
                                            dir="ltr"
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 outline-none transition-all duration-300 text-slate-900 dark:text-white"
                                        />
                                    </div>

                                    {/* BIO */}
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                            {t.joinUs.shortBio}
                                        </label>
                                        <textarea
                                            required
                                            name="specialty"
                                            value={formData.specialty}
                                            onChange={handleChange}
                                            rows={4}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 outline-none transition-all duration-300 resize-none text-slate-900 dark:text-white"
                                        />
                                    </div>

                                    {/* SUBMIT */}
                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className="group relative w-full flex items-center justify-center p-[2px] rounded-xl overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.15)] hover:shadow-[0_0_40px_rgba(217,70,239,0.35)] disabled:opacity-70 hover:-translate-y-1"
                                    >
                                        <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#6366f1_0%,#d946ef_50%,#6366f1_100%)] opacity-80 group-hover:opacity-100 transition-opacity duration-300"></span>
                                        <span className="relative flex items-center justify-center w-full py-4 rounded-[calc(0.75rem-2px)] bg-white dark:bg-slate-950 text-slate-900 dark:text-white backdrop-blur-3xl transition-colors duration-300 gap-3 text-lg font-bold">
                                        {isLoading ? (
                                            <Loader2 className="animate-spin w-6 h-6" />
                                        ) : (
                                            <>
                                                {t.joinUs.submit}
                                                {dir === 'rtl' ? (
                                                    <Send className="mr-2 w-5 h-5 rotate-180 transition-transform group-hover:-translate-x-2" />
                                                ) : (
                                                    <Send className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-2" />
                                                )}
                                            </>
                                        )}
                                        </span>
                                    </button>

                                </form>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}