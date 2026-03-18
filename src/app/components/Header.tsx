import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  activeSection: string;
}

export function Header({ activeSection }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navItems = [
    { name: 'Accueil', href: '#home' },
    { name: 'À propos', href: '#about' },
    { name: 'Projets', href: '#projects' },
    { name: 'Parcours', href: '#cv' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/90 backdrop-blur-xl"
    >
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          <button onClick={() => scrollToSection('#home')} className="flex items-center gap-3 text-left" aria-label="Retour à l'accueil">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-lg font-semibold text-primary-foreground shadow-lg">
              HB
            </span>
            <span className="hidden sm:block">
              <span className="block text-lg tracking-tight">Hamza BOUDA</span>
              <span className="block text-xs text-muted-foreground">Data Science & IA</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
            {navItems.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                onClick={() => scrollToSection(item.href)}
                className={activeSection === item.href.slice(1) ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}
              >
                {item.name}
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="hidden bg-green-500/10 text-xs text-green-600 dark:text-green-400 sm:flex">
              <span className="mr-2 h-2 w-2 rounded-full bg-green-500" />
              Disponible pour une alternance
            </Badge>
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              className="h-9 w-9 rounded-full md:hidden"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label="Ouvrir le menu"
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="border-t border-border/50 pt-3 md:hidden"
            aria-label="Navigation mobile"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Button
                  key={item.href}
                  variant="ghost"
                  onClick={() => scrollToSection(item.href)}
                  className={activeSection === item.href.slice(1) ? 'justify-start bg-primary/10 text-primary' : 'justify-start text-muted-foreground'}
                >
                  {item.name}
                </Button>
              ))}
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
