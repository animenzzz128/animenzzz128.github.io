import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../lang';
import T from '../components/T';
import { event, track } from '../analytics';
import meta from '../meta.json';
import { HERO_MEDIA } from './media';
import '@fontsource-variable/archivo/wdth-italic.css';
import '@fontsource/urbanist/600.css';
import '@fontsource/urbanist/700.css';
import './hero.css';

const EMAIL = 'jacky.yao@yale.edu';
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Turns the head clip toward the pointer by seeking it; the clip is never played. */
function useHeadFollow(video: React.RefObject<HTMLVideoElement>, frame: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const v = video.current, f = frame.current;
    if (!v || !f || !HERO_MEDIA.head || reduced()) return;
    let url = '', gone = false, raf = 0, shown = -1, target = -1, last = performance.now(), seen = false;
    // Whole clip in memory so every seek is instant; a streamed source waits on the network.
    fetch(HERO_MEDIA.head).then((r) => (r.ok ? r.blob() : Promise.reject())).then((b) => {
      if (gone) return; url = URL.createObjectURL(b); v.src = url;
    }).catch(() => { if (!gone) v.src = HERO_MEDIA.head; });
    const onSeeked = () => { if (!seen) { seen = true; v.classList.add('on'); } };
    v.addEventListener('seeked', onSeeked);
    const move = (e: PointerEvent) => {
      const r = f.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, ((e.clientX - r.left) / r.width - 0.14) / 0.72));
      if (v.duration) target = p * v.duration;
      last = performance.now();
    };
    window.addEventListener('pointermove', move, { passive: true });
    const tick = (now: number) => {
      const d = v.duration;
      if (d) {
        if (target < 0) target = d / 2;
        if (now - last > 3500) target = d / 2 + Math.sin((now - last - 3500) / 1600) * 0.32 * d; // idle drift
        if (shown < 0) shown = target;
        shown += (target - shown) * 0.14;
        if (!v.seeking && Math.abs(v.currentTime - shown) > 0.02) v.currentTime = shown;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      gone = true; cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move); v.removeEventListener('seeked', onSeeked);
      if (url) URL.revokeObjectURL(url);
    };
  }, [video, frame]);
}

/** Dot on the pointer, ring easing after it (fine pointers only). */
function useCursor(dot: React.RefObject<HTMLDivElement>, ring: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches || !dot.current || !ring.current) return;
    document.documentElement.classList.add('hero-cursor');
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; dot.current!.style.transform = `translate(${x}px, ${y}px)`; };
    const tick = () => {
      rx += (x - rx) * 0.55; ry += (y - ry) * 0.55;
      ring.current!.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); document.documentElement.classList.remove('hero-cursor'); };
  }, [dot, ring]);
}

