import { motion } from 'motion/react';
import { Brain, Database, Eye, MessageSquare } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const experiences = [
  {
    date: '2026',
    title: 'Assistant ingénieur — Fusion d’images satellitaires',
    company: 'LISIC — ULCO',
    results: [
      'Super-résolution par fusion Sentinel-2 / Sentinel-3 avec décomposition de Tucker parcimonieuse.',
      'Comparaison de solveurs et modèles NL-JTAE avec protocole auto-supervisé et expérimentations GPU sur cluster Ritchie.',
    ],
  },
  {
    date: 'Juin 2025 — Sept. 2025',
    title: 'Assistant ingénieur Data Science & Vision par ordinateur',
    company: 'Ministère de l’Équipement, du Transport, de la Logistique et de l’Eau',
    results: [
      'SmartRoute+ : détection de 7 types de dégradations routières sur un dataset de 3 000+ images.',
      'Benchmark YOLOv8 / Faster R-CNN / SSD, puis intégration dans une application Flutter avec backend Flask.',
    ],
  },
  {
    date: 'Août 2024 — Sept. 2024',
    title: 'Stage Data & Informatique décisionnelle',
    company: 'Ministère de l’Intérieur',
    results: [
      'Structuration de 10 000+ enregistrements et automatisation du reporting.',
      'Application Django d’archivage et 5 dashboards Power BI autour de 15+ KPIs.',
    ],
  },
];

const skills = [
  { name: 'Machine Learning', icon: Brain, description: 'Modèles supervisés, prédiction et évaluation orientée résultat.' },
  { name: 'Computer Vision', icon: Eye, description: 'Détection d’objets, annotation, imagerie satellite et traitement d’images.' },
  { name: 'Data Engineering & BI', icon: Database, description: 'Pipelines, SQL sécurisé, APIs et dashboards décisionnels.' },
  { name: 'NLP, LLM & RAG', icon: MessageSquare, description: 'LangGraph, interrogation de données en langage naturel et synthèse.' },
];

const techGroups = [
  { category: 'Fondamentaux', items: ['Python', 'SQL', 'Pandas', 'NumPy'] },
  { category: 'IA & Data', items: ['PyTorch', 'YOLOv8', 'LangGraph', 'SQLGlot', 'XGBoost'] },
  { category: 'Production', items: ['FastAPI', 'React', 'PostgreSQL', 'Docker', 'Power BI', 'Git'] },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border/50 bg-secondary/20 py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Badge variant="outline" className="mb-4">02 — EXPÉRIENCE & COMPÉTENCES</Badge>
          <h2 className="mb-6 max-w-3xl text-4xl tracking-tight md:text-5xl">Des expériences terrain, de la donnée jusqu’au produit.</h2>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            AI Engineer en formation, en double diplôme entre l’ENSA d’Oujda et l’EILCO à Calais. Je construis des systèmes IA exploitables, tout en mobilisant mes compétences en Data Science, Data Engineering et Business Intelligence.
          </p>
        </motion.div>

        <div className="mt-14">
          <div className="mb-8">
            <Badge variant="outline" className="mb-3">EXPÉRIENCE</Badge>
            <h3 className="text-3xl">Un parcours orienté terrain.</h3>
          </div>
          <div className="space-y-4">
            {experiences.map((experience) => (
              <Card key={experience.title} className="transition-transform duration-300 hover:-translate-y-0.5">
                <CardContent className="grid gap-4 p-6 md:grid-cols-[190px_1fr]">
                  <div className="text-sm font-medium text-primary">{experience.date}</div>
                  <div>
                    <h4 className="text-xl">{experience.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{experience.company}</p>
                    <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                      {experience.results.map((result) => <li key={result}>{result}</li>)}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-8">
            <Badge variant="outline" className="mb-3">COMPÉTENCES</Badge>
            <h3 className="text-3xl">Une stack courte, pensée pour construire.</h3>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div key={skill.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                  <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
                    <CardContent className="p-5">
                      <Icon className="mb-4 h-7 w-7 text-primary" />
                      <h3 className="mb-2 text-lg">{skill.name}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="mb-5 text-2xl">Technologies principales</h3>
            <div className="space-y-5">
              {techGroups.map((group) => (
                <div key={group.category}>
                  <p className="mb-2 text-sm text-muted-foreground">{group.category}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => <Badge key={item} variant="secondary">{item}</Badge>)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 self-start">
            {[
              ['3', 'stages'],
              ['7', 'projets sélectionnés'],
              ['2', 'diplômes d’ingénieur'],
            ].map(([number, label]) => (
              <Card key={label}>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl text-primary">{number}</div>
                  <div className="mt-2 text-xs text-muted-foreground">{label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
