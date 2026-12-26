import { motion } from 'motion/react';
import { Brain, Database, ExternalLink, Eye, MessageSquare } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ExperienceFlow } from './ExperienceFlow';
import { Technologies } from './Technologies';

const skills = [
  { name: 'Machine Learning', icon: Brain, description: 'Modèles supervisés, prédiction et évaluation orientée résultat.' },
  { name: 'Computer Vision', icon: Eye, description: 'Détection d’objets, annotation, imagerie satellite et traitement d’images.' },
  { name: 'Data Engineering & BI', icon: Database, description: 'Pipelines, SQL sécurisé, APIs et dashboards décisionnels.' },
  { name: 'LLM, RAG & agents IA', icon: MessageSquare, description: 'Agents IA, LangGraph, RAG et questions en langage naturel sur des données.' },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border/50 bg-secondary/20 py-14 sm:py-20 lg:py-24">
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
          <ExperienceFlow />
        </div>

        <div id="publication" className="mt-16 scroll-mt-24">
          <div className="mb-8">
            <Badge variant="outline" className="mb-3">PUBLICATION</Badge>
            <h3 className="text-3xl">Recherche publiée.</h3>
          </div>
          <Card>
            <CardContent className="p-6">
              <h4 className="text-xl">SmartRoute+: Toward Intelligent Road Maintenance Ecosystems Through Deep Learning and Mobile Crowdsensing in Morocco</h4>
              <p className="mt-2 text-sm text-muted-foreground">Y. Belaoufi, H. Bouda, A. El Hannaoui, M. Mzioud, O. Sefraoui — Springer, Lecture Notes in Networks and Systems, vol. 1845 (ICSMAI 2025), 2026.</p>
              <a href="https://doi.org/10.1007/978-3-032-18897-7_13" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline">
                Lire sur Springer <ExternalLink className="h-4 w-4" />
              </a>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16">
          <div className="mb-8">
            <Badge variant="outline" className="mb-3">COMPÉTENCES</Badge>
            <h3 className="text-3xl">Une stack courte, pensée pour construire.</h3>
          </div>
          <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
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

        <Technologies />
      </div>
    </section>
  );
}
