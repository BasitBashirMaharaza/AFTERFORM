import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';
import { DynamicFrameLayout, type Frame } from '@/components/ui/dynamic-frame-layout';
import './services.css';
import { Icon } from '@/components/ui/icon';

declare global {
  interface Window {
    afterformPlayFilm: (index: number) => void;
    initAfterformMotion: (root: HTMLElement, stage: HTMLElement, hero: HTMLElement, end: HTMLElement) => (() => void) | undefined;
  }
}

const frames: Frame[] = [
  { title: 'Launch films', category: 'Film', poster: 'post1.jpg', video: 'preview1.mp4', href: '#launch-films' },
  { title: 'Web design', category: 'Digital', poster: 'visions/web-design-frame.webp', href: '#web-design' },
  { title: 'Development', category: 'Build', poster: 'visions/development-frame.webp', href: '#development' },
  { title: 'Motion', category: 'In movement', poster: 'visions/lake.webp', href: '#motion' },
  { title: 'Art direction', category: 'Perspective', poster: 'visions/research-space.jpg', href: '#art-direction' },
  { title: 'Interaction', category: 'Experience', poster: 'visions/interaction-light.jpg', href: '#interaction' },
  { title: 'Studio', category: 'People', poster: 'ridge.jpg', href: '#about-studio' },
  { title: 'Tools', category: 'Playground', poster: 'visions/tools-frame.webp', href: 'tools/' },
  { title: 'Contact', category: 'Start a project', poster: 'Back.jpg', href: '#contact' },
].map((frame, i) => ({ ...frame, id: i + 1, defaultPos: { x: (i % 3) * 4, y: Math.floor(i / 3) * 4, w: 4, h: 4 } }));

const films = [
  { title: 'Nothing Headphone (1)', duration: '00:38', id: 1 },
  { title: 'Google Fitbit Air', duration: '00:42', id: 0 },
  { title: 'AirTag', duration: '00:40', id: 2 },
  { title: 'Pharos Network', duration: '00:34', id: 3 },
  { title: 'Prosper 2027', duration: '00:40', id: 4 },
  { title: 'Axilmas', duration: '00:40', id: 5 },
];
const websites = [
  { name: "Pulse OS", kind: "Business software", image: "pulse-console.webp", url: "https://pulse-os-one.vercel.app/" },
  { name: "Bagley", kind: "Open source", image: "bagley-seal.webp", url: "https://bagley-ebon.vercel.app/" },
  { name: 'Kashmir Handicrafts', kind: 'Commerce', image: 'project0.jpg', url: 'https://kashmirhandicraft.vercel.app/' },
  { name: 'Prosper Atlas', kind: 'Ecosystem', image: 'prosper-atlas.webp', url: 'https://prosper-atlas-echoplex.vercel.app/' },
  { name: 'Proxima', kind: 'Marketplace', image: 'proxima-dock.webp', url: 'https://proxima-byecho.vercel.app/' },
];
const pages = {
  'launch-films': { title: 'Launch films', eyebrow: '01 / Film', description: 'A product, a point of view, a reason to watch. Films made to introduce what comes next.' },
  'web-design': { title: 'Web design', eyebrow: '02 / Digital', description: 'Websites with a clear identity. From the first impression to the details that make a page feel right.' },
  development: { title: 'Development', eyebrow: '03 / Build', description: 'Design brought into the browser. Responsive websites, considered interactions and a launch that works across devices.' },
  motion: { title: 'Motion', eyebrow: '04 / In movement', description: 'A study in light, material and the space between frames.' },
  'art-direction': { title: 'Art direction', eyebrow: '05 / Perspective', description: 'One visual language, from the first reference to the final frame. Material, light and composition working together.' },
  interaction: { title: 'Interaction', eyebrow: '06 / Experience', description: 'Small responses that make a website feel considered. Explore a few of the details we bring into our work.' },
  'about-studio': { title: 'The studio', eyebrow: '07 / People', description: 'Afterform brings web design, development and launch films together. One conversation, from the first idea to the final handover.' },
};
type PageKey = keyof typeof pages;
function route(): PageKey | null {
  const key = location.hash.slice(1);
  return Object.hasOwn(pages, key) ? key as PageKey : null;
}
function enquiry() { document.querySelector<HTMLButtonElement>('header [data-talk]')?.click(); }

