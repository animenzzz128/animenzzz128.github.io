import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import T from '../components/T';
import type { Bi, Lang } from '../lang';
import { GAMES, PROJECTS, href, srcSet, type Project } from '../projects';
import { event } from '../analytics';
import { MenuButton } from './Menu';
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

function Card({ p, i, lang }: { p: Project; i: number; lang: Lang }) {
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
        {p.demo && <span className="x-live"><i />{p.kind === 'game' ? <T en="Playable" zh="可试玩" /> : p.id === 'toutoule' ? <T en="Saved examples" zh="样例回放" /> : <T en="Demo" zh="演示" />}</span>}
      </Link>
      <div className="x-body">
        <h3><Link to={href(p)}>{p.name}</Link></h3>
        <p className="x-tag"><T {...p.tagline} /></p>
        <ul className="x-stats">{p.stats.map((s, k) => <li key={k}><T {...s} /></li>)}</ul>
        <div className="x-btns">
          <Link className="x-btn glow" to={href(p)}>{p.id === 'toutoule' ? <T en="See the trade-off" zh="看评测取舍" /> : <T en="Case study" zh="项目详情" />} →</Link>
          {p.id === 'dayweave'
            ? <a className="x-btn" href={`/video/dayweave-demo-${lang}.mp4`} target="_blank" rel="noopener"><T en="48s video" zh="48 秒演示" /> ↗</a>
            : p.demo && <a className="x-btn" href={p.id === 'grandma' && lang === 'zh' ? p.demo + '/?lang=zh' : p.demo} target="_blank" rel="noopener">{p.kind === 'game' ? <T en="Play" zh="试玩" /> : <T en="Demo" zh="看演示" />} ↗</a>}
        </div>
      </div>
    </article>
  );
}

function BusinessCase() {
  return (
    <article className="x-card" data-rise>
      <Link to="/experience/tiktok" className="x-shot x-office" tabIndex={-1} aria-hidden="true">
        <img src="/img/tiktok.jpg" loading="lazy" alt="" />
      </Link>
      <div className="x-body">
        <h3><Link to="/experience/tiktok">TikTok Shop</Link></h3>
        <p className="x-tag"><T en="Should we automate campaign setup? I estimated the return on engineering time and helped run campaigns across six markets." zh="商业化资源包靠人工配置，值得投入工程资源做自动化吗？我负责收益测算，也参与了东南亚六国的活动执行。" /></p>
        <ul className="x-stats"><li><T en="Strategy operations intern" zh="战略运营实习" /></li><li><T en="5,000+ sellers & creators screened" zh="筛选 5,000 余名商家与达人" /></li></ul>
        <div className="x-btns"><Link className="x-btn glow" to="/experience/tiktok"><T en="Read the business case" zh="看业务复盘" /> →</Link></div>
      </div>
    </article>
  );
}

function Spotlight() {
  const p = PROJECTS[0];
  return (
    <article className="x-feature" data-rise>
      <div>
        <h2><T en="Admit Compass" zh="择校罗盘" /></h2>
        <p className="x-byline"><T en="Ask AI · Design & evaluation" zh="Admit Compass · AI 问答设计与评测" /></p>
        <p className="x-summary"><T en="Which college costs less? I led the design and evaluation of Ask AI. It retrieves federal data and checks each number against its source before showing the answer." zh="“这两所大学，哪所读下来更便宜？”我负责选校问答的设计与评测。系统从美国教育部数据中取数，逐项核对 AI 回答里的引用和数字。" /></p>
        <ul className="x-stats">{p.stats.map((stat, i) => <li key={i}><T {...stat} /></li>)}</ul>
        <div className="x-btns">
          <Link to={href(p)} className="x-btn glow"><T en="Read the case" zh="看 AI 如何核对数字" /> →</Link>
          <a className="x-btn" href={p.demo} target="_blank" rel="noopener"><T en="Try it live" zh="在线体验" /> ↗</a>
        </div>
        <small><T en="The live demo may take a moment to start." zh="演示站首次启动可能需要等待，案例内可直接看截图。" /></small>
      </div>
      <Link className="x-preview" to={href(p)}><img src={p.image} srcSet={srcSet(p)} sizes="(max-width: 860px) 95vw, 620px" alt={p.imageAlt} /></Link>
    </article>
  );
}

const XP: { when: Bi; org: Bi; role: Bi; line: Bi }[] = [
  { when: { en: '2025 · Shanghai', zh: '2025 · 上海' }, org: { en: 'ByteDance · TikTok Shop', zh: '字节跳动 · TikTok Shop' }, role: { en: 'Strategy Operations Intern', zh: '战略运营实习生' },
    line: { en: 'Business case for automating Marketing Benefits Packages; Southeast Asia GMV penetration +1.5pp. 5,000+ sellers and creators screened across six markets.', zh: '商业化资源包（MBP）自动化的商业论证，东南亚 GMV 渗透率提升 1.5 个百分点；六国筛选 5,000 余名商家与达人。' } },
  { when: { en: '2024 · Beijing', zh: '2024 · 北京' }, org: { en: 'Deloitte Consulting', zh: '德勤咨询' }, role: { en: 'Consulting Analyst Intern', zh: '咨询分析师实习生' },
    line: { en: 'Six data-visualization reports and 30+ prototype pages; 18K+ retail records modeled in Python and Tableau.', zh: '6 份可视化报告、30 余页平台原型；用 Python、Tableau 分析 1.8 万余条零售数据。' } },
  { when: { en: '2023–24 · Shanghai', zh: '2023–24 · 上海' }, org: { en: 'IQVIA', zh: 'IQVIA' }, role: { en: 'Analyst Intern', zh: '分析师实习生' },
    line: { en: 'Pricing and consumer behavior across 12 drugs; 10+ expert interviews synthesized.', zh: '分析 12 款药品定价与消费者行为，整理 10 余次专家访谈。' } },
  { when: { en: 'Expected Jun 2027', zh: '预计 2027.06' }, org: { en: 'Yale School of Management', zh: '耶鲁大学管理学院' }, role: { en: 'MMS · Management Science (STEM)', zh: '管理学硕士 · 管理科学方向（STEM）' },
    line: { en: 'Before Yale: Master of Management, UBC (2026); B.A. Economics, Duke (2025), GPA 3.807.', zh: '此前：UBC 管理学硕士（2026）；杜克大学经济学学士（2025），GPA 3.807。' } },
];

