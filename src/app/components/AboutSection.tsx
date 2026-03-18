import { motion } from 'motion/react';
import { Brain, Database, Eye, LineChart, MessageSquare, Server } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const skills = [
  { name: 'Machine Learning', icon: Brain, description: 'Modèles supervisés, non supervisés et optimisation prédictive.' },
  { name: 'Computer Vision', icon: Eye, description: 'Détection d’objets, annotation de données et traitement d’images.' },
  { name: 'Business Intelligence', icon: LineChart, description: 'KPIs, reporting automatisé et dashboards décisionnels.' },
  { name: 'Data Engineering', icon: Database, description: 'ETL, structuration de données et APIs orientées production.' },
  { name: 'NLP & LLM', icon: MessageSquare, description: 'RAG, orchestration LangGraph, interrogation SQL en langage naturel et synthèse.' },
  { name: 'Déploiement', icon: Server, description: 'Flask, Django, Spring Boot, Flutter et intégration applicative.' },
];

const techGroups = [
  { category: 'Programmation', items: ['Python', 'SQL', 'Java', 'C', 'R'] },
  { category: 'IA & Data', items: ['YOLOv8', 'PyTorch', 'XGBoost', 'LSTM', 'Pandas', 'NumPy', 'LangGraph', 'SQLGlot'] },
  { category: 'Applications & Production', items: ['FastAPI', 'React 19', 'Flask', 'Django', 'Spring Boot', 'Flutter', 'ECharts', 'SSE', 'Redis Streams', 'Docker', 'Power BI', 'Git'] },
  { category: 'Data & Observabilité', items: ['PostgreSQL', 'MySQL', 'SQLite', 'RBAC', 'Fernet', 'OpenTelemetry', 'Prometheus', 'Jaeger'] },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border/50 bg-secondary/20 py-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Badge variant="outline" className="mb-4">01 — À PROPOS</Badge>
          <h2 className="mb-6 max-w-3xl text-4xl tracking-tight md:text-5xl">Transformer la donnée en solutions concrètes.</h2>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Je suis étudiant ingénieur en Data Science & IA, actuellement en double diplôme entre l'École Nationale des Sciences Appliquées d'Oujda et l'École d'Ingénieurs du Littoral Côte d'Opale à Calais. Je recherche une alternance en Data Science, Data Engineering ou Intelligence Artificielle.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div key={skill.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }}>
                <Card className="h-full transition-transform duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <Icon className="mb-5 h-7 w-7 text-primary" />
                    <h3 className="mb-2 text-xl">{skill.name}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <h3 className="mb-5 text-2xl">Compétences techniques</h3>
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

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            {[
              ['3', 'stages réalisés'],
              ['12', 'dépôts publics'],
              ['11', 'certifications'],
              ['2', 'diplômes d’ingénieur'],
            ].map(([number, label]) => (
              <Card key={label}>
                <CardContent className="p-5 text-center">
                  <div className="text-3xl text-primary">{number}</div>
                  <div className="mt-2 text-xs text-muted-foreground">{label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="mb-8">
            <Badge variant="outline" className="mb-3">EXPÉRIENCE</Badge>
            <h3 className="text-3xl">Un parcours orienté terrain.</h3>
          </div>
          <div className="space-y-5">
            {[
              {
                date: '2026',
                title: 'Assistant ingénieur — Fusion d’images satellitaires',
                company: 'LISIC — ULCO',
                details: 'Super-résolution par fusion Sentinel-2 / Sentinel-3 avec décomposition de Tucker parcimonieuse, comparaison de solveurs et modèles NL-JTAE, protocole auto-supervisé et expérimentations GPU sur le cluster Ritchie.'
              },
              {
                date: 'Juin 2025 — Sept. 2025',
                title: 'Assistant ingénieur Data Science & Vision par ordinateur',
                company: 'Ministère de l’Équipement, du Transport, de la Logistique et de l’Eau',
                details: 'SmartRoute+ : détection de 7 types de dégradations routières, dataset de 3 000+ images, benchmark YOLOv8 / Faster R-CNN / SSD, application Flutter et backend Flask.'
              },
              {
                date: 'Août 2024 — Sept. 2024',
                title: 'Stage Data & Informatique décisionnelle',
                company: 'Ministère de l’Intérieur',
                details: 'Structuration de 10 000+ enregistrements, automatisation du reporting, application Django d’archivage et 5 dashboards Power BI autour de 15+ KPIs.'
              },
            ].map((experience) => (
              <Card key={experience.title}>
                <CardContent className="grid gap-4 p-6 md:grid-cols-[190px_1fr]">
                  <div className="text-sm text-primary">{experience.date}</div>
                  <div>
                    <h4 className="text-xl">{experience.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{experience.company}</p>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{experience.details}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
