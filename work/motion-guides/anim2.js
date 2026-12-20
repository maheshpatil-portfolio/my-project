const svg=document.querySelector('svg'); const NS='http://www.w3.org/2000/svg';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)); const prog=(t,a,b)=>clamp((t-a)/(b-a));
const eo=x=>1-Math.pow(1-x,3), eo5=x=>1-Math.pow(1-x,5), eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const back=x=>{const c=2.2;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const elastic=x=>x===0?0:x===1?1:Math.pow(2,-10*x)*Math.sin((x*10-.75)*2*Math.PI/3)+1;
const B=0.5; // 120 bpm
const kick=(t,from)=>{if(t<from)return 0;const d=(t-from)%B;return Math.exp(-d*9);};
const mk=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);(parent||svg).appendChild(e);return e;};
const defs=svg.querySelector('defs')||svg.insertBefore(document.createElementNS(NS,'defs'),svg.firstChild);
const bgRect=[...svg.querySelectorAll('rect')].find(r=>r.getAttribute('width')==='2000');
const BG=bgRect.getAttribute('fill')||getComputedStyle(bgRect).fill;
const els=[...svg.querySelectorAll('path,polygon,circle,rect')].filter(e=>e!==bgRect);
const bb=e=>e.getBBox();
function group(id,list,parent){const g=document.createElementNS(NS,'g');g.id=id;if(parent)parent.appendChild(g);else list[0].parentNode.insertBefore(g,list[0]);list.forEach(e=>g.appendChild(e));return g;}
function clip(id){const c=mk('clipPath',{id,clipPathUnits:'userSpaceOnUse'},defs);return mk('rect',{},c);}
function setR(r,x,y,w,h){r.setAttribute('x',x);r.setAttribute('y',y);r.setAttribute('width',Math.max(0,w));r.setAttribute('height',Math.max(0,h));}
for(const [id,sd] of [['b8',8],['b20',20],['b45',45],['b90',90]]){const f=mk('filter',{id,x:'-50%',y:'-50%',width:'200%',height:'200%'},defs);mk('feGaussianBlur',{stdDeviation:sd},f);}
// vignette + light
const rg=mk('radialGradient',{id:'vig',cx:1000,cy:1000,r:1300,gradientUnits:'userSpaceOnUse'},defs);mk('stop',{offset:'0','stop-color':'#000','stop-opacity':'0'},rg);mk('stop',{offset:'.55','stop-color':'#000','stop-opacity':'0'},rg);mk('stop',{offset:'1','stop-color':'#000','stop-opacity':'.6'},rg);
const vig=mk('rect',{width:2000,height:2000,fill:'url(#vig)'});svg.insertBefore(vig,bgRect.nextSibling);
// sheen gradient
const lg=mk('linearGradient',{id:'sheen',x1:'0',y1:'0',x2:'1',y2:'0'},defs);[[0,0],[.45,0],[.5,.55],[.55,0],[1,0]].forEach(([o,a])=>mk('stop',{offset:o,'stop-color':'#fff','stop-opacity':a},lg));
function sheen(ids,y,h){const m=mk('mask',{id:'sm',maskUnits:'userSpaceOnUse',x:0,y:0,width:2000,height:2000},defs);ids.forEach(i=>mk('use',{href:'#'+i,fill:'#fff'},m));
 const r=mk('rect',{x:-800,y,width:800,height:h,fill:'url(#sheen)',mask:'url(#sm)',transform:'skewX(-20)'});const g=mk('g',{mask:'url(#sm)'});g.appendChild(r);r.removeAttribute('mask');return r;}
