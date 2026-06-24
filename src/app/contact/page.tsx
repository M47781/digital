'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/src/i18n/LanguageContext';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, CheckCircle, Loader2 } from 'lucide-react';
import { sendForm } from '@/src/lib/sendForm';

export default function ContactPage() {
    const { t, dir } = useLanguage();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const data = {
                formType: 'contact',
                name: formData.name,
                email: formData.email,
                message: formData.message,
            };

            const response = await fetch(process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "", {
                method: "POST",
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw new Error("Failed to submit form");
            }

            setIsSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setIsSubmitted(false), 5000);
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to send message. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const contactInfo = [
        { icon: <Mail className="w-6 h-6" />, title: t.contact.email, value: 'digitalagency801@gmail.com' },
        { icon: <Phone className="w-6 h-6" />, title: t.contact.phone, value: '+213778612190', dir: 'ltr' as const },
        { icon: <MapPin className="w-6 h-6" />, title: t.contact.location, value: t.contact.algeria },
    ];

    return (
        <div className="py-24 bg-transparent min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
                        {t.contact.title}
                    </h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: dir === 'rtl' ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-5"
                    >
                        <div className="bg-gradient-to-br from-indigo-600 to-fuchsia-600 p-8 md:p-12 rounded-[2.5rem] text-white h-full shadow-[0_0_40px_rgba(99,102,241,0.3)] relative overflow-hidden group">
                            <h3 className="text-2xl font-bold mb-12">{t.contact.title}</h3>
                            <div className="space-y-8">
                                {contactInfo.map((info, idx) => (
                                    <div key={idx} className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                                            {info.icon}
                                        </div>
                                        <div>
                                            <p className="text-indigo-200 text-sm mb-1">{info.title}</p>
                                            <p className="text-lg font-medium" dir={info.dir}>{info.value}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: dir === 'rtl' ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-7"
                    >
                        <div className="p-8 md:p-12 rounded-[2.5rem] bg-white/75 dark:bg-white/5 backdrop-blur-xl border border-slate-200/80 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(99,102,241,0.1)] transition-all duration-500 group overflow-hidden h-full">
                            {isSubmitted ? (
                                <div className="text-center py-16 h-full flex flex-col items-center justify-center">
                                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10 text-emerald-600" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{t.contact.success}</h3>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t.contact.name}</label>
                                            <input required name="name" value={formData.name} onChange={handleChange} type="text" className="w-full px-4 py-3 rounded-xl bg-slate-50/85 focus:bg-white dark:bg-white/5 backdrop-blur-md border border-slate-200/85 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 outline-none transition-all duration-300 text-slate-900 dark:text-white" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t.contact.email}</label>
                                            <input required name="email" value={formData.email} onChange={handleChange} type="email" className="w-full px-4 py-3 rounded-xl bg-slate-50/85 focus:bg-white dark:bg-white/5 backdrop-blur-md border border-slate-200/85 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 outline-none transition-all duration-300 text-slate-900 dark:text-white" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{t.contact.message}</label>
                                        <textarea required name="message" value={formData.message} onChange={handleChange} rows={6} className="w-full px-4 py-3 rounded-xl bg-slate-50/85 focus:bg-white dark:bg-white/5 backdrop-blur-md border border-slate-200/85 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 outline-none transition-all duration-300 text-slate-900 dark:text-white resize-none"></textarea>
                                    </div>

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
                                                    {t.contact.send}
                                                    {dir === 'rtl' ? <Send className="mr-2 w-5 h-5 rotate-180 transition-transform group-hover:-translate-x-2" /> : <Send className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-2" />}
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
