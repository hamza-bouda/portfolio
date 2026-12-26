import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ExperienceFlow } from './ExperienceFlow';

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border/50 py-14 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Badge variant="outline" className="mb-4">03 — EXPÉRIENCE</Badge>
          <h2 className="mb-6 max-w-3xl text-4xl tracking-tight md:text-5xl">Des expériences terrain, de la donnée jusqu’au produit.</h2>
          <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground">
            AI Engineer en formation, en double diplôme entre l’ENSA d’Oujda et l’EILCO à Calais. Je construis des systèmes IA exploitables, tout en mobilisant mes compétences en Data Science, Data Engineering et Business Intelligence.
          </p>
        </motion.div>

        <div className="mt-14">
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
      </div>
    </section>
  );
}
