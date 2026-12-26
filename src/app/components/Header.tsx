import { useEffect, useState } from 'react';
import { CV, nav } from '../data';
import { Moon, Sun } from './Icons';

const systemDark = () => matchMedia('(prefers-color-scheme: dark)').matches;

export function Header() {
  const [active, setActive] = useState('');
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => (document.documentElement.dataset.theme ?? (systemDark() ? 'dark' : 'light')) === 'dark');

  useEffect(() => {
    const onScroll = () => {
      setSolid(scrollY > innerHeight * 0.55);
      const current = nav.filter(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight * 0.4).pop();
      setActive(current?.id ?? '');
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      removeEventListener('keydown', onKey);
    };
  }, [open]);

  const toggleTheme = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setDark(!dark);
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* stockage indisponible : le choix vaut pour cette visite */
    }
  };

  return (
    <header className="top" data-solid={solid || open} data-open={open}>
      <a className="brand" href="#accueil" onClick={() => setOpen(false)}>Hamza Bouda</a>
      <nav id="menu" aria-label="Navigation principale">
        {nav.map(({ id, label }) => (
          <a key={id} href={'#' + id} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="btn small" href={CV} target="_blank" rel="noopener">CV</a>
      </nav>
      <button className="icon" onClick={toggleTheme} aria-label={dark ? 'Passer au thème clair' : 'Passer au thème sombre'}>{dark ? <Sun /> : <Moon />}</button>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Fermer' : 'Menu'}</button>
    </header>
  );
}
