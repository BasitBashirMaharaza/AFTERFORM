const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)], on=(s,f)=>$(s).onclick=f;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const mail='studiosafterform@gmail.com';
const projects=[
 [['Nothing Headphone (1)','00:38',1],['Google Fitbit Air','00:42',0],['AirTag','00:40',2],['Pharos Network','00:34',3],['Prosper 2027','00:40',4],['Axilmas','00:40',5]],
 [['Kashmir Handicrafts','kashmirhandicraft',0],['Prosper Atlas','prosper-atlas-echoplex',1],['Proxima','proxima-byecho',2]]
];
function play(i){
 if(!window.AFTERFORM_MEDIA.enabled){pendingFilm(projects[0][i][0]);return}
 const item=projects[0][i];
 const title=item[0];
 show('<video controls autoplay playsinline src="'+('film'+item[2])+'.mp4"></video><div class="controls"><span>'+title+'</span><button id="next">Next film <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="icons.svg#right"/></svg></button></div>',title);
 on('#next',()=>play((i+1)%projects[0].length));
}
const obs=new IntersectionObserver(rows=>rows.forEach(r=>{if(r.isIntersecting){r.target.classList.add('in');obs.unobserve(r.target)}}),{rootMargin:'50px'});
all('.line').forEach(e=>{e.classList.add('reveal');obs.observe(e)});
function menu(open){$('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').innerHTML=open?"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><use href=\"icons.svg#close\"/></svg>":"<svg class=\"ui-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><use href=\"icons.svg#menu\"/></svg>";scrollPage()}
on('#menu',()=>menu(!$('header').classList.contains('open')));
all('header a').forEach(a=>a.onclick=()=>menu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const head=$('header');
let lastScroll=Math.max(0,scrollY);
function scrollPage(){
 const y=Math.max(0,Math.min(scrollY,document.documentElement.scrollHeight-innerHeight));
 const pinned=head.classList.contains('open')||document.body.classList.contains('opening');
 head.classList.toggle('dark',y>45||pinned);
 if(y<=45||pinned)head.classList.remove('nav-away');
 else if(Math.abs(y-lastScroll)>=5)head.classList.toggle('nav-away',y>lastScroll);
 else return;
 lastScroll=y;
}
head.addEventListener('focusin',()=>head.classList.remove('nav-away'));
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
   [0,0,56,52],[435,6,54,39],[760,1,52,56],[1040,2,49,36],
   [1270,3,41,46],[1460,5,48,41],[1620,4,56,36],[1800,7,50,52]
 ];
 for(const [,i,x,y] of cuts)plates[i].style.objectPosition=x+'% '+y+'%';

 const preload=[...plates,lock.firstChild].map(img=>img.decode().catch(()=>{}));
 let shown=-1,start,ready=false;
 let folding=false;
 function foldLandscape(duration){
   const mark=lock.firstChild.getBoundingClientRect();
   const frame=montage.getBoundingClientRect();
   const w=frame.width,h=frame.height;
   const cx=mark.left-frame.left+mark.width/2,cy=mark.top-frame.top+mark.height/2;
   const unit=mark.width/48;
   // The three adjacent tiles share a single photo. Match symbol.svg's viewBox.
   const strips=[
     [0,28,8,28,15.44,16,5.58,19],
     [11,28,19,28,31.4,8,21.54,11],
     [22,28,30,28,47.36,0,37.5,3]
   ];
   const path=parts=>'path("'+parts.map(coords=>'M'+coords.join(' ')+'Z').join(' ')+'")';
   const startShape=strips.map((_,i)=>{
     const a=i*w/3-1,b=(i+1)*w/3+1;
     return [a,h,b,h,b,0,a,0];
   });
   const endShape=strips.map(points=>points.map((v,i)=>i%2?cy+(v-14)*unit:cx+(v-24)*unit));
   const timing={duration,easing:'cubic-bezier(.52,.02,.18,1)',fill:'forwards'};
   montage.animate([{clipPath:path(startShape)},{clipPath:path(endShape)}],timing);
   // Once the strips separate, keep the darkest parts legible against the curtain.
   const light=document.documentElement.dataset.theme==='light';
   montage.animate([
     {filter:getComputedStyle(montage).filter,offset:0},
     {filter:getComputedStyle(montage).filter,offset:.24},
     {filter:light?'grayscale(1) contrast(.82) brightness(.81)':'grayscale(1) contrast(.69) brightness(1.59)'}
   ],timing);
   const image=plates[cuts[shown][1]];
   const scale=Math.max(53*unit/w,37*unit/h);
   image.animate([
     {transform:getComputedStyle(image).transform},
     {transform:'translate('+(cx-w/2-2*unit)+'px,'+(cy-h/2+4*unit)+'px) scale('+scale+')'}
   ],timing);
 }
 function prepareLanding(){
   ready=true;
   // Retire the montage and nine coded slices during the final logo hold.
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
 lock.firstChild.style.opacity=1;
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
 // Shrink the last live plate once, then dissolve the aligned strips to solid ink.
 if(t>=2020 && !folding && shown>=0){
   folding=true;
   foldLandscape(Math.max(1,2580-t));
 }
 const blend=Math.min(1,Math.max(0,(t-2740)/215));
 const fade=blend*blend*(3-2*blend);
 montage.style.opacity=1-fade;
 lock.style.opacity=Math.min(1,Math.max(0,(t-2440)/210));
 lock.firstChild.style.opacity=fade;
 const next=cuts.findLastIndex(([at,i])=>at<=t&&plates[i].naturalWidth);
 if(next>shown && !folding && t<2020){
   if(shown!==-1)plates[cuts[shown][1]].classList.remove('exposed');
   shown=next;
   plates[cuts[next][1]].classList.add('exposed');
 }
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
let hoverLive=false,previewId=0;
function stopPreview(){
 previewId++;hoverLive=false;hero.classList.remove('watching');teaser.pause()
}
function peek(){
 if(!window.AFTERFORM_MEDIA.enabled)return;
 if(reduce||cinema.open||popup.open||hoverLive||document.hidden)return;
 const id=++previewId;hoverLive=true;
 if(!teaser.hasAttribute('src'))teaser.src='teaser.mp4';
 teaser.muted=true;teaser.currentTime=0;
 teaser.play().then(()=>{if(id===previewId&&hoverLive)hero.classList.add('watching')}).catch(()=>{if(id===previewId)stopPreview()})
}
trigger.onpointerenter=e=>{if(e.pointerType==='mouse')peek()};
trigger.onpointerleave=trigger.onpointercancel=trigger.onblur=stopPreview;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&hoverLive)stopPreview()});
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
// Shallow horizon reveal adapted from Cycloto's Scroll Gradient Reveal.
// The transparent part of the ramp keeps the live mountain scene visible.
(function layerHandoff(){
 const page=document.getElementById('homepage'), hero=document.getElementById('openingShot');
 const home=document.getElementById('home'), layer=document.getElementById('horizon');
 const canvas=layer.querySelector('canvas');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=x=>Math.min(1,Math.max(0,x));
 const smooth=x=>x*x*(3-2*x);
 function renderer(){
   const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,depth:false});
   if(!gl)return null;
   const program=gl.createProgram();
   function shader(type,source){
     const sh=gl.createShader(type);
     gl.shaderSource(sh,source);
     gl.compileShader(sh);
     gl.attachShader(program,sh);
     gl.deleteShader(sh);
   }
   shader(gl.VERTEX_SHADER,'attribute vec2 pos;void main(){gl_Position=vec4(pos,0.,1.);}');
   shader(gl.FRAGMENT_SHADER,`
     precision highp float;
     uniform vec2 res;
     uniform float progress,day;
     uniform vec3 surface;
     void main(){
       vec2 uv=gl_FragCoord.xy/res;
       float grow=1.-pow(1.-min(1.,progress*2.),2.);
       float rise=pow(smoothstep(0.,1.,progress),1.35);
       // A low, continuous arc. Reduce its height on narrow screens.
       float x=abs(uv.x-.5)*2.;
       float arc=1.-smoothstep(.04,1.06,x);
       float lift=mix(.036,.09,smoothstep(.45,1.8,res.x/res.y));
       float crest=rise*1.10+grow*(.14+lift*arc);
       float d=crest-uv.y;
       // Keep every mountain pixel outside the edge untouched.
       float edge=(d-.071)*res.y;
       if(edge <= -1.){gl_FragColor=vec4(0.);return;}
       float rim=1.-smoothstep(.75,2.25,abs(edge));
       float glow=.32*exp(-max(edge,0.)/8.);
       vec3 silver=vec3(mix(.96,.11,day));
       vec3 c=mix(surface,silver,max(rim,glow));
       gl_FragColor=vec4(c,smoothstep(-1.,.5,edge));
     }`);
   gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return null}
   gl.useProgram(program);
   gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
   const pos=gl.getAttribLocation(program,'pos');
   gl.enableVertexAttribArray(pos);
   gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
   const loc=name=>gl.getUniformLocation(program,name);
   const size=loc('res'),time=loc('progress'),day=loc('day'),surface=loc('surface');
   return (p,light,rgb)=>{
     gl.viewport(0,0,canvas.width,canvas.height);
     gl.uniform2f(size,canvas.width,canvas.height);
     gl.uniform1f(time,p);
     gl.uniform1f(day,light?1:0);
     gl.uniform3fv(surface,rgb);
     gl.drawArrays(gl.TRIANGLES,0,3);
   };
 }
 let pending=false,draw,previous=-1,rgb;
 const swatch=document.createElement('canvas').getContext('2d');
 function paint(){
   pending=false;
   if(page.hidden||motion.matches)return;
   const rect=hero.getBoundingClientRect(), h=home.offsetHeight;
   const raw=clamp(-rect.top/Math.max(1,rect.height-h));
   if(raw===previous)return;
   previous=raw;
   const p=clamp(raw/.85);
   const fade=smooth(clamp(raw/.27));
   const show=smooth(clamp((raw-.4)/.19));
   home.style.setProperty('--mountain-fade',1-fade);
   home.style.setProperty('--rise',fade);
   layer.style.setProperty('--arrival',show);
   layer.style.setProperty('--drift',smooth(clamp((raw-.55)/.45)));
   layer.style.setProperty('--fill',p);
   layer.hidden=raw===0;
   home.querySelector('.base').inert=raw>.26;
   if(!raw)return;
   if(draw===undefined)draw=renderer();
   layer.classList.toggle('fallback',!draw);
   if(!draw)return;
   const scale=Math.min(1,1440/rect.width,1000/h);
   const width=Math.round(rect.width*scale),height=Math.round(h*scale);
   if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
   if(!rgb){
     swatch.fillStyle=getComputedStyle(layer).color;
     swatch.fillRect(0,0,1,1);
     rgb=Array.from(swatch.getImageData(0,0,1,1).data.slice(0,3),v=>v/255);
   }
   draw(p,document.documentElement.dataset.theme==='light',rgb);
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(paint)}}
 function invalidate(){
   previous=-1;rgb=null;
   if(motion.matches){layer.hidden=true;home.querySelector('.base').inert=false}
   schedule();
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=null;invalidate()});
 canvas.addEventListener('webglcontextrestored',()=>{draw=undefined;invalidate()});
 addEventListener('scroll',schedule,{passive:true});
 addEventListener('resize',invalidate);
 motion.addEventListener('change',invalidate);
 new MutationObserver(invalidate).observe(page,{attributes:true,attributeFilter:['hidden']});
 new MutationObserver(invalidate).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 paint();
})();
