const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:1200}});
await p.goto('file://'+__dirname+'/out/Kiro-One-Zero-Post.svg');await p.waitForTimeout(600);await p.screenshot({path:__dirname+'/out/svgcheck.png'});await b.close();})();
