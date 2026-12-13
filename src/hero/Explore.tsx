import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import T from '../components/T';
import type { Bi, Lang } from '../lang';
import { GAMES, PROJECTS, href, srcSet, type Project } from '../projects';
import { event } from '../analytics';
import './explore.css';

const EMAIL = 'jacky.yao@yale.edu';
const LINKEDIN = 'https://www.linkedin.com/in/jiaqi-jacky-yao-94188b25a/';
const GITHUB = 'https://github.com/animenzzz128';

/** Adds .in to every [data-rise] element the first time it scrolls into view. */
function useRise(root: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const r = root.current;
    if (!r) return;
    const els = Array.from(r.querySelectorAll<HTMLElement>('[data-rise]'));
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [root]);
}

function SecHead({ n, label, title }: { n: string; label: Bi; title: Bi }) {
  return (
    <header className="x-head" data-rise>
      <div className="x-kicker"><span className="x-n">{n}</span><span className="x-line" /><T {...label} /></div>
      <h2 className="x-title"><T {...title} /></h2>
    </header>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLElement>(null);
  // A gentle tilt toward the pointer, and a light that follows it across the glass.
  function move(e: React.PointerEvent) {
    const el = ref.current; if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 5}deg`); el.style.setProperty('--ry', `${(x - 0.5) * 7}deg`);
  }
  function leave() { const el = ref.current; if (el) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); } }
  return (
    <article ref={ref} className="x-card" data-rise style={{ transitionDelay: `${(i % 3) * 0.08}s` }} onPointerMove={move} onPointerLeave={leave}>
      <Link to={href(p)} className="x-shot" tabIndex={-1} aria-hidden="true">
        <img src={p.image} srcSet={srcSet(p)} sizes="(max-width: 760px) 92vw, 560px" alt="" loading="lazy" />
        {p.demo && <span className="x-live"><i />{p.kind === 'game' ? <T en="Playable" zh="可试玩" /> : <T en="Live" zh="已上线" />}</span>}
      </Link>
      <div className="x-body">
        <h3><Link to={href(p)}>{p.name}</Link></h3>
        <p className="x-tag"><T {...p.tagline} /></p>
        <ul className="x-stats">{p.stats.map((s, k) => <li key={k}><T {...s} /></li>)}</ul>
        <div className="x-btns">
          {p.demo && <a className="x-btn glow" href={p.demo} target="_blank" rel="noopener" onClick={() => event(`demo/${p.id}@home`)}>{p.kind === 'game' ? <T en="Play" zh="试玩" /> : <T en="Live demo" zh="在线体验" />} ↗</a>}
          <Link className="x-btn" to={href(p)}><T en="Case study" zh="项目详情" /> →</Link>
        </div>
      </div>
    </article>
  );
}

const XP: { when: Bi; org: Bi; role: Bi; line: Bi }[] = [
  { when: { en: '2025 · Shanghai', zh: '2025 · 上海' }, org: { en: 'ByteDance · TikTok Shop', zh: '字节跳动 · TikTok Shop' }, role: { en: 'Strategy Operations Intern', zh: '战略运营实习生' },
    line: { en: 'Business case for automating Monetized Business Packages; Southeast Asia GMV penetration +1.5pp. 5,000+ sellers and creators screened across six markets.', zh: '商业化资源包（MBP）自动化的商业论证，东南亚 GMV 渗透率提升 1.5 个百分点；六国筛选 5,000 余名商家与达人。' } },
  { when: { en: '2024 · Beijing', zh: '2024 · 北京' }, org: { en: 'Deloitte Consulting', zh: '德勤咨询' }, role: { en: 'Consulting Analyst Intern', zh: '咨询分析师实习生' },
    line: { en: 'Six data-visualization reports and 30+ prototype pages; 18K+ retail records modeled in Python and Tableau.', zh: '6 份可视化报告、30 余页平台原型；用 Python、Tableau 分析 1.8 万余条零售数据。' } },
  { when: { en: '2023–24 · Shanghai', zh: '2023–24 · 上海' }, org: { en: 'IQVIA', zh: 'IQVIA' }, role: { en: 'Analyst Intern', zh: '分析师实习生' },
    line: { en: 'Pricing and consumer behavior across 12 drugs; 10+ expert interviews synthesized.', zh: '分析 12 款药品定价与消费者行为，整理 10 余次专家访谈。' } },
  { when: { en: 'Expected Jun 2027', zh: '预计 2027.06' }, org: { en: 'Yale School of Management', zh: '耶鲁大学管理学院' }, role: { en: 'MMS · Management Science (STEM)', zh: '管理学硕士 · 管理科学方向（STEM）' },
    line: { en: 'Before Yale: Master of Management, UBC (2026); B.A. Economics, Duke (2025), GPA 3.807.', zh: '此前：UBC 管理学硕士（2026）；杜克大学经济学学士（2025），GPA 3.807。' } },
];

export default function Explore({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [copied, setCopied] = useState(false);
  useRise(root);
  // The bar appears once the content has covered most of the hero.
  useEffect(() => {
    const on = () => setPinned(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  function copy() {
    event('contact/email-copy@home');
    navigator.clipboard?.writeText(EMAIL).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }, () => undefined);
  }

  return (
    <div className="explore" id="explore" ref={root}>
      <nav className={`x-bar${pinned ? ' on' : ''}`} aria-label="Sections">
        <a className="x-logo" href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}><span className="h-disc" aria-hidden="true" />Jacky Yao</a>
        <div className="x-links">
          <a href="#x-projects"><T en="Projects" zh="项目" /></a>
          <a href="#x-games"><T en="Games" zh="游戏" /></a>
          <a href="#x-xp"><T en="Experience" zh="经历" /></a>
          <Link to="/notes"><T en="Notes" zh="笔记" /></Link>
          <a href="#x-contact"><T en="Contact" zh="联系" /></a>
        </div>
        <button type="button" className="x-lang" onClick={() => { const l = lang === 'en' ? 'zh' : 'en'; event(`lang/${l}`); setLang(l); }}>{lang === 'en' ? '中文' : 'EN'}</button>
      </nav>

      <section className="x-sec x-intro" aria-label="Introduction">
        <p className="x-eyebrow" data-rise>Jiaqi (Jacky) Yao · 姚嘉骐</p>
        <h2 className="x-big" data-rise><T en={<>I turn messy problems into decisions you can <em>check</em>.</>} zh={<>我把复杂的问题，变成<em>可以被核验</em>的决策。</>} /></h2>
        <p className="x-lede" data-rise><T en="Strategy and analytics background at TikTok Shop, Deloitte and IQVIA; now building AI products, each shipped with a measured eval. Yale SOM, Class of 2027." zh="在 TikTok Shop、德勤、IQVIA 做过策略与数据分析；现在做 AI 产品，每个上线的产品都带评测数据。耶鲁管理学院 2027 届。" /></p>
        <div className="x-nums" data-rise>
          <div><b>+1.5pp</b><span><T en="GMV penetration, TikTok Shop SEA" zh="TikTok Shop 东南亚 GMV 渗透率" /></span></div>
          <div><b>5,000+</b><span><T en="merchants & creators, 6 markets" zh="商家与达人，覆盖六国" /></span></div>
          <div><b>−60%</b><span><T en="critical AI hallucinations, TouTouLe" zh="投投乐关键字段 AI 幻觉" /></span></div>
        </div>
        <div className="x-orgs" data-rise aria-label="Organizations">
          {['Yale SOM', 'TikTok Shop', 'Deloitte', 'IQVIA', 'Duke', 'UBC', 'Peking University'].map((o) => <span key={o}>{o}</span>)}
        </div>
      </section>

      <section className="x-sec" id="x-projects">
        <SecHead n="01" label={{ en: 'Projects', zh: '项目' }} title={{ en: 'Products I designed and shipped with AI coding tools', zh: '我主导设计、借助 AI 编程工具上线的产品' }} />
        <div className="x-grid">{PROJECTS.map((p, i) => <Card key={p.id} p={p} i={i} />)}</div>
      </section>

      <section className="x-sec" id="x-games">
        <SecHead n="02" label={{ en: 'Games', zh: '游戏' }} title={{ en: 'Games I directed, built with AI coding tools', zh: '我主导、借助 AI 编程工具做出来的游戏' }} />
        <div className="x-grid">{GAMES.map((p, i) => <Card key={p.id} p={p} i={i} />)}</div>
      </section>

      <section className="x-sec" id="x-xp">
        <SecHead n="03" label={{ en: 'Experience', zh: '经历' }} title={{ en: 'Strategy, consulting and research', zh: '策略、咨询与研究' }} />
        <ol className="x-log">
          {XP.map((x, i) => (
            <li key={i} data-rise style={{ transitionDelay: `${i * 0.06}s` }}>
              <span className="x-when"><T {...x.when} /></span>
              <div><h3><T {...x.org} /> <small><T {...x.role} /></small></h3><p><T {...x.line} /></p></div>
            </li>
          ))}
        </ol>
        <div className="x-more" data-rise>
          <Link className="x-btn" to="/experience"><T en="Full experience & skills" zh="完整经历与技能" /> →</Link>
          <Link className="x-btn" to="/about"><T en="About me" zh="关于我" /> →</Link>
          <span className="en"><a className="x-btn glow" href="/resume/Jiaqi_Yao_Resume_EN.pdf" target="_blank" rel="noopener" onClick={() => event('resume/en@home')}>Résumé (PDF) ↗</a></span>
          <span className="zh"><a className="x-btn glow" href="/resume/Jiaqi_Yao_Resume_CN.pdf" target="_blank" rel="noopener" onClick={() => event('resume/zh@home')}>简历 PDF ↗</a></span>
        </div>
      </section>

      <section className="x-sec x-contact" id="x-contact">
        <p className="x-eyebrow" data-rise><T en="Contact" zh="联系方式" /></p>
        <h2 className="x-glow" data-rise><T en="LET’S TALK" zh="聊聊吧" /></h2>
        <p className="x-lede" data-rise><T en="Have a role or a problem in mind? Get in touch." zh="有合适的机会或想聊的问题？欢迎联系我。" /></p>
        <div className="x-more center" data-rise>
          <a className="x-btn glow" href={`mailto:${EMAIL}`} onClick={() => event('contact/mailto@home')}>{EMAIL}</a>
          <button type="button" className="x-btn" onClick={copy}>{copied ? <T en="Copied" zh="已复制" /> : <T en="Copy email" zh="复制邮箱" />}</button>
          <a className="x-btn" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a className="x-btn" href={GITHUB} target="_blank" rel="noopener">GitHub ↗</a>
        </div>
        <p className="x-foot">New Haven, CT · <T en="Open to full-time roles in North America and China" zh="关注北美与国内的全职机会" /><br /><T en="This site counts visits anonymously, with no cookies and no personal data." zh="本站使用不含 cookie 的匿名访问统计，不收集个人信息。" /></p>
        <div className="x-planet" aria-hidden="true" />
      </section>
    </div>
  );
}
