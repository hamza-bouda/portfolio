import { useEffect, useState } from 'react';

const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches;
const isDark = () => (document.documentElement.dataset.theme ?? (systemDark() ? 'dark' : 'light')) === 'dark';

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
