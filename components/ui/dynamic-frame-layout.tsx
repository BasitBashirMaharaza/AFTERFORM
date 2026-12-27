"use client";

// Adapted from Dynamic Frame Layout by @oeneco, supplied in the project brief.
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Icon } from './icon';

export interface Frame {
  id: number;
  title: string;
  category: string;
  href: string;
  poster: string;
  video?: string;
  defaultPos: { x: number; y: number; w: number; h: number };
  mediaSize?: number;
  corner?: string;
  edgeHorizontal?: string;
  edgeVertical?: string;
  borderThickness?: number;
  borderSize?: number;
}

interface DynamicFrameLayoutProps {
  frames: Frame[];
  className?: string;
  showFrames?: boolean;
  hoverSize?: number;
  gapSize?: number;
}

function DecodeLabel({ active }: { active: boolean }) {
  const word = 'EXPLORE';
  const [text, setText] = useState(word);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!active || reduce) { setText(word); return; }
    const symbols = '01/#<>_+[]';
    let tick = 0;
    const timer = window.setInterval(() => {
      const settled = Math.floor(tick / 2);
      setText(Array.from(word, (letter, index) => index < settled ? letter : symbols[(tick * 3 + index * 7) % symbols.length]).join(''));
      tick++;
      if (settled >= word.length) window.clearInterval(timer);
    }, 36);
    return () => window.clearInterval(timer);
  }, [active, reduce]);
  return <span className="explore-word" data-decoding={text !== word}>{Array.from(text, (letter, index) => <span key={index}>{letter}</span>)}</span>;
}

function FrameComponent({ frame, active, showFrames }: { frame: Frame; active: boolean; showFrames: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !frame.video) return;
    let cancelled = false;
    const stop = () => { video.pause(); setPlaying(false); };
    const play = () => {
      if (!active || reduce || document.hidden) { stop(); return; }
      if (!video.hasAttribute('src')) video.src = frame.video!;
      video.play().then(() => { if (!cancelled && active) setPlaying(true); }).catch(() => setPlaying(false));
    };
    document.addEventListener('visibilitychange', play);
    play();
    return () => { cancelled = true; video.pause(); document.removeEventListener('visibilitychange', play); };
  }, [active, reduce, frame.video]);
  return <>
    <div className="frame-media absolute inset-0 overflow-hidden" style={{ transform: `scale(${frame.mediaSize ?? 1})` }}>
      <img src={frame.poster} alt="" loading="lazy" decoding="async" />
      {frame.video && <video ref={videoRef} className={active && playing ? 'is-playing' : ''} muted loop playsInline preload="none" aria-hidden="true" />}
    </div>
    {showFrames && <span className="frame-corners" aria-hidden="true" />}
    <span className="frame-top"><span>{String(frame.id).padStart(2, '0')} / {frame.category}</span><span className="frame-arrow" aria-hidden="true"><Icon name="diagonal" /></span></span>
    <span className="frame-title">{frame.title}</span>
    <span className="frame-explore" aria-hidden="true"><DecodeLabel active={active} /><Icon name="diagonal" /></span>
  </>;
}

export function DynamicFrameLayout({ frames, className = '', showFrames = false, hoverSize = 6, gapSize = 4 }: DynamicFrameLayoutProps) {
  const [hovered, setHovered] = useState<{ row: number; col: number } | null>(null);
  const reduce = useReducedMotion();
  const sizes = (axis: 'row' | 'col') => hovered === null ? '4fr 4fr 4fr' : [0, 1, 2].map(i => `${i === hovered[axis] ? Math.min(8, Math.max(4, hoverSize)) : (12 - Math.min(8, Math.max(4, hoverSize))) / 2}fr`).join(' ');
  return <div className={`dynamic-frames relative w-full ${className}`} onPointerLeave={() => setHovered(null)} onClick={() => setHovered(null)} style={{
    gridTemplateRows: sizes('row'), gridTemplateColumns: sizes('col'), gap: `${gapSize}px`,
    transitionDuration: reduce ? '0ms' : undefined,
  }}>
    {frames.map(frame => {
      const row = Math.floor(frame.defaultPos.y / 4), col = Math.floor(frame.defaultPos.x / 4);
      const active = hovered?.row === row && hovered?.col === col;
      return <motion.a key={frame.id} href={frame.href} className={`dynamic-frame relative overflow-hidden ${active ? 'is-active' : ''}`}
        style={{ gridRow: row + 1, gridColumn: col + 1 }}
        onPointerEnter={event => { if (event.pointerType === 'mouse' && matchMedia('(hover: hover) and (pointer: fine)').matches) setHovered({ row, col }); }}
        onFocus={() => setHovered({ row, col })}
        onBlur={event => { if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node)) setHovered(null); }}
        aria-label={`Explore ${frame.title}`}>
        <FrameComponent frame={frame} active={active} showFrames={showFrames} />
      </motion.a>;
    })}
  </div>;
}
