const fs = require('fs');
const path = require('path');

const walkSync = function(dir, filelist) {
  let files = fs.readdirSync(dir);
  filelist = filelist || [];
  files.forEach(function(file) {
    let filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      filelist = walkSync(filePath, filelist);
    }
    else {
      if (filePath.endsWith('.tsx') || filePath.endsWith('.css')) {
        filelist.push(filePath);
      }
    }
  });
  return filelist;
};

const replaceInFile = (file) => {
  let content = fs.readFileSync(file, 'utf-8');
  content = content.replace(/brand-orange-hover/g, 'brand-primary-hover');
  content = content.replace(/brand-orange/g, 'brand-primary');
  content = content.replace(/brand-navy-light/g, 'brand-secondary-light');
  content = content.replace(/brand-navy/g, 'brand-secondary');
  content = content.replace(/brand-gray/g, 'brand-background');
  content = content.replace(/bg-slate-50/g, 'bg-brand-background');
  fs.writeFileSync(file, content);
};

walkSync('./src').forEach(replaceInFile);
console.log('Replaced colors in files.');
