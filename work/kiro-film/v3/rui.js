const { chromium } = require('playwright'); const fs=require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 400, height: 860 }, deviceScaleFactor: 2 });
await p.goto('file://' + __dirname + '/ui.html', { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
fs.mkdirSync(__dirname+'/uif',{recursive:true});
for (let i = 0; i < 189; i++) { await p.evaluate(t => f(t), i / 30); await p.screenshot({ path: `${__dirname}/uif/${String(i).padStart(4,'0')}.png` }); }
await b.close(); })();
