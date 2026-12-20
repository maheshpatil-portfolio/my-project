const {chromium}=require('playwright');const fs=require('fs');const [,,logo,svgPath,outDir,only]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});
const svg=fs.readFileSync(svgPath,'utf8').replace(/<\?xml[^>]*\?>/,'').replace(/<metadata>[\s\S]*?<\/metadata>/,'');
const bg=(svg.match(/<rect[^>]*fill="(#[0-9a-f]+)"/i)||[])[1]||'#070808';
await p.setContent(`<style>html,body{margin:0;background:${bg};overflow:hidden}svg{width:1080px;height:1080px;display:block;transform-origin:50% 50%}</style>${svg}<script>window.LOGO='${logo}';</script><script>${fs.readFileSync(__dirname+'/anim.js','utf8')}</script>`);
await p.waitForFunction('window.ready');fs.mkdirSync(outDir,{recursive:true});
const N=180;const frames=only?only.split(',').map(Number):[...Array(N).keys()];
for(const i of frames){await p.evaluate(t=>frame(t),i/30);await p.screenshot({path:`${outDir}/f${String(i).padStart(4,'0')}.png`});}
await b.close();})();
