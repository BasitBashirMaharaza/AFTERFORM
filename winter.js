// The collision map is the topmost opaque pixel in each SVG column.
(async () => {
 const home=document.querySelector('#home'),identity=home.querySelector('.identity');
 const logo=new Image(),title=identity.querySelector('h1 img');
 logo.src='symbol.svg';
 await Promise.all([logo.decode(),title.decode()]);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const toggle=document.querySelector('#snow-switch');
 let enabled=true;
 try{enabled=localStorage.getItem('afterform-snow')!=='off'}catch{}
 function reflect(){
   identity.classList.toggle('snow-off',!enabled);
   toggle.setAttribute('aria-pressed',String(enabled));
   toggle.setAttribute('aria-label',enabled?'Hide snow':'Show snow');
 }
 reflect();
 toggle.hidden=false;
 toggle.onclick=()=>{
   enabled=!enabled;
   try{localStorage.setItem('afterform-snow',enabled?'on':'off')}catch{}
   reflect();sync();
 };
 const canvas=document.createElement('canvas');
 canvas.id='flurry';
 canvas.setAttribute('aria-hidden','true');
 identity.append(canvas);
 const ctx=canvas.getContext('2d');
 const flakes=[],spray=[];
 const daylight=()=>document.documentElement.dataset.theme==='light';
 let light=daylight();
 let W=0,H=0,scale,air,raf=0,prev=0,visible=false,dirty=true;
 const surfaces=[logo,title].map((source,i)=>{
   const node=identity.querySelector(i?'h1':'.metal');
   const layer=document.createElement('canvas');
   layer.className='powder';layer.setAttribute('aria-hidden','true');
   node.append(layer);
   return {source,node,layer,ctx:layer.getContext('2d')};
 });
 function prepare(s){
   const w=s.w=s.node.clientWidth,h=s.node.clientHeight;
   if(!w||!h)return;
   s.x=s.node.offsetLeft;
   s.y=s.node.offsetTop+air;
   const mask=document.createElement('canvas');
   mask.width=w;mask.height=h;
   const m=mask.getContext('2d');
   m.drawImage(s.source,0,0,w,h);
   const pixels=m.getImageData(0,0,w,h).data;
   s.top=new Int16Array(w).fill(-100);
   s.depth=new Float32Array(w);
   s.limit=new Float32Array(w);
   for(let x=0;x<w;x++){
     for(let y=0;y<h;y++){
       if(pixels[4*(y*w+x)+3]<70)continue;
       s.top[x]=y;
       const height=Math.min(9,Math.max(3.4,h*.112));
       s.limit[x]=height*(.8+.16*Math.sin(x*.095)+.18*Math.sin(x*.31)+Math.random()*.25);
       s.depth[x]=s.limit[x]*(reduced.matches ? .85:.48+.13*Math.cos(x*.067));
       break;
     }
   }
   s.layer.width=Math.ceil(w*scale);s.layer.height=Math.ceil((h+15)*scale);
   s.ctx.setTransform(scale,0,0,scale,0,13*scale);
   frost(s);
 }
 function frost(s){
   const c=s.ctx;
   c.clearRect(0,-13,s.w,s.layer.height);
   for(let x=0;x<s.w;x++){
     const amount=s.depth[x],y=s.top[x];
     if(amount<.28)continue;
     const height=light?Math.min(11,amount*1.23+.7):amount;
     const peak=y-height;
     if(light){
       c.fillStyle='rgba(64,89,112,.58)';c.fillRect(x,peak-1.15,1.1,1.45);
     }
     c.fillStyle='rgba(42,60,81,.42)';c.fillRect(x,y,1.08,1.8);
     c.fillStyle=light?'#7592ab':'#afc4d5';c.fillRect(x,peak,1.1,height+1);
     c.fillStyle=light?'#c1d6e6':'#e5f0f7';c.fillRect(x,peak,1.1,height*.76+.35);
     c.fillStyle='#fff';c.fillRect(x,peak-.28,1.1,light?1.43:.96);
     if(x%7===1)c.fillRect(x,peak+.8,1,1);
   }
   s.changed=false;
 }
 function flake(seed){
   const z=Math.random()**2;
   return {x:Math.random()*W,y:seed?Math.random()*H:-4,vx:0,vy:0,speed:21+58*z,r:.48+1.58*z,a:.35+Math.random()*.6,phase:Math.random()*6.28};
 }
 function size(){
   scale=Math.min(devicePixelRatio,2);
   W=identity.clientWidth;air=Math.round(innerHeight*.27);
   H=identity.clientHeight+air+28;
   canvas.width=Math.ceil(W*scale);canvas.height=Math.ceil(H*scale);
   canvas.style.top=-air+'px';canvas.style.height=H+'px';
   ctx.setTransform(scale,0,0,scale,0,0);
   surfaces.forEach(prepare);
   flakes.length=spray.length=0;
   for(let j=0;j<Math.min(210,Math.max(52,W*H/2350));j++)flakes.push(flake(true));
   dirty=false;
 }
 function scatter(e){
   if(!raf||dirty||!e.isPrimary)return;
   const box=canvas.getBoundingClientRect();
   const x=(e.clientX-box.left)*W/box.width,y=(e.clientY-box.top)*H/box.height;
   const reach=e.type==='pointerdown'?80:42;
   if(x< -reach||x>W+reach||y<0||y>H+reach)return;
   for(const p of flakes){
     const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy);
     if(d<reach){p.vx=dx*3+e.movementX*2;p.vy=-80+dy}
   }
   for(const s of surfaces){
     const at=x-s.x;
     for(let i=Math.max(0,Math.floor(at-reach));i<Math.min(s.w,at+reach);i++){
       if(s.depth[i]<.25)continue;
       const py=s.y+s.top[i]-s.depth[i],d=Math.hypot(i-at,py-y);
       if(d>=reach)continue;
       if(i%2===0&&spray.length<145)spray.push({x:i+s.x,y:py,vx:(i-at)*2+Math.random()*60-30,vy:-33-Math.random()*135,a:1,r:.6+Math.random()*1.35});
       s.depth[i]*=(d/reach)**3;s.changed=true;
     }
   }
 }
 function paint(p){
   ctx.globalAlpha=p.a;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(light?1.24:1),0,Math.PI*2);
   if(light)ctx.stroke();
   ctx.fill();
 }
 function frame(now){
   if(dirty)size();
   const dt=Math.min(.04,(now-prev)*.001);prev=now;
   ctx.clearRect(0,0,W,H);
   ctx.fillStyle=light?'#fff':'#f5faff';
   ctx.strokeStyle='rgba(62,91,116,.7)';ctx.lineWidth=1.1;
   const breeze=Math.sin(now*.00092)*12;
   for(const p of flakes){
     const old=p.y;
     p.x+=dt*(breeze+14*Math.sin(now*.0018+p.phase)+p.vx);
     p.y+=dt*(p.speed+p.vy);
     p.vx*=1-4*dt;p.vy*=1-4*dt;
     let landed=false;
     for(const s of surfaces){
       const x=Math.floor(p.x-s.x);
       if(x<0||x>=s.w||s.top[x]<0)continue;
       const edge=s.y+s.top[x]-s.depth[x];
       if(old<=edge&&p.y>=edge){
         for(let i=Math.max(0,x-7);i<Math.min(s.w,x+8);i++){
           const gain=(1-Math.abs(x-i)/8)*p.r*.93;
           s.depth[i]=Math.min(s.limit[i],s.depth[i]+gain);
         }
         s.changed=landed=true;break;
       }
     }
     if(landed||p.y>H||p.x<-5||p.x>W+5){Object.assign(p,flake(false));continue}
     const alpha=p.a;p.a*=Math.min(1,p.y/55,(H-p.y)/70,p.x/24,(W-p.x)/24);
     if(p.a>0)paint(p);p.a=alpha;
   }
   for(let i=spray.length-1;i>=0;i--){
     const p=spray[i];p.vy+=397*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a-=dt*1.62;
     if(p.a<=0)spray.splice(i,1);else paint(p);
   }
   for(const s of surfaces)if(s.changed)frost(s);
   raf=requestAnimationFrame(frame);
 }
 function sync(){
   if(light!==daylight()){
     light=daylight();
     if(!dirty)surfaces.forEach(frost);
   }
   const active=enabled&&visible&&!document.hidden&&!home.classList.contains('watching')&&!document.querySelector('dialog[open],#welcome')&&!document.documentElement.classList.contains('spilling');
   if(active&&dirty)size();
   if(active&&!reduced.matches){if(!raf)raf=requestAnimationFrame(frame)}
   else {cancelAnimationFrame(raf);raf=0;ctx.clearRect(0,0,W,H)}
 }
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(identity);
 const watch=new MutationObserver(sync);
 watch.observe(home,{attributes:true,attributeFilter:['class']});
 watch.observe(document.documentElement,{attributes:true,attributeFilter:['class','data-theme']});
 watch.observe(document.body,{childList:true});
 document.querySelectorAll('dialog').forEach(d=>watch.observe(d,{attributes:true,attributeFilter:['open']}));
 const resize=new ResizeObserver(()=>{dirty=true;sync()});
 resize.observe(identity);resize.observe(home);
 reduced.addEventListener('change',()=>{dirty=true;sync()});
 document.addEventListener('visibilitychange',sync);
 for(const event of ['pointermove','pointerdown'])home.addEventListener(event,scatter,{passive:true});
})();
