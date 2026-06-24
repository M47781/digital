const fs = require('fs');
const path = require('path');

const pages = [
    'portfolio/page.tsx',
    'about/page.tsx',
    'contact/page.tsx',
    'services/page.tsx'
];

const replacements = [
    { 
        from: /text-indigo-600 font-semibold hover:text-indigo-700/g, 
        to: 'text-indigo-600 dark:text-indigo-400 font-semibold hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors' 
    },
    // The portfolio filter buttons:
    // 'bg-indigo-600 dark:bg-indigo-500 text-white shadow-md'
    {
        from: /bg-indigo-600 dark:bg-indigo-500 text-white shadow-md/g,
        to: 'bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white shadow-lg shadow-indigo-500/30'
    },
    // about/page.tsx does not have a button.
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
