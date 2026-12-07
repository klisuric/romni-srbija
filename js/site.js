(()=>{
  try{history.scrollRestoration='manual'}catch(e){}
  // header state without scroll listeners
  const hdr=document.getElementById('hdr');
  const sentinel=document.createElement('div');sentinel.style.cssText='position:absolute;top:0;height:40px;width:1px';document.body.prepend(sentinel);
  new IntersectionObserver(([e])=>hdr.classList.toggle('stuck',!e.isIntersecting)).observe(sentinel);
  // mobile menu
  const nav=document.getElementById('nav'),menu=document.getElementById('menu');
  menu.addEventListener('click',()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
  // reveal
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -60px 0px'});
  document.querySelectorAll('.rv').forEach(el=>io.observe(el));

  /* ---------- cross-stitch ornaments ---------- */
  const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const COL={red:'#cf1f2e',gold:'#e3a72f',pink:'#d6336c',blue:'#1d3e92',green:'#1b7543',ink:'#161515',white:'#f4f1ea',paper:'#f2f1ee'};
  const lite=(hex,a)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;return`rgb(${Math.round(r+(255-r)*a)},${Math.round(g+(255-g)*a)},${Math.round(b+(255-b)*a)})`};
  function sew(cv,cols,rows,cells,o={}){const dpr=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
    cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);const c=cv.getContext('2d');c.scale(dpr,dpr);
    const s=o.cell||Math.min(w/cols,h/rows),ox=o.ox??(w-cols*s)/2,oy=o.oy??(h-rows*s)/2;
    const one=p=>{const x=ox+p.x*s,y=oy+p.y*s,a=s*.2,b=s*.8;c.lineCap='round';c.lineWidth=Math.max(1,s*.3);
      c.strokeStyle='rgba(0,0,0,.2)';c.beginPath();c.moveTo(x+a+.6,y+a+.9);c.lineTo(x+b+.6,y+b+.9);c.moveTo(x+b+.6,y+a+.9);c.lineTo(x+a+.6,y+b+.9);c.stroke();
      c.strokeStyle=p.c;c.beginPath();c.moveTo(x+a,y+a);c.lineTo(x+b,y+b);c.stroke();
      c.strokeStyle=lite(p.c,.25);c.beginPath();c.moveTo(x+b,y+a);c.lineTo(x+a,y+b);c.stroke()};
    if(RM||!o.animate){cells.forEach(one);return}
    const ord=o.order?cells.slice().sort(o.order):cells,dur=o.dur||1400,t0=performance.now();let i=0;
    const step=t=>{const k=Math.min(1,(t-t0)/dur),n=Math.floor(ord.length*(1-Math.pow(1-k,2)));for(;i<n;i++)one(ord[i]);if(k<1)requestAnimationFrame(step);else for(;i<ord.length;i++)one(ord[i])};requestAnimationFrame(step)}
  const ICON={
    rose:["....XXXXX....","..XX.....XX..",".X..XXXXX..X.",".X.X.....X.X.","X..X.XXX.X..X","X..X.X.X.X..X","X..X..XX.X..X",".X..X...X..X.",".X...XXX...X.","..XX.....XX..","....XXXXX....","....GX.XG....","..GGG...GGG.."],
    star:["......X......",".....XXX.....","..X.XXXXX.X..","..XXX.X.XXX..","..XX.XXX.XX..",".XX.XX.XX.XX.","XXXXX...XXXXX",".XX.XX.XX.XX.","..XX.XXX.XX..","..XXX.X.XXX..","..X.XXXXX.X..",".....XXX.....","......X......"],
    woman:[".....XXX.....","....XXXXX....","....XXXXX....",".....XXX.....","...XXXXXXX...","..X.XXXXX.X..","..X.XXXXX.X..","....XXXXX....","...XXXXXXX...","..XXXXXXXXX..",".XXXXXXXXXXX.","XXXXXXXXXXXXX","....X...X...."],
    book:[".............",".XXXXX.XXXXX.",".X...X.X...X.",".X.X.X.X.X.X.",".X...XXX...X.",".X.X.X.X.X.X.",".X...X.X...X.",".X.X.XXX.X.X.",".X...X.X...X.",".XXXXXXXXXXX.","..XXXXXXXXX..",".............","............."]};
  function icon(n,col){const out=[];ICON[n].forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='X')out.push({x,y,c:col});else if(ch==='G')out.push({x,y,c:COL.green})}));return out}
  function band(cols,rows,pal,line,mid){const out=[],m=Math.floor(rows/2),SEG=14;
    for(let x=0;x<cols;x++){const k=Math.floor(x/SEG),col=pal[k%pal.length],gap=x%SEG===SEG-1;
      out.push({x,y:0,c:line});out.push({x,y:rows-1,c:line});
      if(x%2===0){out.push({x,y:2,c:mid});out.push({x,y:rows-3,c:mid})}
      if(!gap)for(let y=m-1;y<=m+1;y++)out.push({x,y,c:col})}
    return out}
  function render(cv,anim){const t=cv.dataset.st;
    if(t==='icon')sew(cv,13,13,icon(cv.dataset.i,COL[cv.dataset.c||'red']),{animate:anim,dur:900,order:(a,b)=>a.y-b.y});
    else if(t==='band'){const s=cv.clientWidth<600?4:5,rows=Math.floor(cv.clientHeight/s)|1,cols=Math.floor(cv.clientWidth/s),pal=(cv.dataset.pal||'red,gold').split(',').map(k=>COL[k]),dk=cv.dataset.dark;
      sew(cv,cols,rows,band(cols,rows,pal,dk?COL.gold:COL.ink,dk?COL.white:COL.gold),{cell:s,animate:anim,dur:1500,order:(a,b)=>a.x-b.x})}}
  const cvs=[...document.querySelectorAll('canvas[data-st]')],done=new WeakSet();
  const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!done.has(e.target)){done.add(e.target);render(e.target,true);sio.unobserve(e.target)}}),{threshold:.25});
  cvs.forEach(cv=>sio.observe(cv));
  let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>cvs.forEach(cv=>{if(done.has(cv))render(cv,false)}),200)});
  /* ---------- photo reel ---------- */
  const PH=[['fb_teacher','Radionica u školi',0],['art18','Žene na okupu',1],['fb_dresses','Nošnje za nastup',0],['art16','Ples',1],['fb_women','Romkinje na konferenciji',0],['art02','Muzika na slavlju',1],['fb_bag','Ranac Romni',0],['art12','Smeh',1],['fb_vlada','Prijem u Vladi Hrvatske',0],['art05','Svadba',1],['art01','Slavlje',1],['art21','Praznik',1]];
  const tr=document.getElementById('track');if(tr){const html=PH.map(p=>`<figure><img class="${p[2]?'bw':''}" src="img/${p[0]}.webp" alt="${p[1]}" loading="lazy"></figure>`).join('');tr.innerHTML=html+html.replace(/alt="[^"]*"/g,'alt="" aria-hidden="true"');}

  /* ---------- gallery: filters + lightbox ---------- */
  const mas=document.getElementById('masonry');
  if(mas){
    const items=[...mas.querySelectorAll('.gi')],chips=[...document.querySelectorAll('.chip')];
    chips.forEach(c=>c.addEventListener('click',()=>{const f=c.dataset.f;chips.forEach(x=>{const on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
      items.forEach(it=>{const show=f==='sve'||it.dataset.cat===f;it.hidden=!show;if(show)it.classList.add('in')})}));
    const lb=document.getElementById('lb'),img=document.getElementById('lbimg'),cap=document.getElementById('lbcap');let cur=0;
    const vis=()=>items.filter(i=>!i.hidden);
    const show=i=>{const v=vis();cur=(i+v.length)%v.length;const im=v[cur].querySelector('img');img.src=im.src;img.alt=im.alt;cap.textContent=im.alt};
    items.forEach(it=>it.querySelector('.gopen').addEventListener('click',()=>{show(vis().indexOf(it));lb.showModal()}));
    document.getElementById('lbx').onclick=()=>lb.close();
    document.getElementById('lbp').onclick=()=>show(cur-1);
    document.getElementById('lbn').onclick=()=>show(cur+1);
    lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
    lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
  }
  /* ---------- contact form -> mailto ---------- */
  const cf=document.getElementById('cform');
  if(cf){cf.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(cf),err=document.getElementById('cerr');
    const ok=d.get('ime').trim()&&/^\S+@\S+\.\S+$/.test(d.get('email'))&&d.get('poruka').trim();
    cf.querySelectorAll('[required]').forEach(f=>f.setAttribute('aria-invalid',!f.value.trim()||(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(f.value))));
    err.hidden=!!ok;if(!ok)return;
    const body=`${d.get('poruka')}\n\n${d.get('ime')}\n${d.get('email')}`;
    location.href=`mailto:romnisrbija@gmail.com?subject=${encodeURIComponent('[Sajt] '+d.get('tema'))}&body=${encodeURIComponent(body)}`})}
})();
/* floating hearts in the closer */
(()=>{const box=document.getElementById('hearts');if(!box||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const C=['#e3a72f','#d6336c','#cf1f2e','#f4f1ea','#ff8fb6','#3f7be0'];let on=false,t=null;
const make=(pre)=>{const h=box.clientHeight;const d=document.createElement('i');d.className='ht';const s=18+Math.random()*30;
d.style.cssText=`left:${Math.random()*96}%;bottom:${25+Math.random()*30}%;--s:${s}px;--t:${5+Math.random()*4}s;--h:${h*.45+Math.random()*h*.25}px`;if(pre===true)d.style.animationDelay=(-Math.random()*4)+'s';
d.innerHTML=`<svg viewBox="-24 -8 48 48"><path d="M0 8C-6-6-24-2-22 12-20 24 0 34 0 38 0 34 20 24 22 12 24-2 6-6 0 8Z" fill="${C[Math.floor(Math.random()*C.length)]}"/></svg>`;
d.querySelector('svg').style.animationDelay=(-Math.random()*2.6)+'s';box.appendChild(d);d.addEventListener('animationend',e=>{if(e.target===d)d.remove()})};
new IntersectionObserver(([e])=>{on=e.isIntersecting;clearInterval(t);if(on){for(let i=0;i<14;i++)make(true);t=setInterval(()=>make(),420)}}).observe(box.parentElement);
box.parentElement.addEventListener('click',e=>{if(e.target.closest('a'))return;for(let i=0;i<5;i++)setTimeout(make,i*80)})})();
