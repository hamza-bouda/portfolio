import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';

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

export function Technologies() {
  const [selected, setSelected] = useState('Agents IA');

  return (
    <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
      <div>
        <h3 className="mb-2 text-2xl">Technologies principales</h3>
        <p className="mb-6 text-muted-foreground">Choisissez un outil pour voir où je l’ai utilisé.</p>
        <div className="space-y-6">
          {groups.map(({ category, items }) => (
            <div key={category}>
              <p className="mb-3 text-sm text-muted-foreground">{category}</p>
              <div className="flex flex-wrap gap-2">
                {items.map(([name, where]) => where.length ? (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={selected === name}
                    onClick={() => setSelected(name)}
                    className={`min-h-10 rounded-md border px-3 text-sm font-medium transition-colors ${selected === name ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:bg-muted'}`}
                  >
                    {name}
                  </button>
                ) : (
                  <Badge key={name} variant="secondary" className="min-h-10 px-3 text-sm">{name}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Card className="self-start lg:sticky lg:top-28">
        <CardContent className="p-5 md:p-6" aria-live="polite">
          <h4 className="mb-4 text-xl">{selected}</h4>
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
    </div>
  );
}
