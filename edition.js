(()=>{
 const footer=document.getElementById('signature'),tools=document.querySelector('.matrix'),base=tools?'../':'';
 footer.innerHTML=`<div class="hatch"></div>
<div class="fields">
<div><h2>Navigation</h2><a href="${base}#openingShot">Home</a><a href="${base}#studio">Studio</a><a href="${base}tools/">Tools</a><a href="${base}#contact">Contact</a></div>
<div><h2>Connect</h2><a href="mailto:hello@afterform.studio">Email us <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a><a href="https://portfolio-isharik.vercel.app/" target="_blank" rel="noopener">Sharik Hussain <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a><a href="https://basitbashir.vercel.app/" target="_blank" rel="noopener">Basit Bashir <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a></div>
<div><h2>System</h2><small>Appearance</small>Monochrome<small>Motion</small><span id="motionState"></span></div>
<div><h2>Resources</h2><a href="${base}card/">Studio card <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a><a href="${base}Afterform-Launch.mp4">Launch film <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a><a href="${base}tools/credits.txt">Credits <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="${base}icons.svg#diagonal"/></svg></a></div>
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
 // ASCII Footer by @abushaidislam7, adapted for a static site.
function fastHash(x, y, seed) {
  let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const SPARK_CHARS = [".", ".", ":", "."];
const WISP_CHARS = [".", ":", "/", "\\", "-", ":"];
const EDGE_CHARS = ["/", "\\", "+", "*", "=", ":", "/", "\\"];

function formatClock(date) {
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}


 const reducedMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const brandPool=[...'AFTERFORM'],intensity=.68,speed=.42,interactive=true,isDark=true;
 const pointerRef={current:{x:-1,y:-1,active:false}},canvas=footer.querySelector('canvas');
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();
    let accumulator = 0;
    let tickCount = 0;
    let simTime = 0;
    let riseProgress = reducedMotion ? 1 : 0.14;

    const clampedIntensity = Math.max(0.25, Math.min(1, intensity));
    const clampedSpeed = Math.max(0.25, Math.min(2.5, speed));

    let cols = 0;
    let rows = 0;
    let cellW = 7.0;
    let cellH = 10.8;
    let heat = new Float32Array(0);
    let nextHeat = new Float32Array(0);

    const allocateGrid = (width, height) => {
      cellW = width < 480 ? 6.2 : 7.0;
      cellH = width < 480 ? 9.6 : 10.8;

      const newCols = Math.max(24, Math.ceil(width / cellW));
      const newRows = Math.max(12, Math.ceil(height / cellH));

      if (newCols !== cols || newRows !== rows) {
        cols = newCols;
        rows = newRows;
        heat = new Float32Array(cols * rows);
        nextHeat = new Float32Array(cols * rows);
      }
    };

    const stepFire = (dtStep) => {
      if (cols === 0 || rows === 0) return;

      tickCount += 1;
      simTime += dtStep;
      riseProgress = Math.min(1, riseProgress + dtStep * 0.85);

      const easedRise = 1 - Math.pow(1 - riseProgress, 3);
      const targetReachRows = Math.max(
        6,
        rows * (0.34 + clampedIntensity * 0.56) * easedRise
      );
      const baseCooling = 1.06 / targetReachRows;

      const ptr = pointerRef.current;
      const ptrCol = ptr.active ? Math.floor(ptr.x * cols) : -1;
      const ptrRow = ptr.active ? Math.floor(ptr.y * rows) : -1;

      // Seed bottom ember bed with multi-plume shifting turbulence
      for (let c = 0; c < cols; c++) {
        const nx = c / Math.max(1, cols - 1);
        const plumeWave =
          0.54 +
          0.22 * Math.sin(nx * 13.0 + simTime * 1.4) +
          0.15 * Math.cos(nx * 27.0 - simTime * 2.0 + 0.7) +
          0.1 * Math.sin(nx * 44.0 + simTime * 3.1);

        const flicker = fastHash(c, tickCount, 13);
        const bedHeat = Math.min(
          1,
          Math.max(0.26, (plumeWave * 0.82 + flicker * 0.4) * easedRise)
        );

        heat[(rows - 1) * cols + c] = bedHeat;
        if (rows > 2) {
          const idx2 = (rows - 2) * cols + c;
          heat[idx2] = Math.max(
            heat[idx2] * 0.45,
            bedHeat * (0.8 + fastHash(c, tickCount, 29) * 0.25)
          );
        }
      }

      // Pointer heat & draft stoking
      if (interactive && ptr.active && ptrCol >= 0 && ptrRow >= 0) {
        const radius = Math.max(3, Math.floor(cols * 0.055));
        for (let dy = -radius; dy <= radius; dy++) {
          const r = ptrRow + dy;
          if (r < 1 || r >= rows) continue;
          for (let dx = -radius; dx <= radius; dx++) {
            const c = ptrCol + dx;
            if (c < 0 || c >= cols) continue;
            const d2 = dx * dx + dy * dy;
            if (d2 <= radius * radius) {
              const boost = (1 - d2 / (radius * radius)) * 0.62;
              const idx = r * cols + c;
              heat[idx] = Math.min(1, Math.max(heat[idx], boost));
            }
          }
        }
      }

      // Cellular upward advection with stochastic wind & cooling pockets
      for (let r = 0; r < rows - 1; r++) {
        const heightRatio = (rows - 1 - r) / Math.max(1, rows - 1);
        for (let c = 0; c < cols; c++) {
          const rndWind = fastHash(c, r, tickCount * 3 + 7);
          const rndDecay = fastHash(c, r, tickCount * 5 + 19);

          const breeze = Math.sin(simTime * 1.15 + r * 0.14) * 0.2;
          let srcCol = c;
          if (rndWind + breeze < 0.31) srcCol = c - 1;
          else if (rndWind + breeze > 0.69) srcCol = c + 1;

          if (srcCol < 0) srcCol = 0;
          else if (srcCol >= cols) srcCol = cols - 1;

          const below = heat[(r + 1) * cols + srcCol];
          const belowCenter = heat[(r + 1) * cols + c];
          const below2 =
            r + 2 < rows ? heat[(r + 2) * cols + c] : belowCenter;

          const advected = below * 0.62 + belowCenter * 0.24 + below2 * 0.14;
          const eddy =
            Math.sin(c * 0.28 + simTime * 1.7) *
            Math.cos(r * 0.24 - simTime * 2.5);
          const cooling =
            baseCooling *
            (0.45 + rndDecay * 1.2 + (eddy > 0.35 ? 0.5 : 0)) *
            (1 + heightRatio * 0.42);

          const v = advected - cooling;
          nextHeat[r * cols + c] = v > 0.015 ? v : 0;
        }
      }

      for (let c = 0; c < cols; c++) {
        nextHeat[(rows - 1) * cols + c] = heat[(rows - 1) * cols + c];
      }
      const tmp = heat;
      heat = nextHeat;
      nextHeat = tmp;
    };

    const renderGrid = () => {
      const parent = canvas.parentElement;
      if (!parent || cols === 0 || rows === 0) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;

      ctx.clearRect(0, 0, width, height);
      ctx.font = `500 ${Math.round(cellH - 1.5)}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      ctx.textBaseline = "top";

      const glyphTick = Math.floor(tickCount / 2);

      for (let r = 0; r < rows; r++) {
        const py = r * cellH;
        const rowOffset = r * cols;

        for (let c = 0; c < cols; c++) {
          const h = heat[rowOffset + c];
          if (h < 0.065) continue;

          const pick = fastHash(c, r, glyphTick);
          let ch = " ";
          let alpha = 1;

          if (h < 0.15) {
            if (pick < 0.56) continue;
            ch = SPARK_CHARS[Math.floor(pick * SPARK_CHARS.length) % SPARK_CHARS.length];
            alpha = 0.38 + h * 1.6;
          } else if (h < 0.30) {
            if (pick < 0.14) continue;
            ch = WISP_CHARS[Math.floor(pick * WISP_CHARS.length) % WISP_CHARS.length];
            alpha = 0.48 + h * 1.05;
          } else if (h < 0.50) {
            ch = EDGE_CHARS[Math.floor(pick * EDGE_CHARS.length) % EDGE_CHARS.length];
            alpha = 0.68 + h * 0.4;
          } else if (h < 0.76) {
            if (pick < 0.16) {
              ch = pick < 0.08 ? "/" : "\\";
            } else if (pick < 0.24) {
              ch = "*";
            } else {
              const bIdx =
                Math.floor(fastHash(c, r, glyphTick + 97) * brandPool.length) %
                brandPool.length;
              ch = brandPool[bIdx];
            }
            alpha = 0.86;
          } else {
            if (pick < 0.78) {
              ch = "#";
            } else {
              const bIdx =
                Math.floor(fastHash(c, r, glyphTick + 41) * brandPool.length) %
                brandPool.length;
              ch = brandPool[bIdx];
            }
            alpha = 0.96;
          }

          ctx.fillStyle = isDark
            ? `rgba(244,244,245,${Math.min(1, alpha).toFixed(2)})`
            : `rgba(24,24,27,${Math.min(0.88, alpha * 0.88).toFixed(2)})`;
          ctx.fillText(ch, c * cellW, py);
        }
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (width <= 0 || height <= 0) return;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      allocateGrid(width, height);

      if (reducedMotion) {
        riseProgress = 1;
        for (let i = 0; i < 40; i++) {
          stepFire(1 / 28);
        }
        renderGrid();
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) {
      ro.observe(canvas.parentElement);
    }

    const fixedStep = 1 / 28;
    const loop = (ts) => {
      const dt = Math.min((ts - lastTs) / 1000, 0.08);
      lastTs = ts;

      if (!paused) {
        accumulator += dt * clampedSpeed;
        let steps = 0;
        while (accumulator >= fixedStep && steps < 3) {
          stepFire(fixedStep);
          accumulator -= fixedStep;
          steps += 1;
        }
        if(steps)renderGrid();
      }

      if (!paused) {
        rafId = requestAnimationFrame(loop);
      }
    };

    

const toggle=footer.querySelector('#fireToggle');
    const clock=footer.querySelector('time');
    const time=()=>clock.textContent=formatClock(new Date());
    let visible=false,paused=reducedMotion,timer;
    function update(){
      cancelAnimationFrame(rafId);
      clearInterval(timer);
      toggle.textContent=paused?'Play':'Pause';
      toggle.setAttribute('aria-pressed',paused);
      toggle.setAttribute('aria-label',paused?'Resume ASCII fire':'Pause ASCII fire');
      footer.querySelector('#fireState').textContent=(paused?'ASCII.IDLE':'ASCII.LIVE')+' +';
      footer.querySelector('#motionState').textContent=paused?'Paused':'Active';
      if(!visible||document.hidden)return;
      time();timer=setInterval(time,1000);
      if(!paused){lastTs=performance.now();rafId=requestAnimationFrame(loop)}
    }
    toggle.onclick=()=>{paused=!paused;update()};
    canvas.onpointermove=e=>{pointerRef.current={x:e.offsetX/canvas.clientWidth,y:e.offsetY/canvas.clientHeight,active:true}};
    canvas.onpointerleave=()=>pointerRef.current.active=false;
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(footer);
    document.addEventListener('visibilitychange',update);
    time();update();
})();
