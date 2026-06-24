const fs = require('fs');
const path = require('path');

const targetFiles = [
    'src/app/page.tsx',
    'src/app/start-project/page.tsx'
];

const replacements = [
    { from: /text-slate-400/g, to: 'text-slate-600 dark:text-slate-400' },
    { from: /text-slate-50/g, to: 'text-slate-900 dark:text-slate-50' },
    // Only replace text-white when it's not already handled
    { from: /(?<!dark:)text-white/g, to: 'text-slate-900 dark:text-white' },
    { from: /bg-\[\#030712\]\/30/g, to: 'bg-white/30 dark:bg-[#030712]/30' },
    { from: /bg-white\/5(?!0)/g, to: 'bg-slate-100 dark:bg-white/5' },
    { from: /border-white\/10/g, to: 'border-slate-200 dark:border-white/10' },
    { from: /border-white\/5/g, to: 'border-slate-200 dark:border-white/5' },
    // Revert some text-white inside buttons which should stay text-white always
    { from: /text-slate-900 dark:text-white bg-gradient-to-r/g, to: 'text-white bg-gradient-to-r' },
    { from: /text-slate-900 dark:text-white bg-indigo-600/g, to: 'text-white bg-indigo-600' },
];

for (const file of targetFiles) {
    const filePath = path.join(__dirname, '..', file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        for (const r of replacements) {
            content = content.replace(r.from, r.to);
        }

        // Custom fixes for page.tsx
        // Prevent doubling of classes if script runs multiple times
        content = content.replace(/dark:dark:/g, 'dark:');
        
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Replaced classes in ${file}`);
    }
}
