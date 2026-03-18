import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Github, LoaderCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

type Category = 'all' | 'ai' | 'apps' | 'research';

interface Project {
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
  status?: string;
}

const baseUrl = import.meta.env.BASE_URL;
const order = ['ask_your_data', 'tucker-fusion-s2s3', 'roadwise', 'roadwise-manager', 'SwipeWear', 'theparfumology', 'TimeSeries'];

const projectCopy: Record<string, Omit<Project, 'name' | 'githubUrl' | 'language' | 'stars' | 'updatedAt'>> = {
  ask_your_data: {
    title: 'Ask Your Data',
    description: 'Plateforme de Business Intelligence conversationnelle : questions en langage naturel, SQL sécurisé, visualisations ECharts et orchestration LangGraph.',
    technologies: ['FastAPI', 'React 19', 'LangGraph', 'SQLGlot', 'ECharts', 'SSE', 'Redis Streams'],
    category: 'ai',
    image: baseUrl + 'projects/ask-your-data.png',
  },
  'tucker-fusion-s2s3': {
    title: 'Tucker Fusion S2/S3',
    description: 'Recherche sur la super-résolution d’images satellitaires par fusion Sentinel-2 / Sentinel-3 et décomposition de Tucker parcimonieuse.',
    technologies: ['PyTorch', 'TensorLy', 'Remote Sensing', 'Deep Learning'],
    category: 'research',
    image: baseUrl + 'projects/tucker-fusion-s2s3.png',
  },
  roadwise: {
    title: 'RoadWise',
    description: 'Plateforme de signalement et de gestion des défauts routiers avec backend Spring Boot, dashboard React/Electron et application mobile Flutter.',
    technologies: ['Spring Boot', 'React', 'Flutter', 'Firebase'],
    category: 'apps',
    image: baseUrl + 'projects/roadwise.png',
  },
  'roadwise-manager': {
    title: 'RoadWise Manager',
    description: 'Dashboard desktop pour piloter les signalements, les interventions et les équipes terrain autour de la maintenance routière.',
    technologies: ['TypeScript', 'React', 'Electron', 'Tailwind'],
    category: 'apps',
    image: baseUrl + 'projects/roadwise-manager.png',
  },
  SwipeWear: {
    title: 'SwipeWear',
    description: 'Projet en cours : application mobile de découverte de mode seconde main par swipe, avec analyse visuelle, recherche vectorielle et recommandations personnalisées.',
    technologies: ['Python', 'React Native', 'Expo', 'FashionSigLIP', 'pgvector'],
    category: 'ai',
    image: baseUrl + 'projects/swipewear.png',
    status: 'En cours',
  },
  theparfumology: {
    title: 'Parfumology AI',
    description: 'Application de recommandation de parfums propulsée par IA, personnalisée par occasion, budget et notes olfactives.',
    technologies: ['React', 'Flask', 'LLM', 'SQL'],
    category: 'ai',
    image: baseUrl + 'projects/parfumology.png',
  },
  TimeSeries: {
    title: 'Financial Time Series',
    description: 'Projet d’analyse et de modélisation prédictive de séries temporelles financières avec notebooks Python.',
    technologies: ['Python', 'Pandas', 'ARIMA', 'Prophet'],
    category: 'ai',
    image: baseUrl + 'projects/timeseries.png',
  },
};

const fallback: Project[] = order.map((name) => ({
  name,
  githubUrl: 'https://github.com/hamza-bouda/' + name,
  language: name === 'roadwise' || name === 'roadwise-manager' ? 'TypeScript' : name === 'theparfumology' ? 'JavaScript' : name === 'TimeSeries' ? 'Jupyter Notebook' : 'Python',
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

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>(fallback);
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [repoCount, setRepoCount] = useState(12);
  const [totalStars, setTotalStars] = useState(6);
  const [syncState, setSyncState] = useState<'syncing' | 'synced' | 'fallback'>('syncing');

  useEffect(() => {
    const loadRepositories = async () => {
      try {
        const [profileResponse, reposResponse] = await Promise.all([
          fetch('https://api.github.com/users/hamza-bouda'),
          fetch('https://api.github.com/users/hamza-bouda/repos?per_page=100&sort=updated'),
        ]);
        if (!profileResponse.ok || !reposResponse.ok) throw new Error('GitHub indisponible');
        const profile = await profileResponse.json();
        const repos = await reposResponse.json();
        const selected = order.map((name) => {
          const repo = repos.find((candidate: any) => candidate.name === name);
          return repo ? toProject(repo) : fallback.find((project) => project.name === name) || null;
        }).filter(Boolean) as Project[];
        setProjects(selected.length ? selected : fallback);
        setRepoCount(profile.public_repos ?? repos.length);
        setTotalStars(repos.reduce((sum: number, repo: any) => sum + (repo.stargazers_count || 0), 0));
        setSyncState('synced');
      } catch {
        setSyncState('fallback');
      }
    };

    loadRepositories();
  }, []);

  const filteredProjects = useMemo(
    () => activeCategory === 'all' ? projects : projects.filter((project) => project.category === activeCategory),
    [activeCategory, projects],
  );
  const categoryLabels: Record<Category, string> = { all: 'Tous', ai: 'IA & Data', apps: 'Applications', research: 'Recherche' };

  return (
    <section id="projects" className="border-t border-border/50 py-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Badge variant="outline" className="mb-4">02 — PROJETS</Badge>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="mb-4 text-4xl tracking-tight md:text-5xl">Des projets qui relient IA et usage.</h2>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                Une sélection synchronisée avec mon GitHub, centrée sur la vision par ordinateur, la BI conversationnelle, la recherche et les applications data.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-sm">
              <span className="rounded-full border px-3 py-1.5">{repoCount} dépôts publics</span>
              <span className="rounded-full border px-3 py-1.5">{totalStars} étoiles</span>
              <span className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-muted-foreground">
                {syncState === 'syncing' ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : <span className={syncState === 'synced' ? 'h-2 w-2 rounded-full bg-green-500' : 'h-2 w-2 rounded-full bg-yellow-500'} />}
                {syncState === 'syncing' ? 'Synchronisation…' : syncState === 'synced' ? 'Synchronisé' : 'Mode hors ligne'}
              </span>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-2">
          {(Object.keys(categoryLabels) as Category[]).map((category) => (
            <Button key={category} variant={activeCategory === category ? 'default' : 'outline'} onClick={() => setActiveCategory(category)}>
              {categoryLabels[category]}
            </Button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <motion.div key={project.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
              <Card className="group h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1">
                <div className="relative h-40 overflow-hidden bg-muted">
                  <img src={project.image} alt={`Illustration du projet ${project.title}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                  <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="text-xs uppercase tracking-[0.2em] text-primary">{project.category}</span>
                      <h3 className="mt-1 text-2xl text-white drop-shadow-md">{project.title}</h3>
                    </div>
                    {project.status && <Badge className="border-green-400/30 bg-green-500/20 text-green-200">{project.status}</Badge>}
                  </div>
                </div>
                <CardContent className="flex min-h-[300px] flex-col p-6">
                  <p className="flex-1 leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Badge variant="outline">{project.language}</Badge>
                    {project.technologies.map((technology) => <Badge key={technology} variant="secondary">{technology}</Badge>)}
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t pt-4 text-xs text-muted-foreground">
                    <span>★ {project.stars} · mis à jour {new Date(project.updatedAt).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })}</span>
                    <Button asChild variant="ghost" size="sm" className="group/btn">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4 transition-transform group-hover/btn:rotate-12" /> GitHub
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <a href="https://github.com/hamza-bouda" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" /> Voir tous mes dépôts <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
