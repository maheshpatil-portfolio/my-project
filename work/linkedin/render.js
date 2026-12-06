const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();
for (const s of [1,2]){const p=await b.newPage({viewport:{width:1584,height:396},deviceScaleFactor:s});
await p.goto('file://'+__dirname+'/banner.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:__dirname+`/LinkedIn-banner${s===2?'@2x':''}.png`});await p.close();}
await b.close();})();
