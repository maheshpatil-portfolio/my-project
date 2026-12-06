const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
await p.goto('file://' + __dirname + '/cut.html', { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
await p.evaluate(async () => { for (const v of document.querySelectorAll('video')) { if (v.readyState < 2) await new Promise(r => v.addEventListener('loadeddata', r, { once: true })); } });
const only = process.argv[2];
if (only) { for (const s of only.split(',')) { await p.evaluate(t => onFrame(t), +s); await p.screenshot({ path: `${__dirname}/pv-${s}.jpg`, type: 'jpeg', quality: 80 }); } await b.close(); return; }
const dur = await p.evaluate(() => DUR), fps = 30, dir = __dirname + '/cf'; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
for (let i = 0; i < Math.round(dur * fps); i++) { await p.evaluate(t => onFrame(t), i / fps); await p.screenshot({ path: `${dir}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
await b.close();
execSync(`ffmpeg -y -loglevel error -framerate ${fps} -i ${dir}/%05d.jpg -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p ${__dirname}/cut-silent.mp4`);
console.log('done');
})();
