const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
p.on('pageerror', e => console.log('ERR', e.message));
await p.goto('file://' + __dirname + '/full3.html', { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => ready());
const only = process.argv[2];
if (only) { for (const s of only.split(',')) { await p.evaluate(t => onFrame(t), +s); await p.screenshot({ path: `${__dirname}/pv-${s}.jpg`, type: 'jpeg', quality: 80 }); } await b.close(); return; }
const fps = 30, dir = __dirname + '/ff3'; fs.mkdirSync(dir, { recursive: true });
for (let i = 0; i < Math.round((await p.evaluate(()=>DUR))*30); i++) { await p.evaluate(t => onFrame(t), i / fps); await p.screenshot({ path: `${dir}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 92 }); }
await b.close();
execSync(`ffmpeg -y -loglevel error -framerate ${fps} -i ${dir}/%05d.jpg -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p ${__dirname}/full3-silent.mp4`);
console.log('done');
})();
