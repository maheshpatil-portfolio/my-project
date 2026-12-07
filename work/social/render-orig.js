const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1200}});
await p.goto('file://'+__dirname+'/zero-orig.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
await p.locator('#post').screenshot({path:__dirname+'/out/zero-orig.png'});await b.close();})();
