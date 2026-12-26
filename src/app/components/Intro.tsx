import { asset, DOI, results } from '../data';

export function Intro() {
  return (
    <section className="band red intro">
      <img src={asset('portrait.webp')} width={850} height={900} alt="Portrait de Hamza Bouda" />
      <div className="intro-text">
        <h2>De la mesure brute à l’application</h2>
        <p>
          En double diplôme d’ingénieur entre l’EILCO à Calais et l’ENSA d’Oujda, j’ai travaillé sur toute la chaîne de la donnée : analyse et BI, data engineering, machine learning, IA générative. Je suis coauteur d’une <a href={DOI} target="_blank" rel="noopener">publication Springer</a>.
        </p>
        <ul className="figures">
          {results.map(({ value, text, href }) => (
            <li key={value}><a href={href}><strong>{value}</strong><span>{text}</span></a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
