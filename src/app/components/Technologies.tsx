import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Bot, Brain, Database, Eye, FileSearch, MessageSquare, type LucideIcon } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';

const baseUrl = import.meta.env.BASE_URL;
const repo = (name: string) => 'https://github.com/hamza-bouda/' + name;

const places = {
  lisic: { name: 'Stage au LISIC', what: 'Fusion d’images satellites', href: '#exp-lisic' },
  aiafs: { name: 'AIAFS', what: 'Prévision du niveau des rivières', href: '#exp-aiafs' },
  smartroute: { name: 'SmartRoute+', what: 'Détection de dégradations routières', href: '#exp-smartroute' },
  interieur: { name: 'Stage au Ministère de l’Intérieur', what: 'Reporting et dashboards', href: '#exp-interieur' },
  command: { name: 'AI Command Center', what: 'Collaboration entre agents IA', href: '#projet-ai-command-center' },
  ask: { name: 'Ask Your Data', what: 'Questions en français vers SQL', href: '#projet-ask_your_data' },
  swipe: { name: 'SwipeWear', what: 'Mode seconde main par swipe', href: '#projet-SwipeWear' },
  assistant: { name: 'Assistant Données', what: 'Analyse d’un fichier CSV par un agent', href: repo('agent-data-ml') },
  roadwise: { name: 'RoadWise', what: 'Signalement des défauts routiers', href: repo('roadwise') },
  manager: { name: 'RoadWise Manager', what: 'Suivi des interventions', href: repo('roadwise-manager') },
  series: { name: 'Financial Time Series', what: 'Prévision du cours du BTC', href: repo('TimeSeries') },
  ensa: { name: 'ENSA d’Oujda', what: 'Cours de Big Data', href: '#cv' },
};
type Place = keyof typeof places;

/** Où chaque outil a servi, d'après le CV et le code des projets. Une liste vide : cité dans le CV, sans projet ici. */
const groups: { category: string; items: [string, Place[]][] }[] = [
  {
    category: 'IA & Data',
    items: [
      ['Agents IA', ['command', 'assistant']], ['MCP', ['command']], ['LangGraph', ['ask', 'assistant']], ['RAG', ['ask']],
      ['PyTorch', ['lisic', 'smartroute']], ['TensorFlow/Keras', ['aiafs']], ['Scikit-learn', ['assistant']], ['XGBoost', ['aiafs']],
      ['YOLOv8', ['smartroute']], ['SQLGlot', ['ask']],
    ],
  },
  {
    category: 'Fondamentaux',
    items: [
      ['Python', ['lisic', 'aiafs', 'smartroute', 'interieur', 'ask', 'swipe', 'assistant']], ['SQL', ['interieur', 'ask']],
      ['Pandas', ['lisic', 'interieur', 'series']], ['NumPy', ['lisic', 'interieur']], ['TypeScript', ['command', 'manager']],
      ['Java', ['roadwise']], ['C', []], ['R', []],
    ],
  },
  {
    category: 'Production',
    items: [
      ['FastAPI', ['ask', 'swipe', 'assistant']], ['Flask', ['aiafs', 'smartroute']], ['React', ['command', 'ask', 'roadwise']],
      ['Flutter', ['smartroute', 'swipe', 'roadwise']], ['PostgreSQL', ['aiafs', 'ask', 'swipe']], ['Talend', ['aiafs']],
      ['Apache Spark', ['ensa']], ['Docker', ['ask', 'swipe']], ['Power BI', ['interieur']], ['Git', ['lisic', 'interieur']],
    ],
  },
];

const used = new Map(groups.flatMap(({ items }) => items));

/** Logos officiels dans `public/logos`. `dark` : logo trop sombre pour le mode nuit, éclairci par la feuille de style. */
const logos: Record<string, { file: string; dark?: boolean }> = {
  MCP: { file: 'mcp.svg', dark: true }, LangGraph: { file: 'langgraph.svg', dark: true }, PyTorch: { file: 'pytorch.svg' },
  'TensorFlow/Keras': { file: 'tensorflow.svg' }, 'Scikit-learn': { file: 'scikitlearn.svg' }, XGBoost: { file: 'xgboost.webp' },
  YOLOv8: { file: 'ultralytics.svg', dark: true }, SQLGlot: { file: 'sqlglot.webp' }, Python: { file: 'python.svg' },
  Pandas: { file: 'pandas.svg', dark: true }, NumPy: { file: 'numpy.svg' }, TypeScript: { file: 'typescript.svg' },
  Java: { file: 'java.svg' }, C: { file: 'c.svg' }, R: { file: 'r.svg' }, FastAPI: { file: 'fastapi.svg' },
  Flask: { file: 'flask.svg', dark: true }, React: { file: 'react.svg' }, Flutter: { file: 'flutter.svg' },
  PostgreSQL: { file: 'postgresql.svg' }, Talend: { file: 'talend.svg' }, 'Apache Spark': { file: 'apachespark.svg' },
  Docker: { file: 'docker.svg' }, 'Power BI': { file: 'powerbi.svg' }, Git: { file: 'git.svg' },
};
/** Des notions, sans logo : une icône simple. */
const icons: Record<string, LucideIcon> = { 'Agents IA': Bot, RAG: FileSearch, SQL: Database };