/** One ~1.8s Web Animations timeline: header, eyebrow tracking, blurred headline rise, subtitle and captions, button. */
function useEntrance(root: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    const r = root.current;
    if (!r || reduced()) return;
    const q = (s: string) => Array.from(r.querySelectorAll<HTMLElement>(s));
    const ease = 'cubic-bezier(.2,.7,.2,1)';
    const anims: Animation[] = [];
    const add = (els: HTMLElement[], k: Keyframe[], delay: number, duration: number, easing = ease) =>
      els.forEach((el) => anims.push(el.animate(k, { delay, duration, easing, fill: 'backwards' })));
    add(q('.h-logo, .h-menu'), [{ opacity: 0, transform: 'translateY(-24px)' }, { opacity: 1, transform: 'none' }], 0, 600);
    add(q('.h-eyebrow'), [{ opacity: 0, letterSpacing: '.9em' }, { opacity: 1, letterSpacing: '.46em' }], 250, 900);
    add(q('.h-title'), [{ opacity: 0, transform: 'translateY(40px)', filter: 'blur(14px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], 450, 900);
    add(q('.h-sub, .h-cap'), [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], 950, 600);
    add(q('.h-push'), [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1.08)', offset: 0.7 }, { opacity: 1, transform: 'scale(1)' }], 1300, 500);
    return () => anims.forEach((a) => a.cancel());
  }, [root]);
}

export default function HomeHero() {
  const [lang, setLang] = useLang();
  const [helmet, setHelmet] = useState(false);
  const [menu, setMenu] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const dome = useRef<HTMLImageElement>(null);
  const push = useRef<HTMLButtonElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useHeadFollow(video, frame);
  useCursor(dot, ring);
  useEntrance(root);

  useEffect(() => {
    document.documentElement.classList.add('hero-on');
    document.title = (meta as Record<string, { title: string }>)['/'].title;
    track({ path: '/', title: document.title });
    return () => document.documentElement.classList.remove('hero-on');
  }, []);
  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [menu]);

  function toggleHelmet() {
    const on = !helmet;
    setHelmet(on);
    event(on ? 'hero/helmet-on' : 'hero/helmet-off');
    push.current?.animate([{ transform: 'scale(1)' }, { transform: 'scale(.88)' }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' });
    const d = dome.current;
    if (!d) return;
    const up = { opacity: 0, transform: 'translateY(calc(-70 * var(--k)))' };
    const down = { opacity: 1, transform: 'translateY(0)' };
    const keys: Keyframe[] = on
      ? [up, { opacity: 1, transform: 'translateY(calc(6 * var(--k)))', offset: 0.72 }, down] // drop with a slight overshoot
      : [down, { opacity: 1, transform: 'translateY(calc(6 * var(--k)))', offset: 0.28 }, up];
    d.animate(keys, { duration: reduced() ? 1 : 720, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'forwards' });
  }

  return (
    <div className="hero-stage" ref={root}>
      <div className="h-frame" ref={frame}>
        <div className="h-scene">
        <img className="h-plate" src={HERO_MEDIA.plate} alt="A 3D cartoon of Jacky in a space suit in front of a glowing planet" />
        {HERO_MEDIA.head && <video className="h-head" ref={video} muted playsInline preload="auto" aria-hidden="true" />}
        <img className="h-helmet" ref={dome} src={HERO_MEDIA.helmet} alt="" />
        <button ref={push} type="button" className={`h-push${helmet ? ' lit' : ''}`} aria-pressed={helmet} onClick={toggleHelmet}
          aria-label={lang === 'zh' ? '戴上或摘下头盔' : 'Put the helmet on or off'}>
          <span>PUSH</span><span>ME</span>
        </button>
        </div>
      </div>

      <header className="h-head-bar">
        <Link to="/" className="h-logo" aria-label="Jacky Yao, home"><span className="h-disc" aria-hidden="true" /><span>Jacky Yao</span></Link>
        <button type="button" className="h-menu" aria-expanded={menu} aria-controls="h-nav" aria-label={lang === 'zh' ? '打开菜单' : 'Open menu'} onClick={() => setMenu(true)}>
          <i /><i /><i />
        </button>
      </header>

      <div className="h-copy">
        <div className="h-eyebrow">HI, I’M</div>
        <h1 className="h-title">JACKY</h1>
        <p className="h-sub"><T en="Strategy and analytics background, now building AI products" zh="战略与数据分析出身，现在做 AI 产品" /></p>
      </div>

      <div className="h-cap left">Yale SOM · MMS ’27</div>
      <a className="h-cap right" href={`mailto:${EMAIL}`} onClick={() => event('contact/mailto@hero')}>{EMAIL}</a>

      <nav id="h-nav" className={`h-nav${menu ? ' open' : ''}`} aria-label="Pages" hidden={!menu}>
        <button type="button" className="h-close" onClick={() => setMenu(false)} aria-label={lang === 'zh' ? '关闭菜单' : 'Close menu'}>×</button>
        <ul>
          <li><Link to="/projects"><T en="Projects" zh="项目" /></Link></li>
          <li><Link to="/games"><T en="Games" zh="游戏" /></Link></li>
          <li><Link to="/experience"><T en="Experience" zh="经历" /></Link></li>
          <li><Link to="/about"><T en="About" zh="关于我" /></Link></li>
          <li><Link to="/notes"><T en="Notes" zh="笔记" /></Link></li>
        </ul>
        <div className="h-nav-row">
          <span className="en"><a href="/resume/Jiaqi_Yao_Resume_EN.pdf" target="_blank" rel="noopener" onClick={() => event('resume/en@hero-menu')}>Résumé (PDF)</a></span>
          <span className="zh"><a href="/resume/Jiaqi_Yao_Resume_CN.pdf" target="_blank" rel="noopener" onClick={() => event('resume/zh@hero-menu')}>简历 PDF</a></span>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href="https://www.linkedin.com/in/jiaqi-jacky-yao-94188b25a/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://github.com/animenzzz128" target="_blank" rel="noopener">GitHub</a>
          <button type="button" onClick={() => { const l = lang === 'en' ? 'zh' : 'en'; event(`lang/${l}`); setLang(l); }}>{lang === 'en' ? '中文' : 'English'}</button>
        </div>
      </nav>

      <div className="h-dot" ref={dot} aria-hidden="true" />
      <div className="h-ring" ref={ring} aria-hidden="true" />
    </div>
  );
}
