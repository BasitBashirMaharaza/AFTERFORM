(()=>{
 // Preserve the originating entry even when a hash route resets scroll on mount.
 const cardURL=new URL("card/",document.currentScript.src).href;
 document.addEventListener('click',e=>{
   const link=e.target.closest('a[href]');
   if(!link||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||link.target==='_blank')return;
   if(link.href===cardURL){
     history.replaceState({...history.state,cardReturn:{offset:footer.getBoundingClientRect().top,detail:!!document.querySelector('#detail-root h1')}},'');
   }
 });
 addEventListener('pageshow',e=>{
   if(!Number.isFinite(history.state?.cardReturn?.offset))return;
   const {cardReturn,...state}=history.state;
   history.replaceState(state,'');
   if(e.persisted||performance.getEntriesByType('navigation')[0]?.type==='back_forward'){
     // Detail routes mount after pageshow on a cold history navigation.
     let remaining=90;
     function restore(){
       if(cardReturn.detail&&!document.querySelector('#detail-root h1')&&remaining-->0){
         requestAnimationFrame(restore);
         return;
       }
       scrollBy({top:footer.getBoundingClientRect().top-cardReturn.offset,behavior:'instant'});
     }
     requestAnimationFrame(()=>requestAnimationFrame(restore));
   }
 });
 const footer=document.getElementById('signature'),tools=document.querySelector('.matrix'),base=tools?'../':'';
 // Shared by the footer, the Contact section and dynamically mounted Studio links.
 const address='studiosafterform@gmail.com';
 const contact=document.createElement('dialog');
 contact.className='studio-contact';
 contact.setAttribute('aria-labelledby','studio-contact-title');
 contact.innerHTML=`<div class="contact-sheet">
   <div class="contact-seal"><img src="${base}symbol.svg" alt=""><img src="${base}type.svg" alt="Afterform"></div>
   <button class="contact-dismiss" aria-label="Close contact options" autofocus><svg class="ui-icon" aria-hidden="true"><use href="${base}icons.svg#close"/></svg></button>
   <h2 id="studio-contact-title">Get in touch.</h2>
   <div class="contact-option">
     <a href="mailto:${address}"><small>Email us at</small><span>${address}</span></a>
     <button class="contact-copy" aria-live="polite">Copy email</button>
   </div>
   <a class="contact-option" href="https://ig.me/m/studiosafterform" target="_blank" rel="noopener noreferrer">
     <div><small>DM us on Instagram</small><span>@studiosafterform</span></div>
     <svg width="23" height="23" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9"><use href="${base}icons.svg#instagram"/></svg>
   </a>
 </div>`;
 document.body.append(contact);
 const copy=contact.querySelector('.contact-copy');
 let resetCopy;
 copy.onclick=async()=>{
   try{
     await navigator.clipboard.writeText(address);
     copy.textContent='Copied';
   }catch{
     const range=document.createRange();
     range.selectNodeContents(contact.querySelector('a span'));
     window.getSelection().removeAllRanges();
     window.getSelection().addRange(range);
     copy.textContent='Selected';
   }
   clearTimeout(resetCopy);
   resetCopy=setTimeout(()=>copy.textContent='Copy email',2000);
 };
 contact.querySelector('.contact-dismiss').onclick=()=>contact.close();
 contact.onclick=e=>{if(e.target===contact)contact.close()};
 document.addEventListener('click',e=>{
   const link=e.target.closest('a[href="mailto:'+address+'"]');
   if(!link || link.closest('dialog') || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)return;
   e.preventDefault();
   copy.textContent='Copy email';
   contact.showModal();
 });
 footer.innerHTML=`<div class="hatch"></div>
<div class="fields">
<div><h2>Navigation</h2><a href="${base}#openingShot">Home</a><a href="${base}#studio">Studio</a><a href="${base}tools/">Tools</a><a href="${base}#contact">Contact</a></div>
<div><h2>Connect</h2><a href="mailto:studiosafterform@gmail.com">Email us <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a><a class="studio-instagram" href="https://www.instagram.com/studiosafterform/" target="_blank" rel="noopener noreferrer" aria-label="Instagram @studiosafterform"><svg aria-hidden="true" class="ig-mark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95"><use href="${base}icons.svg#instagram"/></svg>Instagram</a><a href="https://portfolio-isharik.vercel.app/" target="_blank" rel="noopener">Sharik Hussain <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a><a href="https://basitbashir.vercel.app/" target="_blank" rel="noopener">Basit Bashir <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a></div>
<div><h2>System</h2><small>Appearance</small>Monochrome<small>Motion</small><span id="motionState"></span></div>
<div><h2>Resources</h2><a href="${base}card/">Studio card <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a><a href="${base}Afterform-Launch.mp4">Launch film <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a></div>
</div>
<div class="control"><span>Web design, development &amp; launch films</span><div>© ${new Date().getFullYear()} Afterform &nbsp;/&nbsp; <time aria-label="Local time"></time> <button id="fireToggle" type="button">Pause</button> <a href="#${tools?'toolkit':'openingShot'}" aria-label="Back to top">Top <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#up"/></svg></a></div></div>
<div class="cad"><div><span>+ 00.FTR</span><span id="fireState"></span></div><img src="${base}outline.svg" alt="Afterform"><canvas aria-hidden="true"></canvas></div>
`;
 if(tools){
   const marks=[...tools.querySelectorAll('[data-kind]')],output=document.querySelector('output');
   let picked;
   function describe(mark){
     output.textContent=mark?mark.getAttribute('aria-label')+' / '+mark.dataset.kind:'Explore the marks';
   }
   for(const mark of marks){
     mark.onpointerenter=mark.onfocus=()=>{if(!mark.disabled)describe(mark)};
     mark.onpointerleave=mark.onblur=()=>describe(picked);
     mark.onclick=()=>{
       picked?.classList.remove('lit');
       picked=picked===mark?null:mark;
       picked?.classList.add('lit');describe(picked)
     }
   }
   const filters=tools.querySelectorAll('#filters button');
   for(const button of filters)button.onclick=()=>{
     picked?.classList.remove('lit');picked=null;
     for(const b of filters)b.setAttribute('aria-pressed',b===button);
     for(const m of marks)m.disabled=button.textContent!=='All'&&button.textContent!==m.dataset.kind;
     document.getElementById('count').textContent=marks.filter(m=>!m.disabled).length;
     describe(null)
   }
 }
// Afterform adaptation of the Doodle Crew Footer by @kedhareswer.
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const glyphs={
 A:'M4 111L39 4 52 3 82 111M15 76L69 74',
 F:'M15 112L16 9 80 6M16 57L68 54',
 T:'M1 10L85 7M45 9L43 112',
 E:'M80 8L13 10 12 105 82 104M15 57L70 55',
 R:'M12 112L14 10Q76 -1 76 32Q77 61 15 59M44 61L82 112',
 O:'M45 9C-1 6 -5 109 41 107C89 110 91 7 45 9Z',
 M:'M6 111L11 9 43 63 74 9 80 111'
 };
 const letters=Array.from('AFTERFORM',(ch,i)=>'<g transform="translate('+(44+i*108)+' 105)"><g class="strike" style="--delay:'+(310+i*66)+'ms;--slant:'+[-3,2,-2,1,-1,2,-3,2,-2][i]+'deg"><path class="ink" d="'+glyphs[ch]+'"/><path class="dust" d="M-4 113l-10 -9m15 15l-14 2m105 -10l11 -9m-9 16l10 3"/></g></g>').join('');
 const drawings=[
 '<g transform="rotate(-28 60 60)"><circle cx="60" cy="60" r="33" fill="#090a0b"/>'+[0,1,2,3,4].map(i=>'<ellipse cx="60" cy="60" rx="'+(8+6*i)+'" ry="33"/>').join('')+'<ellipse cx="60" cy="60" rx="56" ry="10"/><circle cx="110" cy="64" r="4" fill="white"/></g>',
 '<path d="M8 83L37 25 65 70 87 19 113 80 85 94 63 51 40 100Z M8 83L40 100 37 25M65 70L63 51 87 19 85 94 M36 40L15 82M36 49L20 83M36 58L24 85M36 66L28 86M89 39L106 79M89 49L101 81M89 61L97 83"/>',
 Array.from({length:21},(_,i)=>'<path transform="rotate('+i*360/21+' 60 60)" d="M60 48L'+(i%2?58:61)+' '+(i%3?14:3)+'"/>').join('')+'<circle cx="60" cy="60" r="7"/>'
 ];
 const objects=drawings.map((s,i)=>'<button class="relic relic'+i+'" aria-label="Animate '+['orbit','fold','starburst'][i]+'" style="--delay:'+(950+140*i)+'ms"><svg viewBox="0 0 120 120">'+s+'</svg></button>').join('');
 const flakes=Array.from({length:12},(_,i)=>'<span class="fall" style="left:'+(3+(i*37)%94)+'%;animation-duration:'+(9+i%5)+'s;animation-delay:'+(-i*.8)+'s"><i>'+['✳','＋','◯','◇','∿','✧'][i%6]+'</i></span>').join('');
 const old=footer.querySelector('.fields');
 old.children[2].remove();
 old.insertAdjacentHTML('afterbegin','<div class="stamp"><img src="'+base+'symbol.svg" alt="Afterform"><p>Independent studio for websites and launch films.</p></div>');
 footer.replaceChildren(old);
 footer.insertAdjacentHTML('beforeend','<div class="paper">'+flakes+'<svg class="print" viewBox="0 0 1040 245" role="img" aria-label="Afterform"><defs><filter id="tooth" x="-10%" width="120%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="4"/></filter></defs><path class="ground" pathLength="1" d="M9 230Q205 225 502 229T1031 228Q770 234 705 232"/>'+letters+'</svg>'+objects+'</div><div class="signoff"><p>Web design, development &amp; launch films.</p><div><a href="mailto:studiosafterform@gmail.com">Get in touch <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="'+base+'icons.svg#diagonal"/></svg></a><a href="'+base+'card/">Studio card <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="'+base+'icons.svg#diagonal"/></svg></a></div></div><div class="colophon"><span>© '+new Date().getFullYear()+' Afterform</span><button type="button" id="toggleInk">Pause motion</button><a href="#'+(tools?'toolkit':'openingShot')+'">Back to top <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="'+base+'icons.svg#up"/></svg></a></div>');
 const paper=footer.querySelector('.paper'),toggle=footer.querySelector('#toggleInk');
 const observer=new IntersectionObserver(([e])=>{
   if(e.isIntersecting)footer.classList.add('entered');
   footer.classList.toggle('out',!e.isIntersecting)
 },{threshold:.12});
 observer.observe(paper);
 toggle.onclick=()=>{
   const paused=footer.classList.toggle('paused');
   toggle.textContent=paused?'Resume motion':'Pause motion';
   toggle.setAttribute('aria-pressed',paused)
 };
 const still=()=>reduced.matches||footer.classList.contains('paused');
 const marks=[...paper.querySelectorAll('.fall i')];
 paper.onpointermove=e=>{
   if(still()||e.pointerType!=='mouse')return;
   for(const mark of marks){
     const r=mark.parentElement.getBoundingClientRect(),dx=r.x-e.clientX,dy=r.y-e.clientY;
     const distance=Math.hypot(dx,dy),power=Math.max(0,1-distance/95);
     mark.style.translate=dx*power*2+'px '+dy*power*2+'px';
   }
 };
 paper.onpointerleave=()=>marks.forEach(m=>m.style.translate='');
 paper.onclick=e=>{
   if(still())return;
   const hit=e.target.closest('.relic, .fall i, .strike');
   if(!hit)return;
   hit.animate([{translate:'0 0'},{translate:'0 -22%',rotate:'-9deg',offset:.38},{translate:'0 0'}],{duration:490,easing:'ease-out'});
   const box=hit.getBoundingClientRect(),origin=paper.getBoundingClientRect();
   for(let i=0;i<9;i++){
     const dot=document.createElement('b'),a=i*2*Math.PI/9;
     dot.style.cssText='position:absolute;pointer-events:none;background:white;width:3px;height:3px;left:'+(box.x+box.width/2-origin.x)+'px;top:'+(box.y+box.height/2-origin.y)+'px';
     paper.append(dot);
     dot.animate([{opacity:1},{translate:Math.cos(a)*box.width*.85+'px '+Math.sin(a)*box.width*.85+'px',opacity:0}],{duration:560,easing:'ease-out'}).onfinish=()=>dot.remove()
   }
 };
})();
