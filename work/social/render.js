const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1400}});
await p.goto('file://'+__dirname+'/options.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
for(const id of ['p1','p2','p3','p4','p5','p6']){await p.locator('#'+id).screenshot({path:__dirname+`/out/option-${id.slice(1)}.png`});}
await b.close();})();
