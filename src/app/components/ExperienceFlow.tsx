import { Mail } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Flow, type FlowStep } from './Flow';

const experiences: { id: string; date: string; title: string; company: string; steps: FlowStep[] }[] = [
  {
    id: 'lisic',
    date: 'Juin 2026 — Sept. 2026',
    title: 'Stagiaire Ingénieur R&D — Deep Learning & images satellitaires',
    company: 'LISIC — ULCO',
    steps: [
      { label: 'Données', text: 'Images des satellites Sentinel-2 et Sentinel-3.' },
      { label: 'Traitement', text: 'Portage de MATLAB vers PyTorch, calculs sur GPU avec le cluster Ritchie.' },
      { label: 'Modèle', text: 'Fusion par décomposition de Tucker parcimonieuse, comparée à des modèles NL-JTAE avec un protocole auto-supervisé.' },
      { label: 'Résultat', value: '−8 %', text: 'd’erreur ERGAS sur 20 scènes, par rapport à une méthode fondée sur la décomposition CP.' },
    ],
  },
  {
    id: 'aiafs',
    date: 'Déc. 2025 — Avr. 2026',
    title: 'Porteur de projet — AIAFS (AI Anti-Flood System)',
    company: 'Pépite Hauts-de-France',
    steps: [
      { label: 'Données', text: 'Mesures des stations du Pas-de-Calais.' },
      { label: 'Automatisation', text: 'Pipelines ETL avec Talend et PostgreSQL.' },
      { label: 'Modèle', text: 'LSTM, RNN et XGBoost, restitués par une API Flask.' },
      { label: 'Résultat', value: '5 h', text: 'd’avance sur le niveau des rivières, avec une MAE réduite de 10 % face à la persistance.' },
    ],
  },
  {
    id: 'smartroute',
    date: 'Juil. 2025 — Sept. 2025',
    title: 'Stage Assistant Ingénieur — Computer Vision & déploiement',
    company: 'Ministère de l’Équipement, du Transport, de la Logistique et de l’Eau',
    steps: [
      { label: 'Données', text: 'SmartRoute+ : plus de 3 000 images, 7 types de dégradations routières.' },
      { label: 'Modèle', text: 'YOLOv8, Faster R-CNN et SSD comparés. YOLO est retenu.' },
      { label: 'Application', text: 'Application Flutter avec un backend Flask.' },
      { label: 'Résultat', value: '> 87 %', text: 'de détections correctes sur le jeu de test.' },
    ],
  },
  {
    id: 'interieur',
    date: 'Août 2024 — Sept. 2024',
    title: 'Stage Data & Informatique décisionnelle',
    company: 'Ministère de l’Intérieur',
    steps: [
      { label: 'Données', text: 'Plus de 10 000 enregistrements à structurer.' },
      { label: 'Automatisation', text: 'Reporting automatisé et application Django d’archivage.' },
      { label: 'Indicateurs', text: 'Plus de 15 KPIs pour suivre l’activité.' },
      { label: 'Résultat', value: '5', text: 'dashboards Power BI.' },
    ],
  },
];

/** Tronçon de la ligne qui relie une carte à la suivante. */
const Link = ({ dashed }: { dashed?: boolean }) => (
  <span aria-hidden="true" className={`ml-[24px] block h-8 border-l-2 md:ml-[36px] ${dashed ? 'border-dashed border-primary/50' : 'border-primary/40'}`} />
);

export function ExperienceFlow() {
  return (
    <ol>
      <li>
        <Card className="border-dashed border-primary/40">
          <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between md:p-8">
            <div className="relative pl-8">
              <span aria-hidden="true" className="absolute left-0 top-1.5 size-3 rounded-full bg-green-500 ring-4 ring-green-500/20" />
              <p className="text-sm font-medium text-primary">Mars 2027</p>
              <h4 className="mt-1 text-xl">Stage PFE de 6 mois, dans votre équipe</h4>
            </div>
            <Button asChild size="lg">
              <a href="mailto:hamza.bouda@outlook.com"><Mail className="mr-2 h-4 w-4" /> Me contacter</a>
            </Button>
          </CardContent>
        </Card>
      </li>
      {experiences.map(({ id, date, title, company, steps }, index) => (
        <li key={id} id={'exp-' + id} className="scroll-mt-20">
          <Link dashed={index === 0} />
          <Card>
            <CardContent className="p-5 md:p-8">
              <p className="text-sm font-medium text-primary">{date}</p>
              <h4 className="mt-1 text-xl md:text-2xl">{title}</h4>
              <p className="mb-7 mt-1 text-muted-foreground">{company}</p>
              <Flow steps={steps} />
            </CardContent>
          </Card>
        </li>
      ))}
    </ol>
  );
}