const skills = [
  { name: 'Machine Learning', icon: Brain, description: 'Modèles supervisés, prédiction et évaluation orientée résultat.' },
  { name: 'Computer Vision', icon: Eye, description: 'Détection d’objets, annotation, imagerie satellite et traitement d’images.' },
  { name: 'Data Engineering & BI', icon: Database, description: 'Pipelines, SQL sécurisé, APIs et dashboards décisionnels.' },
  { name: 'LLM, RAG & agents IA', icon: MessageSquare, description: 'Agents IA, LangGraph, RAG et questions en langage naturel sur des données.' },
];

function Logo({ name }: { name: string }) {
  const Icon = icons[name];
  if (Icon) return <Icon className="h-8 w-8" strokeWidth={1.5} aria-hidden="true" />;
  const { file, dark } = logos[name];
  return <img src={`${baseUrl}logos/${file}`} alt="" decoding="async" className={`h-8 w-auto max-w-16 sm:max-w-[4.75rem] object-contain ${dark ? 'dark:hue-rotate-180 dark:invert' : ''}`} />;
}

/** « TensorFlow/Keras » passe à la ligne après la barre quand la case est étroite. */
function Label({ name }: { name: string }) {
  const [first, second] = name.split('/');
  return <span>{first}{second && <>/<wbr />{second}</>}</span>;
}

const tile = 'flex min-h-24 w-full flex-col items-center justify-center gap-2.5 rounded-xl border px-1 py-3 text-center text-xs font-medium sm:text-sm';

export function TechnologiesSection() {
  const [selected, setSelected] = useState('Agents IA');

  // Sur téléphone, la réponse s'ouvre juste sous le groupe choisi ; sur grand écran, elle reste à droite.
  const answer = (
    <Card key="answer" className="self-start lg:sticky lg:top-28 lg:col-start-2 lg:row-span-3 lg:row-start-1">
      <CardContent className="p-5 md:p-6" aria-live="polite">
        <div className="mb-4 flex items-center gap-3">
          <Logo name={selected} />
          <h3 className="text-xl">{selected}</h3>
        </div>
        <ul className="divide-y border-t">
          {used.get(selected)!.map((place) => {
            const { name, what, href } = places[place];
            const external = href.startsWith('http');
            return (
              <li key={place}>
                <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="group flex items-center justify-between gap-4 py-3">
                  <span>
                    <span className="block group-hover:underline">{name}</span>
                    <span className="block text-sm text-muted-foreground">{what}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );

  return (
    <section id="skills" className="border-t border-border/50 bg-secondary/20 py-14 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Badge variant="outline" className="mb-4">02 — TECHNOLOGIES & COMPÉTENCES</Badge>
          <h2 className="mb-6 max-w-3xl text-4xl tracking-tight md:text-5xl">Une stack courte, pensée pour construire.</h2>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">Choisissez un outil pour voir où je l’ai utilisé.</p>
        </motion.div>

        <div className="mt-10 grid gap-x-10 gap-y-8 lg:grid-cols-[1.55fr_1fr]">
          {groups.flatMap(({ category, items }) => {
            const group = (
              <div key={category} className="lg:col-start-1">
                <p className="mb-3 text-sm text-muted-foreground">{category}</p>
                <div className="grid grid-cols-3 gap-2 min-[360px]:grid-cols-4 sm:grid-cols-5 sm:gap-3">
                  {items.map(([name, where]) => where.length ? (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={selected === name}
                      onClick={() => setSelected(name)}
                      className={`${tile} bg-card transition-colors ${selected === name ? 'border-primary ring-1 ring-primary' : 'hover:border-primary/40'}`}
                    >
                      <Logo name={name} />
                      <Label name={name} />
                    </button>
                  ) : (
                    <div key={name} className={`${tile} border-dashed`}>
                      <Logo name={name} />
                      <Label name={name} />
                    </div>
                  ))}
                </div>
              </div>
            );
            return items.some(([name]) => name === selected) ? [group, answer] : [group];
          })}
        </div>

        <div className="mt-14 grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div key={skill.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
                  <CardContent className="grid grid-cols-[auto_1fr] gap-x-4 p-5 md:block">
                    <Icon className="row-span-2 mt-0.5 h-7 w-7 text-primary md:mb-4" />
                    <h3 className="mb-1 text-lg md:mb-2">{skill.name}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
