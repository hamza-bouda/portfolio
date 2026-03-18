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
            <div className="relative mx-auto flex max-w-md flex-col items-center overflow-hidden rounded-[2rem] border border-primary/20 bg-card/80 px-8 pb-8 pt-10 text-center shadow-2xl backdrop-blur">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15" />
              <div className="relative rounded-full bg-gradient-to-br from-primary via-accent to-primary p-1.5 shadow-2xl shadow-primary/20">
                <div className="h-64 w-64 overflow-hidden rounded-full bg-white ring-4 ring-background/80 sm:h-72 sm:w-72">
                  <img src={baseUrl + 'profile.jpg'} alt="Portrait de Hamza BOUDA" className="h-full w-full object-cover object-top" />
                </div>
              </div>
              <div className="relative mt-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-400/20 bg-green-500/10 px-3 py-1.5 text-xs text-green-300">
                  <span className="h-2 w-2 rounded-full bg-green-400" /> Disponible pour une alternance
                </div>
                <h3 className="text-3xl tracking-tight">Hamza BOUDA</h3>
                <p className="mt-2 text-muted-foreground">Data Science & Intelligence Artificielle</p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {['Python', 'Computer Vision', 'LLM / RAG'].map((skill) => <Badge key={skill} variant="secondary">{skill}</Badge>)}
                </div>
                <a href="https://github.com/hamza-bouda" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm text-primary hover:underline">
                  <Sparkles className="h-4 w-4" /> From data to impact
                </a>
              </div>
            </div>
            <div className="absolute -right-3 -top-5 hidden rounded-2xl border border-primary/20 bg-background p-4 text-center shadow-xl sm:block">
              <div className="text-2xl text-primary">3</div>
              <div className="text-xs text-muted-foreground">stages</div>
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
