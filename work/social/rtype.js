const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1200}});
for(const n of ['Unbounded','Bebas-Neue','Space-Grotesk','Syne','Montserrat']){await p.goto('file://'+__dirname+`/out/type-${n}.svg`);await p.waitForTimeout(400);await p.screenshot({path:__dirname+`/out/type-${n}.png`});}
await b.close();})();
