// Runs in page. window.LOGO set; SVG inline as #logo.
const svg=document.querySelector('svg'); const NS='http://www.w3.org/2000/svg';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const prog=(t,a,b)=>clamp((t-a)/(b-a));
const eo=x=>1-Math.pow(1-x,3), eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const back=x=>{const c=1.7;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const els=[...svg.querySelectorAll('path,polygon,circle,rect')].filter(e=>e.getAttribute('width')!=='2000');
const bb=e=>e.getBBox();
function group(id,list){const g=document.createElementNS(NS,'g');g.id=id;list[0].parentNode.insertBefore(g,list[0]);list.forEach(e=>g.appendChild(e));return g;}
function clip(id){let d=svg.querySelector('defs')||svg.insertBefore(document.createElementNS(NS,'defs'),svg.firstChild);
 const c=document.createElementNS(NS,'clipPath');c.id=id;c.setAttribute('clipPathUnits','userSpaceOnUse');const r=document.createElementNS(NS,'rect');c.appendChild(r);d.appendChild(c);return r;}
function setR(r,x,y,w,h){r.setAttribute('x',x);r.setAttribute('y',y);r.setAttribute('width',Math.max(0,w));r.setAttribute('height',Math.max(0,h));}
const L={};
if(LOGO==='kiro'){
  const byX=(a,b)=>els.filter(e=>{const k=bb(e);const cx=k.x+k.width/2;return cx>=a&&cx<b;});
  L.K=group('K',byX(280,500)); L.I=group('I',byX(500,600)); L.R=group('R',byX(600,800)); L.O=group('Ow',byX(800,1050));
  L.OR=group('OR',byX(1050,1320)); L.N=group('N',byX(1320,1540)); L.E=group('E',byX(1540,1720));
  // left letters revealed by clip that ends at O's left edge; right letters by clip starting at O's right edge
  const cl=clip('cl'), cr=clip('cr'); setR(cl,0,0,1094,2000); setR(cr,1299,0,800,2000);
  const gl=group('left',[L.K,L.I,L.R,L.O]); gl.setAttribute('clip-path','url(#cl)');
  const gr=group('right',[L.N,L.E]); gr.setAttribute('clip-path','url(#cr)');
  // notch on the orange O so the roll is visible
  const notch=document.createElementNS(NS,'rect'); notch.setAttribute('x',1190);notch.setAttribute('y',893);notch.setAttribute('width',13);notch.setAttribute('height',52);notch.setAttribute('fill','#070808');L.OR.appendChild(notch);L.notch=notch;
  window.frame=t=>{
    const a=eo(prog(t,0.2,1.5)); const x=-1400*(1-a); const rot=-((1-a)*1400)/102*57.3;
    L.OR.setAttribute('transform',`translate(${x} 0) rotate(${rot} 1196.67 1000)`);
    L.notch.setAttribute('opacity',1-prog(t,1.4,1.7));
    // squash on landing
    const s=prog(t,1.45,1.8); const sq=Math.sin(s*Math.PI)*0.06;
    if(s>0&&s<1) L.OR.setAttribute('transform',`translate(1196.67 1102) scale(${1+sq} ${1-sq}) translate(-1196.67 -1102)`);
    const b=eo(prog(t,1.55,2.5)), c=eo(prog(t,1.75,2.6));
    gl.querySelectorAll(':scope>g').forEach((g,i)=>{const p=eo(prog(t,1.55+i*0.08,2.45+i*0.08));g.setAttribute('transform',`translate(${(1-p)*(1100-[300,518,625,815][i])} 0)`)});
    L.N.setAttribute('transform',`translate(${-(1-c)*240} 0)`); L.E.setAttribute('transform',`translate(${-(1-eo(prog(t,1.85,2.7)))*420} 0)`);
    // final gentle push-in
    svg.style.transform=`scale(${1+0.03*eio(prog(t,2.6,6))})`;
  };
}
if(LOGO==='suryana'){
  const sunEls=els.filter(e=>{const k=bb(e);return k.x<770&&k.y>850});
  const word=els.filter(e=>{const k=bb(e);return k.x>=770&&k.y<1075});
  const sub=els.filter(e=>{const k=bb(e);return k.x>=770&&k.y>=1075});
  const bands=[[1050,1140],[975,1050],[915,975],[850,915]].map(([a,b],i)=>group('band'+i,sunEls.filter(e=>{const k=bb(e);const cy=k.y+k.height/2;return cy>=a&&cy<b;})));
  const sunG=group('sun',bands); const hc=clip('hz'); setR(hc,250,600,560,531); sunG.setAttribute('clip-path','url(#hz)');
  const wG=group('word',word); const wc=clip('wc'); wG.setAttribute('clip-path','url(#wc)');
  const subs=sub.sort((a,b)=>bb(a).x-bb(b).x); const sG=group('sub',subs);
  window.frame=t=>{
    bands.forEach((g,i)=>{const p=back(prog(t,0.3+i*0.22,1.1+i*0.22));g.setAttribute('transform',`translate(0 ${(1-p)*300})`);});
    const w=eio(prog(t,1.5,2.5)); setR(wc,770,850,w*960,260);
    wG.setAttribute('transform',`translate(${(1-eo(prog(t,1.5,2.6)))*-40} 0)`);
    subs.forEach((e,i)=>{const p=eo(prog(t,2.3+i*0.05,3.0+i*0.05));e.setAttribute('opacity',p);e.setAttribute('transform',`translate(0 ${(1-p)*25})`);});
    svg.style.transform=`scale(${1+0.03*eio(prog(t,2.6,6))})`;
  };
}
if(LOGO==='kesar'){
  const flame=els.filter(e=>{const k=bb(e);return k.y<700&&k.height>200&&k.width<250});
  const leaves=els.filter(e=>{const k=bb(e);return k.y>800&&k.y<900&&!flame.includes(e)});
  const word=els.filter(e=>{const k=bb(e);return k.y>1100&&k.y<1320});
  const sub=els.filter(e=>{const k=bb(e);return k.y>1350}).sort((a,b)=>bb(a).x-bb(b).x);
  const fG=group('flame',flame), lG=group('leaves',leaves), wG=group('word',word), sG=group('sub',sub);
  const fc=clip('fc'), lc=clip('lc'); fG.setAttribute('clip-path','url(#fc)'); lG.setAttribute('clip-path','url(#lc)');
  window.frame=t=>{
    const l=eio(prog(t,0.2,1.3)); setR(lc,1000-l*360,780,l*720,330);
    const f=eio(prog(t,1.0,2.0)); setR(fc,900,940-f*420,200,f*420+10);
    // flicker after lit
    const fl=prog(t,2.0,6); const sc=1+0.025*Math.sin(t*9)*fl+0.04*Math.sin(prog(t,1.9,2.3)*Math.PI);
    fG.setAttribute('transform',`translate(1000 950) scale(${1/(1+(sc-1)*.4)} ${sc}) translate(-1000 -950)`);
    const w=eo(prog(t,2.0,3.0)); wG.setAttribute('opacity',w); wG.setAttribute('transform',`translate(0 ${(1-w)*40})`);
    sub.forEach((e,i)=>{const p=eo(prog(t,2.7+i*0.04,3.4+i*0.04));e.setAttribute('opacity',p);});
    svg.style.transform=`scale(${1+0.03*eio(prog(t,2.6,6))})`;
  };
}
window.ready=true;
