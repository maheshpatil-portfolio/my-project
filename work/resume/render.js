const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:794,height:1123}});
await p.goto('file://'+process.env.S+'/resume.html');await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);
console.log(await p.evaluate(()=>[...document.querySelectorAll('.page')].map(pg=>{const m=pg.querySelector('main'),a=pg.querySelector('aside');return [m.scrollHeight-m.clientHeight,a.scrollHeight-a.clientHeight, Math.max(...[...m.children].map(c=>c.getBoundingClientRect().bottom))-pg.getBoundingClientRect().top]})));
console.log(await p.evaluate(()=>document.fonts.check('800 12px Poppins')));
await p.pdf({path:process.env.S+'/Mahesh-Patil-Resume.pdf',format:'A4',printBackground:true});

await b.close();})();
