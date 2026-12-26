import { asset, CV, DOI, EMAIL } from '../data';
import { River } from './Flow';

const steps: [string, string, string][] = [
  ['Données', '10 000 enregistrements d’un ministère, analysés et mis en chiffres', '#interieur'],
  ['Automatisation', 'Des pipelines Talend et PostgreSQL pour prévoir les crues', '#aiafs'],
  ['Modèles', 'YOLOv8 et PyTorch pour repérer les routes abîmées', '#equipement'],
  ['LLM', 'Une question en français qui devient une requête SQL', '#ask-your-data'],
  ['Agents', 'Des agents Claude et Codex qui se répartissent le travail', '#ai-command-center'],
];

export function Hero() {
  return (
    <section id="accueil" className="hero" aria-labelledby="nom">
      <div className="who">
        <h1 id="nom">Hamza Bouda</h1>
        <p className="lead">Élève ingénieur Data & IA</p>
        <p className="does">J’analyse des données, j’automatise des pipelines, j’entraîne des modèles et je construis des agents avec des LLM.</p>
        <div className="call">
          <p className="seek">Je cherche un stage PFE de 6 mois, à partir de début mars 2027.</p>
          <div className="actions">
            <a className="btn" href={CV} target="_blank" rel="noopener">CV en PDF</a>
            <a className="btn ghost" href={'mailto:' + EMAIL}>M’écrire</a>
          </div>
        </div>
        <img src={asset('portrait.webp')} width={850} height={900} alt="Portrait de Hamza Bouda" {...{ fetchpriority: 'high' }} />
      </div>
      <div className="band">
        <River />
        <ol>
          {steps.map(([name, text, href]) => <li key={name}><a href={href}><strong>{name}</strong><span>{text}</span></a></li>)}
        </ol>
      </div>
      <dl className="facts">
        <div><dt>Diplômes</dt><dd>Double diplôme d’ingénieur, EILCO (Calais) et ENSA d’Oujda, 2027</dd></div>
        <div><dt>Mobilité</dt><dd>Toute la France, permis B</dd></div>
        <div><dt>Langues</dt><dd>Français courant, arabe, anglais professionnel (TOEIC 910/990)</dd></div>
        <div><dt>Publication</dt><dd>Coauteur d’un <a href={DOI} target="_blank" rel="noopener">chapitre chez Springer</a> sur la détection des dégradations routières</dd></div>
      </dl>
    </section>
  );
}
