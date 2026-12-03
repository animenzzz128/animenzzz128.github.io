import { useRef } from 'react';
import { useSeen } from '../analytics';

/** Invisible marker at the end of an article: counts "read-end/<name>" once when a reader scrolls down to it. */
export default function ReadEnd({ name }: { name: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useSeen(ref, `read-end/${name}`);
  return <span ref={ref} aria-hidden="true" />;
}