function DetailHeader({ page }: { page: PageKey }) {
  const content = pages[page];
  return <div className="detail-intro">
    <a className="back-link" href="#studio"><Icon name="left" />All disciplines</a>
    <div className="detail-heading"><span className="detail-kicker">{content.eyebrow}</span><h1 tabIndex={-1}>{content.title}</h1><p>{content.description}</p></div>
  </div>;
}
function Showcase({ cinema }: { cinema: boolean }) {
  const slides = cinema
    ? films.map(f => ({name:f.title, meta:f.duration, image:'post'+f.id+'.jpg', clip:'preview'+f.id+'.mp4', url:''}))
    : websites.map(w => ({name:w.name, meta:w.kind, image:w.image, clip:'', url:w.url}));
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [modal, setModal] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const start = useRef([0,0]);
  const wheel = useRef({time:0, sum:0, locked:false});
  const active = slides[index];
  const number = (n:number) => String(n).padStart(2,'0');
  const cycle = (n:number) => setIndex(i => (i+n+slides.length)%slides.length);
  const stopped = paused || modal || !visible;
  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    const dialog = document.querySelector('#popup')!;
    const watch = new MutationObserver(() => setModal(dialog.hasAttribute('open')));
    watch.observe(dialog,{attributes:true,attributeFilter:['open']});
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting),{threshold:.15});
    io.observe(root.current!);
    mq.addEventListener('change',sync);
    return () => { io.disconnect(); watch.disconnect(); mq.removeEventListener('change',sync); };
  },[]);
  useEffect(() => {
    const video = media.current;
    if (!video) return;
    if (stopped || reduced) video.pause();
    else video.play().catch(()=>{});
    return () => video.pause();
  }, [index,stopped,reduced]);
  useEffect(() => {
    const el = root.current!;
    function inGallery() {
      const rect = el.getBoundingClientRect();
      return rect.top <= 2 && rect.bottom >= innerHeight-2 &&
        !document.querySelector('dialog[open], header.open');
    }
    const canStep = (step:number) => index+step>=0 && index+step<slides.length;
    function scroll(e: WheelEvent) {
      if (e.ctrlKey || modal || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      if (!inGallery() || !e.cancelable) return;
      const state=wheel.current, now=performance.now();
      const step = Math.sign(e.deltaY);
      if (now-state.time>190 || state.sum*step<0) {state.sum=0;state.locked=false}
      state.time=now;
      if (!canStep(step)) return;
      e.preventDefault();
      if(state.locked)return;
      state.sum+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
      if(Math.abs(state.sum)>=32){state.locked=true;setIndex(index+step)}
    }
    if (cinema) {
      el.addEventListener('wheel',scroll,{passive:false});
      return ()=>el.removeEventListener('wheel',scroll);
    }

    // The fixed header and page edges are outside the gallery element.
    let origin: Touch | undefined;
    let swipe = 0;
    function begin(e:TouchEvent) {
      origin=e.touches.length===1 && inGallery() ? e.touches[0] : undefined;
      swipe=0;
    }
    function track(e:TouchEvent) {
      if (!origin || e.touches.length!==1 || !e.cancelable) {
        origin=undefined;
        swipe=0;
        return;
      }
      const dy=origin.clientY-e.touches[0].clientY;
      const dx=origin.clientX-e.touches[0].clientX;
      swipe=0;
      if (Math.abs(dy)<=Math.abs(dx) || !canStep(Math.sign(dy))) return;
      e.preventDefault();
      if (Math.abs(dy)>45) swipe=Math.sign(dy);
    }
    function finish() {
      if (swipe && inGallery()) setIndex(index+swipe);
      origin=undefined;
      swipe=0;
    }
    window.addEventListener('wheel',scroll,{capture:true,passive:false});
    window.addEventListener('touchstart',begin,{capture:true,passive:true});
    window.addEventListener('touchmove',track,{capture:true,passive:false});
    window.addEventListener('touchend',finish,true);
    return ()=>{
      window.removeEventListener('wheel',scroll,true);
      window.removeEventListener('touchstart',begin,true);
      window.removeEventListener('touchmove',track,true);
      window.removeEventListener('touchend',finish,true);
    };
  },[cinema,index,modal,slides.length]);
  const action = cinema
    ? <button className="lx-go film-project" aria-label={'Play '+active.name} onClick={()=>window.afterformPlayFilm(index)}>Play film</button>
    : <a className="lx-go" href={active.url} target="_blank" rel="noopener noreferrer">Visit website <Icon name="diagonal"/></a>;
  return <section ref={root} aria-label={cinema?'Film selection':'Website selection'}
    className={'lx '+(cinema?'lx-film':'lx-web')+(stopped?' lx-stopped':'')}
    onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();cycle(e.key==='ArrowLeft'?-1:1)}}}
    onTouchStart={e=>{start.current=[e.touches[0].clientX,e.touches[0].clientY]}}
    onTouchEnd={e=>{
      const dx=start.current[0]-e.changedTouches[0].clientX,dy=start.current[1]-e.changedTouches[0].clientY;
      if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy))cycle(Math.sign(dx))
    }}>
    {!cinema && <div key={active.image} className="lx-haze" style={{backgroundImage:"url("+active.image+")"}}/>}
    <div className="lx-art" aria-hidden="true" onClick={cinema?()=>window.afterformPlayFilm(index):undefined}>
      {slides.map((s,i)=><div key={s.name} className={'lx-layer'+(i===index?' current':'')}>
        <img src={s.image} alt=""/>
        {i===index && cinema && !reduced && <video ref={media} src={s.clip} poster={s.image} muted playsInline loop/>}
      </div>)}
    </div>
    <div className="lx-top">
      <a href="#studio"><Icon name="left"/> All disciplines</a>
      <h1 tabIndex={-1}>{cinema?'Launch films':'Web design'}</h1>
      <span>{number(index+1)}　/　{number(slides.length)}</span>
    </div>
    <div className="lx-copy">
      <div key={index} className="lx-type">
        <small>{cinema?'Launch film　 /　':'Web design　 /　'}{active.meta}</small>
        <h2 aria-label={active.name}>{cinema ? active.name : <>{active.name.split(" ").map((word,j)=><span className="lx-word" key={j} aria-hidden="true">{j>0 && "\u00a0"}{Array.from(word).map((letter,i)=><span key={i} style={{animationDelay:(j*5+i)*22+"ms"}}>{letter}</span>)}</span>)}</>}</h2>
      </div>
      {action}
    </div>
    <div className="lx-bottom">
      <div className="lx-list" role="group" aria-label="Choose project">
        {slides.map((s,i)=><button key={s.name} aria-pressed={index===i} onClick={()=>setIndex(i)}>
          {cinema && <><small>{number(i+1)}</small><img src={s.image} alt=""/></>}<span>{s.name}</span>{cinema && <small>{s.meta}</small>}
          <i>{i===index && <b onAnimationEnd={()=>cycle(1)}/>}</i>
        </button>)}
      </div>
      <div className="lx-buttons">
        <button aria-label="Previous project" onClick={()=>cycle(-1)}>Prev</button>
        {!reduced && <button aria-label={paused?'Resume slideshow':'Pause slideshow'} onClick={()=>setPaused(!paused)}>{paused?'Resume':'Pause'}</button>}
        <button aria-label="Next project" onClick={()=>cycle(1)}>Next</button>
      </div>
    </div>
  </section>
}
function DevelopmentPage() {
  return <>
    <div className="development-feature"><img className="development-loop" src="visions/development-loop.svg" alt="Animated interface schematic showing a responsive layout and its connected components" /><div><span className="detail-kicker">From design to deployment</span><h2>Built for the way people browse.</h2><p>Fluid layouts. Keyboard access. Responsive media. We carry the design through to the details of the finished website.</p><a className="detail-text-link" href={websites.find(w=>w.name==='Proxima')!.url} target="_blank" rel="noopener noreferrer">Explore Proxima <Icon name="diagonal" /></a></div></div>
    <div className="delivery-list"><h2>What we build</h2>{[
      ['Responsive interfaces', 'Layouts that adapt to a phone, a tablet and a wide screen.'],
      ['Interaction and motion', 'Transitions, feedback and media that serve the experience.'],
      ['Launch and handover', 'A website ready to publish, with the source files in your hands.'],
    ].map(([title, body], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
  </>;
}
function MotionPage() {
  const root = useRef<HTMLDivElement>(null), stage = useRef<HTMLDivElement>(null), intro = useRef<HTMLDivElement>(null), end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current && stage.current && intro.current && end.current) return window.initAfterformMotion(root.current, stage.current, intro.current, end.current);
  }, []);
  return <>
    <div id="motionSequenceRoot" ref={root}>
      <div className="motion-intro" ref={intro} style={{ backgroundImage: 'linear-gradient(90deg,#070809e8,#07080980),url(visions/lake.webp)', backgroundPosition: 'center', backgroundSize: 'cover' }}><div><a className="back-link" href="#studio"><Icon name="left" />All disciplines</a><span className="detail-kicker">04 / In movement</span><h1 tabIndex={-1}>Motion</h1><p>{pages.motion.description}</p><span className="motion-cue">Scroll to explore <Icon name="down" /></span></div></div>
      <div className="sequence" ref={stage} aria-label="Afterimage motion study">
        <div className="scenery" aria-hidden="true"><img src="visions/lake.webp" alt="" /><img src="visions/titanium.webp" alt="" /><img src="visions/stone.webp" alt="" /></div>
        <article><div className="shot"><img src="visions/lake.webp" alt="A silver ring above a lake" /></div><h2>Afterimage</h2><p>At first, the lake is still.</p><p>Then the reflection breaks.</p></article>
        <div className="insert reflection" aria-hidden="true"><img src="visions/lake.webp" alt="" /></div>
        <article><div className="shot"><img src="visions/titanium.webp" alt="Light tracing ridges of machined metal" /></div><p>A ridge catches the light.</p><p>Then the next. And the next.</p></article>
        <article><div className="lens"><div className="moon" /><img src="visions/stone.webp" alt="A moon rises behind a dark tower" /><i /></div><p>The moon rises.</p><p>The circle becomes a lens.</p></article>
        <div className="insert step" aria-hidden="true"><img src="visions/stone.webp" alt="" /></div>
      </div>
    </div>
    <div className="motion-end" ref={end}><span className="detail-kicker">Light. Material. Movement.</span><h2>A different<br />point of view.</h2><a className="detail-text-link" href="#launch-films">Explore launch films <Icon name="diagonal" /></a></div>
  </>;
}
function ArtPage() {
  return <div className="art-studies">{[
    ['visions/research-form.jpg', 'Form', 'A marble sculpture photographed in a museum.'],
    ['visions/research-material.jpg', 'Material', 'A close view of the crystalline surface of galvanized steel.'],
    ['visions/research-space.jpg', 'Space', 'Concrete architecture seen from below, framed against the sky.'],
  ].map(([image, title, alt]) => <figure key={title}><div className="art-label"><span>Visual study</span><h2>{title}</h2></div><img src={image} alt={alt} loading="lazy" /></figure>)}</div>;
}
function InteractionPage() {
  const [flipped, setFlipped] = useState(false);
  return <div className="interaction-studies"><article><span className="detail-kicker">01 / A change of perspective</span><h2>Two sides. One identity.</h2><button className="interaction-card" aria-label="Flip studio card" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}><span className={flipped ? 'turned' : ''}><img src="Front.jpg" alt="Afterform studio card, front" /><img src="Back.jpg" alt="Afterform studio card, back" /></span></button><button className="detail-text-link" onClick={() => setFlipped(!flipped)}>Flip the card <Icon name="refresh" /></button></article><article><span className="detail-kicker">02 / A place to experiment</span><h2>Marks in motion.</h2><img className="interaction-poster" src="visions/interaction-light.jpg" alt="Photographed light trails moving across a dark night scene" /><a className="detail-text-link" href="tools/">Open the tools playground <Icon name="diagonal" /></a></article></div>;
}
function StudioPage() {
  return <div className="studio-detail"><img src="ridge.jpg" alt="Mountain landscape behind the Afterform identity" /><div className="studio-people"><h2>Lead Designers</h2><a href="https://portfolio-isharik.vercel.app/" target="_blank" rel="noopener noreferrer"><span>Sharik Hussain</span><span>Portfolio <Icon name="diagonal" /></span></a><a href="https://basitbashir.vercel.app/" target="_blank" rel="noopener noreferrer"><span>Basit Bashir</span><span>Portfolio <Icon name="diagonal" /></span></a><p className="studio-reach">Reach our core team at <a href="mailto:studiosafterform@gmail.com">studiosafterform@gmail.com</a></p></div></div>;
}
function DetailPage({ page }: { page: PageKey }) {
  return <article className={`detail-page ${page === 'motion' ? 'motion-page' : ''}`} aria-label={pages[page].title}>
    {page !== 'motion' && page !== 'launch-films' && page !== 'web-design' && <DetailHeader page={page} />}
    <div className="detail-body">{page === 'launch-films' || page === 'web-design' ? <Showcase key={page} cinema={page==='launch-films'} /> : page === 'development' ? <DevelopmentPage /> : page === 'motion' ? <MotionPage /> : page === 'art-direction' ? <ArtPage /> : page === 'interaction' ? <InteractionPage /> : <StudioPage />}</div>
    <div className="detail-close"><a href="#studio"><Icon name="left" />Explore all disciplines</a><button className="pill" onClick={enquiry}>Let’s talk <Icon name="diagonal" /></button></div>
  </article>;
}

