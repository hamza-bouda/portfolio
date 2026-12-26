import { asset, experiences } from '../data';
import { useDark } from '../lib/hooks';

export function Experience() {
  const folder = asset(`maquette/${useDark() ? 'nuit' : 'jour'}/`);
  return (
    <section id="experiences" className="band path" aria-labelledby="experiences-titre">
      <h2 id="experiences-titre">Expériences</h2>
      <ol>
        {experiences.map(({ id, place, date, title, company, points, stack, photo }) => (
          <li key={id} id={id}>
            <img src={`${folder}${id}.webp`} width={1320} height={880} loading="lazy" alt={photo} />
            <div>
              <p className="date">{date}, {place}</p>
              <h3>{title}</h3>
              <p className="org">{company}</p>
              <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
              <p className="stack">{stack.join(', ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
