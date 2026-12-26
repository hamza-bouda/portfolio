import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ProjectDetail, details } from './ProjectDetail';

type Category = 'all' | 'ai' | 'apps' | 'research';

export interface Project {
  name: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  category: Exclude<Category, 'all'>;
  language: string;
  stars: number;
  updatedAt: string;
  image: string;
  alt: string;
  status?: string;
  featured?: boolean;
  isPrivate?: boolean;
  privateLabel?: string;
}

const baseUrl = import.meta.env.BASE_URL;
const order = ['ai-command-center', 'ask_your_data', 'SwipeWear', 'tucker-fusion-s2s3', 'agent-data-ml', 'roadwise', 'roadwise-manager', 'TimeSeries'];
const categoryLabels: Record<Category, string> = { all: 'Tous', ai: 'IA & Data', apps: 'Applications', research: 'Recherche' };

const projectCopy: Record<string, Omit<Project, 'name' | 'githubUrl' | 'language' | 'stars' | 'updatedAt'>> = {
  ask_your_data: {
    title: 'Ask Your Data',
    description: 'BI conversationnelle : questions en langage naturel, SQL sécurisé, visualisations ECharts et orchestration LangGraph.',
    technologies: ['FastAPI', 'React 19', 'LangGraph', 'SQLGlot', 'ECharts'],
    category: 'ai',
    image: baseUrl + 'captures/ask-your-data.webp',
    alt: 'Un graphique en barres du chiffre d’affaires par pays, dans Ask Your Data',
    featured: true,
  },
  SwipeWear: {
    title: 'SwipeWear',
    description: 'Application mobile de découverte de mode seconde main par swipe, avec analyse visuelle, recherche vectorielle et recommandations personnalisées.',
    technologies: ['Flutter', 'FashionSigLIP', 'pgvector', 'Docker'],
    category: 'ai',
    image: baseUrl + 'captures/swipewear.webp',
    alt: 'Trois écrans de SwipeWear : le swipe, la sélection du jour et les pièces gardées',
    status: 'En cours',
    featured: true,
  },
  'tucker-fusion-s2s3': {
    title: 'Tucker Fusion S2/S3',
    description: 'Recherche sur la super-résolution d’images satellitaires par fusion Sentinel-2 / Sentinel-3 et décomposition de Tucker parcimonieuse.',
    technologies: ['PyTorch', 'TensorLy', 'Sentinel-2/3', 'Auto-supervisé'],
    category: 'research',
    image: baseUrl + 'captures/tucker.webp',
    alt: 'Le port de Calais vu par Sentinel-3, en gros carrés, puis par Sentinel-2, net',
    featured: true,
    isPrivate: true,
    privateLabel: 'Recherche en laboratoire',
  },
  'agent-data-ml': {
    title: 'Assistant Données',
    description: 'Agent qui mène l’analyse d’un fichier CSV de bout en bout : nettoyage validé par l’utilisateur, modèles, rapport vérifié par le code.',
    technologies: ['LangGraph', 'FastAPI', 'LLM'],
    category: 'ai',
    image: baseUrl + 'captures/assistant-donnees.webp',
    alt: 'La comparaison de plusieurs méthodes de prédiction dans Assistant Données',
  },
  'ai-command-center': {
    title: 'AI Command Center',
    description: 'Plusieurs agents IA (Claude et Codex) collaborent sur un même objectif : un orchestrateur planifie, les agents exécutent en parallèle et une personne valide.',
    technologies: ['Agents IA', 'MCP', 'React', 'Electron'],
    category: 'ai',
    featured: true,
    status: 'En cours',
    image: baseUrl + 'captures/ai-command-center.webp',
    alt: 'Un workflow : un orchestrateur lance un architecte, un développeur et un testeur',
  },
  roadwise: {
    title: 'RoadWise',
    description: 'Plateforme de signalement des défauts routiers avec backend Spring Boot, dashboard React et application mobile Flutter.',
    technologies: ['Spring Boot', 'React', 'Flutter', 'Firebase'],
    category: 'apps',
    image: baseUrl + 'captures/roadwise.webp',
    alt: 'Un nid-de-poule encadré par le modèle de détection de RoadWise',
  },
  'roadwise-manager': {
    title: 'RoadWise Manager',
    description: 'Dashboard desktop pour piloter les signalements, les interventions et les équipes terrain autour de la maintenance routière.',
    technologies: ['TypeScript', 'React', 'Electron', 'Tailwind'],
    category: 'apps',
    image: baseUrl + 'captures/roadwise-manager.webp',
    alt: 'Le tableau de bord de RoadWise Manager : signalements, statuts et gravité',
  },
  TimeSeries: {
    title: 'Financial Time Series',
    description: 'Prévision du cours BTC/USDT (données Binance) : analyse exploratoire, tests de stationnarité et modèle ARIMA validé en walk-forward.',
    technologies: ['Pandas', 'statsmodels', 'ARIMA'],
    category: 'ai',
    image: baseUrl + 'captures/timeseries.webp',
    alt: 'La prévision ARIMA et le cours réel du BTC sur les deux derniers mois',
  },
};

const fallback: Project[] = order.map((name) => ({
  name,
  githubUrl: 'https://github.com/hamza-bouda/' + name,
  language: name === 'roadwise' || name === 'roadwise-manager' || name === 'ai-command-center' ? 'TypeScript' : name === 'TimeSeries' ? 'Jupyter Notebook' : 'Python',
  stars: name === 'tucker-fusion-s2s3' || name === 'roadwise' || name === 'roadwise-manager' ? 1 : 0,
  updatedAt: '2026-08-01T00:00:00Z',
  ...projectCopy[name],
}));