const fade=mk('rect',{width:2000,height:2000,fill:'#000',opacity:0});
const world=group('world',[...svg.children].filter(c=>c!==bgRect&&c!==vig&&c!==fade&&c.tagName!=='defs'&&c.tagName!=='metadata'));
svg.appendChild(fade);
let zoom=t=>1;
function finish(t){const z=zoom(t);world.setAttribute('transform',`translate(1000 1000) scale(${z}) translate(-1000 -1000)`);fade.setAttribute('opacity',prog(t,7.4,8));}
const L={};
if(LOGO==='kiro'){
  const byX=(a,b)=>els.filter(e=>{const k=bb(e);const cx=k.x+k.width/2;return cx>=a&&cx<b;});
  L.K=group('K',byX(280,500)); L.I=group('I',byX(500,600)); L.R=group('R',byX(600,800)); L.O=group('Ow',byX(800,1050));
  L.OR=group('OR',byX(1050,1320)); L.N=group('N',byX(1320,1540)); L.E=group('E',byX(1540,1720));
  const cl=clip('cl'), cr=clip('cr'); setR(cl,0,0,1094,2000); setR(cr,1299,0,800,2000);
  const gl=group('left',[L.K,L.I,L.R,L.O]); gl.setAttribute('clip-path','url(#cl)');
  const gr=group('right',[L.N,L.E]); gr.setAttribute('clip-path','url(#cr)');
  const notch=mk('rect',{x:1189,y:892,width:15,height:54,fill:BG},L.OR);
  const glow=mk('use',{href:'#OR',filter:'url(#b45)',opacity:0}); world.insertBefore(glow,L.OR.parentNode===world?L.OR:world.firstChild);
  const halo=mk('circle',{cx:1196.67,cy:1000,r:200,fill:'#f36f21',filter:'url(#b90)',opacity:0}); world.insertBefore(halo,world.firstChild);
  const sg=mk('linearGradient',{id:'streak'},defs);[[0,'#f36f21',0],[.7,'#f36f21',.9],[1,'#fff',1]].forEach(([o,c,a])=>mk('stop',{offset:o,'stop-color':c,'stop-opacity':a},sg));
  const streak=mk('rect',{x:0,y:996,width:900,height:8,rx:4,fill:'url(#streak)',opacity:0}); world.insertBefore(streak,world.firstChild);
  const streak2=mk('rect',{x:0,y:1060,width:500,height:3,rx:2,fill:'url(#streak)',opacity:0}); world.insertBefore(streak2,world.firstChild);
  const rings=[0,1].map(()=>mk('circle',{cx:1196.67,cy:1000,r:100,fill:'none',stroke:'#f36f21','stroke-width':6,opacity:0},world));
  const sh=sheen(['left','right','OR'],880,240);
  zoom=t=>1+0.05*eio(prog(t,4,7.6))-0.12*(1-eo5(prog(t,0,1.0)))+0.035*Math.exp(-Math.max(0,t-4)*7)*(t>=4);
  window.frame=t=>{
    // light streaks on the riser
    const s1=prog(t,0.15,0.75), s2=prog(t,0.35,0.95);
    streak.setAttribute('x',-900+s1*3000);streak.setAttribute('opacity',Math.sin(s1*Math.PI));
    streak2.setAttribute('x',-500+s2*3000);streak2.setAttribute('opacity',.7*Math.sin(s2*Math.PI));
    // O rolls in, lands on the hit at 1.0
    const a=eo5(prog(t,0.25,1.0)); const x=-1500*(1-a); const rot=-(1500*(1-a))/102*57.3;
    let tf=`translate(${x} 0) rotate(${rot} 1196.67 1000)`;
    const s=prog(t,1.0,1.35); if(s>0&&s<1){const q=Math.sin(s*Math.PI)*0.09*(1-s);tf=`translate(1196.67 1102) scale(${1+q} ${1-q}) translate(-1196.67 -1102)`;}
    L.OR.setAttribute('transform',tf); notch.setAttribute('opacity',1-prog(t,1.0,1.25));
    // ripples on hits
    [[1.0,rings[0]],[4.0,rings[1]]].forEach(([h,r])=>{const p=prog(t,h,h+0.9);r.setAttribute('r',102+eo(p)*500);r.setAttribute('opacity',t>=h?(1-p)*0.8:0);r.setAttribute('stroke-width',8*(1-p)+1);});
    const pulse=kick(t,4.0)*0.35+Math.exp(-Math.abs(t-1.0)*10)*(t>=.9)+Math.exp(-Math.max(0,t-4)*6)*(t>=4);
    glow.setAttribute('opacity',clamp(0.15*(t>1)+pulse));
    halo.setAttribute('opacity',clamp(0.10*eo(prog(t,1,2))+pulse*0.4)*1);
    // letters fly out of the O on half beats
    const starts=[1.5,1.75,2.0,2.25];
    gl.querySelectorAll(':scope>g').forEach((g,i)=>{const p=back(prog(t,starts[i],starts[i]+0.45));const off=(1-p)*(1100-[300,518,625,815][i]);
      const sk=-25*(1-eo(prog(t,starts[i],starts[i]+0.45)))*(t>=starts[i]);g.setAttribute('transform',`translate(${off} 0) translate(${[389,541,695,911][i]} 1000) skewX(${sk}) translate(${-[389,541,695,911][i]} -1000)`);});
    [[L.N,2.5,240,1424],[L.E,2.75,420,1631]].forEach(([g,st,d,cx])=>{const p=back(prog(t,st,st+0.45));const sk=25*(1-eo(prog(t,st,st+0.45)))*(t>=st);g.setAttribute('transform',`translate(${-(1-p)*d} 0) translate(${cx} 1000) skewX(${sk}) translate(${-cx} -1000)`);});
    // sheen on beat 11
    const sp=eio(prog(t,5.0,5.9)); sh.setAttribute('x',-800+sp*3400);
    finish(t);
  };
}
if(LOGO==='suryana'){
  const sunEls=els.filter(e=>{const k=bb(e);return k.x<770&&k.y>850});
  const word=els.filter(e=>{const k=bb(e);return k.x>=770&&k.y<1075}).sort((a,b)=>bb(a).x-bb(b).x);
  const sub=els.filter(e=>{const k=bb(e);return k.x>=770&&k.y>=1075}).sort((a,b)=>bb(a).x-bb(b).x);
  const bands=[[1050,1140],[975,1050],[915,975],[850,915]].map(([a,b],i)=>group('band'+i,sunEls.filter(e=>{const k=bb(e);const cy=k.y+k.height/2;return cy>=a&&cy<b;})));
  const sunG=group('sun',bands); const hc=clip('hz'); setR(hc,0,0,2000,1131); sunG.setAttribute('clip-path','url(#hz)');
  const C={x:528,y:1130}; const rgr=mk('radialGradient',{id:'rayg',cx:C.x,cy:C.y,r:760,gradientUnits:'userSpaceOnUse'},defs); mk('stop',{offset:0,'stop-color':'#ffb35a','stop-opacity':.9},rgr); mk('stop',{offset:1,'stop-color':'#f47721','stop-opacity':0},rgr);
  const raysO=mk('g',{'clip-path':'url(#hz)'}); world.insertBefore(raysO,world.firstChild); const rays=mk('g',{opacity:0},raysO);
  for(let i=0;i<18;i++){const a=i*Math.PI/9;mk('polygon',{points:`${C.x},${C.y} ${C.x+760*Math.cos(a-.02)},${C.y+760*Math.sin(a-.02)} ${C.x+760*Math.cos(a+.02)},${C.y+760*Math.sin(a+.02)}`,fill:'url(#rayg)',opacity:.5},rays);}
  const glow=mk('circle',{cx:C.x,cy:C.y,r:260,fill:'#f47721',filter:'url(#b90)',opacity:0,'clip-path':'url(#hz)'}); world.insertBefore(glow,world.firstChild);
  const hl=mk('rect',{x:C.x,y:1129,width:0,height:3,fill:'#fff',opacity:.8},world);
  const letters=word.map((e,i)=>group('w'+i,[e],world)); const wc=clip('wc'); setR(wc,770,840,1000,236);
  const wG=group('word',letters,world); wG.setAttribute('clip-path','url(#wc)');
  const sG=group('sub',sub,world);
  const sh=sheen(['word','sun'],820,340);
  zoom=t=>1+0.05*eio(prog(t,4,7.6))+0.03*Math.exp(-Math.max(0,t-4)*7)*(t>=4)-0.08*(1-eo5(prog(t,0,1)));
  window.frame=t=>{
    const h=eio(prog(t,0.1,0.95)); hl.setAttribute('x',C.x-h*700);hl.setAttribute('width',h*1400*1.15);hl.setAttribute('opacity',.8*(1-prog(t,3.9,4.4)));
    [1.0,1.5,2.0,2.5].forEach((st,i)=>{const p=back(prog(t,st,st+0.42));bands[i].setAttribute('transform',`translate(0 ${(1-p)*320})`);});
    const pulse=kick(t,4.0)*0.3+Math.exp(-Math.max(0,t-2.5)*5)*(t>=2.5)*.8+Math.exp(-Math.max(0,t-4)*6)*(t>=4);
    glow.setAttribute('opacity',clamp(0.25*eo(prog(t,0.5,2.5))+pulse*.3)); glow.setAttribute('r',230+eo(prog(t,2.5,3.2))*60);
    rays.setAttribute('opacity',clamp(eo(prog(t,2.5,3.2))*0.35+pulse*.2)); rays.setAttribute('transform',`rotate(${t*4} ${C.x} ${C.y})`);
    letters.forEach((g,i)=>{const st=3.0+i*0.125;const p=back(prog(t,st,st+0.4));g.setAttribute('transform',`translate(0 ${(1-p)*240})`);});
    const r=eo5(prog(t,4.0,4.6)); sub.forEach((e,i)=>{const cx=bb(e).x;const off=(cx-1240)*0.9*(1-r);e.setAttribute('transform',`translate(${off} 0)`);e.setAttribute('opacity',r);});
    const sp=eio(prog(t,5.0,5.9)); sh.setAttribute('x',-800+sp*3600);
    finish(t);
  };
}
if(LOGO==='kesar'){
  const flame=els.filter(e=>{const k=bb(e);return k.y<700&&k.height>200&&k.width<250});
  const leaves=els.filter(e=>{const k=bb(e);return k.y>800&&k.y<900&&!flame.includes(e)});
  const word=els.filter(e=>{const k=bb(e);return k.y>1100&&k.y<1320}).sort((a,b)=>bb(a).x-bb(b).x);
  const sub=els.filter(e=>{const k=bb(e);return k.y>1350}).sort((a,b)=>bb(a).x-bb(b).x);
  const GOLD='#f5ac26';
  const outline=(list,id)=>{const g=mk('g',{id},world);list.forEach(e=>{const d=e.getAttribute('d');if(!d)return;mk('path',{d,fill:'none',stroke:GOLD,'stroke-width':4,pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1},g);});return g;};
  const fG=group('flame',flame,world), lG=group('leaves',leaves,world);
  const fO=outline(flame,'fo'), lO=outline(leaves,'lo');
  const glow=mk('use',{href:'#flame',filter:'url(#b20)',opacity:0}); world.insertBefore(glow,fG);
  const bloom=mk('ellipse',{cx:1000,cy:740,rx:180,ry:260,fill:'#f5ac26',filter:'url(#b90)',opacity:0}); world.insertBefore(bloom,world.firstChild);
  const letters=word.map((e,i)=>group('w'+i,[e],world)); const sG=group('sub',sub,world);
  // particles
  const parts=[];let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  const pg=mk('g',{}); world.insertBefore(pg,world.firstChild);
  for(let i=0;i<46;i++){parts.push({x:500+rnd()*1000,y0:1500+rnd()*600,sp:90+rnd()*160,r:2+rnd()*5,ph:rnd()*6.28,e:mk('circle',{r:3,fill:'#ffcf6a',opacity:0},pg)});}
  const sh=sheen(['word'],1130,200);
  zoom=t=>1+0.05*eio(prog(t,4,7.6))+0.025*Math.exp(-Math.max(0,t-4)*7)*(t>=4)-0.06*(1-eo5(prog(t,0,1.2)));
  window.frame=t=>{
    parts.forEach(p=>{const y=p.y0-p.sp*t*1.4;const x=p.x+Math.sin(t*1.5+p.ph)*30;p.e.setAttribute('cx',x);p.e.setAttribute('cy',y);p.e.setAttribute('r',p.r);
      p.e.setAttribute('opacity',clamp(prog(t,0,0.8)*(0.25+0.5*Math.abs(Math.sin(t*2+p.ph)))*clamp((y-300)/300)));});
    // draw leaves 0.2-1.0 (hit at 1.0), flame 1.0-2.0
    const ld=eio(prog(t,0.15,1.0)), fd=eio(prog(t,1.0,1.9));
    lO.querySelectorAll('path').forEach(p=>p.setAttribute('stroke-dashoffset',1-ld));
    fO.querySelectorAll('path').forEach(p=>p.setAttribute('stroke-dashoffset',1-fd));
    const lf=eo(prog(t,1.0,1.4)), ff=eo(prog(t,2.0,2.35));
    lG.setAttribute('opacity',lf); lO.setAttribute('opacity',(t<1?1:1-lf)*(ld>0?1:0));
    fG.setAttribute('opacity',ff); fO.setAttribute('opacity',(t<2?1:1-ff)*(fd>0?1:0));
    const fl=prog(t,2.0,8); const sc=1+0.03*Math.sin(t*11)*fl+0.02*Math.sin(t*17.3)*fl+0.12*Math.sin(prog(t,2.0,2.4)*Math.PI);
    const tf=`translate(1000 950) scale(${1/(1+(sc-1)*.5)} ${sc}) translate(-1000 -950)`; fG.setAttribute('transform',tf); glow.setAttribute('transform',tf);
    const pulse=kick(t,4.0)*0.35+Math.exp(-Math.max(0,t-2)*5)*(t>=2)+Math.exp(-Math.max(0,t-4)*6)*(t>=4);
    glow.setAttribute('opacity',clamp(0.4*ff+pulse*.6)); bloom.setAttribute('opacity',clamp(0.22*ff+pulse*.25));
    letters.forEach((g,i)=>{const st=2.5+i*0.0625;const p=eo(prog(t,st,st+0.6));g.setAttribute('opacity',p);g.setAttribute('transform',`translate(0 ${(1-p)*60})`);g.setAttribute('filter',p<.95&&p>0?'url(#b8)':'');});
    const r=eo5(prog(t,4.0,4.7)); sub.forEach(e=>{const off=(bb(e).x-1000)*0.7*(1-r);e.setAttribute('transform',`translate(${off} 0)`);e.setAttribute('opacity',r);});
    const sp=eio(prog(t,5.0,6.0)); sh.setAttribute('x',-800+sp*3200);
    finish(t);
  };
}
window.ready=true;
