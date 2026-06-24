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
    // Revert text on indigo backgrounds
    { from: /bg-indigo-600 dark:bg-indigo-500([^>]*?)text-slate-900 dark:text-white/g, to: 'bg-indigo-600 dark:bg-indigo-500$1text-white' },
    
    // Fix missed grays in inputs and labels
    { from: /text-gray-700/g, to: 'text-slate-700 dark:text-slate-300' },
    { from: /border-gray-300/g, to: 'border-slate-300 dark:border-slate-700' },
    { from: /bg-gray-50/g, to: 'bg-slate-50 dark:bg-slate-900/50' },
    
    // Fix background colors of inputs in contact form
    { from: /className="w-full px-4 py-3 rounded-xl border/g, to: 'className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 text-slate-900 dark:text-white border' },
    
    // Fix broken hover shadow classes on buttons
    { from: /shadow-indigo-200/g, to: 'shadow-indigo-500/30' },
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
    }
}
