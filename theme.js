// Ink Spill by @kedhareswer, adapted from the provided component.
(()=>{
const TAU = Math.PI * 2
const FREQS = [3, 5, 8, 13, 21, 34, 55, 89, 144, 233]
const ROUGH = 0.22 // summed rim amplitude, as a fraction of R

function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeInk(seed) {
  const r = mulberry32(seed)
  // a fractal rim: every octave keeps a fair share, so the edge reads as ink, not as a wobbly circle
  const harmonics = FREQS.map((k) => [k, (0.6 + r() * 0.8) / Math.pow(k, 0.55), r() * TAU, (r() - 0.5) * 9])
  let sum = 0
  for (const h of harmonics) sum += h[1]
  for (const h of harmonics) h[1] *= ROUGH / sum
  const tendrils = []
  // many hairline fingers and a few long runs
  for (let i = 0; i < 70; i++) tendrils.push([r() * TAU, 0.005 + r() * 0.018, 0.015 + Math.pow(r(), 1.6) * 0.14, r() * 0.7])
  for (let i = 0; i < 9; i++) tendrils.push([r() * TAU, 0.014 + r() * 0.03, 0.12 + r() * 0.22, r() * 0.45])
  const drops = []
  for (let i = 0; i < 130; i++) drops.push([r() * TAU, 0.05 + r() * 1.0, 0.0012 + Math.pow(r(), 2.6) * 0.009, 1 + r() * 2.2])
  return { harmonics, tendrils, drops, dip: ROUGH }
}

// Sample each tendril only inside its original three-width cutoff.
const steps = 1440
const angles = Float64Array.from({length:steps}, (_, i) => i / steps * TAU)
const cos = angles.map(Math.cos), sin = angles.map(Math.sin)
function prepareInk(ink) {
  ink.spikes = new Float64Array(steps)
  ink.bands = ink.tendrils.map(([angle,width,height,start]) => {
    const weights = []
    const first = Math.ceil((angle - 3*width)*steps/TAU)
    const last = Math.floor((angle + 3*width)*steps/TAU)
    for(let i=first;i<=last;i++){
      const d = (i/steps*TAU - angle)/width
      weights.push([(i+steps)%steps, height*Math.exp(-d*d)])
    }
    return {start,weights}
  })
}

/** The radius that guarantees every corner of a w x h box is inked from (ox, oy). */
function coverRadius(ink, ox, oy, w, h) {
  const far = Math.max(Math.hypot(ox, oy), Math.hypot(w - ox, oy), Math.hypot(ox, h - oy), Math.hypot(w - ox, h - oy))
  return (far / (1 - ink.dip)) * 1.02
}

function easeSpill(p) {
  const out = 1 - Math.pow(1 - p, 3)
  const smooth = p * p * (3 - 2 * p)
  return out * 0.55 + smooth * 0.45
}

/** An SVG/CSS path for the blot plus its droplets, all wound clockwise. */
function inkPath(ink, ox, oy, Rend, p, w, h) {
  const R = Rend * easeSpill(p)
  if (R <= 0.5) return ""
  ink.spikes.fill(0)
  for(const band of ink.bands){
    const grow = Math.min(1,(p-band.start)/.3)
    if(grow>0) for(const [index,weight] of band.weights) ink.spikes[index]+=grow*weight
  }
  let d = ""
  // Collapse runs beyond a common viewport edge, keeping both endpoints.
  let side=0, pending=false, lastX, lastY
  for (let i = 0; i < steps; i++) {
    let n=0
    for(const wave of ink.harmonics) n+=wave[1]*Math.sin(wave[0]*angles[i]+wave[2]+wave[3]*p)
    const r=R*(1+n+ink.spikes[i])
    const x=ox+r*cos[i], y=oy+r*sin[i]
    const edge=x < -2 ? 1 : x>w+2 ? 2 : y < -2 ? 3 : y>h+2 ? 4 : 0
    if(edge && edge===side){
      pending=true;lastX=x;lastY=y
      continue
    }
    if(pending) d+="L"+lastX.toFixed(1)+" "+lastY.toFixed(1)
    pending=false
    side=edge
    d+=(i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1)
  }
  if(pending) d+="L"+lastX.toFixed(1)+" "+lastY.toFixed(1)
  d += "Z"
  // droplets land just ahead of the front, stretched along the direction of travel
  for (const k of ink.drops) {
    const dist = k[1] * Rend
    const born = (R - dist * 0.8) / (dist * 0.12)
    if (born <= 0) continue
    const ry = Math.max(0.6, k[2] * Rend * Math.min(1, born))
    const rx = ry * k[3]
    const c = Math.cos(k[0])
    const s = Math.sin(k[0])
    const x = ox + dist * c
    const y = oy + dist * s
    if(x+rx< -2 || x-rx>w+2 || y+rx< -2 || y-rx>h+2) continue
    const rot = ((k[0] * 180) / Math.PI).toFixed(1)
    const head = (x + rx * c).toFixed(1) + " " + (y + rx * s).toFixed(1)
    const tail = (x - rx * c).toFixed(1) + " " + (y - rx * s).toFixed(1)
    const radii = rx.toFixed(1) + " " + ry.toFixed(1) + " " + rot
    d += "M" + head + "A" + radii + " 1 1 " + tail + "A" + radii + " 1 1 " + head + "Z"
  }
  return d
}
// #endregion

const root=document.documentElement;
function preference(){
 try{return localStorage.getItem('afterform-theme')==='light'?'light':'dark'}catch{return 'dark'}
}
root.dataset.theme=preference();
document.addEventListener('DOMContentLoaded',()=>{
 const header=document.querySelector('header'),button=document.createElement('button');
 button.id='theme-switch';button.type='button';
 button.innerHTML='<svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="16" cy="16" r="8"/><path fill="currentColor" d="M16 8a8 8 0 0 0 0 16Z"/><path d="M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2 2m16 16 2 2M6 26l2-2M24 8l2-2"/></svg>';
 if(header)header.insertBefore(button,header.querySelector('.pill,.return'));else document.body.append(button);
 let busy=false;
 function set(mode){
   root.dataset.theme=mode;
   button.title='Switch to '+(mode==='light'?'dark':'light')+' mode';
   button.setAttribute('aria-label',button.title);
   document.querySelector('meta[name="theme-color"]')?.setAttribute('content',getComputedStyle(root).backgroundColor);
 }
 set(preference());
 addEventListener('pageshow',()=>set(preference()));
 addEventListener('storage',e=>{if(e.key==='afterform-theme')set(preference())});
 button.onclick=async()=>{
   if(busy)return;
   const mode=root.dataset.theme==='light'?'dark':'light';
   try{localStorage.setItem('afterform-theme',mode)}catch{}
   if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){set(mode);return}
   busy=true;
   const rect=button.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2;
   const w=innerWidth,h=innerHeight;
   const ink=makeInk(Math.random()*2147483648|0),radius=coverRadius(ink,x,y,w,h);
   prepareInk(ink);
   // Scope the changing path to the snapshot instead of inheriting it across the document.
   const sheet=document.createElement('style');
   sheet.textContent='html.spilling::view-transition-new(root){clip-path:circle(0)}';
   document.head.append(sheet);
   const snapshot=sheet.sheet.cssRules[0].style;
   root.classList.add('spilling');
   const transition=document.startViewTransition(()=>set(mode));
   try{
     await transition.ready;
     const start=performance.now();
     await new Promise(resolve=>{
       function draw(now){
         const p=Math.min(1,Math.max(0,(now-start)/1400));
         const d=inkPath(ink,x,y,radius,p,w,h);
         snapshot.clipPath=d?'path("'+d+'")':'circle(0px)';
         if(p<1)requestAnimationFrame(draw);else resolve();
       }
       requestAnimationFrame(draw);
     });
   }catch{set(mode)}
   finally{
     transition.skipTransition();root.classList.remove('spilling');sheet.remove();busy=false;
   }
 };
});
})();
