import { motion } from 'motion/react';
import { ArrowRight, BookOpen, BriefcaseBusiness, Download, FolderKanban, Mail, MapPin, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const baseUrl = import.meta.env.BASE_URL;

export function HeroSection() {
  return (
    <section id="home" className="relative flex min-h-0 items-center overflow-hidden pb-14 pt-24 lg:min-h-screen lg:pb-0">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative z-10 mx-auto px-4 py-12 lg:py-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-muted/60 px-3 py-2 text-xs text-muted-foreground sm:px-4 sm:text-sm sm:text-muted-foreground">
              <span className="h-2 w-2 rounded-full shrink-0 bg-green-500" />
              Disponible début mars 2027 — stage PFE de 6 mois
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mb-5 text-5xl leading-tight tracking-tight md:text-6xl lg:text-7xl"
            >
              Bonjour, je suis{' '}
              <span className="bg-gradient-to-r from-primary to-muted-foreground bg-clip-text text-transparent">Hamza BOUDA</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mb-6 text-2xl text-muted-foreground md:text-3xl"
            >
              Élève ingénieur · Data & Intelligence Artificielle
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground"
            >
              Je conçois et déploie des systèmes d’<strong className="text-foreground">AI Engineering</strong> :{' '}
              <strong className="text-foreground">agents IA</strong>, <strong className="text-foreground">LLM / RAG</strong>, <strong className="text-foreground">Computer Vision</strong> et{' '}
              <strong className="text-foreground">Machine Learning</strong>. Ma polyvalence couvre aussi la Data Science, la Data Engineering et la BI.
            </motion.p>

            <div className="mb-9 flex flex-wrap gap-3">
              {['Agents IA', 'LLM / RAG', 'Computer Vision', 'Data & automatisation'].map((skill) => (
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
              <a href="mailto:hamza.bouda@outlook.com" className="inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                <Mail className="h-4 w-4" /> Me contacter
              </a>
            </div>

            <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><BriefcaseBusiness className="h-4 w-4 text-primary" /> 3 stages</span>
              <span className="inline-flex items-center gap-2"><FolderKanban className="h-4 w-4 text-primary" /> 8 projets sélectionnés</span>
              <a href="#publication" className="inline-flex items-center gap-2 underline underline-offset-4 hover:text-foreground"><BookOpen className="h-4 w-4 text-primary" /> Coauteur d’une publication Springer</a>
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Calais, France</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="relative mx-auto flex max-w-md flex-col items-center overflow-hidden rounded-[2rem] border border-primary/20 bg-card/80 px-6 pb-7 pt-8 text-center shadow-2xl backdrop-blur sm:px-8">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15" />
              <div className="relative rounded-full bg-gradient-to-br from-primary via-accent to-primary p-1.5 shadow-2xl shadow-primary/20">
                <div className="h-48 w-48 overflow-hidden rounded-full bg-white ring-4 ring-background/80 sm:h-56 sm:w-56 lg:h-64 lg:w-64">
                  <img src={baseUrl + 'profile.jpg'} alt="Portrait de Hamza BOUDA" className="h-full w-full object-cover object-top" />
                </div>
              </div>
              <div className="relative mt-5">
                <h3 className="text-3xl tracking-tight">Hamza BOUDA</h3>
                <p className="mt-2 text-muted-foreground">AI Engineering · Data Science & IA</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm text-primary">
                  <Sparkles className="h-4 w-4" /> Des données à l’impact
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
