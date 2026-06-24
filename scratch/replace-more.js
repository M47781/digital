const fs = require('fs');
const path = require('path');

const targetFiles = [
    'src/app/page.tsx',
    'src/app/start-project/page.tsx'
];

const replacements = [
    { from: /text-slate-300/g, to: 'text-slate-700 dark:text-slate-300' },
    { from: /text-cyan-300/g, to: 'text-cyan-700 dark:text-cyan-300' },
    { from: /text-fuchsia-300/g, to: 'text-fuchsia-700 dark:text-fuchsia-300' },
    { from: /border-white\/20/g, to: 'border-slate-300 dark:border-white/20' },
    { from: /bg-\[\#030712\]/g, to: 'bg-white dark:bg-[#030712]' },
];

for (const file of targetFiles) {
    const filePath = path.join(__dirname, '..', file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        for (const r of replacements) {
            content = content.replace(r.from, r.to);
        }

        // Custom fixes
        content = content.replace(/dark:dark:/g, 'dark:');
        
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Replaced classes in ${file}`);
    }
}
