'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const release = window.AXI || {};
  if (release.bytes) $('windows-size').textContent = (release.bytes/1048576).toFixed(1).replace('.',',') + ' МБ';
  if (release.hash) $('windows-hash').textContent=release.hash;
  if (release.android?.bytes) $('android-size').textContent=Math.round(release.android.bytes/1024)+' КБ';
  if (release.android?.hash) $('android-hash').textContent=release.android.hash;
  function copy(id, hashId) {
    const btn=$(id), value=$(hashId); const original=btn.textContent;
    btn.addEventListener('click',async()=>{
      try { await navigator.clipboard.writeText(value.textContent); btn.textContent='Скопировано'; }
      catch { const sel=window.getSelection(); if(sel){const r=document.createRange();r.selectNodeContents(value);sel.removeAllRanges();sel.addRange(r);btn.textContent='Хэш выделен';} }
      setTimeout(()=>btn.textContent=original,1800);
    });
  }
  copy('copy-windows','windows-hash');copy('copy-android','android-hash');
  $('save').addEventListener('click',()=>{
    const text=$('note').value.trim(),status=$('feedback-status');
    if(!text){status.textContent='Добавьте описание ошибки.';$('note').focus();return;}
    const platform=$('feedback-platform').value, version=platform==='android'?(release.android?.version||'4.5'):(release.version||'4.4.5.1');
    const blob=new Blob(['AXI '+platform+' '+version+'\n'+text],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download='AXI-feedback.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);status.textContent='Описание сохранено. Прикрепите файл к баг-репорту на GitHub.';
  });
  /* A hand-built geometric sculpture of the AXI mark, not a video or editor screenshot. */
  const canvas=$('art'), fallback=$('art-fallback'),box=$('sculpture'),ctl=$('motion-control'),explodeBtn=$('explode-control');
  if(!canvas||!canvas.getContext) return;
  const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
  const W=860,H=710,reduce=matchMedia('(prefers-reduced-motion: reduce)'),coarse=matchMedia('(pointer:coarse)');
  const lite=coarse.matches||innerWidth<721||(navigator.deviceMemory&&navigator.deviceMemory<=4);
  let running=!reduce.matches&&!lite, visible=true, fram=0, last=0, time=0, tx=0,ty=0,px=0,py=0, exploded=false, spread=0;
  const poly=[[0,33],[17,3],[25,3],[42,33],[33,33],[21,12],[9,33]].map(([x,y])=>[(x-21)/8.7,(18-y)/8.7]);
  const wedge=[[14,33],[21,21],[26,29],[24,33]].map(([x,y])=>[(x-21)/8.7,(18-y)/8.7]);
  const area=p=>p.reduce((sum,v,i)=>{const a=p[(i+1)%p.length];return sum+v[0]*a[1]-a[0]*v[1]},0);
  if(area(poly)<0)poly.reverse();if(area(wedge)<0)wedge.reverse();
  const faces=[];
  function solid(p,z,depth,shift,scale,mat){
    const lo=z-depth/2,hi=z+depth/2;
    const make=zz=>p.map(([x,y])=>[x*scale+shift[0],y*scale+shift[1],zz]);
    const front=make(hi),back=make(lo);
    faces.push({v:front,mat,kind:'front',layer:z},{v:[...back].reverse(),mat,kind:'back',layer:z});
    for(let i=0;i<p.length;i++){const j=(i+1)%p.length;faces.push({v:[back[i],back[j],front[j],front[i]],mat,kind:'side',layer:z});}
  }
  const graphite={front:[72,82,94],side:[44,52,61],back:[57,65,75]};
  const titanium={front:[211,219,226],side:[123,137,151],back:[143,153,163]};
  const orange={front:[248,87,48],side:[169,44,22],back:[192,51,24]};
  const pale={front:[239,243,246],side:[157,169,180],back:[180,190,199]};
  solid(poly,-0.83,.47,[-.17,-.14],1.04,graphite);solid(wedge,-.83,.47,[-.17,-.14],1.04,graphite);
  solid(poly,-.05,.48,[.04,.02],1.0,titanium);solid(wedge,-.05,.48,[.04,.02],1.0,titanium);
  solid(poly,.74,.38,[.14,.13],.97,orange);solid(wedge,.74,.38,[.14,.13],.97,pale);
  function rotate(v,ax,ay,az){let [x,y,z]=v;let s=Math.sin(az),c=Math.cos(az);[x,y]=[x*c-y*s,x*s+y*c];s=Math.sin(ax);c=Math.cos(ax);[y,z]=[y*c-z*s,y*s+z*c];s=Math.sin(ay);c=Math.cos(ay);return [x*c+z*s,y,-x*s+z*c]}
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sub=(a,b)=>a.map((x,i)=>x-b[i]),norm=a=>{const d=Math.hypot(...a)||1;return a.map(x=>x/d)};
  const clamp=(v,l,h)=>Math.max(l,Math.min(h,v)),light=norm([-.6,.85,1.3]);
  const project=v=>{const k=8/(8-v[2]);return [W*.51+v[0]*111*k,H*.44-v[1]*111*k]};
  const rgb=(c,k)=>`rgb(${c.map(v=>Math.round(clamp(v*k,0,255))).join(',')})`;
  function draw(){
    ctx.clearRect(0,0,W,H);
    const ax=.19+.055*Math.sin(time*.7)+py*.11,ay=-.40+.085*Math.sin(time*.62)+px*.22,az=-.12+.025*Math.sin(time*.8);
    const shadow=ctx.createRadialGradient(W*.51,H*.83,12,W*.51,H*.83,255);shadow.addColorStop(0,'rgba(39,53,69,.20)');shadow.addColorStop(.52,'rgba(39,53,69,.08)');shadow.addColorStop(1,'rgba(39,53,69,0)');
    ctx.save();ctx.translate(W*.51,H*.83);ctx.scale(1,.34);ctx.translate(-W*.51,-H*.83);ctx.fillStyle=shadow;ctx.fillRect(0,0,W,H);ctx.restore();
    const surfaces=faces.map(f=>{const v=f.v.map(p=>rotate([p[0]+f.layer*spread*.46,p[1]+f.layer*spread*.16,p[2]+f.layer*spread*.78],ax,ay,az)),n=f.kind==='front'?rotate([0,0,1],ax,ay,az):f.kind==='back'?rotate([0,0,-1],ax,ay,az):norm(cross(sub(v[1],v[0]),sub(v[2],v[0])));return {...f,v,n,z:v.reduce((s,p)=>s+p[2],0)/v.length}}).filter(f=>f.n[2]>.015).sort((a,b)=>a.z-b.z);
    for(const f of surfaces){const p=f.v.map(project),dot=clamp(f.n.reduce((s,x,i)=>s+x*light[i],0),0,1),level=.68+dot*.48,c=f.mat[f.kind];const y0=Math.min(...p.map(a=>a[1])),y1=Math.max(...p.map(a=>a[1]));const g=ctx.createLinearGradient(0,y0,0,y1+.1);g.addColorStop(0,rgb(c,level*1.08));g.addColorStop(.4,rgb(c,level));g.addColorStop(1,rgb(c,level*.85));ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=g;ctx.fill();ctx.strokeStyle=f.kind==='front'?'rgba(255,255,255,.24)':'rgba(34,40,47,.16)';ctx.lineWidth=.85;ctx.stroke();}
  }
  function resize(){const r=canvas.getBoundingClientRect(),scale=clamp((r.width||W)*Math.min(devicePixelRatio||1,1.6)/W,.4,1.5);canvas.width=Math.round(W*scale);canvas.height=Math.round(H*scale);ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);draw()}
  function stop(){if(fram)cancelAnimationFrame(fram);fram=0;last=0}
  function schedule(){if(!fram&&running&&visible&&!document.hidden)fram=requestAnimationFrame(tick)}
  function tick(ts){fram=0;if(!running||!visible||document.hidden){last=0;return;}if(last)time+=Math.min(.045,(ts-last)/1000);last=ts;px+=(tx-px)*.075;py+=(ty-py)*.075;spread+=((exploded?1:0)-spread)*.11;draw();schedule()}
  function update(){ctl.setAttribute('aria-pressed',String(!running));$('motion-text').textContent=running?'Пауза':'Анимация';ctl.title=running?'Приостановить анимацию':'Включить анимацию';if(running)schedule();else stop();}
  try {canvas.hidden=false;fallback.hidden=true;ctl.hidden=false;explodeBtn.hidden=false;resize();
    ctl.addEventListener('click',()=>{running=!running;if(!running){spread=exploded?1:0;draw()}update();});
    explodeBtn.addEventListener('click',()=>{exploded=!exploded;explodeBtn.setAttribute('aria-pressed',String(exploded));explodeBtn.textContent=exploded?'Собрать':'Разобрать';if(!running){spread=exploded?1:0;draw()}else schedule();});
    if(!coarse.matches){box.addEventListener('pointermove',e=>{if(!running)return;const r=box.getBoundingClientRect();tx=clamp((e.clientX-r.left)/r.width*2-1,-1,1);ty=clamp((e.clientY-r.top)/r.height*2-1,-1,1)},{passive:true});box.addEventListener('pointerleave',()=>{tx=ty=0},{passive:true});}
    if(typeof ResizeObserver==='function')new ResizeObserver(resize).observe(box);else window.addEventListener('resize',resize,{passive:true});
    if(typeof IntersectionObserver==='function')new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)schedule();else stop()},{threshold:.1}).observe(box);
    document.addEventListener('visibilitychange',()=>document.hidden?stop():schedule());reduce.addEventListener?.('change',e=>{if(e.matches)running=false;update()});update();
  } catch(e){stop();canvas.hidden=true;fallback.hidden=false;ctl.hidden=true;explodeBtn.hidden=true;}
})();
