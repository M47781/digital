const fs = require('fs');
const path = require('path');

function getAllTsxFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            getAllTsxFiles(filePath, fileList);
        } else if (filePath.endsWith('.tsx')) {
            fileList.push(filePath);
        }
    }
    return fileList;
}

const appDir = path.join(__dirname, '../src/app');
const componentsDir = path.join(__dirname, '../src/components');

const targetFiles = [
    ...getAllTsxFiles(appDir),
    ...getAllTsxFiles(componentsDir)
];

const replacements = [
    { from: /text-slate-400/g, to: 'text-slate-600 dark:text-slate-400' },
    { from: /text-slate-50/g, to: 'text-slate-900 dark:text-slate-50' },
    { from: /(?<!dark:)text-white/g, to: 'text-slate-900 dark:text-white' },
    { from: /bg-\[\#030712\]\/30/g, to: 'bg-white/30 dark:bg-[#030712]/30' },
    { from: /bg-white\/5(?!0)/g, to: 'bg-slate-100 dark:bg-white/5' },
    { from: /border-white\/10/g, to: 'border-slate-200 dark:border-white/10' },
    { from: /border-white\/5/g, to: 'border-slate-200 dark:border-white/5' },
    { from: /text-slate-300/g, to: 'text-slate-700 dark:text-slate-300' },
    { from: /text-cyan-300/g, to: 'text-cyan-700 dark:text-cyan-300' },
    { from: /text-fuchsia-300/g, to: 'text-fuchsia-700 dark:text-fuchsia-300' },
    { from: /border-white\/20/g, to: 'border-slate-300 dark:border-white/20' },
    { from: /bg-\[\#030712\](?![\/])/g, to: 'bg-slate-50 dark:bg-[#030712]' },
    // Revert inside gradient text classes
    { from: /text-slate-900 dark:text-white bg-gradient-to-r/g, to: 'text-white bg-gradient-to-r' },
    { from: /text-slate-900 dark:text-white bg-indigo-600/g, to: 'text-white bg-indigo-600' },
];

for (const filePath of targetFiles) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    for (const r of replacements) {
        content = content.replace(r.from, r.to);
    }

    // Custom fixes to prevent duplications if already run
    content = content.replace(/text-slate-900 dark:text-slate-900 dark:text-white/g, 'text-slate-900 dark:text-white');
    content = content.replace(/text-slate-600 dark:text-slate-600 dark:text-slate-400/g, 'text-slate-600 dark:text-slate-400');
    content = content.replace(/text-slate-900 dark:text-slate-900 dark:text-slate-50/g, 'text-slate-900 dark:text-slate-50');
    content = content.replace(/text-slate-700 dark:text-slate-700 dark:text-slate-300/g, 'text-slate-700 dark:text-slate-300');
    content = content.replace(/dark:dark:/g, 'dark:');
    content = content.replace(/bg-slate-50 dark:bg-slate-50 dark:bg-\[\#030712\]/g, 'bg-slate-50 dark:bg-[#030712]');
    content = content.replace(/border-slate-300 dark:border-slate-300 dark:border-white\/20/g, 'border-slate-300 dark:border-white/20');
    content = content.replace(/border-slate-200 dark:border-slate-200 dark:border-white\/10/g, 'border-slate-200 dark:border-white/10');
    content = content.replace(/border-slate-200 dark:border-slate-200 dark:border-white\/5/g, 'border-slate-200 dark:border-white/5');
    content = content.replace(/bg-slate-100 dark:bg-slate-100 dark:bg-white\/5/g, 'bg-slate-100 dark:bg-white/5');

    if (content !== original) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${filePath}`);
    }
}
