import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from './ui/button';

// Le stockage peut être bloqué par le navigateur : le thème marche alors sans être mémorisé.
const readTheme = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
const saveTheme = (theme: string) => { try { localStorage.setItem('theme', theme); } catch { /* sans mémoire */ } };

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = readTheme();

    // Light mode is the default; dark mode is enabled only after an explicit choice.
    if (stored === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    if (newTheme) {
      document.documentElement.classList.add('dark');
      saveTheme('dark');
    } else {
      document.documentElement.classList.remove('dark');
      saveTheme('light');
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="w-9 h-9 rounded-full"
    >
      {isDark ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
      <span className="sr-only">Changer de thème</span>
    </Button>
  );
}
