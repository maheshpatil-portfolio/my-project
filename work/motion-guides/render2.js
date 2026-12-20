const {chromium}=require('playwright');const fs=require('fs');const [,,logo,svgPath,outDir,only]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});
const svg=fs.readFileSync(svgPath,'utf8').replace(/<\?xml[^>]*\?>/,'').replace(/<metadata>[\s\S]*?<\/metadata>/,'');
await p.setContent(`<style>html,body{margin:0;background:#000;overflow:hidden}svg{width:1080px;height:1080px;display:block}</style>${svg}<script>window.LOGO='${logo}';</script><script>${fs.readFileSync(__dirname+'/anim2.js','utf8')}</script>`);
await p.waitForFunction('window.ready');fs.mkdirSync(outDir,{recursive:true});
const FPS=60,SUB=4,N=8*FPS;const frames=only?only.split(',').map(Number):[...Array(N).keys()];
for(const i of frames){for(let s=0;s<SUB;s++){await p.evaluate(t=>frame(t),(i+s*0.5/SUB)/FPS);await p.screenshot({path:`${outDir}/f${String(i).padStart(4,'0')}_${s}.jpg`,type:'jpeg',quality:95});}}
await b.close();})();
