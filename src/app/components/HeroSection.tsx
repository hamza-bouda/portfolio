import { motion } from 'motion/react';
import { ArrowRight, BriefcaseBusiness, Download, Github, Mail, MapPin, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const baseUrl = import.meta.env.BASE_URL;

export function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-muted/60 px-4 py-2 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              À la recherche d'une alternance dès septembre
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-5 text-5xl leading-tight tracking-tight md:text-6xl lg:text-7xl"
            >
              Bonjour, je suis{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Hamza BOUDA</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mb-6 text-2xl text-muted-foreground md:text-3xl"
            >
              Ingénieur Data Science & Intelligence Artificielle
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground"
            >
              Je conçois des solutions de <strong className="text-foreground">Machine Learning</strong>, de{' '}
              <strong className="text-foreground">Computer Vision</strong> et de{' '}
              <strong className="text-foreground">Business Intelligence</strong>, de la donnée brute jusqu'à une application exploitable.
            </motion.p>

            <div className="mb-9 flex flex-wrap gap-3">
              {['Python', 'Computer Vision', 'LLM / RAG', 'Data Engineering'].map((skill) => (
                <Badge key={skill} variant="secondary" className="px-3 py-1.5">{skill}</Badge>
              ))}
            </div>

            <div className="mb-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="group">
                <a href="#projects">
                  Voir mes projets <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={baseUrl + 'Hamza_BOUDA_CV.pdf'} download>
                  <Download className="mr-2 h-4 w-4" /> Télécharger mon CV
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <a href="mailto:hamza.bouda@outlook.com"><Mail className="mr-2 h-4 w-4" /> Me contacter</a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><BriefcaseBusiness className="h-4 w-4 text-primary" /> 3 stages</span>
              <span className="inline-flex items-center gap-2"><Github className="h-4 w-4 text-primary" /> 12 dépôts publics</span>
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Calais, France</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-card/80 p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center gap-2 border-b border-border/70 pb-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 font-mono text-xs text-muted-foreground">hamza.py</span>
              </div>
              <pre className="overflow-x-auto py-7 font-mono text-sm leading-7 text-muted-foreground"><code><span className="text-primary">class</span> <span className="text-foreground">DataScientist</span>:
    <span className="text-primary">def</span> <span className="text-foreground">__init__</span>(<span className="text-primary">self</span>):
        self.name = <span className="text-accent">"Hamza BOUDA"</span>
        self.focus = <span className="text-accent">"Data & IA"</span>
        self.stack = [
            <span className="text-accent">"Python"</span>, <span className="text-accent">"SQL"</span>,
            <span className="text-accent">"Computer Vision"</span>, <span className="text-accent">"LLM"</span>
        ]

    <span className="text-primary">def</span> <span className="text-foreground">build</span>(<span className="text-primary">self</span>, data):
        <span className="text-primary">return</span> <span className="text-accent">"useful_solution"</span></code></pre>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> From data to impact</span>
                <a href="https://github.com/hamza-bouda" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">github.com/hamza-bouda</a>
              </div>
            </div>
            <div className="absolute -right-3 -top-5 hidden rounded-2xl border border-primary/20 bg-background p-4 text-center shadow-xl sm:block">
              <div className="text-2xl">AI</div>
              <div className="text-xs text-muted-foreground">Data & IA</div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-accent/20 bg-background p-4 text-center shadow-xl sm:block">
              <div className="text-lg">12</div>
              <div className="text-xs text-muted-foreground">repos publics</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
