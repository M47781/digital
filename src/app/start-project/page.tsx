'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, CheckCircle2, AlertCircle, Building2, UserCircle2, 
  Briefcase, GraduationCap, Rocket, MapPin, Globe, Clock, MessageSquare 
} from "lucide-react";
import { useLanguage } from '@/src/i18n/LanguageContext';

type ProfileType = 'student' | 'company' | 'freelancer' | 'startup' | 'other' | '';

export default function StartProject() {
  const { t, dir } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [profileType, setProfileType] = useState<ProfileType>('');

  const alignClass = dir === 'rtl' ? 'text-right' : 'text-left';
  const iconPadding = dir === 'rtl' ? 'left-6' : 'right-6';

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);
      
      // Basic payload with all form data dynamically captured
      const data: Record<string, string> = {
        formType: "project_request_v2",
        profileType: profileType,
      };

      formData.forEach((value, key) => {
        data[key] = value.toString();
      });

      const response = await fetch(process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "", {
        method: "POST",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className={`py-32 flex items-center justify-center bg-transparent ${dir === 'rtl' ? 'arabic-text' : ''}`} dir={dir}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full mx-4 p-12 bg-white dark:bg-[#0f172a] rounded-[2rem] shadow-2xl text-center border border-slate-200/80 dark:border-white/10 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-emerald-500/5 pointer-events-none"></div>
          <div className="w-24 h-24 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(16,185,129,0.2)] border border-emerald-500/20 relative z-10">
            <CheckCircle2 className="w-14 h-14" />
          </div>
          <h2 className="text-4xl font-black text-slate-900 dark:text-white mb-6 relative z-10">{t.startProject.successTitle}</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-medium relative z-10">
            {t.startProject.success}
          </p>
          <button 
            type="button"
            onClick={() => {
                setSubmitted(false);
                setProfileType('');
            }}
            className="relative z-10 bg-slate-950 dark:bg-white text-white dark:text-slate-900 px-10 py-4 rounded-2xl font-bold hover:bg-slate-900 dark:hover:bg-slate-200 transition-all hover:-translate-y-1 shadow-md hover:shadow-lg"
          >
            {t.startProject.sendAnother}
          </button>
        </motion.div>
      </div>
    );
  }

  const profiles = [
    { id: 'student', label: 'Student', icon: GraduationCap, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
    { id: 'company', label: 'Company', icon: Building2, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30' },
    { id: 'freelancer', label: 'Freelancer', icon: UserCircle2, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
    { id: 'startup', label: 'Startup', icon: Rocket, color: 'text-fuchsia-600 dark:text-fuchsia-400', bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-500/30' },
    { id: 'other', label: 'Other', icon: Briefcase, color: 'text-slate-700 dark:text-slate-300', bg: 'bg-slate-100 dark:bg-white/10', border: 'border-slate-300 dark:border-white/20' },
  ];

  return (
    <div className={`py-32 bg-transparent selection:bg-fuchsia-500/30 ${dir === 'rtl' ? 'arabic-text' : ''}`} dir={dir}>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-6 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-bold mb-6 shadow-[0_0_15px_rgba(99,102,241,0.2)]"
          >
            {t.startProject.startJourney}
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white mb-6 tracking-tight drop-shadow-md">
            Let's Build <span className="text-transparent bg-clip-text bg-[linear-gradient(to_right,#818cf8,#e879f9)] drop-shadow-[0_0_15px_rgba(217,70,239,0.3)]">Together</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
            Select your profile below so we can customize your project request experience.
          </p>
        </div>

        <div className="bg-white/75 dark:bg-[#0f172a]/70 backdrop-blur-2xl rounded-[2.5rem] p-8 md:p-14 shadow-[0_20px_50px_rgba(99,102,241,0.05)] dark:shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-slate-200/80 dark:border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-fuchsia-500/5 pointer-events-none"></div>
          
          <div className="relative z-10 mb-12">
            <label className={`block text-sm font-black text-slate-900 dark:text-slate-500 uppercase tracking-widest mb-6 ${alignClass}`}>I am a...</label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {profiles.map((p) => {
                const isSelected = profileType === p.id;
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProfileType(p.id as ProfileType)}
                    className={`relative p-6 rounded-3xl flex flex-col items-center justify-center gap-3 transition-all duration-300 border-2 ${
                      isSelected 
                        ? `${p.bg} ${p.border} shadow-[0_0_20px_rgba(255,255,255,0.05)] scale-105` 
                        : 'bg-slate-50 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-white/20 hover:bg-slate-100/50 dark:hover:bg-white/10 hover:-translate-y-1 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <Icon className={`w-8 h-8 ${isSelected ? p.color : 'text-slate-600 dark:text-slate-400'}`} />
                    <span className={`font-bold text-sm ${isSelected ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>{p.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {profileType && (
              <motion.form 
                key="dynamic-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit} 
                className={`space-y-12 relative z-10 ${alignClass}`}
              >
                
                {/* --- COMMON INFORMATION --- */}
                <div className="space-y-8">
                  <div className="flex items-center gap-3 justify-start border-b border-slate-200 dark:border-white/10 pb-4">
                    <UserCircle2 className="w-6 h-6 text-indigo-400" />
                    <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">Common Information</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Full Name *</label>
                      <input required name="FullName" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all font-medium text-slate-900 dark:text-white ${alignClass}`} />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Email Address *</label>
                      <input required name="Email" type="email" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all font-medium text-slate-900 dark:text-white ${alignClass}`} />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Phone Number *</label>
                      <input required name="Phone" type="tel" dir="ltr" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all font-medium text-slate-900 dark:text-white ${alignClass}`} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Country *</label>
                        <input required name="Country" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">City *</label>
                        <input required name="City" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Preferred Contact *</label>
                      <select required name="PreferredContact" className={`w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all font-medium text-slate-900 dark:text-white ${alignClass}`}>
                        <option value="" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Select Method</option>
                        <option value="Email" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Email</option>
                        <option value="Phone" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Phone</option>
                        <option value="WhatsApp" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">WhatsApp</option>
                        <option value="Telegram" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Telegram</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Preferred Timeline *</label>
                      <select required name="Timeline" className={`w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all font-medium text-slate-900 dark:text-white ${alignClass}`}>
                        <option value="" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Select Timeline</option>
                        <option value="Urgent" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Urgent</option>
                        <option value="1 Week" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">1 Week</option>
                        <option value="2 Weeks" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">2 Weeks</option>
                        <option value="1 Month" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">1 Month</option>
                        <option value="2 Months" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">2 Months</option>
                        <option value="Flexible" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Flexible</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* --- STUDENT FIELDS --- */}
                {profileType === 'student' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                    <div className="flex items-center gap-3 justify-start border-b border-slate-200 dark:border-white/10 pb-4">
                      <GraduationCap className="w-6 h-6 text-blue-400" />
                      <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">Academic & Project Info</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Student ID *</label>
                        <input required name="StudentID" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">University / Institution *</label>
                        <input required name="University" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Faculty *</label>
                        <input required name="Faculty" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Department *</label>
                        <input required name="Department" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Study Level *</label>
                        <select required name="StudyLevel" className={`w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`}>
                          <option value="" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Select Level</option>
                          <option value="Bachelor Year 1" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Bachelor Year 1</option>
                          <option value="Bachelor Year 2" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Bachelor Year 2</option>
                          <option value="Bachelor Year 3" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Bachelor Year 3</option>
                          <option value="Master Year 1" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Master Year 1</option>
                          <option value="Master Year 2" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Master Year 2</option>
                          <option value="PhD" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">PhD</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Supervisor Name</label>
                        <input name="Supervisor" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Request Type *</label>
                        <select required name="RequestType" className={`w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`}>
                          <option value="" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Select Request</option>
                          <option value="Academic Project" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Academic Project</option>
                          <option value="Final Year Project" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Final Year Project</option>
                          <option value="Thesis" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Thesis</option>
                          <option value="Website" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Website</option>
                          <option value="Mobile Application" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Mobile Application</option>
                          <option value="Dashboard" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Dashboard</option>
                          <option value="AI Project" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">AI Project</option>
                          <option value="Other" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Other</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Project Title *</label>
                        <input required name="ProjectTitle" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Deadline Date *</label>
                        <input required name="DeadlineDate" type="date" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Project Description *</label>
                        <textarea required name="ProjectDesc" rows={4} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Project Objectives *</label>
                        <textarea required name="ProjectObjectives" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Required Features *</label>
                        <textarea required name="RequiredFeatures" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --- COMPANY FIELDS --- */}
                {profileType === 'company' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                    <div className="flex items-center gap-3 justify-start border-b border-slate-200 dark:border-white/10 pb-4">
                      <Building2 className="w-6 h-6 text-indigo-400" />
                      <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">Company & Project Info</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Company Name *</label>
                        <input required name="CompanyName" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Industry *</label>
                        <input required name="Industry" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Company Website</label>
                        <input name="Website" type="url" dir="ltr" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">LinkedIn Page</label>
                        <input name="LinkedIn" type="url" dir="ltr" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Current Software Used</label>
                        <input name="CurrentSoftware" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Project Type *</label>
                        <select required name="ProjectType" className={`w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`}>
                          <option value="" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Select Type</option>
                          <option value="SaaS Platform" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">SaaS Platform</option>
                          <option value="ERP System" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">ERP System</option>
                          <option value="CRM System" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">CRM System</option>
                          <option value="AI Solution" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">AI Solution</option>
                          <option value="Mobile App" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Mobile App</option>
                          <option value="Web Platform" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Web Platform</option>
                          <option value="Marketplace" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Marketplace</option>
                          <option value="Automation System" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Automation System</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Project Name *</label>
                        <input required name="ProjectName" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Expected Launch Date *</label>
                        <input required name="LaunchDate" type="date" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Project Description *</label>
                        <textarea required name="ProjectDesc" rows={4} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Business Goals *</label>
                        <textarea required name="BusinessGoals" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Target Customers *</label>
                        <textarea required name="TargetCustomers" rows={2} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Required Features *</label>
                        <textarea required name="RequiredFeatures" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --- FREELANCER FIELDS --- */}
                {profileType === 'freelancer' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                    <div className="flex items-center gap-3 justify-start border-b border-slate-200 dark:border-white/10 pb-4">
                      <UserCircle2 className="w-6 h-6 text-emerald-400" />
                      <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">Professional Info</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Specialization *</label>
                        <input required name="Specialization" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Years of Experience *</label>
                        <input required name="Experience" type="number" min="0" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Portfolio Link</label>
                        <input name="Portfolio" type="url" dir="ltr" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">LinkedIn Profile</label>
                        <input name="LinkedIn" type="url" dir="ltr" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Collaboration Type *</label>
                        <select required name="CollaborationType" className={`w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`}>
                          <option value="" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Select Type</option>
                          <option value="Partnership" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Partnership</option>
                          <option value="Outsourcing" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Outsourcing</option>
                          <option value="Product Development" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Product Development</option>
                          <option value="Technical Support" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Technical Support</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Project Title *</label>
                        <input required name="ProjectTitle" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Project Description *</label>
                        <textarea required name="ProjectDesc" rows={4} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Objectives *</label>
                        <textarea required name="Objectives" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Skills Required *</label>
                        <textarea required name="Skills" rows={2} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Preferred Technologies</label>
                        <textarea name="Technologies" rows={2} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --- STARTUP FIELDS --- */}
                {profileType === 'startup' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                    <div className="flex items-center gap-3 justify-start border-b border-slate-200 dark:border-white/10 pb-4">
                      <Rocket className="w-6 h-6 text-fuchsia-400" />
                      <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">Startup Details</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Startup Name *</label>
                        <input required name="StartupName" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Startup Stage *</label>
                        <select required name="StartupStage" className={`w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`}>
                          <option value="" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Select Stage</option>
                          <option value="Idea Stage" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Idea Stage</option>
                          <option value="MVP" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">MVP</option>
                          <option value="Early Launch" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Early Launch</option>
                          <option value="Growth Stage" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Growth Stage</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Industry *</label>
                        <input required name="Industry" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Website</label>
                        <input name="Website" type="url" dir="ltr" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Team Size *</label>
                        <input required name="TeamSize" type="number" min="1" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Funding Status *</label>
                        <select required name="Funding" className={`w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`}>
                          <option value="" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Select Status</option>
                          <option value="Bootstrapped" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Bootstrapped</option>
                          <option value="Seed" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Seed</option>
                          <option value="Series A" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Series A</option>
                          <option value="Other" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Other</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Expected Launch Date *</label>
                        <input required name="LaunchDate" type="date" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Startup Description *</label>
                        <textarea required name="StartupDesc" rows={4} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Business Goals *</label>
                        <textarea required name="BusinessGoals" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Target Market *</label>
                        <textarea required name="TargetMarket" rows={2} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Revenue Model *</label>
                        <textarea required name="RevenueModel" rows={2} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Required Features *</label>
                        <textarea required name="RequiredFeatures" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --- OTHER FIELDS --- */}
                {profileType === 'other' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                    <div className="flex items-center gap-3 justify-start border-b border-slate-200 dark:border-white/10 pb-4">
                      <Briefcase className="w-6 h-6 text-slate-600 dark:text-slate-400" />
                      <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-wider">Organization Info</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Organization Name</label>
                        <input name="OrgName" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Organization Type</label>
                        <select name="OrgType" className={`w-full px-6 py-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`}>
                          <option value="" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Select Type</option>
                          <option value="NGO" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">NGO</option>
                          <option value="Government" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Government</option>
                          <option value="Association" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Association</option>
                          <option value="Educational Institution" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Educational Institution</option>
                          <option value="Other" className="text-slate-900 dark:text-white bg-white dark:bg-slate-950">Other</option>
                        </select>
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Request Title *</label>
                        <input required name="RequestTitle" type="text" className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none font-medium text-slate-900 dark:text-white ${alignClass}`} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Request Description *</label>
                        <textarea required name="RequestDesc" rows={4} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Objectives *</label>
                        <textarea required name="Objectives" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Required Features *</label>
                        <textarea required name="RequiredFeatures" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Expected Outcome *</label>
                        <textarea required name="ExpectedOutcome" rows={3} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* --- ADDITIONAL NOTES --- */}
                <div className="space-y-2 pt-8 border-t border-slate-200 dark:border-white/10">
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Additional Notes (Optional)</label>
                  <textarea name="AdditionalNotes" rows={4} className={`w-full px-6 py-4 rounded-2xl bg-slate-50/80 focus:bg-white dark:bg-white/5 dark:focus:bg-transparent border border-slate-200/80 dark:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20 outline-none resize-none font-medium text-slate-900 dark:text-white ${alignClass}`}></textarea>
                </div>

                <div className="pt-8">
                  <button 
                    disabled={loading}
                    type="submit"
                    className="group relative w-full flex items-center justify-center p-[2px] rounded-2xl overflow-hidden transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_40px_rgba(217,70,239,0.5)] disabled:opacity-70 hover:-translate-y-1"
                  >
                    <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#6366f1_0%,#d946ef_50%,#6366f1_100%)] opacity-80 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative flex items-center justify-center w-full py-6 rounded-[calc(1rem-2px)] bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white backdrop-blur-3xl transition-colors duration-300 gap-3 text-xl font-black">
                        {loading ? 'Submitting Request...' : 'Submit Request'}
                        {!loading && (
                            <Send className={`w-5 h-5 transition-transform ${dir === 'rtl' ? 'group-hover:-translate-x-2 rotate-180' : 'group-hover:translate-x-2'}`} />
                        )}
                    </span>
                  </button>
                </div>

                <div className="mt-8 flex items-center gap-3 justify-center text-slate-900 dark:text-slate-500">
                  <AlertCircle className="w-4 h-4" />
                  <p className="text-xs font-bold tracking-wide uppercase">Your data is fully protected and used only to process your request.</p>
                </div>

              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
