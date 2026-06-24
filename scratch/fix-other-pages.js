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

const replacements = [
    // Backgrounds
    { from: /bg-white/g, to: 'bg-white dark:bg-[#030712]' },
    { from: /bg-gray-50/g, to: 'bg-slate-50 dark:bg-slate-900' },
    { from: /bg-gray-100/g, to: 'bg-slate-100 dark:bg-slate-800' },
    { from: /bg-indigo-50/g, to: 'bg-indigo-50 dark:bg-indigo-900/20' },
    { from: /bg-indigo-600/g, to: 'bg-indigo-600 dark:bg-indigo-500' },

    // Text colors
    { from: /text-gray-900/g, to: 'text-slate-900 dark:text-white' },
    { from: /text-gray-800/g, to: 'text-slate-800 dark:text-slate-200' },
    { from: /text-gray-600/g, to: 'text-slate-600 dark:text-slate-400' },
    { from: /text-gray-500/g, to: 'text-slate-500 dark:text-slate-400' },
    { from: /(?<!dark:)text-white/g, to: 'text-white dark:text-slate-900' }, // For buttons text
    
    // Borders
    { from: /border-gray-100/g, to: 'border-slate-100 dark:border-slate-800' },
    { from: /border-gray-200/g, to: 'border-slate-200 dark:border-slate-700' },
    
    // Hover states
    { from: /hover:bg-indigo-700/g, to: 'hover:bg-indigo-700 dark:hover:bg-indigo-400' },
];

for (const page of pages) {
    const filePath = path.join(__dirname, '../src/app', page);
    if (!fs.existsSync(filePath)) continue;

    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    for (const r of replacements) {
        content = content.replace(r.from, r.to);
    }
    
    // Specific fixes
    content = content.replace(/text-white dark:text-slate-900 dark:text-white/g, 'text-white');
    content = content.replace(/bg-white dark:bg-\[\#030712\] dark:bg-\[\#030712\]/g, 'bg-white dark:bg-[#030712]');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${filePath}`);
    }
}