function App() {
  const [page, setPage] = useState<PageKey | null>(route);
  const previous = useRef<PageKey | null>(null);
  const homePosition = useRef(0);
  useEffect(() => {
    const update = () => setPage(route());
    addEventListener('hashchange', update);
    return () => removeEventListener('hashchange', update);
  }, []);
  useLayoutEffect(() => {
    const home = document.getElementById('homepage')!;
    const detail = document.getElementById('detail-root')!;
    if (page && !previous.current) homePosition.current = window.scrollY;
    home.hidden = Boolean(page);
    detail.hidden = !page;
    document.body.classList.toggle('viewing-detail', Boolean(page));
    document.title = page ? `${pages[page].title} — Afterform` : 'Afterform — Web design, development & launch films';
    if (page) {
      document.querySelectorAll<HTMLVideoElement>('#homepage video').forEach(video => video.pause());
      document.querySelector<HTMLElement>('#home')?.classList.remove('watching');
      window.scrollTo({ top: 0, behavior: 'instant' });
      detail.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
    } else if (previous.current) {
      const destination = document.getElementById(location.hash.slice(1) || 'studio');
      if (destination) { destination.scrollIntoView({ behavior: 'instant' }); destination.tabIndex = -1; destination.focus({ preventScroll: true }); }
      else window.scrollTo({ top: homePosition.current, behavior: 'instant' });
    }
    previous.current = page;
  }, [page]);
  return <>
    <div className="disciplines-heading"><h2>Different disciplines.<br /><span>One point of view.</span></h2><p>From the first frame to the final interaction.<br />Explore what we do.</p></div>
    <DynamicFrameLayout frames={frames} hoverSize={6} gapSize={4} showFrames />
    <div className="disciplines-foot"><span>Design, build, move.</span><span>Choose a frame to explore <Icon name="diagonal" /></span></div>
    {page && createPortal(<DetailPage key={page} page={page} />, document.getElementById('detail-root')!)}
  </>;
}

createRoot(document.getElementById('services')!).render(<App />);
