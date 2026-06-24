const fs = require('fs');
const path = require('path');

const pages = [
    'about/page.tsx',
    'contact/page.tsx',
    'join-us/page.tsx',
    'portfolio/page.tsx',
    'process/page.tsx',
    'services/page.tsx'
];

const glassContainer = 'bg-white/60 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 shadow-lg hover:shadow-[0_0_30px_rgba(99,102,241,0.2)] transition-all duration-500 group overflow-hidden';
const glassFormInput = 'w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 outline-none transition-all duration-300';

const replacements = [
    // 1. Unblock Global Backgrounds
    { 
        from: /className="py-24 bg-slate-50 dark:bg-slate-900/g, 
        to: 'className="py-24 bg-transparent' 
    },
    { 
        from: /className="py-24 bg-white dark:bg-\[#030712\]/g, 
        to: 'className="py-24 bg-transparent' 
    },

    // 2. Upgrade standard cards across pages to Premium Glassmorphism
    // About cards
    {
        from: /bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800/g,
        to: `p-8 rounded-[2.5rem] ${glassContainer} hover:-translate-y-2`
    },
    // Services cards
    {
        from: /bg-white dark:bg-\[#030712\] p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:shadow-indigo-500\/10 transition-all duration-300 cursor-pointer flex flex-col group/g,
        to: `p-8 rounded-[2.5rem] ${glassContainer} hover:-translate-y-2 cursor-pointer flex flex-col group`
    },
    // Process step cards
    {
        from: /bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm/g,
        to: `p-8 rounded-3xl ${glassContainer} hover:-translate-y-2`
    },
    // Portfolio project cards
    {
        from: /bg-white dark:bg-\[#030712\] shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-all/g,
        to: `${glassContainer} hover:-translate-y-2`
    },
    // Join Us Roles Container
    {
        from: /bg-slate-50 dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 h-full/g,
        to: `p-8 rounded-[2.5rem] ${glassContainer} h-full`
    },
    // Join Us Form Container
    {
        from: /bg-white dark:bg-\[#030712\] p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800/g,
        to: `p-8 md:p-12 rounded-[2.5rem] ${glassContainer}`
    },
    // Join Us Role Item
    {
        from: /bg-white dark:bg-\[#030712\] rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 hover:border-indigo-200 transition-colors/g,
        to: `bg-white/40 dark:bg-white/5 backdrop-blur-md rounded-xl border border-slate-200/50 dark:border-white/5 hover:border-indigo-500/30 hover:shadow-[0_0_15px_rgba(99,102,241,0.1)] transition-all duration-300`
    },
    // Contact Info Container
    {
        from: /bg-indigo-600 dark:bg-indigo-500 p-8 md:p-12 rounded-3xl text-white h-full shadow-xl/g,
        to: `bg-gradient-to-br from-indigo-600 to-fuchsia-600 p-8 md:p-12 rounded-[2.5rem] text-white h-full shadow-[0_0_40px_rgba(99,102,241,0.3)] relative overflow-hidden group`
    },
    // Contact Form Container
    {
        from: /bg-white dark:bg-\[#030712\] p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800 h-full/g,
        to: `p-8 md:p-12 rounded-[2.5rem] ${glassContainer} h-full`
    },

    // 3. Form Inputs (Contact & Join Us)
    {
        from: /w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900\/50 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none/g,
        to: glassFormInput + ' text-slate-900 dark:text-white'
    },
    {
        from: /w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900\/50 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-indigo-600 focus:border-transparent resize-none outline-none/g,
        to: glassFormInput + ' resize-none text-slate-900 dark:text-white'
    },
    // Contact form had slightly different classes
    {
        from: /w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900\/50 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all outline-none/g,
        to: glassFormInput + ' text-slate-900 dark:text-white'
    },
    {
        from: /w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900\/50 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all outline-none resize-none/g,
        to: glassFormInput + ' resize-none text-slate-900 dark:text-white'
    },

    // 4. Upgrade Icons inside Cards
    // Services icons
    {
        from: /w-20 h-20 bg-indigo-50 dark:bg-indigo-900\/20 rounded-2xl flex items-center justify-center mb-8/g,
        to: `w-16 h-16 bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:rotate-6 transition-all duration-500 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]`
    },
    // About icons
    {
        from: /w-16 h-16 bg-white dark:bg-\[#030712\] rounded-xl shadow-sm flex items-center justify-center mb-6/g,
        to: `w-16 h-16 bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-all duration-500 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]`
    },
    // Join Us roles icon
    {
        from: /w-12 h-12 bg-indigo-50 dark:bg-indigo-900\/20 text-indigo-600 dark:text-indigo-400 rounded-lg flex items-center justify-center shrink-0/g,
        to: `w-12 h-12 bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-indigo-600 dark:text-indigo-400 rounded-xl flex items-center justify-center shrink-0 group-hover:rotate-6 transition-all duration-500 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]`
    },
    // Contact icons
    {
        from: /w-12 h-12 bg-indigo-50 dark:bg-indigo-900\/200\/50 rounded-xl flex items-center justify-center shrink-0/g,
        to: `w-12 h-12 bg-white/20 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`
    },

    // Upgrade the About mission banner
    {
        from: /bg-indigo-600 dark:bg-indigo-500 rounded-3xl p-12 text-center text-white/g,
        to: `bg-gradient-to-br from-indigo-600 via-fuchsia-600 to-indigo-800 rounded-[2.5rem] p-12 text-center text-white shadow-[0_0_40px_rgba(217,70,239,0.3)] relative overflow-hidden group`
    }
];

for (const page of pages) {
    const filePath = path.join(__dirname, '../src/app', page);
    if (!fs.existsSync(filePath)) continue;

    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    for (const r of replacements) {
        content = content.replace(r.from, r.to);
    }

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${filePath}`);
    } else {
        console.log(`No changes made to: ${filePath}`);
    }
}
