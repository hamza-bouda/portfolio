import type { ReactNode } from 'react';
import { GITHUB, otherProjects, reel } from '../data';
import { Stack } from '../lib/match';
import { Arrow } from './Icons';

interface ProjectProps { id: string; tone: string; name: string; title: string; when: string; repo: string; stack: string[]; media: ReactNode; children: ReactNode }

function Project({ id, tone, name, title, when, repo, stack, media, children }: ProjectProps) {
  return (
    <article id={id} className={`case ${tone}`}>
      <header>
        <h3>{title}</h3>
        <p className="org">{name}</p>
        <p className="when">{when}</p>
      </header>
      <div className="media">{media}</div>
      <div className="body">
        {children}
        <Stack items={stack} />
        <a className="btn ghost" href={`${GITHUB}/${repo}`} target="_blank" rel="noopener">Voir le code <Arrow /></a>
      </div>
    </article>
  );
}

const clothes: [string, string][] = [
  ['99a130ca', 'Chemise à carreaux'], ['4307c9e2', 'Trench beige'], ['a723b30f', 'Gilet vert'],
  ['8b6ecf4d', 'Veste en cuir'], ['7c893b08', 'Coupe-vent bleu'], ['1ebfca5f', 'Chemise écrue'],
];
const screens: [string, string][] = [
  ['swipe', 'Un swipe à droite : j’aime'], ['drop', 'La sélection du jour'], ['dressing', 'Les pièces gardées'],
];

export function Projects() {
  return (
    <section id="projets" aria-labelledby="projets-titre">
      <h2 id="projets-titre" className="opener">Projets</h2>

      <Project
        id="ai-command-center" tone="sand" name="AI Command Center"
        title="Faire travailler plusieurs agents IA ensemble"
        when="En cours depuis novembre 2026" repo="ai-command-center"
        stack={['Agents IA', 'MCP', 'Claude, Codex', 'TypeScript', 'React', 'Electron']}
        media={
          <figure className="shot">
            <picture>
              <source media="(max-width: 700px)" srcSet={reel('agents-m')} width={900} height={1702} />
              <img src={reel('agents')} width={2000} height={842} loading="lazy" alt="Un workflow dans l’application : un orchestrateur lance l’architecte, le développeur, le testeur et le relecteur, puis une personne valide." />
            </picture>
            <figcaption>Un workflow dans l’application. Chaque carte est un agent, et la dernière étape attend une validation humaine.</figcaption>
          </figure>
        }
      >
        <p>Une application desktop open source où plusieurs agents collaborent : l’un planifie, les autres exécutent en parallèle et se transmettent leurs résultats, sous le contrôle de l’utilisateur.</p>
        <p>Le contexte envoyé aux modèles est optimisé : les tokens par message sont divisés par près de 20.</p>
      </Project>

      <Project
        id="ask-your-data" tone="navy" name="Ask Your Data"
        title="Poser une question à une base de données, en français"
        when="Août 2026" repo="ask_your_data"
        stack={['LangGraph', 'LangChain', 'RAG', 'SQL', 'PostgreSQL', 'ECharts', 'FastAPI', 'React', 'Docker']}
        media={
          <figure className="shot">
            <p className="question">Montre-moi le chiffre d’affaires par pays en graphique</p>
            <picture>
              <source media="(max-width: 700px)" srcSet={reel('question-m')} width={640} height={1430} />
              <img src={reel('question')} width={1400} height={1178} loading="lazy" alt="La réponse de l’application : la requête SQL générée, puis un graphique en barres des huit premiers pays." />
            </picture>
            <figcaption>L’application sur Chinook, une base de démonstration. Pour cette capture, le texte du modèle de langage est préparé ; le contrôle, l’exécution et le graphique sont ceux de l’application.</figcaption>
          </figure>
        }
      >
        <p>Un assistant de BI qui traduit une question en SQL, l’exécute et répond avec un texte et un graphique.</p>
        <p>Un pipeline RAG trouve les bonnes tables, chaque requête est contrôlée avant d’atteindre la base, et plus de 130 tests automatisés vérifient l’ensemble.</p>
      </Project>

      <Project
        id="swipewear" tone="mint" name="SwipeWear"
        title="Trouver des vêtements de seconde main par swipe"
        when="En cours" repo="SwipeWear"
        stack={['Embeddings', 'pgvector', 'PostgreSQL', 'FastAPI', 'Flutter', 'Docker']}
        media={
          <>
            <ul className="rack" aria-label="Photos d’articles">
              {clothes.map(([id, name]) => <li key={id}><img src={reel('v-' + id)} width={300} height={400} loading="lazy" alt={name} /></li>)}
            </ul>
            <div className="screens" tabIndex={0} role="group" aria-label="Écrans de l’application">
              {screens.map(([id, text]) => (
                <figure key={id}><img src={reel('sw-' + id)} width={700} height={1419} loading="lazy" alt="" /><figcaption>{text}</figcaption></figure>
              ))}
            </div>
            <p className="note">L’application Flutter avec un catalogue de démonstration : vraies photos de vêtements, prix et vendeurs fictifs.</p>
          </>
        }
      >
        <p>Une application mobile pour découvrir la mode de seconde main. Chaque geste affine un profil, qui classe les articles suivants par ressemblance visuelle et par goût.</p>
        <p>La ressemblance vient de FashionSigLIP, qui transforme chaque photo en vecteur, et d’une recherche dans pgvector.</p>
      </Project>

      <div id="autres-projets" className="others">
        <h3>Autres projets</h3>
        <ul>
          {otherProjects.map(({ name, text, stack, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener"><strong>{name}</strong> <Arrow /></a>
              <p>{text}</p>
              <Stack items={stack} />
            </li>
          ))}
        </ul>
        <a className="btn ghost" href={GITHUB + '?tab=repositories'} target="_blank" rel="noopener">Tous mes dépôts GitHub <Arrow /></a>
      </div>
    </section>
  );
}
