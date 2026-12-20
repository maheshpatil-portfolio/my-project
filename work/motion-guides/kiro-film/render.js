const {chromium}=require('playwright');const fs=require('fs');const [,,out,a,b,sub,fps,only]=process.argv;
(async()=>{const br=await chromium.launch();const p=await br.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/film-built.html');await p.waitForFunction('window.ready');await p.evaluate(()=>document.fonts.ready);
fs.mkdirSync(out,{recursive:true});const F=+fps,SB=+sub;
const list=only?only.split(',').map(Number):[...Array(+b-+a).keys()].map(i=>i+ +a);
for(const i of list){for(let s=0;s<SB;s++){await p.evaluate(([t,fi])=>frame(t,fi),[(i+s*0.5/SB)/F,i]);await p.screenshot({path:`${out}/f${String(i).padStart(5,'0')}_${s}.jpg`,type:'jpeg',quality:92});}}
await br.close();})();
