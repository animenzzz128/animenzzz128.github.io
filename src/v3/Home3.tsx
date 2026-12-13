import { MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Copy, Check, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang, type Bi } from '../lang';
import T from '../components/T';
import { GAMES, PROJECTS, href, type Project } from '../projects';
import { event, track } from '../analytics';
import meta from '../meta.json';
import { AnimatedText, ContactButton, FadeIn, GhostButton, Magnet } from './parts';
import '@fontsource/kanit/300.css';
import '@fontsource/kanit/400.css';
import '@fontsource/kanit/500.css';
import '@fontsource/kanit/900.css';
import './v3.css';

const EMAIL = 'jacky.yao@yale.edu';
const LINKEDIN = 'https://www.linkedin.com/in/jiaqi-jacky-yao-94188b25a/';
const GITHUB = 'https://github.com/animenzzz128';

/* ---------- 1. Hero ---------- */

function Nav({ lang, setLang }: { lang: 'en' | 'zh'; setLang: (l: 'en' | 'zh') => void }) {
  return (
    <FadeIn as="nav" className="v3-nav" delay={0} y={-20} aria-label="Sections">
      <a href="#about"><T en="About" zh="关于" /></a>
      <a href="#experience"><T en="Experience" zh="经历" /></a>
      <a href="#projects"><T en="Projects" zh="项目" /></a>
      <a href="#contact"><T en="Contact" zh="联系" /></a>
      <button type="button" className="v3-lang" onClick={() => { const l = lang === 'en' ? 'zh' : 'en'; event(`lang/${l}`); setLang(l); }}
        aria-label={lang === 'en' ? '切换到中文' : 'Switch to English'}>{lang === 'en' ? '中文' : 'EN'}</button>
    </FadeIn>
  );
}

function Hero({ lang, setLang }: { lang: 'en' | 'zh'; setLang: (l: 'en' | 'zh') => void }) {
  return (
    <section className="v3-hero">
      <Nav lang={lang} setLang={setLang} />
      <div className="v3-hero-head">
        <FadeIn as="h1" className="hero-heading v3-h1" delay={0.15} y={40}>
          {/* Same greeting in both languages: it is the page's logo-like display line. */}
          Hi, i&apos;m jacky
        </FadeIn>
      </div>
      <div className="v3-hero-bottom">
        <FadeIn as="p" className="v3-hero-lede" delay={0.35} y={20}>
          <span className="en">Strategy and analytics background, now building AI products you can check</span>
          <span className="zh">战略与数据分析出身，现在做可以被核验的 AI 产品</span>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton><T en="Contact me" zh="联系我" /></ContactButton>
        </FadeIn>
      </div>
      <FadeIn className="v3-portrait" delay={0.6} y={30}>
        <Magnet padding={150} strength={3}>
          <img src="/img/portrait-1040.webp" srcSet="/img/portrait-560.webp 560w, /img/portrait-1040.webp 1040w"
            sizes="(min-width:1024px) 520px, (min-width:768px) 440px, (min-width:640px) 360px, 280px"
            width="1040" height="1493" alt="Portrait of Jiaqi (Jacky) Yao" draggable={false} />
        </Magnet>
      </FadeIn>
    </section>
  );
}

/* ---------- 2. Marquee ---------- */

const ROW1 = ['dayweave-960.jpg', 'toutoule-960.jpg', 'compass-960.jpg', 'stage.jpg', 'gradplanner-960.jpg', 'room-960.jpg', 'grandma-960.jpg', 'tiktok.jpg', 'spire-960.jpg', 'level0-960.jpg', 'compass-search-960.jpg'];
const ROW2 = ['toutoule-evidence-zh-960.jpg', 'volcano.jpg', 'compass-similar-960.jpg', 'grandma-room-960.jpg', 'pku.jpg', 'level0-tape-960.jpg', 'room-zh-960.jpg', 'yale.jpg', 'compass-chat-960.jpg', 'level0-smiler-960.jpg'];

function Marquee() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current; if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        setOffset((window.scrollY - top + window.innerHeight) * 0.3);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  const row = (imgs: string[], x: number) => (
    <div className="v3-mq-row" style={{ transform: `translateX(${x}px)`, willChange: 'transform' }}>
      {[...imgs, ...imgs, ...imgs].map((f, i) => (
        <img key={i} src={`/img/${f}`} alt="" loading="lazy" decoding="async" className={/^(stage|tiktok|volcano|yale)/.test(f) ? 'tall' : undefined} />
      ))}
    </div>
  );
  return (
    <section className="v3-marquee" ref={ref} aria-label="Screens from my projects and a few photos">
      {row(ROW1, offset - 200 - 1400)}
      {row(ROW2, -(offset - 200) - 600)}
    </section>
  );
}

