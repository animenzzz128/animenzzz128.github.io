import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import T from '../components/T';
import type { Bi, Lang } from '../lang';
import { event } from '../analytics';

const SECTIONS: { id: string; n: string; label: Bi }[] = [
  { id: 'x-projects', n: '01', label: { en: 'Selected work', zh: '精选案例' } },
  { id: 'x-xp', n: '02', label: { en: 'Experience', zh: '经历' } },
  { id: 'x-games', n: '03', label: { en: 'More work', zh: '更多作品' } },
  { id: 'x-notes', n: '04', label: { en: 'Notes', zh: '产品笔记' } },
  { id: 'x-contact', n: '05', label: { en: 'Contact', zh: '联系' } },
];
const PAGES: { to: string; label: Bi }[] = [
  { to: '/experience', label: { en: 'Full experience & skills', zh: '完整经历与技能' } },
  { to: '/about', label: { en: 'About me', zh: '关于我' } },
  { to: '/notes', label: { en: 'Notes', zh: '笔记' } },
  { to: '/projects', label: { en: 'All projects', zh: '全部项目' } },
  { to: '/games', label: { en: 'All games', zh: '全部游戏' } },
];

/** The three-line button that opens the menu. */
export function MenuButton({ open, onClick, className = '' }: { open: boolean; onClick: () => void; className?: string }) {
  return (
    <button type="button" className={`m-burger ${className}`} aria-expanded={open} aria-controls="site-menu" onClick={onClick}>
      <span className="sr"><T en="Menu" zh="菜单" /></span>
      <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
    </button>
  );
}

/** Phone menu: jump straight to a section of the home page, or open another page. */
export default function Menu({ open, onClose, lang, setLang }: { open: boolean; onClose: () => void; lang: Lang; setLang: (l: Lang) => void }) {
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', key);
    document.documentElement.classList.add('menu-open');
    return () => { window.removeEventListener('keydown', key); document.documentElement.classList.remove('menu-open'); };
  }, [open, onClose]);

  function go(id: string) {
    event(`menu/${id}`);
    onClose();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 40, behavior: 'smooth' });
  }

  return (
    <div id="site-menu" className={`m-menu${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-hidden={!open} aria-label="Menu">
      <div className="m-top">
        <span className="m-logo"><span className="h-disc" aria-hidden="true" />Jacky Yao</span>
        <button type="button" className="m-close" onClick={onClose} aria-label={lang === 'zh' ? '关闭菜单' : 'Close menu'}><i /><i /></button>
      </div>
      <nav className="m-secs" aria-label={lang === 'zh' ? '本页分区' : 'Sections'}>
        {SECTIONS.map((s, i) => (
          <button type="button" key={s.id} onClick={() => go(s.id)} style={{ transitionDelay: open ? `${0.06 + i * 0.05}s` : '0s' }}>
            <span className="m-n">{s.n}</span><span className="m-l"><T {...s.label} /></span><span className="m-arrow" aria-hidden="true">↓</span>
          </button>
        ))}
      </nav>
      <div className="m-more" style={{ transitionDelay: open ? '.3s' : '0s' }}>
        <p className="m-k"><T en="More pages" zh="更多页面" /></p>
        <div className="m-pages">
          {PAGES.map((p) => <Link key={p.to} to={p.to} onClick={() => { event(`menu${p.to}`); onClose(); }}><T {...p.label} /> →</Link>)}
        </div>
      </div>
      <div className="m-foot" style={{ transitionDelay: open ? '.36s' : '0s' }}>
        <span className="en"><a className="x-btn glow" href="/resume/Jiaqi_Yao_Resume_EN.pdf?v=2.0.1" target="_blank" rel="noopener">Résumé (PDF) ↗</a></span>
        <span className="zh"><a className="x-btn glow" href="/resume/Jiaqi_Yao_Resume_CN.pdf?v=2.0.1" target="_blank" rel="noopener">简历 PDF ↗</a></span>
        <div className="m-lang" role="group" aria-label="Language">
          <button type="button" aria-pressed={lang === 'en'} onClick={() => { if (lang !== 'en') event('lang/en'); setLang('en'); }}>EN</button>
          <button type="button" aria-pressed={lang === 'zh'} onClick={() => { if (lang !== 'zh') event('lang/zh'); setLang('zh'); }}>中文</button>
        </div>
      </div>
    </div>
  );
}
