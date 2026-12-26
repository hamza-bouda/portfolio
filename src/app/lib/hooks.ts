import { useEffect, useRef, useState } from 'react';

export const calmMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Passe à true la première fois que l'élément approche de l'écran. */
export function useSeen<T extends Element>(margin = '0px 0px -20% 0px') {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || seen) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin: margin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [margin, seen]);
  return [ref, seen] as const;
}