export default function Explore({ ops, lang, setLang, onMenu, menuOpen }: { ops: boolean; lang: Lang; setLang: (l: Lang) => void; onMenu: () => void; menuOpen: boolean }) {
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
          <a href="#x-projects"><T en="Selected work" zh="精选案例" /></a>
          <a href="#x-xp"><T en="Experience" zh="经历" /></a>
          <a href="#x-games"><T en="More work" zh="更多作品" /></a>
          <a href="#x-notes"><T en="Notes" zh="笔记" /></a>
          <a href="#x-contact"><T en="Contact" zh="联系" /></a>
        </div>
        <button type="button" className="x-lang" onClick={() => { const l = lang === 'en' ? 'zh' : 'en'; event(`lang/${l}`); setLang(l); }}>{lang === 'en' ? '中文' : 'EN'}</button>
        <MenuButton open={menuOpen} onClick={onMenu} className="in-bar" />
      </nav>

      <section className="x-sec" id="x-projects">
        <div className="x-kicker"><span className="x-n">01</span><span className="x-line" /><T en="Selected work" zh="精选案例" /></div>
        <Spotlight />
        <div className="x-pair">
          {ops && <BusinessCase />}
          <Card p={PROJECTS[1]} i={0} lang={lang} />
          {!ops && <BusinessCase />}
        </div>
      </section>

      <section className="x-sec" id="x-xp">
        <SecHead n="02" label={{ en: 'Experience', zh: '经历' }} title={{ en: 'Strategy, consulting and research', zh: '策略、咨询与研究' }} />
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
          <span className="en"><a className="x-btn glow" href="/resume/Jiaqi_Yao_Resume_EN.pdf?v=2.0" target="_blank" rel="noopener">Résumé (PDF) ↗</a></span>
          <span className="zh"><a className="x-btn glow" href="/resume/Jiaqi_Yao_Resume_CN.pdf?v=2.0" target="_blank" rel="noopener">简历 PDF ↗</a></span>
        </div>
      </section>

      <section className="x-sec" id="x-games">
        <SecHead n="03" label={{ en: 'More work', zh: '更多作品' }} title={{ en: 'Tools and interactive experiments', zh: '效率工具与交互实验' }} />
        <div className="x-grid">
          {(ops ? [GAMES[0], PROJECTS[2], PROJECTS[3]] : [PROJECTS[2], GAMES[0], PROJECTS[3]]).map((p, i) => <Card key={p.id} p={p} i={i} lang={lang} />)}
        </div>
        <div className="x-more">
          <Link className="x-btn" to="/projects"><T en="All projects" zh="全部项目" /> →</Link>
          <Link className="x-btn" to="/games"><T en="All games" zh="全部游戏" /> →</Link>
        </div>
      </section>

      <section className="x-sec" id="x-notes">
        <SecHead n="04" label={{ en: 'Notes', zh: '产品笔记' }} title={{ en: 'Decisions behind the products', zh: '我如何做产品判断' }} />
        <div className="x-reading">
          <Link to="/notes/score-by-cost-of-error"><T en="Which AI errors cost someone a job opportunity?" zh="哪些 AI 错误会让人错失申请机会？" /> →</Link>
          <Link to="/notes/test-the-scorer"><T en="Did the model fail, or did the scorer?" zh="模型答错了，还是评分器判错了？" /> →</Link>
          <Link to="/notes/staging-on-real-infrastructure"><T en="Eight people joined a trip. Why did only seven show up?" zh="八个人同时加入旅行团，为什么只剩七个？" /> →</Link>
        </div>
        <div className="x-more"><Link to="/notes" className="x-btn"><T en="All notes" zh="全部笔记" /> →</Link></div>
      </section>

      <section className="x-sec x-contact" id="x-contact">
        <p className="x-eyebrow" data-rise><T en="Contact" zh="联系方式" /></p>
        <h2 className="x-glow" data-rise><T en="LET’S TALK" zh="聊聊吧" /></h2>
        <p className="x-lede" data-rise><T en="Have a role or a problem in mind? Get in touch." zh="有合适的机会或想聊的问题？欢迎联系我。" /></p>
        <div className="x-more center" data-rise>
          <a className="x-btn glow" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button type="button" className="x-btn" onClick={copy}>{copied ? <T en="Copied" zh="已复制" /> : <T en="Copy email" zh="复制邮箱" />}</button>
          <a className="x-btn" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn ↗</a>
          <a className="x-btn" href={GITHUB} target="_blank" rel="noopener">GitHub ↗</a>
        </div>
        <p className="x-foot">New Haven, CT · <T en="Open to full-time roles in North America and China" zh="关注北美与国内的全职机会" /><br /><T en="This site counts visits anonymously, with no cookies and no personal data." zh="本站使用不含 cookie 的匿名访问统计，不收集个人信息。" /><br /><T en="Portfolio updates drafted by Codex under Jacky Yao’s direction." zh="本次作品集更新由 Codex 按姚嘉骐的指导起草。" /></p>
        <div className="x-planet" aria-hidden="true" />
      </section>
    </div>
  );
}
