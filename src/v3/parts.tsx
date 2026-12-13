import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

const EASE = [0.25, 0.1, 0.25, 1] as const;
const cache = new Map<ElementType, ElementType>();

/** Fades and slides its children in the first time they scroll into view. */
export function FadeIn({ as = 'div', delay = 0, duration = 0.7, x = 0, y = 30, className, style, children, ...rest }: {
  as?: ElementType; delay?: number; duration?: number; x?: number; y?: number; className?: string; style?: CSSProperties; children?: ReactNode; [k: string]: unknown;
}) {
  if (!cache.has(as)) cache.set(as, motion.create(as as never) as unknown as ElementType);
  const M = cache.get(as)!;
  return (
    <M className={className} style={style} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ delay, duration, ease: EASE }} {...rest}>
      {children}
    </M>
  );
}

/** Pulls its child toward the mouse while the cursor is within `padding` px of it. */
export function Magnet({ children, padding = 150, strength = 3, activeTransition = 'transform 0.3s ease-out', inactiveTransition = 'transform 0.6s ease-in-out', className }: {
  children: ReactNode; padding?: number; strength?: number; activeTransition?: string; inactiveTransition?: string; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, on: false });
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return;
    const move = (e: MouseEvent) => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = e.clientX - cx, dy = e.clientY - cy;
      if (Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding) setPos({ x: dx / strength, y: dy / strength, on: true });
      else setPos((p) => (p.on ? { x: 0, y: 0, on: false } : p));
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [padding, strength]);
  return (
    <div ref={ref} className={className} style={{ transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`, transition: pos.on ? activeTransition : inactiveTransition, willChange: 'transform' }}>
      {children}
    </div>
  );
}

function Char({ c, i, n, p }: { c: string; i: number; n: number; p: MotionValue<number> }) {
  const opacity = useTransform(p, [i / n, (i + 1) / n], [0.2, 1]);
  return (
    <span className="ch">
      <span className="ch-ghost">{c}</span>
      <motion.span className="ch-live" style={{ opacity }}>{c}</motion.span>
    </span>
  );
}

/** Each character brightens from 20% to full as the paragraph scrolls through the viewport. */
export function AnimatedText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  // Words stay unbroken so lines wrap between words; Chinese wraps between any two characters.
  const words = text.split(/(\s+)/);
  let k = 0;
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, wi) => /^\s+$/.test(w)
        ? <span key={wi}> </span>
        : <span key={wi} className="word" aria-hidden="true">{[...w].map((c) => { const i = k++; return <Char key={i} c={c} i={i} n={text.length} p={scrollYProgress} />; })}</span>)}
    </p>
  );
}

export function ContactButton({ children, href = '#contact', onClick }: { children: ReactNode; href?: string; onClick?: () => void }) {
  return <a className="v3-contact-btn" href={href} onClick={onClick}>{children}</a>;
}

export function GhostButton({ children, href, external, onClick }: { children: ReactNode; href: string; external?: boolean; onClick?: () => void }) {
  return <a className="v3-ghost-btn" href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>{children}</a>;
}
