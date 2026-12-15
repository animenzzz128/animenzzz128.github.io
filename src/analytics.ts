// Cookie-free page and event counts via GoatCounter. Leave the code empty to turn tracking off.
// Events are named "action/object@place" (e.g. "resume/en@hero", "demo/dayweave@wall") so the dashboard reads plainly.
import { useEffect, type RefObject } from 'react';
import { WORKS } from './projects';

export const GOATCOUNTER_CODE = 'jackyyao';

type GC = { count: (v: { path: string; title?: string; event?: boolean }) => void };
declare global { interface Window { goatcounter?: GC & { no_onload?: boolean } } }

const queue: Parameters<GC['count']>[0][] = [];
let off = false;

/** The site owner's own browser: open /?me=1 once to stop counting on this device, /?me=0 to count again. */
function ownDevice() {
  try {
    const me = new URLSearchParams(location.search).get('me');
    if (me === '1') localStorage.setItem('skipgc', 't');
    if (me === '0') localStorage.removeItem('skipgc');
    return localStorage.getItem('skipgc') === 't';
  } catch (e) { return false; }
}

// GoatCounter reads the campaign (utm_campaign, utm_source…) from the address when a hit is sent.
// Once the first hit has gone, drop those parameters so visitors see, bookmark and share the clean address.
const TAGS = ['utm_campaign', 'utm_source', 'utm_medium', 'utm_content', 'utm_term', 'campaign', 'source', 'ref', 'src', 'me'];
let cleaned = false;
function cleanAddress() {
  if (cleaned) return;
  cleaned = true;
  const url = new URL(location.href);
  if (!TAGS.some((k) => url.searchParams.has(k))) return;
  TAGS.forEach((k) => url.searchParams.delete(k));
  history.replaceState(history.state, '', url.pathname + url.search + url.hash);
}

function send(v: Parameters<GC['count']>[0]) {
  window.goatcounter!.count(v);
  if (!v.event) cleanAddress();
}

/** Where on the site a click happened: the nearest marked region, else the kind of page. */
function place(el: Element) {
  if (el.closest('#site-menu')) return 'menu';
  if (el.closest('.hero-band, .hero-stage')) return 'hero';
  if (el.closest('#contact')) return 'contact';
  if (el.closest('.feats')) return 'wall';
  if (el.closest('header.bar')) return 'nav';
  const [, a, b] = location.pathname.split('/');
  if (!a) return 'home';
  return b ? (a === 'notes' ? 'note' : 'case') : a;
}

const clean = (s: string) => s.replace(/^www\./, '').replace(/\/+$/, '').replace(/\.\w+$/, '');
const sameLink = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

/** Name for a clicked link, or nothing when the click is an ordinary move between pages (the page view covers it). */
function linkEvent(a: HTMLAnchorElement): string | undefined {
  const url = new URL(a.href, location.href);
  const at = `@${place(a)}`;
  if (url.protocol === 'mailto:') return `contact/email${at}`;
  if (url.pathname.endsWith('.pdf') && url.origin === location.origin) return `resume/${/_CN\.pdf$/i.test(url.pathname) ? 'zh' : 'en'}${at}`;
  if (url.origin === location.origin && url.pathname.startsWith('/video/dayweave-demo-')) return `video/dayweave${at}`;
  const bare = url.origin + url.pathname;
  const demo = WORKS.find((p) => p.demo && sameLink(new URL(p.demo).origin + new URL(p.demo).pathname, bare) && !url.hash);
  if (demo) return `demo/${demo.id}${at}`;
  if (url.origin === location.origin) {
    // A work opened from the home wall: which frames people actually pick.
    const work = a.closest('.feats, #x-projects, #x-games') && WORKS.find((p) => url.pathname.replace(/\/$/, '').endsWith(`/${p.id}`));
    return work ? `work/${work.id}${at}` : undefined;
  }
  if (url.host.endsWith('linkedin.com')) return `contact/linkedin${at}`;
  if (url.host === 'github.com' && /^\/animenzzz128\/?$/.test(url.pathname)) return `contact/github${at}`;
  // Any other link out of a case study or note is supporting evidence: the repo, an eval, a decision log.
  const [, sec, id] = location.pathname.split('/');
  const tail = [clean(url.host + url.pathname), url.hash.replace(/^#\/?/, '')].filter(Boolean).join('#');
  return id ? `proof/${sec === 'notes' ? 'note-' : ''}${id}: ${tail}` : `out: ${tail}`;
}

export function initAnalytics() {
  if (!GOATCOUNTER_CODE || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || ownDevice()) { off = true; cleanAddress(); return; }
  window.goatcounter = { no_onload: true } as Window['goatcounter'];
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  s.onload = () => queue.splice(0).forEach(send);
  // Blocked or unreachable: nothing will be counted, so still tidy the address.
  s.onerror = cleanAddress;
  document.head.appendChild(s);

  // Capture the source page before React Router changes location during bubbling.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
    const name = a && linkEvent(a);
    if (name) event(name);
  }, { capture: true });
}

export function track(v: Parameters<GC['count']>[0]) {
  if (!GOATCOUNTER_CODE || off) return;
  if (window.goatcounter?.count) send(v);
  else queue.push(v);
}

/** Count something a visitor did, e.g. event('lang/zh'). */
export function event(name: string) {
  track({ path: name, title: name, event: true });
}

/** Counts `name` once, the first time the element (the end of an article) scrolls into view. */
export function useSeen(ref: RefObject<Element>, name: string) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((x) => x.isIntersecting)) return;
      io.disconnect();
      event(name);
    });
    // A short page shows its end at once; only count after the reader has had time to read something.
    const t = setTimeout(() => io.observe(el), 5000);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [ref, name]);
}
