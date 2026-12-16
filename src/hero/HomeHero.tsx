import { useCallback, useEffect, useRef, useState } from 'react';
import Explore from './Explore';
import Menu, { MenuButton } from './Menu';
import { Link } from 'react-router-dom';
import { homeUrl, useLang } from '../lang';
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
    // Phones: tilting the phone left and right turns the head. Sideways tilt is gamma held upright and beta on its side.
    const tilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null || !v.duration) return;
      const a = (screen.orientation?.angle ?? (window as Window & { orientation?: number }).orientation ?? 0) as number;
      const side = a === 90 ? e.beta : a === 270 || a === -90 ? -e.beta : a === 180 ? -e.gamma : e.gamma;
      target = Math.min(1, Math.max(0, (side + 22) / 44)) * v.duration;
      last = performance.now();
    };
    // iOS asks for permission, and only from a tap; the first tap on the helmet control asks once.
    type DOE = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> };
    const DO = (window as Window & { DeviceOrientationEvent?: DOE }).DeviceOrientationEvent;
    let asked = false;
    const ask = () => {
      if (asked) return; asked = true;
      DO?.requestPermission?.().catch(() => undefined);
    };
    // Listen from the start: Android sends events without asking, and iOS starts sending them once allowed.
    if (matchMedia('(pointer: coarse)').matches && DO) {
      window.addEventListener('deviceorientation', tilt);
      if (typeof DO.requestPermission === 'function') f.querySelector('.h-push')?.addEventListener('touchend', ask, { passive: true });
    }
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
      window.removeEventListener('deviceorientation', tilt); f.querySelector('.h-push')?.removeEventListener('touchend', ask);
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
    const stage = dot.current.closest('.hero-stage');
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY; dot.current!.style.transform = `translate(${x}px, ${y}px)`;
      // The ring cursor belongs to the hero only; the content below keeps the normal pointer.
      document.documentElement.classList.toggle('hero-cursor-in', !!stage && stage.contains(e.target as Node));
    };
    const tick = () => {
      rx += (x - rx) * 0.55; ry += (y - ry) * 0.55;
      ring.current!.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); document.documentElement.classList.remove('hero-cursor', 'hero-cursor-in'); };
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
    add(q('.h-logo'), [{ opacity: 0, transform: 'translateY(-24px)' }, { opacity: 1, transform: 'none' }], 0, 600);
    add(q('.h-eyebrow'), [{ opacity: 0, letterSpacing: '.9em' }, { opacity: 1, letterSpacing: '.46em' }], 80, 600);
    add(q('.h-title'), [{ opacity: 0, transform: 'translateY(40px)', filter: 'blur(14px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], 160, 680);
    add(q('.h-sub, .h-bio, .h-about, .h-actions'), [{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], 440, 500);
    add(q('.h-push'), [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1.08)', offset: 0.7 }, { opacity: 1, transform: 'scale(1)' }], 1300, 500);
    return () => anims.forEach((a) => a.cancel());
  }, [root]);
}

export default function HomeHero() {
  const [lang, setLang] = useLang();
  const ops = homeUrl !== '/';
  const [helmet, setHelmet] = useState(false);
  const [menu, setMenu] = useState(false);
  const closeMenu = useCallback(() => setMenu(false), []);
  const openMenu = useCallback(() => { event('menu/open'); setMenu(true); }, []);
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
    const anchor = location.hash.startsWith('#x-') && document.getElementById(location.hash.slice(1));
    if (anchor) anchor.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = (meta as Record<string, { title: string }>)['/'].title;
    track({ path: '/', title: document.title });
    return () => document.documentElement.classList.remove('hero-on');
  }, []);
  // Leaving the hero: the arrow, the first wheel-down at the top, or a sideways swipe on phones all fly to the content.
  useEffect(() => {
    const r = root.current;
    if (!r) return;
    const enter = () => {
      const target = document.getElementById('explore');
      if (!target) return;
      event('hero/enter');
      window.scrollTo({ top: target.offsetTop, behavior: reduced() ? 'auto' : 'smooth' });
    };
    (r as HTMLDivElement & { enter?: () => void }).enter = enter;
    let busy = 0;
    const wheel = (e: WheelEvent) => {
      if (window.scrollY > 4 || e.deltaY <= 0 || e.ctrlKey) return;
      e.preventDefault();
      const now = performance.now();
      if (now - busy < 900) return;
      busy = now; enter();
    };
    let x0 = 0, y0 = 0, t0 = 0;
    const start = (e: TouchEvent) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = performance.now(); };
    const end = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3 && performance.now() - t0 < 700) enter();
    };
    r.addEventListener('wheel', wheel, { passive: false });
    r.addEventListener('touchstart', start, { passive: true });
    r.addEventListener('touchend', end, { passive: true });
    return () => { r.removeEventListener('wheel', wheel); r.removeEventListener('touchstart', start); r.removeEventListener('touchend', end); };
  }, []);
  const enter = () => (root.current as (HTMLDivElement & { enter?: () => void }) | null)?.enter?.();

  // The hero drifts back and fades as the content scrolls over it.
  useEffect(() => {
    const r = root.current;
    if (!r || reduced()) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
        r.style.setProperty('--leave', p.toFixed(3));
      });
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); };
  }, []);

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
    <>
    <div className="hero-stage" ref={root}>
      <div className="h-frame" ref={frame}>
        <div className="h-scene">
        <img className="h-plate" src={HERO_MEDIA.plate} alt="A 3D cartoon of Jacky in a space suit in front of a glowing planet" />
        {HERO_MEDIA.head && <video className="h-head" ref={video} muted playsInline preload="auto" aria-hidden="true" />}
        <img className="h-helmet" ref={dome} src={HERO_MEDIA.helmet} alt="" />
        {/* An invisible hit area over the red button printed on the suit, so the press is the rendered button's own. */}
        <button ref={push} type="button" className={`h-push${helmet ? ' lit' : ''}`} aria-pressed={helmet} onClick={toggleHelmet}
          aria-label={lang === 'zh' ? '按下按钮：戴上或摘下头盔' : 'Push the button: helmet on or off'}>
          <span className="h-push-tip" aria-hidden="true"><T en={helmet ? 'Helmet off' : 'Helmet on'} zh={helmet ? '摘下头盔' : '戴上头盔'} /></span>
        </button>
        </div>
      </div>

      <header className="h-head-bar">
        <Link to={homeUrl} className="h-logo" aria-label="Jacky Yao, home"><span className="h-disc" aria-hidden="true" /><span>Jacky Yao</span></Link>
        <nav className="h-nav" aria-label={lang === 'zh' ? '主导航' : 'Main'}>
          <a href="#x-projects"><T en="Work" zh="精选案例" /></a>
          <a href="#x-xp"><T en="Experience" zh="经历" /></a>
          <Link to="/notes"><T en="Notes" zh="笔记" /></Link>
          <a href="#x-contact"><T en="Contact" zh="联系我" /></a>
          <button type="button" onClick={() => { const l = lang === 'zh' ? 'en' : 'zh'; setLang(l); event('lang/' + l); }}>{lang === 'zh' ? 'EN' : '中文'}</button>
        </nav>
        <MenuButton open={menu} onClick={openMenu} className="on-hero" />
      </header>

      <div className="h-copy">
        <div className="h-eyebrow"><T en="JIAQI YAO" zh="姚嘉骐" /></div>
        <h1 className="h-title">JACKY</h1>
        <p className="h-sub">{ops ? <T en="AI Product Operations" zh="AI 产品运营" /> : <T en="AI Product Management" zh="AI 产品经理" />}</p>
        <p className="h-bio"><T en="Yale SOM ’27 · Seeking full-time roles" zh="耶鲁管理学院 2027 届 · 寻找全职机会" /></p>
        <p className="h-about">{ops
          ? <T en="I worked on campaigns across six markets at TikTok Shop. Now I evaluate which AI errors affect user decisions." zh="曾参与 TikTok Shop 东南亚六国活动运营。现在做 AI 产品评测，找出哪些错误最影响用户决策。" />
          : <T en="From strategy operations at TikTok Shop to building AI tools that help people compare colleges and check job eligibility." zh="曾在 TikTok Shop 做战略运营。现在做 AI 工具，帮人选学校、核对求职资格，让每个判断都有据可查。" />}</p>
        <div className="h-actions">
          <button type="button" onClick={enter}><T en="Selected work" zh="精选案例" /> ↓</button>
          <a href={lang === 'zh' ? '/resume/Jiaqi_Yao_Resume_CN.pdf?v=2.0.1' : '/resume/Jiaqi_Yao_Resume_EN.pdf?v=2.0.1'} target="_blank" rel="noopener"><T en="Résumé" zh="中文简历" /> ↗</a>
          <a className="h-mail" href={`mailto:${EMAIL}`}><T en="Email me" zh="联系我" /> ↗</a>
        </div>
      </div>

      <button type="button" className="h-enter" onClick={enter} aria-label={lang === 'zh' ? '进入网站' : 'Enter the site'}>
        <span className="h-enter-label"><T en="Scroll to enter" zh="向下滚动进入" /></span>
        <span className="h-enter-arrow" aria-hidden="true"><i /></span>
      </button>

      <div className="h-dot" ref={dot} aria-hidden="true" />
      <div className="h-ring" ref={ring} aria-hidden="true" />
    </div>
    <Explore ops={ops} lang={lang} setLang={setLang} onMenu={openMenu} menuOpen={menu} />
    <Menu open={menu} onClose={closeMenu} lang={lang} setLang={setLang} />
    </>
  );
}
