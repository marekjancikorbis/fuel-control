// Self-host the OCR worker, WASM core and language data (no CDN at runtime, works offline in the PWA).
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';

const out = 'public/tesseract';
rmSync(out, { recursive: true, force: true });
mkdirSync(out + '/core', { recursive: true });
mkdirSync(out + '/lang', { recursive: true });
cpSync('node_modules/tesseract.js/dist/worker.min.js', out + '/worker.min.js');
for (const f of readdirSync('node_modules/tesseract.js-core')) {
    if (f.includes('lstm')) cpSync('node_modules/tesseract.js-core/' + f, out + '/core/' + f);
}
for (const lang of ['ces', 'eng']) {
    cpSync(`node_modules/@tesseract.js-data/${lang}/4.0.0_best_int/${lang}.traineddata.gz`, `${out}/lang/${lang}.traineddata.gz`);
}
