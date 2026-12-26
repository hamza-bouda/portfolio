import type { ReactNode } from 'react';
import { GITHUB, otherProjects } from '../data';
import { AgentsDemo } from '../demos/AgentsDemo';
import { AskDemo } from '../demos/AskDemo';
import { SwipeDemo } from '../demos/SwipeDemo';
import { TuckerDemo } from '../demos/TuckerDemo';
import { Arrow } from './Icons';

interface ProjectProps {
  id: string;
  tone: string;
  title: string;
  when: string;
  stack: string[];
  href?: string;
  note?: string;
  wide?: boolean;
  children: ReactNode;
  demo: ReactNode;
}

function Project({ id, tone, title, when, stack, href, note, wide, children, demo }: ProjectProps) {
  return (
    <article id={id} className={`band project ${tone}`} data-wide={wide}>
      <div className="project-text">
        <h3>{title}</h3>
        <div>
          {children}
          <p className="stack">{stack.join(', ')}</p>
          <p className="foot">
            {href && <a className="link" href={href} target="_blank" rel="noopener">Voir le code <Arrow /></a>}
            <span>{when}</span>
            {note && <span>{note}</span>}
          </p>
        </div>
      </div>
      {demo}
    </article>
  );
}

export function Projects() {
  return (
    <section id="projets" aria-labelledby="projets-titre">
      <div className="band paper opener">
        <h2 id="projets-titre">Quatre projets à essayer ici</h2>
        <p>Chaque projet a sa démo, réduite à l’essentiel. Elles tournent dans votre navigateur.</p>
      </div>

      <Project id="ask-your-data" tone="paper joined" wide title="Ask Your Data" when="Août 2026" href={GITHUB + '/ask_your_data'} stack={['LangGraph', 'RAG', 'FastAPI', 'React', 'SQLGlot', 'ECharts', 'Docker']} demo={<AskDemo />}>
        <p>Un assistant de BI qui traduit une question en SQL, l’exécute et répond avec un texte et un graphique. Un pipeline RAG trouve les bonnes tables, chaque requête est contrôlée avant d’atteindre la base, et plus de 130 tests automatisés vérifient l’ensemble.</p>
      </Project>

      <Project id="ai-command-center" tone="sand" wide title="AI Command Center" when="Depuis novembre 2026, en cours" href={GITHUB + '/ai-command-center'} stack={['TypeScript', 'React', 'MCP', 'Claude Code', 'Codex']} demo={<AgentsDemo />}>
        <p>Une application desktop open source où plusieurs agents IA collaborent : l’un planifie, les autres exécutent en parallèle et se transmettent leurs résultats, sous le contrôle de l’utilisateur. Le contexte envoyé aux modèles est optimisé : les tokens par message sont divisés par près de 20.</p>
      </Project>

      <Project id="tucker-fusion" tone="sea" title="Tucker Fusion S2/S3" when="Juin à septembre 2026" note="Recherche en laboratoire, code privé" stack={['PyTorch', 'TensorLy', 'Sentinel-2', 'Sentinel-3']} demo={<TuckerDemo />}>
        <p>Sentinel-2 voit fin, dans 13 bandes. Sentinel-3 en voit 21, mais en gros pixels. Mon stage au LISIC consistait à fusionner les deux avec une décomposition de Tucker à cœur parcimonieux.</p>
        <p>Ici, votre navigateur décompose un extrait de Calais. Augmentez le rang : l’image se précise. Puis ne gardez que la moitié du cœur : l’erreur bouge à peine, et c’est ce qu’exploite un cœur parcimonieux.</p>
      </Project>

      <Project id="swipewear" tone="paper" title="SwipeWear" when="En cours" href={GITHUB + '/SwipeWear'} stack={['Flutter', 'FashionSigLIP', 'pgvector', 'FastAPI', 'Docker']} demo={<SwipeDemo />}>
        <p>Une application mobile pour découvrir la mode de seconde main par swipe. Chaque geste affine un profil, qui classe les articles suivants par ressemblance visuelle et par goût.</p>
        <p>La démo suit le même principe, avec douze vêtements dessinés pour l’occasion : elle explique ses choix, et explore de temps en temps.</p>
      </Project>

      <div id="autres-projets" className="band sand others">
        <h3>Et aussi</h3>
        <ul>
          {otherProjects.map(({ name, text, stack, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener">
                <strong>{name}</strong>
                <span>{text}</span>
                <small>{stack.join(', ')}</small>
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
        <a className="link" href={GITHUB + '?tab=repositories'} target="_blank" rel="noopener">Tous mes dépôts GitHub <Arrow /></a>
      </div>
    </section>
  );
}
