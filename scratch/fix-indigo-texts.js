const fs = require('fs');
const path = require('path');

const pages = [
    'join-us/page.tsx',
    'portfolio/page.tsx',
];

const replacements = [
    { 
        from: /text-indigo-600 rounded/g, 
        to: 'text-indigo-600 dark:text-indigo-400 rounded' 
    },
    { 
        from: /text-indigo-600 mb/g, 
        to: 'text-indigo-600 dark:text-indigo-400 mb' 
    },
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
