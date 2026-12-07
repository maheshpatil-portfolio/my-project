const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:2300,height:1200}});
await p.goto('file://'+__dirname+'/zero-post.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(const id of ['a','b'])await p.locator('#'+id).screenshot({path:__dirname+`/out/zero-${id}.png`});await b.close();})();
