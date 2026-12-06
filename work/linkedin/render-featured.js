const { chromium } = require('playwright');
const names={c1:'01-portfolio',c2:'02-kiro-one-film',c3:'03-suryana',c4:'04-kesar-lane',c5:'05-resume'};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1240,height:3400},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/featured.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
for(const id in names){await (await p.$('#'+id)).screenshot({path:__dirname+`/Featured-${names[id]}.png`});}
await b.close();})();
