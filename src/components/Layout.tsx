import { Suspense, useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import meta from '../meta.json';
import { homeUrl, useLang } from '../lang';
import Contact from './Contact';
import T from './T';
import { event, track } from '../analytics';
import { scrollToElement, scrollToTop } from '../scroll';

// Sections of the old single-page site, so links already shared keep working.
const OLD_ANCHORS: Record<string, string> = {
  '#work': '/projects',
  '#games': '/games',
  '#toutoule': '/projects/toutoule',
  '#dayweave': '/projects/dayweave',
  '#experience': '/experience',
  '#about': '/about',
  '#life': '/about',
};

export default function Layout() {
  const [lang, setLang] = useLang();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  // Smooth scrolling for the whole site. Its code (Lenis + GSAP) loads after first paint; until then scrolling is native.
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    import('../motion').then((m) => { if (!gone) stop = m.startSmoothScroll(); }).catch(() => undefined);
    return () => { gone = true; stop?.(); };
  }, []);

  useEffect(() => {
    if (pathname === '/' && OLD_ANCHORS[hash]) navigate(OLD_ANCHORS[hash], { replace: true });
  }, [pathname, hash, navigate]);

  useEffect(() => {
    const titles = meta as Record<string, { title: string }>;
    const m = titles[pathname.replace(/(.)\/$/, '$1')];
    document.title = (m || titles['/']).title;
    track({ path: pathname, title: document.title });
    if (hash === '#contact') scrollToElement('#contact');
    else scrollToTop();
  }, [pathname, hash]);

  return (
    <>
      <a className="skip" href="#top" onClick={(e) => { e.preventDefault(); document.getElementById('top')?.focus(); }}><T en="Skip to content" zh="跳到正文" /></a>
      <header className="bar">
        <div className="wrap">
          <Link className="monogram" to={homeUrl}>JY<span style={{ color: 'var(--muted)' }}>.</span></Link>
          <nav className="nav" aria-label="Pages">
            <div className="nav-links">
              <NavLink to="/projects"><T en="Projects" zh="项目" /></NavLink>
              <NavLink to="/games"><T en="Games" zh="游戏" /></NavLink>
              <NavLink to="/experience"><T en="Experience" zh="经历" /></NavLink>
              <NavLink to="/about"><T en="About" zh="关于" /></NavLink>
              <NavLink to="/notes"><T en="Notes" zh="笔记" /></NavLink>
            </div>
            <a className="nav-cta" href="#contact"><T en="Contact me" zh="联系我" /></a>
            <div className="lang" role="group" aria-label="Language">
              <button type="button" aria-pressed={lang === 'en'} onClick={() => { if (lang !== 'en') event('lang/en'); setLang('en'); }}>EN</button>
              <button type="button" aria-pressed={lang === 'zh'} onClick={() => { if (lang !== 'zh') event('lang/zh'); setLang('zh'); }}>中文</button>
            </div>
          </nav>
        </div>
      </header>
      <main id="top" tabIndex={-1} key={pathname} className="page-enter">
        {/* Every page but the home page is its own download; nothing shows for the instant it takes to arrive. */}
        <Suspense fallback={null}><Outlet /></Suspense>
      </main>
      <Contact />
    </>
  );
}
