import { useEffect, useState } from 'react';
import SplitText from '../reactbits/SplitText';

const shown = () => (document.documentElement.getAttribute('data-lang') === 'zh' ? 'zh' : 'en');

/**
 * A section heading whose words rise into place the first time it scrolls into view (React Bits SplitText, on GSAP).
 * Loaded lazily by the page that uses it, so GSAP stays out of the first download.
 * Only the language on screen is split: GSAP cannot measure hidden text and drops the spaces between its words, so
 * the other language stays plain text until the visitor switches to it.
 */
export default function SplitHeading({ en, zh }: { en: string; zh: string }) {
  const [lang, setLang] = useState(shown);
  useEffect(() => {
    const watch = new MutationObserver(() => setLang(shown()));
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
    return () => watch.disconnect();
  }, []);
  return (
    <h2>
      <span className="en">{lang === 'en' ? <SplitText tag="span" text={en} splitType="words" textAlign="left" delay={45} duration={0.9} threshold={0.12} rootMargin="-40px" /> : en}</span>
      <span className="zh">{lang === 'zh' ? <SplitText tag="span" text={zh} splitType="chars" textAlign="left" delay={28} duration={0.9} threshold={0.12} rootMargin="-40px" /> : zh}</span>
    </h2>
  );
}
