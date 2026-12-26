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

const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches;
export const isDark = () => (document.documentElement.dataset.theme ?? (systemDark() ? 'dark' : 'light')) === 'dark';

/** Suit le thème affiché, qu'il vienne du bouton ou du système. */
export function useDark() {
  const [dark, setDark] = useState(isDark);
  useEffect(() => {
    const update = () => setDark(isDark());
    const media = matchMedia('(prefers-color-scheme: dark)');
    const watcher = new MutationObserver(update);
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    media.addEventListener('change', update);
    return () => {
      watcher.disconnect();
      media.removeEventListener('change', update);
    };
  }, []);
  return dark;
}
