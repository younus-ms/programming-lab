// سكربت البناء: يدمج القالب + الأنماط + المحرّك + الواجهة + كل ملفات المحطات
// في ملف HTML واحد مستقل تمامًا (بدون سيرفر وبدون إنترنت):
//   node build.mjs  →  Programming-Lab.html
import fs from 'node:fs';
import path from 'node:path';
const root = path.dirname(new URL(import.meta.url).pathname);
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
// كل ملف بالشكل station-NN-*.js محطة واحدة؛ الترتيب أبجدي = ترتيب الأرقام
const stationFiles = fs.readdirSync(root).filter(f => /^station-\d+.*\.js$/.test(f)).sort();
const stations = stationFiles.map(f => `/* ---- ${f} ---- */\n` + read(f)).join('\n\n');
let html = read('template.html');
html = html.replace('/*{{STYLES}}*/', () => read('styles.css'))
           .replace('/*{{ENGINE}}*/', () => read('engine.js'))
           .replace('/*{{CORE}}*/', () => read('core.js'))
           .replace('/*{{STATIONS}}*/', () => stations);
fs.writeFileSync(path.join(root, 'Programming-Lab.html'), html);
console.log('stations:', stationFiles.length, '| built:', (Buffer.byteLength(html) / 1024).toFixed(1) + ' KB');
