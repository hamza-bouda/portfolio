import { Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t bg-secondary/40 py-10">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 text-center md:flex-row md:text-left">
        <div>
          <div className="text-xl tracking-tight">Hamza BOUDA</div>
          <div className="text-sm text-muted-foreground">AI Engineer · Data Science & IA</div>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/hamza-bouda" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-muted-foreground transition-colors hover:text-foreground">
            <Github className="h-5 w-5" />
          </a>
          <a href="https://www.linkedin.com/in/hamza-bouda" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-muted-foreground transition-colors hover:text-foreground">
            <Linkedin className="h-5 w-5" />
          </a>
        </div>
        <div className="text-xs text-muted-foreground">© {new Date().getFullYear()} Hamza BOUDA · Conçu avec React</div>
      </div>
      <p className="container mx-auto mt-6 px-4 text-center text-xs leading-relaxed text-muted-foreground md:text-left">
        Captures avec des données de démonstration. Photo de route&nbsp;:{' '}
        <a className="underline underline-offset-2" href="https://www.flickr.com/photos/x1brett/8465007686" target="_blank" rel="noopener noreferrer">Brett Jordan</a>,{' '}
        <a className="underline underline-offset-2" href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>, recadrée. Images satellites&nbsp;: contient des données Copernicus Sentinel modifiées (2023).
      </p>
    </footer>
  );
}
