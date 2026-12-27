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
 show('<video controls autoplay playsinline src="'+('film'+item[2])+'.mp4"></video><div class="controls"><span>'+title+'</span><button id="next">Next film →</button></div>',title);
 on('#next',()=>play((i+1)%4));
}
const obs=new IntersectionObserver(rows=>rows.forEach(r=>{if(r.isIntersecting){r.target.classList.add('in');obs.unobserve(r.target)}}),{rootMargin:'50px'});
all('.line').forEach(e=>{e.classList.add('reveal');obs.observe(e)});
function menu(open){$('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰';scrollPage()}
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
const showcase=$('#services');
projects.forEach((list,i)=>{
 const group=document.createElement('div');
 group.className='collection';
 group.innerHTML='<h3>'+(i?'Web design & development':'Launch films')+'</h3><div class="tiles"></div>';
 list.forEach(([name,url,id],n)=>{
 const tile=document.createElement(i?'a':'button');
 if(i){tile.href='https://'+url+'.vercel.app/';tile.target='_blank';tile.rel='noopener'}
 else tile.onclick=()=>play(n);
 tile.innerHTML='<span class="visual">'+(i?'<img decoding="async" src="project'+id+'.jpg" alt="" loading="lazy">':'<img decoding="async" src="post'+id+'.jpg" data-src="preview'+id+'.mp4" alt="">')+'<i>'+(i?'↗':'▶')+'</i></span><span class="legend">'+name+'<small>'+(i?'↗':url)+'</small></span>';
 if(i){
 const label=tile.querySelector('.legend');
 const meta=document.createElement('span');meta.className='webInfo';
 meta.innerHTML='<small>0'+(n+1)+' / '+['Commerce','Ecosystem','Marketplace'][n]+'</small>';
 meta.append(label);meta.insertAdjacentHTML('beforeend','<span class="visit">Visit website ↗</span>');tile.append(meta)
 }else{
 const badge=tile.querySelector('i');badge.textContent='▶';
 const label=tile.querySelector('.legend');
 label.insertAdjacentHTML('beforeend','<span class="pulseBars" aria-hidden="true"><em></em><em></em><em></em><em></em><em></em></span>');
 }
 group.lastChild.append(tile);
 });
 if(!i){
 group.classList.add('screening');
 const buttons=group.querySelector('.tiles');buttons.id='filmIndex';buttons.className='filmIndex';
 group.insertBefore(document.createRange().createContextualFragment('<button id="screen"><img id="poster" alt="" loading="lazy"><span class="filmCaption"><small id="filmTime"></small><span id="filmName"></span></span><span id="playSpot">▶</span></button>'),buttons)
 }
 showcase.append(group);
});
async function copyMail(b){try{await navigator.clipboard.writeText(mail);b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy email',1800)}catch{window.prompt('Copy email',mail)}}
on('#copyMain',e=>copyMail(e.currentTarget));
all('[data-talk]').forEach(b=>b.onclick=()=>{
 show('<div class="brief"><div class="seal"><img src="symbol.svg" alt=""><img src="type.svg" alt="Afterform"></div><small>Studio enquiries</small><h2>Let’s talk.</h2><p>What do you have in mind?</p><div class="choices">'+services.map(s=>'<button aria-pressed="false">'+s+'</button>').join('')+'</div><textarea aria-label="Project details" placeholder="Your project, timeline or a question…" rows="3"></textarea><div class="send"><button id="copy">'+mail+'</button><a id="compose" class="pill">Open email ↗</a></div></div>','Contact Afterform');
 const update=()=>{const topics=all('.choices [aria-pressed=true]').map(b=>b.textContent).join(' + ');$('#compose').href='mailto:'+mail+'?subject='+encodeURIComponent(topics||'Project enquiry')+'&body='+encodeURIComponent('Hello Afterform,\n\n'+$('textarea').value)};
 all('.choices button').forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');update()});
 $('textarea').oninput=update;update();$('#copy').title='Copy email';
 on('#copy',async e=>{let b=e.currentTarget;await copyMail(b);setTimeout(()=>b.textContent=mail,1820)})
});
on('#reel',()=>premiere());
const flip=$('#flip');on('#flip',()=>flip.setAttribute('aria-pressed',flip.getAttribute('aria-pressed')!=='true'));
let start;flip.ontouchstart=e=>start=e.touches[0].clientX;flip.ontouchend=e=>{if(Math.abs(e.changedTouches[0].clientX-start)>40){e.preventDefault();flip.click()}};
const vcard=['BEGIN:VCARD','VERSION:3.0','N:Afterform;;;;','FN:Afterform','ORG:Afterform','EMAIL;TYPE=WORK:'+mail,'END:VCARD',''].join('\r\n');
$('#save').href=URL.createObjectURL(new Blob([vcard],{type:'text/vcard'}));
if(!reduce){
 document.addEventListener('pointerdown',e=>{
 const el=e.target.closest('button,a,summary');
 if(!el)return;
 const ring=document.createElement('div');ring.className='press';
 ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px';
 if(popup.open){const r=popup.getBoundingClientRect();ring.style.position='absolute';ring.style.left=e.clientX-r.left+'px';ring.style.top=e.clientY-r.top+'px'}
 (popup.open?popup:document.body).append(ring);
 ring.animate([{transform:'scale(.1)',opacity:.9},{transform:'scale(1.5)',opacity:0}],{duration:480,easing:'ease-out'}).onfinish=()=>ring.remove()
 });
}

(function welcome(){
 const curtain=$('#welcome'),space=$('#cipher');
 let played=false;
 try{played=sessionStorage.getItem('afterform-entered')==='1'}catch{}
 if(played||reduce||location.hash||scrollY>20){curtain.remove();return}
 document.body.classList.add('opening');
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
 const ready=[];
 for(const src of ['ridge','step0','step1','step2','post0','post1','post2','post3']){
   const im=new Image();im.alt='';im.src=src+'.jpg';montage.append(im);
   im.decode().then(()=>ready.push(im)).catch(()=>{});
 }
 let shown;
 const start=performance.now();
 function finish(){
 if(done)return;done=true;cancelAnimationFrame(frame);
 try{sessionStorage.setItem('afterform-entered','1')}catch{}
 document.body.classList.remove('opening');document.removeEventListener('keydown',key);
 curtain.classList.add('lift');setTimeout(()=>curtain.remove(),730)
 }
 function key(e){if(['Escape','Enter',' ','Tab'].includes(e.key))finish()}
 document.addEventListener('keydown',key);
 curtain.onclick=finish;
 function tick(now){
 const t=now-start;
 if(t>=3500)return finish();
 const fade=Math.min(1,Math.max(0,(t-2200)/600));
 montage.style.opacity=1-fade;lock.style.opacity=fade;
 if(ready.length&&fade<1){
   const next=ready[Math.floor(t*15/1000)*(ready.length===7?5:7)%ready.length];
   if(next!==shown){if(shown)shown.hidden=true;next.hidden=false;next.style.visibility='visible';shown=next}
 }
 if(Math.floor(t/58)!==last){
 last=Math.floor(t/58);
 slots.forEach(({glyph,slice},i)=>{
 if(t>=2370+i*83){glyph.style.opacity=0;slice.style.opacity=1}
 else glyph.textContent=chars[(last*5+i*7)%chars.length];
 })
 }
 frame=requestAnimationFrame(tick)
 }
 tick(start);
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
if($('#welcome'))new MutationObserver((r,o)=>{if($('#welcome')?.classList.contains('lift')){o.disconnect();decode()}}).observe($('#welcome'),{attributes:true,attributeFilter:['class']});
else decode();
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
trigger.onpointerleave=trigger.onblur=stopPreview;
trigger.onfocus=()=>{if(trigger.matches(':focus-visible'))peek()};
document.addEventListener('visibilitychange',stopPreview);
addEventListener('scroll',()=>{if(hoverLive&&scrollY>50)stopPreview()},{passive:true});
$('a.brand').addEventListener('click',()=>{if(!$('h1 .decrypt'))setTimeout(decode,scrollY>50?430:0)});
const processRoot=$('#process'),story=$('.method'),scenes=all('.method article'),rail=document.createElement('div');
rail.className='rail';story.append(rail);
scenes.forEach((el,i)=>{
 const btn=document.createElement('button');
 btn.innerHTML='<span><i></i></span><small>0'+(i+1)+'</small> '+['Storyboard','Direction','Development'][i];
 btn.onclick=()=>{const y=processRoot.offsetTop+(processRoot.offsetHeight-story.offsetHeight)*[.18,.49,.78][i];window.scrollTo({top:y,behavior:reduce?'instant':'smooth'})};
 rail.append(btn);
});
if(!reduce){
 const clamp=x=>Math.max(0,Math.min(1,x));
 let queued=false;
 const captions=scenes.map(el=>{
   const p=el.querySelector('p'),text=p.textContent;
   p.setAttribute('aria-label',text);
   p.innerHTML='<span aria-hidden="true"></span><span aria-hidden="true" style="visibility:hidden"></span>';
   return {p,text,chars:-1};
 });
 const detail=document.createElement('div');
 detail.className='detail';detail.setAttribute('aria-hidden','true');
 story.append(detail);
 const railBars=all('.rail i');
 const pics=scenes.map(el=>el.querySelector('img'));
 pics.forEach(pic=>pic.loading='eager');
 function readScroll(){
   queued=false;
   const box=processRoot.getBoundingClientRect(),h=story.offsetHeight;
   const t=clamp(-box.top/(box.height-h)),entry=clamp(1-box.top/h);
   const span=(a,b)=>clamp((t-a)/(b-a));
   const ease=x=>x*x*(3-2*x);
   const beat=(a,b)=>ease(span(a,b));
   const idx=t<.34?0:t<.62?1:2;
   const opening=Math.max(0,box.top);
   story.style.transform=opening?'translateY(-'+opening+'px)':'none';
   story.style.clipPath=entry<1?'inset(0 0 '+100*(1-ease(entry))+'% 0)':'none';
   hero.inert=entry>.75;
   hero.style.opacity=1-ease(clamp((entry-.13)/.72));
   story.style.visibility=entry===0?'hidden':'visible';
   rail.inert=entry<.7;
   if(!entry||box.bottom<=0)return;
   const end=beat(.85,1);
   const hand=beat(.015,.09)*(1-beat(.21,.28));
   detail.style.transform='translateX('+((hand-1)*150)+'%) rotate('+(-9+6*hand)+'deg)';
   detail.style.opacity=hand;
   scenes.forEach((el,i)=>{
     const a=[0,.12,.46][i],grow=i?beat(a+.14,a+.26):1;
     const enter=i?beat(a,a+.095):1;
     const leave=i===2?0:beat(i?.56:.26,i?.70:.39);
     const dir=i===2?-1:1;
     const selected=i===idx;
     el.setAttribute('aria-hidden',!selected);
     el.style.opacity=enter*(1-leave)*(1-end);
     el.style.transform='translate3d('+dir*((1-grow)*(35+40*(1-enter))-23*leave)+'%, '+(-13*(1-grow)-5*leave)+'%,0) rotate('+(dir*((1-grow)*5-12*leave))+'deg) scale('+((.255+.745*grow)*(1-.18*leave))+')';
     el.style.outlineWidth=3*(1-grow)+'px';
     pics[i].style.transform='scale('+(i===0?1+.42*(1-beat(0,.16)):i===1?1.12-.12*beat(.38,.57):1+1.7*beat(.81,1))+')';
     const show=i?beat(a+.20,a+.26):ease(entry);
     const title=el.querySelector('h3');
     title.style.opacity=show*(1-beat(.81,.91));title.style.transform='translateY('+(1-show)*30+'px)';
     const c=captions[i],n=Math.round(c.text.length*(i?span([0,.36,.68][i],[.1,.45,.77][i]):clamp((entry-.66)*3)));
     c.p.style.opacity=show*(1-beat(.81,.91));
     if(n!==c.chars){c.p.firstChild.textContent=c.text.slice(0,n);c.p.lastChild.textContent=c.text.slice(n);c.chars=n}
     rail.children[i].setAttribute('aria-pressed',selected);
     railBars[i].style.transform='scaleX('+span([0,.34,.62][i],[.34,.62,1][i])+')';
   });
   story.querySelector('.chapterTitle').style.opacity=1-end;
 }
 function requestRead(){if(!queued){queued=true;requestAnimationFrame(readScroll)}}
 addEventListener('scroll',requestRead,{passive:true});addEventListener('resize',requestRead);readScroll();
}

const films=$('.collection'),screen=$('#screen'),index=$('#filmIndex'),filmRows=all('#filmIndex button');
let selected=-1,near=false,filmTimer=0,movie=null;
function halt(){clearTimeout(filmTimer);if(movie){movie.pause();movie.remove();movie=null}}
function loopShot(){
 if(!window.AFTERFORM_MEDIA.enabled)return;
 halt();
 if(!near||reduce||document.hidden||cinema.open||popup.open||navigator.connection?.saveData)return;
 filmTimer=setTimeout(()=>{
 const v=document.createElement('video');movie=v;
 v.muted=true;v.loop=true;v.playsInline=true;v.src='preview'+projects[0][selected][2]+'.mp4';
 v.onplaying=()=>{if(movie===v&&!v.isConnected)screen.prepend(v)};
 v.play().catch(()=>{})
 },190)
}
function choose(i){
 if(i===selected)return;
 selected=i;
 const [title,duration,id]=projects[0][i];
 screen.setAttribute('aria-label','Play '+title);
 $('#poster').src='post'+id+'.jpg';$('#filmName').textContent=title;
 $('#filmTime').textContent='0'+(i+1)+'   /   '+duration;
 filmRows.forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i));
 if(!reduce){
 $('#poster').animate([{opacity:.45,transform:'scale(1.045)'},{opacity:1,transform:'scale(1)'}],{duration:460,easing:'cubic-bezier(.22,.78,.2,1)'});
 $('#filmName').animate([{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],{duration:360})
 }
 loopShot()
}
filmRows.forEach((btn,i)=>{
 btn.onpointerenter=e=>{if(e.pointerType==='mouse')choose(i)};
 btn.onfocus=()=>choose(i);btn.onclick=()=>{choose(i);play(i)}
});
choose(0);screen.onclick=()=>play(selected);
screen.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();choose((selected+(e.key==='ArrowLeft'||e.key==='ArrowUp'?3:1))%4)}};
let touchX;
screen.ontouchstart=e=>touchX=e.touches[0].clientX;
screen.ontouchend=e=>{const dx=touchX-e.changedTouches[0].clientX;if(Math.abs(dx)>45){e.preventDefault();choose((selected+(dx>0?1:3))%4)}};
screen.onpointermove=e=>{if(reduce||e.pointerType!=='mouse')return;const r=screen.getBoundingClientRect();$('#playSpot').style.translate=(e.clientX-r.left-r.width*.77)*.44+'px '+(e.clientY-r.top-r.height*.5)*.63+'px'};
screen.onpointerleave=()=>$('#playSpot').style.translate='0 0';
new IntersectionObserver(([r])=>{near=r.isIntersecting;loopShot()},{threshold:.28}).observe(screen);
new MutationObserver(loopShot).observe(popup,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',loopShot);
const appear=new IntersectionObserver(rows=>{for(const r of rows)if(r.isIntersecting){r.target.classList.add('arrived');appear.unobserve(r.target)}});
all('.collection:last-child .tiles a,.screening').forEach(el=>{el.classList.add('enterView');appear.observe(el)});



function pendingFilm(title){show('<div class="brief"><div class="seal"><img src="symbol.svg" alt=""><img src="type.svg" alt="Afterform"></div><h2>'+title+'</h2><p>Film coming soon.</p></div>',title)}
