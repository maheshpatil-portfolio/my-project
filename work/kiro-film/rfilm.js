const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
(async () => { const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
const F = process.env.F || 'film2.html', O = process.env.O || 'out.mp4';
await p.goto('file://' + __dirname + '/' + F, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
const only = process.argv[2];
if (only) { for (const s of only.split(',')) { await p.evaluate(t => onFrame(t), +s); await p.waitForTimeout(30); await p.screenshot({ path: `${__dirname}/pv-${s}.jpg`, type: 'jpeg', quality: 80 }); } await b.close(); return; }
const dur = await p.evaluate(() => DUR);
const dir = __dirname + '/ff'; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
const fps = 30;
for (let i = 0; i < Math.round(fps * dur); i++) { await p.evaluate(t => onFrame(t), i / fps); await p.screenshot({ path: `${dir}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
await b.close();
execSync(`ffmpeg -y -loglevel error -framerate ${fps} -i ${dir}/%05d.jpg -c:v libx264 -pix_fmt yuv420p -crf 19 -preset slow -movflags +faststart ${__dirname}/${O}`);
fs.rmSync(dir, { recursive: true, force: true });
console.log('done', O, fs.statSync(__dirname + '/' + O).size);
})();
