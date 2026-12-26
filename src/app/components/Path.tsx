import { certifications, DOI, education, experiences, languages } from '../data';
import { Arrow } from './Icons';
import { Tile } from './Tile';

export function Path() {
  return (
    <section id="parcours" aria-labelledby="parcours-titre">
      <div className="band paper path">
        <div className="path-head">
          <h2 id="parcours-titre">Quatre terrains, vus de l’orbite</h2>
          <p>Trois stages et un projet entrepreneurial, entre l’Oriental marocain et le Pas-de-Calais.</p>
        </div>
        <ol>
          {experiences.map(({ id, image, place, date, title, company, points, stack }) => (
            <li key={id} id={id}>
              <figure>
                <Tile name={image} label={`${place}, vue infrarouge Sentinel-2`} />
                <figcaption>{place}</figcaption>
              </figure>
              <div>
                <p className="date">{date}</p>
                <h3>{title}</h3>
                <p className="org">{company}</p>
                <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
                <p className="stack">{stack.join(', ')}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="band red paper-pub">
        <h2>Une publication chez Springer</h2>
        <div>
          <p className="ref" lang="en">SmartRoute+: Toward Intelligent Road Maintenance Ecosystems Through Deep Learning and Mobile Crowdsensing in Morocco</p>
          <p>Y. Belaoufi, <strong>H. Bouda</strong>, A. El Hannaoui, M. Mzioud, O. Sefraoui. Lecture Notes in Networks and Systems, vol. 1845 (ICSMAI 2025), 2026.</p>
          <a className="btn" href={DOI} target="_blank" rel="noopener">Lire le chapitre <Arrow /></a>
        </div>
      </div>

      <div className="band paper school">
        <h2>Deux diplômes d’ingénieur</h2>
        <div className="degrees">
          {education.map(({ date, title, school, detail }) => (
            <div key={title}>
              <p className="date">{date}</p>
              <h3>{title}</h3>
              <p className="org">{school}</p>
              <p>{detail}</p>
            </div>
          ))}
          <div>
            <h3>Certifications</h3>
            <ul>{certifications.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3>Langues</h3>
            <ul>{languages.map(([name, level]) => <li key={name}><strong>{name}</strong>, {level}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