/* ---------- 3. About ---------- */

const ABOUT: Bi & { en: string; zh: string } = {
  en: 'My background spans economics, consulting, strategy and operations, from TikTok Shop, Deloitte and IQVIA to Yale SOM. Now I build AI products, and I start from the cost of being wrong: get to the decision fast, show the evidence behind it, and say plainly what is still uncertain. Outside work I sing and play keys in a band.',
  zh: '我的背景横跨经济学、咨询、策略和运营，从 TikTok Shop、德勤、IQVIA 到耶鲁管理学院。现在我做 AI 产品，习惯先想清楚“错了代价是什么”：尽快推到决策，把背后的证据摆出来，并坦白说明哪些地方还不确定。工作之外，我在乐队里唱歌、弹键盘。',
};

const CORNERS = [
  { cls: 'tl', src: '/img/stage.jpg', alt: 'Jacky singing on stage with his band', x: -80, delay: 0.1 },
  { cls: 'bl', src: '/img/volcano.jpg', alt: 'Jacky on the rim of Mount Bromo, Indonesia', x: -80, delay: 0.25 },
  { cls: 'tr', src: '/img/tiktok.jpg', alt: 'Jacky at the TikTok office in Shanghai', x: 80, delay: 0.15 },
  { cls: 'br', src: '/img/yale.jpg', alt: 'Jacky at the Yale SOM 50th anniversary backdrop', x: 80, delay: 0.3 },
];

function About({ lang }: { lang: 'en' | 'zh' }) {
  return (
    <section className="v3-about" id="about">
      {CORNERS.map((c) => (
        <FadeIn key={c.cls} className={`v3-corner ${c.cls}`} delay={c.delay} x={c.x} y={0} duration={0.9}>
          <img src={c.src} alt={c.alt} loading="lazy" />
        </FadeIn>
      ))}
      <div className="v3-about-inner">
        <div className="v3-about-text">
          <FadeIn as="h2" className="hero-heading v3-h2" delay={0} y={40}><T en="About me" zh="关于我" /></FadeIn>
          <AnimatedText key={lang} text={ABOUT[lang]} className="v3-about-p" />
        </div>
        <FadeIn delay={0.1} y={20}><ContactButton><T en="Contact me" zh="联系我" /></ContactButton></FadeIn>
      </div>
    </section>
  );
}

/* ---------- 4. Experience (the template's "Services" list) ---------- */

const XP: { name: Bi; when: Bi; text: Bi }[] = [
  {
    name: { en: 'TikTok Shop · Strategy Operations', zh: 'TikTok Shop · 战略运营' },
    when: { en: 'ByteDance, Shanghai · 2025', zh: '字节跳动 · 上海 · 2025' },
    text: { en: 'Built the analytics and business case for automating Monetized Business Packages, contributing to a 1.5pp rise in Southeast Asia GMV penetration; screened 5,000+ sellers and creators across six markets.', zh: '构建商业化资源包（MBP）自动化的分析与商业论证，助力东南亚 GMV 渗透率提升 1.5 个百分点；在六国筛选 5,000 余名商家与达人。' },
  },
  {
    name: { en: 'Deloitte · Consulting Analyst', zh: '德勤咨询 · 咨询分析师' },
    when: { en: 'Beijing · 2024', zh: '北京 · 2024' },
    text: { en: 'Six data-visualization reports and 30+ retail-platform prototype pages; cleaned and modeled 18K+ retail records in Python and Tableau for a client’s two-year outlook.', zh: '完成 6 份可视化报告和 30 余页零售平台原型；用 Python、Tableau 清洗分析 1.8 万余条零售数据，支持客户两年期业务展望。' },
  },
  {
    name: { en: 'IQVIA · Analyst', zh: 'IQVIA · 分析师' },
    when: { en: 'Shanghai · 2023–24', zh: '上海 · 2023–24' },
    text: { en: 'Analyzed pricing and consumer behavior across 12 drugs and synthesized 10+ expert interviews to assess market and pricing strategies.', zh: '分析 12 款药品的定价与消费者行为，整理 10 余次专家访谈，支持市场与定价策略评估。' },
  },
  {
    name: { en: 'Yale School of Management', zh: '耶鲁大学管理学院' },
    when: { en: 'MMS · Expected Jun 2027', zh: '管理学硕士 · 预计 2027.06' },
    text: { en: 'Master of Management Studies, Global Business and Society, with a Management Science (STEM) major. Before Yale: Master of Management at UBC (2026).', zh: '全球商业与社会管理学硕士（MMS），管理科学方向（STEM）。此前在不列颠哥伦比亚大学获管理学硕士（2026）。' },
  },
  {
    name: { en: 'Duke University', zh: '杜克大学' },
    when: { en: 'B.A. Economics · 2025', zh: '经济学学士 · 2025' },
    text: { en: 'Political Economy with an Economics emphasis. GPA 3.807, Dean’s List with Distinction.', zh: '政治经济学专业（经济学方向），GPA 3.807，院长优异名单。' },
  },
];

