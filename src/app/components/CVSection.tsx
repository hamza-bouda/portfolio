import { motion } from 'motion/react';
import { Download, ExternalLink, FileText, GraduationCap } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

const baseUrl = import.meta.env.BASE_URL;

export function CVSection() {
  return (
    <section id="cv" className="border-t border-border/50 bg-secondary/20 py-14 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Badge variant="outline" className="mb-4">04 — FORMATION & CV</Badge>
          <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="mb-5 text-4xl tracking-tight md:text-5xl">Formation et prochaine étape.</h2>
              <p className="mb-7 text-lg leading-relaxed text-muted-foreground">
                Mon double cursus me permet de croiser les fondamentaux de l'ingénierie avec les enjeux concrets de la donnée et de l'intelligence artificielle.
              </p>
              <div className="space-y-4">
                <Card>
                  <CardContent className="flex gap-4 p-5">
                    <GraduationCap className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <div>
                      <h3 className="text-lg">Diplôme d'ingénieur — Génie Informatique</h3>
                      <p className="text-sm text-muted-foreground">École d'Ingénieurs du Littoral Côte d'Opale — Calais</p>
                      <p className="mt-1 text-sm text-primary">2025 — 2027</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex gap-4 p-5">
                    <GraduationCap className="mt-1 h-6 w-6 shrink-0 text-primary" />
                    <div>
                      <h3 className="text-lg">Diplôme d'ingénieur — Data Science & Cloud Computing</h3>
                      <p className="text-sm text-muted-foreground">École Nationale des Sciences Appliquées — Oujda</p>
                      <p className="mt-1 text-sm text-primary">2021 — 2027</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <h3 className="mb-3 mt-8 text-xl">Certifications</h3>
              <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                <li>AWS Academy Cloud Foundations — AWS (2025)</li>
                <li>Machine Learning Specialization — DeepLearning.AI (2024)</li>
                <li>Time Series Analysis with Python — 365 Data Science (2024)</li>
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">Arabe : langue maternelle · Français courant · Anglais courant professionnel (TOEIC 910/990)</p>
            </div>

            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex min-h-[330px] flex-col items-center justify-center bg-gradient-to-br from-primary/15 via-background to-accent/15 p-8 text-center">
                  <FileText className="mb-6 h-20 w-20 text-primary/70" />
                  <h3 className="mb-3 text-2xl">CV de Hamza BOUDA</h3>
                  <p className="mb-7 max-w-md text-muted-foreground">
                    Parcours, expériences, compétences et certifications détaillés dans mon CV.
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button asChild size="lg">
                      <a href={baseUrl + 'Hamza_BOUDA_CV.pdf'} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" /> Consulter
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                      <a href={baseUrl + 'Hamza_BOUDA_CV.pdf'} download>
                        <Download className="mr-2 h-4 w-4" /> Télécharger
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
