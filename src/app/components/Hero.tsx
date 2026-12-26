import { asset, CV, DOI, EMAIL } from '../data';
import { Compare } from './Compare';

export function Hero() {
  return (
    <section id="accueil" className="hero" aria-labelledby="nom">
      <h1 id="nom">Hamza Bouda</h1>
      <div className="intro">
        <img src={asset('portrait.webp')} width={850} height={900} alt="Portrait de Hamza Bouda" />
        <p className="lead">Élève ingénieur Data & IA</p>
        <p className="does">J’analyse des données, j’entraîne des modèles et je crée des agents IA qui automatisent des tâches.</p>
        <p className="seek">Je cherche un stage PFE de 6 mois, à partir de début mars 2027.</p>
        <div className="actions">
          <a className="btn" href={CV} target="_blank" rel="noopener">CV en PDF</a>
          <a className="btn ghost" href={'mailto:' + EMAIL}>M’écrire</a>
        </div>
      </div>
      <figure className="opening">
        <Compare />
        <figcaption>Calais, où j’étudie, vue par deux satellites le même jour. Au LISIC, j’ai travaillé à les fusionner. Faites glisser.</figcaption>
      </figure>
      <dl className="facts">
        <div><dt>Diplômes</dt><dd>Double diplôme d’ingénieur, EILCO (Calais) et ENSA d’Oujda, 2027</dd></div>
        <div><dt>Mobilité</dt><dd>Toute la France, permis B</dd></div>
        <div><dt>Langues</dt><dd>Français courant, arabe, anglais professionnel (TOEIC 910/990)</dd></div>
        <div><dt>Publication</dt><dd>Coauteur d’un <a href={DOI} target="_blank" rel="noopener">chapitre chez Springer</a> sur la détection des dégradations routières</dd></div>
      </dl>
    </section>
  );
}