function Experience() {
  return (
    <section className="v3-xp" id="experience">
      <FadeIn as="h2" className="v3-h2 v3-xp-h" y={40}><T en="Experience" zh="经历" /></FadeIn>
      <div className="v3-xp-list">
        {XP.map((x, i) => (
          <FadeIn key={i} className="v3-xp-item" delay={i * 0.1}>
            <div className="v3-num">{String(i + 1).padStart(2, '0')}</div>
            <div>
              <h3 className="v3-xp-name"><T {...x.name} /></h3>
              <div className="v3-xp-when"><T {...x.when} /></div>
              <p className="v3-xp-text"><T {...x.text} /></p>
            </div>
          </FadeIn>
        ))}
        <FadeIn className="v3-xp-more" delay={0.2}>
          <Link to="/experience"><T en="Full experience and skills" zh="完整经历与技能" /> <ArrowUpRight size={18} /></Link>
          <span className="en"><a href="/resume/Jiaqi_Yao_Resume_EN.pdf" target="_blank" rel="noopener" onClick={() => event('resume/en@v3')}>Résumé (PDF) <ArrowUpRight size={18} /></a></span>
          <span className="zh"><a href="/resume/Jiaqi_Yao_Resume_CN.pdf" target="_blank" rel="noopener" onClick={() => event('resume/zh@v3')}>简历 PDF <ArrowUpRight size={18} /></a></span>
        </FadeIn>
      </div>
    </section>
  );
}

/* ---------- 5. Projects (sticky stacking cards) ---------- */

/** Extra screens per work, beyond its main image. */
const EXTRA: Record<string, string[]> = {
  dayweave: ['/img/dayweave-video-en.jpg', '/img/dayweave-video-zh.jpg'],
  toutoule: ['/img/toutoule-evidence-zh-960.jpg'],
  compass: ['/img/compass-search-960.jpg', '/img/compass-similar-960.jpg'],
  room: ['/img/room-zh-960.jpg'],
  grandma: ['/img/grandma-room-960.jpg'],
  level0: ['/img/level0-tape-960.jpg', '/img/level0-smiler-960.jpg'],
};

function Card({ p, i, total, label, progress, range }: {
  p: Project; i: number; total: number; label: Bi;
  progress: ReturnType<typeof useScroll>['scrollYProgress']; range: [number, number];
}) {
  const target = 1 - (total - 1 - i) * 0.03;
  const scale = useTransform(progress, range, [1, target]);
  const extra = EXTRA[p.id] || [];
  const main = p.image.replace(/\.(\w+)$/, '-960.$1');
  return (
    <div className="v3-card-wrap">
      <motion.article className="v3-card" style={{ scale, top: `${i * 28}px` }}>
        <div className="v3-card-top">
          <div className="v3-num">{String(i + 1).padStart(2, '0')}</div>
          <div className="v3-card-title">
            <span className="v3-card-cat"><T {...label} /></span>
            <h3>{p.name}</h3>
            <p><T {...p.tagline} /></p>
            <ul className="v3-card-stats">{p.stats.map((s, k) => <li key={k}><T {...s} /></li>)}</ul>
          </div>
          <div className="v3-card-btns">
            {p.demo && <GhostButton href={p.demo} external onClick={() => event(`demo/${p.id}@v3`)}><T en="Live project" zh="在线体验" /></GhostButton>}
            <Link className="v3-ghost-btn subtle" to={href(p)}><T en="Case study" zh="案例详情" /></Link>
          </div>
        </div>
        <div className={`v3-card-imgs n${Math.min(extra.length, 2)}`}>
          {extra.length > 0 && (
            <div className="col1">{extra.slice(0, 2).map((s, k) => <img key={s} src={s} alt="" loading="lazy" className={`i${k}`} />)}</div>
          )}
          <div className="col2"><img src={main} alt={p.imageAlt} loading="lazy" /></div>
        </div>
      </motion.article>
    </div>
  );
}

