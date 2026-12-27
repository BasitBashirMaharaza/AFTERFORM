(()=>{
 const root=document.querySelector('#openingShot'),stage=document.querySelector('.sequence');
 const scenery=stage.querySelector('.scenery'),[lake,metal,stone]=scenery.children;
 const hero=document.querySelector('#home'),[A,B,C]=stage.querySelectorAll('article');
 const captions=[...stage.querySelectorAll('p')],title=stage.querySelector('h2');
 const copy=captions.map(el=>el.textContent);
 const [hand,boot]=stage.querySelectorAll('.insert'),moon=stage.querySelector('.moon');
 const studio=document.querySelector('#studio');
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 captions.forEach((el,i)=>{
   el.setAttribute('aria-label',copy[i]);
   el.innerHTML='<b aria-hidden="true"></b><span aria-hidden="true"></span>';
 });
 const letters=[...title.textContent].map(c=>{
   const s=document.createElement('span');s.textContent=c;return s
 });
 title.replaceChildren(...letters);
 const times=[[0,.05],[.19,.25],[.42,.47],[.47,.53],[.68,.73],[.75,.8]];
 const clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t;
 const out=t=>1-(1-t)**3,io=t=>t<.5?4*t**3:1-4*(1-t)**3;
 function pos(el,x,y,r=''){el.style.transform='translate3d('+x+'px,'+y+'px,0) '+r}
 function size(el,w,h){el.style.width=w+'px';el.style.height=h+'px'}
 let W,H,w,h,x,y,tw,th,iw,track,p=0,target=0,last=0,frame=0;
 function layout(){
   W=stage.clientWidth; H=stage.clientHeight;track=root.offsetHeight-H;
   const portrait=W<H*.9,aw=W-(W<640?32:64),ah=H-116;
   w=portrait?aw:Math.min(aw,ah*1.5);h=portrait?Math.min(ah,w*1.3):w/1.5;
   x=(W-w)/2;y=(H-h)/2+18;
   tw=portrait?aw:Math.min(aw,ah*.72);th=Math.min(ah,tw*(portrait?1.35:1/.72));
   iw=Math.max(80,Math.min(w*(portrait?.3:.2),230));
   for(const el of [A,C])size(el,w,h);
   for(const el of [hand,boot])size(el,iw,iw*1.035);
   title.style.fontSize=Math.min(w*(portrait?.144:.105),h*.25)+'px';
   B.classList.toggle('wide',W>tw+620);
   stage.classList.toggle('portrait',portrait);
   read()
 }
 function paint(now){
   frame=0;
   const dt=Math.max(0,(now-last)/1000);last=now;
   p+=(target-p)*(1-Math.exp(-dt/.105));
   if(Math.abs(target-p)<.00008)p=target;
   else frame=requestAnimationFrame(paint);
   const intro=clamp(p/.135),t=clamp((p-.135)/.865);
   const span=(a,b,v=t)=>clamp((v-a)/(b-a));
   stage.style.visibility=p?'visible':'hidden';stage.style.background='transparent';
   hero.inert=p>.07;
   scenery.style.opacity=io(span(0,.66,intro));
   const arc=io(span(.24,.43)),gate=io(span(.51,.69));
   lake.style.opacity=.72*(1-arc);
   metal.style.opacity=.53*arc*(1-gate);
   stone.style.opacity=.84*gate;
   lake.style.transform='scale('+(1.15-.11*intro-.08*arc)+')';
   metal.style.transform='translateY('+(4-8*arc)+'%) scale('+(1.11-.08*gate)+')';
   stone.style.transform='scale('+(1.1-.1*gate+.2*span(.8,.96))+')';
   hero.classList.toggle('covered',intro>=.66);
   const flood=io(span(.88,.992));
   const radius=mix(Math.max(w,1.5*h)*.029*(1+1.6*span(.8,.93)**2),Math.hypot(W,H)*.55,flood);
   studio.inert=t<.88;
   studio.style.visibility=t<.88?'hidden':'';
   studio.style.transform=t>=.88&&target<1?'translateY('+((target-1)*track)+'px)':'';
   studio.style.clipPath=flood<1?'circle('+radius+'px at 50% '+(y+h/2)+ 'px)':'none';
   if(!p)return;
   const open=out(span(.02,.4,intro)),exit=io(span(.28,.38));
   A.style.clipPath='inset(0 0 '+(1-open)*100+'% 0)';
   pos(A,x,y-exit*(y+h+40),'rotateX('+32*exit+'deg)');
   A.style.visibility=exit===1?'hidden':'';
   A.querySelector('img').style.transform='scale('+(1.3-.18*out(span(.05,.9,intro))-.12*io(span(0,.1))+.06*span(.1,.38))+')';
   letters.forEach((el,i)=>{
     const k=out(span(.3+i*.05,.6+i*.05,intro));
     el.style.opacity=k;el.style.transform='translateY('+(1-k)*.25+'em)'
   });
   const edge=Math.min(iw*.22,x-8),slide=out(span(.07,.13));
   pos(hand,x-edge-(1-slide)*(x+iw*1.2),y+h*.5-exit*(y+h+40),'rotate('+(slide*10-12)+'deg)');
   hand.style.visibility=slide&&exit<1?'visible':'hidden';
   const face=out(span(.14,.2)),grow=io(span(.3,.42)),lift=io(span(.55,.61));
   const bw=mix(iw*1.05,tw,grow),bh=mix(iw*1.3125,th,grow);
   size(B,bw,bh);
   pos(B,mix(x+w-iw*1.05+edge+(1-face)*(x+iw*1.3),(W-tw)/2,grow),mix(y+h*.36,(H-th)/2+18,grow)-lift*(H+th)/2-70*lift,'rotate('+3*(1-grow)+'deg) rotateX('+28*lift+'deg)');
   B.style.visibility=face&&lift<1?'visible':'hidden';
   B.querySelector('img').style.transform='scale('+(2.1-1.1*grow+.05*span(.42,.55))+')';
   const rise=out(span(.6,.68)),push=span(.8,.93),z=1+1.6*push*push;
   C.style.visibility=rise?'visible':'hidden';
   pos(C,x,y+(1-rise)*(H-y+40),'rotateX('+(-18*(1-rise))+'deg)');
   const lens=C.querySelector('.lens');
   const cw=Math.max(w,1.5*h),ch=cw/1.5;
   size(lens,cw,ch);pos(lens,(w-cw)/2,(h-ch)/2,'scale('+z+')');
   moon.style.opacity=span(.61,.695);
   moon.style.transform='translateY('+(1-out(span(.61,.74)))*ch*.24+'px)';
   const k=out(span(.71,.77));
   boot.style.opacity=1-span(.8,.88);
   pos(boot,x+w-iw+edge+(1-k)*(x+iw*1.3),y+h*.44,'rotate('+(12-10*k)+'deg)');
   boot.style.visibility=k?'visible':'hidden';
   captions.forEach((el,i)=>{
     let amount=span(...times[i]);
     if(!i)amount=Math.max(amount,span(.55,1,intro));
     if((i===2||i===3)&&grow<1)amount=0;
     const n=Math.round(copy[i].length*amount);
     if(el.dataset.n!==String(n)){
       el.firstChild.textContent=copy[i].slice(0,n);
       el.lastChild.textContent=copy[i].slice(n);
       el.classList.toggle('blank',n===0);el.dataset.n=n;
       el.classList.toggle('typing',amount>0&&amount<1)
     }
   })
 }
 function read(){
   const next=clamp(-root.getBoundingClientRect().top/track);
   if(next===target&&(frame||next===1&&p===1))return;
   target=next;
   if(!frame){last=performance.now()-16;frame=requestAnimationFrame(paint)}
 }
 // Direct links should land immediately, without scrubbing through every shot.
 document.addEventListener('click',event=>{
   const link=event.target.closest('a[href="#studio"],a[href="#contact"],a[href="#openingShot"]');
   if(!link||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const destination=document.querySelector(link.hash);
   if(!destination)return;
   event.preventDefault();
   if(location.hash!==link.hash)history.pushState(null,'',link.hash);
   destination.scrollIntoView({behavior:'instant'});
   cancelAnimationFrame(frame);frame=0;
   target=p=clamp(-root.getBoundingClientRect().top/track);
   paint(performance.now());
   destination.tabIndex=-1;
   destination.focus({preventScroll:true});
 });
 new ResizeObserver(layout).observe(stage);
 addEventListener('scroll',read,{passive:true});layout()
})();
