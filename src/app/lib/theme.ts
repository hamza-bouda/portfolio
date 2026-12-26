import { useEffect, useState } from 'react';

const media = (query: string) => matchMedia(query);
const isDark = () => (document.documentElement.dataset.theme ?? (media('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';

/** Suit le thème affiché, qu'il vienne du bouton ou du système. */
export function useDark() {
  const [dark, setDark] = useState(isDark);
  useEffect(() => {
    const update = () => setDark(isDark());
    const system = media('(prefers-color-scheme: dark)');
    const watcher = new MutationObserver(update);
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    system.addEventListener('change', update);
    return () => {
      watcher.disconnect();
      system.removeEventListener('change', update);
    };
  }, []);
  return dark;
}

const phone = '(max-width: 760px)';

/** Sur téléphone, le flux descend au lieu d'aller vers la droite. */
export function useVertical() {
  const [vertical, setVertical] = useState(() => media(phone).matches);
  useEffect(() => {
    const query = media(phone);
    const update = () => setVertical(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return vertical;
}

export const calm = () => media('(prefers-reduced-motion: reduce)').matches;