function Stack({ works, label }: { works: Project[]; label: Bi }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <div ref={ref} className="v3-stack">
      {works.map((p, i) => <Card key={p.id} p={p} i={i} total={works.length} label={label} progress={scrollYProgress} range={[i / works.length, 1]} />)}
    </div>
  );
}

function Projects() {
  return (
    <section className="v3-projects" id="projects">
      <FadeIn as="h2" className="hero-heading v3-h2" y={40}><T en="Projects" zh="项目" /></FadeIn>
      <FadeIn as="p" className="v3-sub" delay={0.1}><T en="Products I designed and shipped with AI coding tools" zh="我主导设计、借助 AI 编程工具上线的产品" /></FadeIn>
      <Stack works={PROJECTS} label={{ en: 'AI product', zh: 'AI 产品' }} />
      <FadeIn as="h2" className="hero-heading v3-h2 v3-games-h" y={40}><T en="Games" zh="游戏" /></FadeIn>
      <FadeIn as="p" className="v3-sub" delay={0.1}><T en="Games I directed, built with AI coding tools" zh="我主导、借助 AI 编程工具做出来的游戏" /></FadeIn>
      <Stack works={GAMES} label={{ en: 'Game', zh: '游戏' }} />
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  const [copied, setCopied] = useState(false);
  function copy() {
    event('contact/email-copy@v3');
    navigator.clipboard?.writeText(EMAIL).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }, () => undefined);
  }
  return (
    <section className="v3-contact" id="contact">
      <FadeIn as="h2" className="hero-heading v3-h2" y={40}><T en="Let’s talk" zh="聊聊吧" /></FadeIn>
      <FadeIn as="p" className="v3-contact-lede" delay={0.1}>
        <T en="Have a role or a problem in mind? Get in touch." zh="有合适的机会或想聊的问题？欢迎联系我。" />
      </FadeIn>
      <FadeIn className="v3-contact-row" delay={0.2}>
        <ContactButton href={`mailto:${EMAIL}`} onClick={() => event('contact/mailto@v3')}><Mail size={18} /> {EMAIL}</ContactButton>
        <button type="button" className="v3-ghost-btn" onClick={copy}>{copied ? <><Check size={18} /> <T en="Copied" zh="已复制" /></> : <><Copy size={18} /> <T en="Copy email" zh="复制邮箱" /></>}</button>
      </FadeIn>
      <FadeIn className="v3-contact-links" delay={0.3}>
        <a href={LINKEDIN} target="_blank" rel="noopener"><Linkedin size={20} /> LinkedIn</a>
        <a href={GITHUB} target="_blank" rel="noopener"><Github size={20} /> GitHub</a>
        <span className="en"><a href="/resume/Jiaqi_Yao_Resume_EN.pdf" target="_blank" rel="noopener"><FileText size={20} /> Résumé</a></span>
        <span className="zh"><a href="/resume/Jiaqi_Yao_Resume_CN.pdf" target="_blank" rel="noopener"><FileText size={20} /> 简历</a></span>
        <Link to="/notes"><T en="Notes" zh="笔记" /></Link>
        <Link to="/about"><T en="More about me" zh="更多关于我" /></Link>
      </FadeIn>
      <p className="v3-foot">
        <T en="New Haven, CT · Open to full-time roles in North America and China" zh="美国纽黑文 · 关注北美与国内的全职机会" /><br />
        <T en="This site counts visits anonymously, with no cookies and no personal data." zh="本站使用不含 cookie 的匿名访问统计，不收集个人信息。" />
      </p>
    </section>
  );
}

export default function Home3() {
  const [lang, setLang] = useLang();
  useEffect(() => {
    document.documentElement.classList.add('v3-on');
    document.title = (meta as Record<string, { title: string }>)['/'].title;
    track({ path: '/', title: document.title });
    window.scrollTo(0, 0);
    return () => document.documentElement.classList.remove('v3-on');
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <div className="v3" style={{ overflowX: 'clip' }}>
        <Hero lang={lang} setLang={setLang} />
        <Marquee />
        <About lang={lang} />
        <Experience />
        <Projects />
        <Contact />
      </div>
    </MotionConfig>
  );
}
