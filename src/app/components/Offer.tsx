import { useState } from 'react';
import { readOffer, works, type Work } from '../skills';

export const example = 'Stage PFE Data et IA, 6 mois. Vous maîtrisez Python, SQL et PyTorch. Une expérience avec LangChain, le RAG ou des agents IA est un plus.';

/** Une petite automatisation : l'offre entre, les compétences reconnues puis les travaux classés sortent. */
export function Offer({ onMatches }: { onMatches: (names: string[]) => void }) {
  const [text, setText] = useState(example);
  const found = readOffer(text);
  const shared = ({ skills }: Work) => skills.filter((name) => found.includes(name));
  const ranked = works.filter((work) => shared(work).length).sort((a, b) => shared(b).length - shared(a).length).slice(0, 4);

  const write = (next: string) => {
    setText(next);
    onMatches(next === example ? [] : readOffer(next));
  };

  return (
    <section id="offre" className="offer" aria-labelledby="offre-titre">
      <div className="path-head">
        <h2 id="offre-titre">Votre offre</h2>
        <p>Collez-la ici : la page la compare à mon profil, dans votre navigateur. Rien n’est envoyé.</p>
      </div>
      <ol className="match">
        <li>
          <label htmlFor="texte-offre">Texte de l’offre</label>
          <textarea id="texte-offre" rows={8} value={text} onChange={(event) => write(event.target.value)} onFocus={(event) => text === example && event.target.select()} />
          {text === example ? <small>Un exemple, à remplacer par votre texte.</small> : <button className="link" onClick={() => write(example)}>Revenir à l’exemple</button>}
        </li>
        <li>
          <div role="status"><h3>{found.length > 1 ? `${found.length} compétences reconnues` : found.length ? '1 compétence reconnue' : 'Aucune compétence reconnue'}</h3></div>
          {found.length ? <ul className="found-skills">{found.map((name) => <li key={name}><mark>{name}</mark></li>)}</ul> : <p>Essayez avec la partie de l’offre qui cite les outils.</p>}
        </li>
        <li>
          <h3>{ranked.length ? 'À regarder d’abord' : 'Mes travaux'}</h3>
          <ul className="ranked">
            {(ranked.length ? ranked : works.slice(0, 4)).map((work) => (
              <li key={work.href}><a href={work.href}><strong>{work.title}</strong><small>{work.where}{shared(work).length > 0 && ` : ${shared(work).join(', ')}`}</small></a></li>
            ))}
          </ul>
        </li>
      </ol>
    </section>
  );
}
