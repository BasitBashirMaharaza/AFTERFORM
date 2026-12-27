(()=>{
 const footer=document.getElementById('signature'),tools=document.querySelector('.matrix'),base=tools?'../':'';
 footer.innerHTML=`
 <div class="links"><div><a href="${base}#openingShot">Home</a><a href="${base}#process">Process</a><a href="${base}#studio">Studio</a><a href="${base}tools/">Tools</a><a href="${base}#contact">Contact</a></div>
 <a href="mailto:hello@afterform.studio">hello@afterform.studio ↗</a></div>
 <div class="blueprint"><img src="${base}outline.svg" alt="Afterform"></div>
 <div class="legal"><span>© ${new Date().getFullYear()} Afterform</span><a href="#${tools?'toolkit':'openingShot'}">Back to top ↑</a></div>
 <canvas aria-hidden="true"></canvas>`;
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
 // A low-resolution heat field drives a band of monospaced glyphs.
 const canvas=footer.querySelector('canvas'),ctx=canvas.getContext('2d');
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let w,h,heat,mouse=-100,visible=false,timer,phase=0;
 function size(){
   const ratio=Math.min(2,devicePixelRatio);
   w=Math.ceil(canvas.clientWidth/8);h=Math.ceil(canvas.clientHeight/11);
   canvas.width=w*8*ratio;canvas.height=h*11*ratio;
   ctx.scale(ratio,ratio);ctx.font='11px monospace';
   heat=new Float32Array(w*(h+1));
   for(let i=0;i<h;i++)step();
   draw()
 }
 function step(){
   phase+=.16;
   for(let x=0;x<w;x++){
     heat[w*h+x]=.79+.24*Math.sin(x*.19+phase)+.18*Math.cos(x*.063-phase)+.26*Math.random();
     for(let y=0;y<h;y++){
       const n=(y+1)*w+x,wind=Math.random()>.5?1:-1;
       heat[n-w]=Math.max(0,(heat[n]+(heat[n+wind]||0)+heat[n-w]) /3-.46/h-Math.random()*.036+Math.max(0,1-Math.abs(x-mouse)/10)*.064)
     }
   }
 }
 function draw(){
   ctx.clearRect(0,0,w*8,h*11);
   const chars=' .:;/+x#AF%@';
   for(let i=0;i<w*h;i++){
     const v=Math.min(1,heat[i]);if(v<.1)continue;
     ctx.fillStyle='rgba(215,222,230,'+v+')';ctx.fillText(chars[Math.floor(v*11)],i%w*8,Math.floor(i/w)*11+10)
   }
 }
 function run(){
   clearInterval(timer);
   if(visible&&!document.hidden&&!still)timer=setInterval(()=>{step();draw()},80)
 }
 canvas.onpointermove=e=>mouse=e.offsetX/8;
 canvas.onpointerleave=()=>mouse=-100;
 new ResizeObserver(size).observe(canvas);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run()}).observe(canvas);
 document.addEventListener('visibilitychange',run)
})();
