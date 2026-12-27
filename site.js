const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], on=(s,f)=>$(s).onclick=f;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mail='hello@afterform.studio';
const projects=[
 [['Nothing Headphone (1)','00:38',1],['Google Fitbit Air','00:42',0],['AirTag','00:40',2],['Pharos Network','00:34',3]],
 [['Kashmir Handicrafts','kashmirhandicraft',0],['Prosper Atlas','prosper-atlas-echoplex',1],['Proxima','proxima-byecho',2]]
];
function play(i){
 if(!window.AFTERFORM_MEDIA.enabled){pendingFilm(projects[0][i][0]);return}
 const item=projects[0][i];
 const title=item[0];
 show('<video controls autoplay playsinline src="'+('film'+item[2])+'.mp4"></video><div class="controls"><span>'+title+'</span><button id="next">Next film <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="icons.svg#right"/></svg></button></div>',title);
 on('#next',()=>play((i+1)%4));
}
const obs=new IntersectionObserver(rows=>rows.forEach(r=>{if(r.isIntersecting){r.target.classList.add('in');obs.unobserve(r.target)}}),{rootMargin:'50px'});
all('.line').forEach(e=>{e.classList.add('reveal');obs.observe(e)});
function menu(open){$('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=open?"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><use href=\"icons.svg#close\"/></svg>":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><use href=\"icons.svg#menu\"/></svg>";scrollPage()}
on('#menu',()=>menu(!$('header').classList.contains('open')));
all('header a').forEach(a=>a.onclick=()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const head=$('header');
function scrollPage(){head.classList.toggle('dark',scrollY>45||head.classList.contains('open'))}
addEventListener('scroll',scrollPage,{passive:true});scrollPage();
new IntersectionObserver(([entry])=>$('#home').classList.toggle('off',!entry.isIntersecting)).observe($('#home'));
const popup=$('#popup'),content=$('#content');
on('#closeBtn',()=>popup.close());popup.onclick=e=>{if(e.target===popup)popup.close()};
popup.onclose=()=>{content.replaceChildren()};
function show(html,title){stopPreview();menu(false);content.innerHTML=html;popup.setAttribute('aria-label',title);if(!popup.open)popup.showModal()}
const services=['Launch films','Web design','Development'];
window.afterformPlayFilm=play;
async function copyMail(b){try{await navigator.clipboard.writeText(mail);b.textContent='Copied';setTimeout(()=>b.textContent='Copy email',1800)}catch{window.prompt('Copy email',mail)}}
on('#copyMain',e=>copyMail(e.currentTarget));
all('[data-talk]').forEach(b=>b.onclick=()=>{
 show('<div class="brief"><div class="seal"><img src="symbol.svg" alt=""><img src="type.svg" alt="Afterform"></div><small>Studio enquiries</small><h2>Let’s talk.</h2><p>What do you have in mind?</p><div class="choices">'+services.map(s=>'<button aria-pressed="false">'+s+'</button>').join('')+'</div><textarea aria-label="Project details" placeholder="Your project, timeline or a question…" rows="3"></textarea><div class="send"><button id="copy">'+mail+'</button><a id="compose" class="pill">Open email <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="icons.svg#diagonal"/></svg></a></div></div>','Contact Afterform');
 const update=()=>{const topics=all('.choices [aria-pressed=true]').map(b=>b.textContent).join(' + ');$('#compose').href='mailto:'+mail+'?subject='+encodeURIComponent(topics||'Project enquiry')+'&body='+encodeURIComponent('Hello Afterform,\n\n'+$('textarea').value)};
 all('.choices button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');update()});
 $('textarea').oninput=update; if(b.dataset.topic){const choice=all('.choices button').find(choice=>choice.textContent===b.dataset.topic);choice?.setAttribute('aria-pressed','true')} update();$('#copy').title='Copy email';
 on('#copy',async e=>{let b=e.currentTarget;await copyMail(b);setTimeout(()=>b.textContent=mail,1820)})
});
on('#reel',()=>premiere());
const vcard=['BEGIN:VCARD','VERSION:3.0','N:Afterform;;;;','FN:Afterform','ORG:Afterform','EMAIL;TYPE=WORK:'+mail,'END:VCARD',''].join('\r\n');
$('#save').href=URL.createObjectURL(new Blob([vcard],{type:'text/vcard'}));
(function welcome(){
 const curtain=$('#welcome'),space=$('#cipher');
 let played=false;
 try{played=sessionStorage.getItem('afterform-flicker')==='1'}catch{}
 if((played&&!document.referrer.endsWith("/tools/")&&performance.getEntriesByType("navigation")[0]?.type!=="reload")||reduce||location.hash||scrollY>20){curtain.remove();return}
 document.body.classList.add('opening');
 curtain.addEventListener('wheel',event=>event.preventDefault(),{passive:false});
 const bounds=[0,13,25,38,50,63.1,76,89,103,117.4];
 const chars='01/#<+>7=×[]%';
 const slots=Array.from('AFTERFORM',(_,i)=>{
 const glyph=document.createElement('b'),slice=document.createElement('img');
 glyph.style.left=(bounds[i]+bounds[i+1])*50/117.4+'%';
 slice.src='type.svg';slice.alt='';
 slice.style.clipPath='inset(0 '+(100-bounds[i+1]*100/117.4)+'% 0 '+bounds[i]*100/117.4+'%)';
 space.append(glyph,slice);return {glyph,slice}
 });
 let frame,last=-1,done=false;
 const montage=document.createElement('span'),lock=document.createElement('span');
 montage.className='montage';lock.className='lockup';
 curtain.prepend(montage);curtain.append(lock);
 lock.innerHTML='<img src="symbol.svg" alt="">';lock.append(space);
 // Original snapcn Logo Flicker plates, in the supplied order.
 const plates=Array.from({length:8},(_,i)=>{
   const img=new Image();img.alt='';img.decoding='async';
   img.src='visions/cut'+i+(i<2?'.webp':'.jpg');montage.append(img);return img
 });

 // Cut on the subject, with a longer opening and a final landscape hold.
 const cuts=[
   // start (ms), plate, focal point
   [0,0,56,52],[435,5,48,41],[760,1,52,56],[1040,2,49,36],
   [1270,3,41,46],[1460,6,54,39],[1620,4,56,36],[1760,7,50,52]
 ];
 for(const [,i,x,y] of cuts)plates[i].style.objectPosition=x+'% '+y+'%';

 function iris(){
   const mark=lock.firstChild.getBoundingClientRect();
   const x=mark.left+mark.width/2,y=mark.top+mark.height/2;
   // Use the same silhouette and aspect ratio as the navbar symbol.
   montage.style.mask='url(symbol.svg) '+x+'px '+y+'px / '+mark.width+'px auto no-repeat';
   const frames=Array.from({length:37},(_,i)=>{
     const p=i/36,w=mark.width+(Math.max(innerWidth,innerHeight)*3-mark.width)*(1-p)**3;
     return {maskSize:w+'px '+(w*28/48)+'px',maskPosition:(x-w/2)+'px '+(y-w*14/48)+'px'};
   });
   montage.animate(frames,{duration:650,fill:'forwards'});
 }
 const preload=[...plates,lock.firstChild].map(img=>img.decode().catch(()=>{}));
 let shown=-1,start,closing=false,ready=false;
 function prepareLanding(){
   ready=true;
   // Retire the mask and nine coded slices during the final logo hold.
   const word=slots[0].slice;
   word.style.clipPath='none';
   word.style.opacity=1;
   space.replaceChildren(word);
   montage.remove();
   curtain.classList.add('ready');
 }
 function finish(dock=false){
 if(done)return;done=true;cancelAnimationFrame(frame);
 try{sessionStorage.setItem('afterform-flicker','1')}catch{}

 const release=()=>{
   document.removeEventListener('keydown',key);
   document.body.classList.remove('opening');
   curtain.remove();
 };
 if(dock!==true){release();return}
 if(!ready)prepareLanding();
 lock.style.opacity=1;
 const brand=document.querySelector('header .brand');
 const bendWidth=space.getBoundingClientRect().width*.24;
 const land=(el,target)=>{
   const a=el.getBoundingClientRect(),b=target.getBoundingClientRect();
   const dx=b.x+b.width/2-a.x-a.width/2,dy=b.y+b.height/2-a.y-a.height/2;
   const ratio=b.width/a.width;
   // Clear the shrinking wordmark before settling beside it.
   const bend=el===lock.firstChild ? bendWidth : 0;
   const path=Array.from({length:21},(_,i)=>{
     const t=i/20,arc=4*t*(1-t)*bend;
     return {transform:`translate(${dx*t-arc}px,${dy*t-arc*.12}px) scale(${1+(ratio-1)*t})`};
   });
   return new Animation(new KeyframeEffect(el,path,
     {duration:990,easing:'cubic-bezier(.7,0,.16,1)',fill:'forwards'}),document.timeline)
 };
 curtain.onclick=release;
 const flights=[land(lock.firstChild,brand.querySelector('img')),land(space,brand.querySelector('span'))];
 const identity=document.querySelector('#home .identity');
 const entrance=identity.getAnimations({subtree:true}).filter(a=>a instanceof CSSAnimation && a.playState==='paused');
 curtain.classList.add('docking');
 // Start the existing entrance as the traveling mark clears the hero.

 for(const animation of flights)animation.play();
 for(const animation of entrance){
   animation.effect.updateTiming({fill:'backwards',delay:animation.effect.getTiming().delay+460});
   animation.play();
 }
 Promise.allSettled(flights.map(a=>a.finished)).then(release);
 }
 function key(e){
   if(['Escape','Enter',' ','Tab'].includes(e.key))curtain.click();
   else if(['ArrowDown','ArrowUp','PageUp','PageDown','Home','End'].includes(e.key))e.preventDefault();
 }
 document.addEventListener('keydown',key);
 curtain.onclick=finish;
 function tick(now){
 const t=Math.max(0,now-start);
 if(t>=3380)return finish(true);
 if(t>=3100){
   if(!ready)prepareLanding();
   frame=requestAnimationFrame(tick);
   return;
 }
 const fade=Math.min(1,Math.max(0,(t-2470)/300));
 montage.style.opacity=1-fade;lock.style.opacity=fade;
 const next=cuts.findLast(([at,i])=>at<=t&&plates[i].naturalWidth)?.[1];
 if(next!==undefined&&next!==shown&&!closing){
   plates[shown]?.classList.remove('exposed');
   plates[next].classList.add('exposed');shown=next;
 }
 if(t>=2060&&!closing){closing=true;iris()}
 if(Math.floor(t/58)!==last){
 last=Math.floor(t/58);
 slots.forEach(({glyph,slice},i)=>{
 if(t>=2510+i*52){glyph.style.opacity=0;slice.style.opacity=1}
 else glyph.textContent=chars[(last*5+i*7)%chars.length];
 })
 }
 frame=requestAnimationFrame(tick)
 }
 Promise.race([Promise.all(preload),new Promise(resolve=>setTimeout(resolve,850))]).then(()=>{
   if(done)return;
   start=performance.now();

   tick(start)
 });
})();
function premiere(){
 if(!window.AFTERFORM_MEDIA.enabled){pendingFilm('Afterform');return}
 stopPreview();menu(false);
 const dialog=$('#cinema'),film=$('#feature');
 if(!film.hasAttribute('src'))film.src=film.dataset.src;dialog.showModal();film.currentTime=0;
 film.play().catch(err=>{if(err.name!=='AbortError'&&dialog.open){dialog.close();location.href=film.src}})
}
const cinema=$('#cinema'),feature=$('#feature');
cinema.onclick=()=>cinema.close();
feature.onended=()=>cinema.close();
cinema.onclose=()=>{feature.pause();feature.currentTime=0};
const hero=$('#home'),trigger=$('#reel'),teaser=$('#teaser');
function decode(){
 if(reduce)return;
 const line=$('h1'),symbols='@7×#AF_+>0',slot=document.createElement('span');
 slot.className='decrypt';slot.setAttribute('aria-hidden','true');line.append(slot);
 const bounds=[0,13,25,38,50,63.1,76,89,103,117.4];
 const pieces=Array.from('AFTERFORM',(_,i)=>{
  const el=document.createElement('b');el.style.left=(bounds[i]+bounds[i+1])*50/117.4+'%';slot.append(el);return el
 });
 const logo=line.querySelector('img');let last=-1;
 const began=performance.now();
 function move(ms){
  const t=ms-began,k=Math.floor(t/51);
  if(t>=1280){slot.remove();logo.style.clipPath='';return}
  if(k!==last){
   last=k;let count=Math.min(9,Math.max(0,Math.floor((t-180)/100)+1));
   logo.style.clipPath='inset(0 '+(100-bounds[count]*100/117.4)+'% 0 0)';
   pieces.forEach((b,j)=>b.textContent=j<count?'':symbols[(j*7+k*3)%symbols.length])
  }
  requestAnimationFrame(move)
 }
 move(began);
}
if(!$('#welcome'))decode();
let hoverLive=false;
function stopPreview(){
 hoverLive=false;hero.classList.remove('watching');teaser.pause()
}
function peek(){
 if(!window.AFTERFORM_MEDIA.enabled)return;
 if(reduce||cinema.open||popup.open||hoverLive||document.hidden)return;
 hoverLive=true;
 if(!teaser.hasAttribute('src'))teaser.src='teaser.mp4';
 teaser.muted=true;teaser.currentTime=0;
 teaser.play().then(()=>{if(hoverLive)hero.classList.add('watching')}).catch(stopPreview)
}
trigger.onpointerenter=e=>{if(e.pointerType==='mouse')peek()};
trigger.onpointerleave=e=>{
 if(!hero.classList.contains('watching')||!hero.contains(e.relatedTarget))stopPreview()
};
trigger.onblur=stopPreview;
hero.onpointerleave=stopPreview;
teaser.onclick=premiere;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hoverLive)stopPreview()});
trigger.onfocus=()=>{if(trigger.matches(':focus-visible'))peek()};
document.addEventListener('visibilitychange',stopPreview);
addEventListener('scroll',()=>{if(hoverLive&&scrollY>50)stopPreview()},{passive:true});
$('a.brand').addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();
 history.scrollRestoration='manual';
 history.replaceState(null,'',location.pathname+location.search);
 scrollTo({top:0,behavior:'instant'});
 location.reload()
});
function pendingFilm(title){show('<div class="brief"><div class="seal"><img src="symbol.svg" alt=""><img src="type.svg" alt="Afterform"></div><h2>'+title+'</h2><p>Film coming soon.</p></div>',title)}
(function layerHandoff(){
 const page=document.getElementById('homepage'),hero=document.getElementById('openingShot');
 if(!page||!hero||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let pending=false;
 function paint(){
   pending=false;if(page.hidden)return;
   const h=document.documentElement.clientHeight;
   const y=-hero.getBoundingClientRect().top;
   const t=Math.max(0,Math.min(1,y/(h*.85)));
   const progress=t*t*(3-2*t);
   page.style.setProperty('--handoff',progress.toFixed(4));
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(paint)}}
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',schedule);
 new MutationObserver(schedule).observe(page,{attributes:true,attributeFilter:['hidden']});
 paint();
})();