function toProject(repo: any): Project | null {
  const copy = projectCopy[repo.name];
  if (!copy) return null;
  return {
    name: repo.name,
    githubUrl: repo.html_url,
    language: repo.language || 'Code',
    stars: repo.stargazers_count || 0,
    updatedAt: repo.updated_at,
    ...copy,
  };
}

/** Le projet ouvert est dans l'adresse (#projet-SwipeWear) : le lien se partage et le bouton retour ferme la fiche. */
function useProjectHash() {
  const read = () => {
    const name = decodeURIComponent(window.location.hash).replace('#projet-', '');
    return details[name] ? name : null;
  };
  const [current, setCurrent] = useState<string | null>(read);
  const opened = useRef(false);
  useEffect(() => {
    const update = () => setCurrent(read());
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const open = (name: string) => {
    opened.current = true;
    window.location.hash = 'projet-' + name;
  };
  const close = () => {
    if (!read()) return;
    if (opened.current) window.history.back();
    else {
      window.history.replaceState(null, '', window.location.pathname);
      setCurrent(null);
    }
    opened.current = false;
  };
  return { current, open, close };
}

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>(fallback);
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [showAllProjects, setShowAllProjects] = useState(false);
  const { current, open, close } = useProjectHash();

  useEffect(() => {
    fetch('https://api.github.com/users/hamza-bouda/repos?per_page=100&sort=updated')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('GitHub indisponible')))
      .then((repos) => {
        const selected = order.map((name) => {
          const repo = repos.find((candidate: any) => candidate.name === name);
          return repo ? toProject(repo) : fallback.find((project) => project.name === name) || null;
        }).filter(Boolean) as Project[];
        setProjects(selected.length ? selected : fallback);
      })
      .catch(() => undefined);
  }, []);

  const filteredProjects = useMemo(
    () => activeCategory === 'all' ? projects : projects.filter((project) => project.category === activeCategory),
    [activeCategory, projects],
  );
  const visibleProjects = activeCategory === 'all' && !showAllProjects
    ? filteredProjects.filter((project) => project.featured)
    : filteredProjects;

  return (
    <section id="projects" className="border-t border-border/50 py-14 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Badge variant="outline" className="mb-4">01 — PROJETS</Badge>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="mb-4 text-4xl tracking-tight md:text-5xl">Des projets qui relient IA et usage.</h2>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Des agents IA, de la BI conversationnelle, de la mode seconde main et de la recherche, suivis d’une sélection d’applications data.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-2">
          {(Object.keys(categoryLabels) as Category[]).map((category) => (
            <Button key={category} variant={activeCategory === category ? 'default' : 'outline'} onClick={() => setActiveCategory(category)}>
              {categoryLabels[category]}
            </Button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <motion.div key={project.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
              <Card className={`group h-full gap-0 overflow-hidden transition-transform duration-300 hover:-translate-y-1 ${project.featured ? 'ring-1 ring-primary/20' : ''}`}>
                <div className="h-52 overflow-hidden border-b bg-gradient-to-br from-primary/15 via-muted to-muted px-5 pt-5 sm:h-64 sm:px-7 sm:pt-7">
                  <img src={project.image} alt={project.alt} width={1200} height={660} loading="lazy" className="h-full w-full rounded-t-lg border border-b-0 object-cover object-left-top shadow-xl transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <CardContent className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    {project.featured && <Badge>Projet clé</Badge>}
                    {project.status && <Badge variant="outline"><span className="h-1.5 w-1.5 rounded-full bg-green-500" />{project.status}</Badge>}
                    <span className="uppercase tracking-[0.18em]">{categoryLabels[project.category]}</span>
                  </div>
                  <h3 className="mb-2 text-2xl">{project.title}</h3>
                  <p className="flex-1 leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Badge variant="outline">{project.language}</Badge>
                    {project.technologies.filter((technology) => technology !== project.language).map((technology) => <Badge key={technology} variant="secondary">{technology}</Badge>)}
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3 border-t pt-4 text-xs text-muted-foreground">
                    {details[project.name] && (
                      <Button size="sm" onClick={() => open(project.name)} aria-label={`Voir le projet ${project.title}`}>
                        Voir le projet <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    )}
                    <span className={details[project.name] ? 'order-last ml-auto' : 'mr-auto'}>Mis à jour {new Date(project.updatedAt).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })}</span>
                    {project.isPrivate ? (
                      <span className="px-2 text-primary">{project.privateLabel ?? 'Projet privé · en cours'}</span>
                    ) : (
                      <Button asChild variant="ghost" size="sm" className="group/btn">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4 transition-transform group-hover/btn:rotate-12" /> GitHub
                        </a>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {activeCategory === 'all' && (
            <Button variant="outline" size="lg" onClick={() => setShowAllProjects((visible) => !visible)}>
              {showAllProjects ? 'Réduire la sélection' : `Voir les ${projects.filter((project) => !project.featured).length} autres projets`}
            </Button>
          )}
          <Button asChild variant="outline" size="lg">
            <a href="https://github.com/hamza-bouda" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" /> Voir tous mes dépôts <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
      <ProjectDetail project={projects.find((project) => project.name === current)} onClose={close} />
    </section>
  );
}
