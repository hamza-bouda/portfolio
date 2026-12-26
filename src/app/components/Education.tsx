import { certifications, DOI, education, languages } from '../data';
import { Arrow } from './Icons';

export function Education() {
  return (
    <section id="formation" className="school" aria-labelledby="formation-titre">
      <h2 id="formation-titre">Formation</h2>
      <div className="degrees">
        {education.map(({ date, title, school, detail }) => (
          <div key={title}>
            <h3>{title}</h3>
            <p className="org">{school}</p>
            <p className="when">{date}</p>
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
      <div className="paper">
        <h3>Publication</h3>
        <p className="ref" lang="en">SmartRoute+: Toward Intelligent Road Maintenance Ecosystems Through Deep Learning and Mobile Crowdsensing in Morocco</p>
        <p>Y. Belaoufi, <strong>H. Bouda</strong>, A. El Hannaoui, M. Mzioud, O. Sefraoui. Lecture Notes in Networks and Systems, vol. 1845 (ICSMAI 2025), Springer, 2026.</p>
        <a className="btn ghost" href={DOI} target="_blank" rel="noopener">Lire le chapitre <Arrow /></a>
      </div>
    </section>
  );
}
