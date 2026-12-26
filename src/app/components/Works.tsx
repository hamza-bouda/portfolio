import { useState, type FormEvent } from 'react';
import { reel } from '../data';
import { readOffer, works, type Domain, type Work } from '../skills';
import { Go } from './Icons';

const jobs: [Domain, string][] = [['bi', 'Analyse de données'], ['de', 'Data engineering'], ['ml', 'Machine learning'], ['ai', 'Agents et IA générative']];

function Thumb({ image, text, pixel, box }: Work['from'] & Work['to']) {
  if (!image) return <span className="thumb words">{text}</span>;
  return (
    <span className="thumb" data-pixel={pixel} data-box={box}>
      <img src={reel(image)} width={220} height={220} loading="lazy" alt="" />
    </span>
  );
}

export function Works({ matches, onMatches }: { matches: string[]; onMatches: (names: string[]) => void }) {
  const [job, setJob] = useState<Domain | 'all' | 'offer'>('all');
  const [offer, setOffer] = useState('');
  const [read, setRead] = useState(false);

  const score = ({ skills }: Work) => skills.filter((name) => matches.includes(name)).length;
  const shown = job === 'offer'
    ? works.filter(score).sort((a, b) => score(b) - score(a))
    : works.filter(({ domains }) => job === 'all' || domains.includes(job)).sort((a, b) => job === 'all' ? 0 : a.domains.indexOf(job) - b.domains.indexOf(job));

  const pick = (next: Domain | 'all') => {
    setJob(next);
    setRead(false);
    onMatches([]);
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = readOffer(offer);
    setRead(true);
    setJob(found.length ? 'offer' : 'all');
    onMatches(found);
  };

  return (
    <section id="travaux" className="works" aria-labelledby="travaux-titre">
      <div className="works-head">
        <div>
          <h2 id="travaux-titre">Ce qui entre,<br />ce qui sort</h2>
          <p>Huit travaux, chacun avec ses données de départ et son résultat.</p>
        </div>
        <div>
          <p id="recrute" className="ask">Vous recrutez pour</p>
          <div className="chips" role="group" aria-labelledby="recrute">
            <button aria-pressed={job === 'all' && !read} onClick={() => pick('all')}>Tout voir</button>
            {jobs.map(([id, name]) => <button key={id} aria-pressed={job === id} onClick={() => pick(id)}>{name}</button>)}
          </div>
          <details>
            <summary>Ou collez votre offre</summary>
            <form onSubmit={submit}>
              <label htmlFor="offre">Texte de l’offre. La comparaison se fait dans votre navigateur, rien n’est envoyé.</label>
              <textarea id="offre" rows={5} required value={offer} onChange={(event) => setOffer(event.target.value)} />
              <button className="btn">Comparer avec mon profil</button>
            </form>
          </details>
          <p className="result" role="status">
            {read && (matches.length
              ? <>{matches.length > 1 ? `${matches.length} de mes compétences figurent` : 'Une de mes compétences figure'} dans votre offre : <mark>{matches.join(' / ')}</mark>. {matches.length > 1 ? 'Elles sont surlignées' : 'Elle est surlignée'} dans la page.</>
              : 'Je n’ai reconnu aucun nom d’outil dans ce texte. Essayez avec la partie « compétences » de l’offre.')}
          </p>
        </div>
      </div>
      <ol className="index">
        {shown.map((work) => (
          <li key={work.href}>
            <a href={work.href}>
              <span className="pair" aria-hidden="true"><Thumb {...work.from} /><Go /><Thumb {...work.to} /></span>
              <span className="what"><strong>{work.title}</strong><small>{work.where}</small></span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
