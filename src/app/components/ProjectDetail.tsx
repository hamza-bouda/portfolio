import { useEffect, useRef } from 'react';
import { Github, X } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Flow } from './Flow';
import type { Project } from './ProjectsSection';

const baseUrl = import.meta.env.BASE_URL;

interface Detail {
  goal: string;
  steps: string[];
  work: string[];
  result: string;
  resultText: string;
  caption: string;
  /** Capture plus grande que celle de la carte, avec une version pour téléphone. */
  shot?: { file: string; width: number; height: number; phone: string; phoneWidth: number; phoneHeight: number };
}

export const details: Record<string, Detail> = {
  'ai-command-center': {
    goal: 'Faire collaborer plusieurs agents IA (Claude et Codex) sur un même objectif, sous le contrôle de l’utilisateur.',
    steps: ['Un objectif', 'L’orchestrateur propose un plan', 'Les agents exécutent et se transmettent leurs résultats', 'Une personne valide'],
    work: [
      'Orchestration : plan en étapes, exécution en parallèle, passage des résultats entre agents.',
      'Connexion des agents à des outils externes avec le protocole MCP.',
      'Optimisation du contexte envoyé aux modèles.',
    ],
    result: '÷ 20',
    resultText: 'Près de 20 fois moins de tokens par message.',
    caption: 'L’éditeur de workflows de l’application. Chaque carte est un agent, et la dernière étape attend une validation humaine.',
    shot: { file: 'agents', width: 2000, height: 842, phone: 'agents-m', phoneWidth: 900, phoneHeight: 1702 },
  },
  ask_your_data: {
    goal: 'Poser une question métier en français et recevoir un texte et un graphique, sans écrire de SQL.',
    steps: ['Une question en français', 'Le RAG trouve les bonnes tables', 'Le LLM écrit la requête SQL', 'La requête est contrôlée', 'Un texte et un graphique'],
    work: [
      'Pipeline LangGraph et services FastAPI, avec une interface React.',
      'Garde-fous : lecture seule, tables autorisées et droits d’accès par utilisateur.',
      'Connexion à PostgreSQL, MySQL et SQLite.',
    ],
    result: '130+',
    resultText: 'Tests automatisés pour vérifier la fiabilité.',
    caption: 'L’application sur Chinook, une base de démonstration. Le texte du modèle de langage est préparé pour la capture ; le contrôle, l’exécution et le graphique sont ceux de l’application.',
    shot: { file: 'question', width: 1400, height: 1178, phone: 'question-m', phoneWidth: 640, phoneHeight: 1430 },
  },
  SwipeWear: {
    goal: 'Découvrir la mode de seconde main par swipe, avec des articles qui ressemblent à ce que l’on aime.',
    steps: ['La photo d’un article', 'FashionSigLIP en fait un vecteur', 'pgvector cherche les plus proches', 'Les swipes affinent le classement'],
    work: [
      'API FastAPI et traitements séparés, dans des conteneurs Docker.',
      'Profil de goût reconstruit à partir des swipes de l’utilisateur.',
      'Application mobile en Flutter, pour Android et iOS.',
    ],
    result: 'En cours',
    resultText: 'L’application mobile et l’API sont en développement.',
    caption: 'L’application Flutter avec un catalogue de démonstration : vraies photos de vêtements, prix et vendeurs fictifs.',
  },
  'tucker-fusion-s2s3': {
    goal: 'Reconstruire des images satellites nettes et fréquentes, en fusionnant Sentinel-2 et Sentinel-3.',
    steps: ['Sentinel-3 : souvent, mais flou', 'Sentinel-2 : net, mais plus rare', 'Décomposition de Tucker et deep learning', 'Une image fusionnée'],
    work: [
      'Portage de MATLAB vers Python et PyTorch.',
      'Comparaison de solveurs et de modèles NL-JTAE, avec un protocole auto-supervisé.',
      'Calculs sur GPU avec le cluster Ritchie.',
    ],
    result: '−8 %',
    resultText: 'D’erreur ERGAS sur 20 scènes, par rapport à une méthode fondée sur la décomposition CP.',
    caption: 'Le port de Calais vu par Sentinel-3 (300 m par pixel) et par Sentinel-2 (10 m). Ce sont les images d’entrée, pas la sortie du modèle.',
  },
};

export function ProjectDetail({ project, onClose }: { project?: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const detail = project && details[project.name];

  useEffect(() => {
    if (!detail) return dialog.current?.close();
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [detail]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="projet-titre"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current?.close()}
      className="m-auto max-h-[92dvh] w-[min(64rem,calc(100vw-1.5rem))] max-w-none overscroll-contain rounded-2xl border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      {project && detail && (
        <>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b bg-card/95 px-5 py-3 backdrop-blur sm:px-8">
            <h2 id="projet-titre" className="text-xl sm:text-2xl">{project.title}</h2>
            <Button variant="ghost" className="h-11 w-11 shrink-0 rounded-full" onClick={() => dialog.current?.close()} aria-label="Fermer">
              <X className="h-5 w-5" />
            </Button>
          </div>
          <div className="space-y-9 px-5 py-6 sm:px-8 sm:py-8">
            <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{detail.goal}</p>

            <figure>
              <div className="overflow-hidden rounded-xl border">
                {detail.shot ? (
                  <picture>
                    <source media="(max-width: 640px)" srcSet={`${baseUrl}captures/${detail.shot.phone}.avif`} width={detail.shot.phoneWidth} height={detail.shot.phoneHeight} />
                    <img src={`${baseUrl}captures/${detail.shot.file}.avif`} width={detail.shot.width} height={detail.shot.height} alt={project.alt} className="w-full" />
                  </picture>
                ) : (
                  <img src={project.image} width={1200} height={660} alt={project.alt} className="w-full" />
                )}
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">{detail.caption}</figcaption>
            </figure>

            <div>
              <h3 className="mb-5 text-xl">Comment ça marche</h3>
              <Flow steps={detail.steps.map((text) => ({ text }))} />
            </div>

            <div className="grid gap-8 md:grid-cols-[1fr_16rem]">
              <div>
                <h3 className="mb-4 text-xl">Ce que j’ai fait</h3>
                <ul className="list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                  {detail.work.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="self-start rounded-xl bg-primary p-6 text-primary-foreground">
                <div className="text-4xl tracking-tight">{detail.result}</div>
                <p className="mt-2 text-sm opacity-85">{detail.resultText}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-5 border-t pt-6">
              <div className="flex flex-wrap gap-2">
                {[project.language, ...project.technologies.filter((technology) => technology !== project.language)].map((technology) => <Badge key={technology} variant="secondary">{technology}</Badge>)}
              </div>
              {project.isPrivate ? (
                <span className="text-sm text-muted-foreground">{project.privateLabel} : le code n’est pas public.</span>
              ) : (
                <Button asChild size="lg">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"><Github className="mr-2 h-4 w-4" /> Voir le code</a>
                </Button>
              )}
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
