import fs from 'fs';
import path from 'path';

const filePath = 'src/lib/theory-data.ts';
let content = fs.readFileSync(path.resolve(filePath), 'utf8');

// Replace ./assets/ with /assets/
content = content.replace(/\.\/assets\//g, '/assets/');

fs.writeFileSync(path.resolve(filePath), content);
console.log('Fixed asset paths in theory-data.ts');
