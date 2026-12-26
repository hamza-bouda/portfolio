import type { ReactNode } from 'react';
import { DOI, EMAIL, reel } from '../data';
import type { Kind } from '../lib/flow';
import { Stack } from '../lib/match';
import river from '../liane.json';
import { Glyph } from './Flow';

interface Step { show: Kind | ReactNode; result?: string; name: string; text: ReactNode }
interface Stop { id: string; when: string; title: string; org: string; stack: string[]; steps: Step[] }

const Photo = ({ file, alt, size, pixel }: { file: string; alt: string; size: number; pixel?: boolean }) => (
  <img className={pixel ? 'pixel' : undefined} src={reel(file)} width={size} height={size} loading="lazy" alt={alt} />
);

const peak = Math.max(...river.niveau);
const level = river.niveau.map((value, hour) => `${((hour / (river.niveau.length - 1)) * 240).toFixed(1)},${(112 - (value / peak) * 86).toFixed(1)}`).join(' ');

/** Niveau de la Liane, une valeur par heure, du 28 octobre au 14 novembre 2023. */
const Level = () => (
  <>
    <svg className="level" viewBox="0 0 240 120" preserveAspectRatio="none" role="img" aria-label="Niveau de la Liane en automne 2023 : des pics répétés, jusqu’à 1,77 mètre."><polyline points={level} /></svg>
    <span className="tag">1,77 m</span>
  </>
);

const stops: Stop[] = [
  {
    id: 'lisic',
    when: 'Juin à septembre 2026',
    title: 'Affiner des images satellites avec du deep learning',
    org: 'Stage ingénieur R&D, LISIC, Université du Littoral Côte d’Opale, Saint-Omer',
    stack: ['PyTorch', 'TensorLy, NL-JTAE', 'MATLAB', 'NumPy', 'Python'],
    steps: [
      {
        show: <span className="pair"><Photo file="port-300.png" size={20} pixel alt="Le port de Calais en gros carrés de couleur." /><Photo file="port-10" size={600} alt="Le même port, avec ses quais et ses rues." /></span>,
        name: 'Deux satellites', text: 'Sentinel-3 passe souvent mais voit flou, Sentinel-2 voit net mais passe moins souvent.',
      },
      { show: 'auto', name: 'Code et calcul', text: 'Portage de MATLAB vers PyTorch, calculs sur GPU avec le cluster Ritchie.' },
      { show: 'model', name: 'Fusion des images', text: 'Décomposition de Tucker à cœur parcimonieux et modèles NL-JTAE, comparés avec un protocole auto-supervisé.' },
      { show: null, result: '−8 %', name: 'd’erreur ERGAS', text: 'Mesuré sur 20 scènes, par rapport à une méthode fondée sur la décomposition CP.' },
    ],
  },
  {
    id: 'aiafs',
    when: 'Décembre 2025 à avril 2026',
    title: 'Prévoir les crues pour piloter les vannes',
    org: 'Porteur de projet AIAFS (AI Anti-Flood System), avec Pépite Hauts-de-France',
    stack: ['Talend', 'PostgreSQL', 'TensorFlow, Keras', 'XGBoost', 'Flask', 'Python'],
    steps: [
      { show: <Level />, name: 'Niveaux des rivières', text: '378 248 mesures. Ici, la Liane pendant la crue de l’automne 2023.' },
      { show: 'auto', name: 'Pipeline ETL', text: 'Talend et PostgreSQL préparent les mesures des stations du Pas-de-Calais.' },
      { show: 'model', name: 'Prévision à 5 heures', text: 'Avec LSTM, RNN et XGBoost, à partir des mesures préparées.' },
      { show: null, result: '−10 %', name: 'd’erreur moyenne (MAE)', text: 'Face à la persistance. Une API Flask restitue les prévisions.' },
    ],
  },
  {
    id: 'equipement',
    when: 'Juillet à septembre 2025',
    title: 'Détecter les dégradations des routes sur des photos',
    org: 'Stage assistant ingénieur, Ministère de l’Équipement, du Transport, de la Logistique et de l’Eau, Oujda',
    stack: ['YOLOv8', 'Faster R-CNN, SSD', 'PyTorch', 'Flask', 'Flutter'],
    steps: [
      { show: <span className="road"><Photo file="route" size={640} alt="Une route de campagne avec un nid-de-poule plein d’eau." /></span>, name: 'Photos de routes', text: 'Plus de 3 000 images pour SmartRoute+, avec 7 types de dégradations.' },
      { show: 'model', name: 'Trois détecteurs', text: 'YOLOv8, Faster R-CNN et SSD entraînés puis comparés. YOLO est retenu.' },
      { show: <span className="road found"><Photo file="route" size={640} alt="La même photo, avec le nid-de-poule encadré." /></span>, name: 'Détection', text: 'Le nid-de-poule trouvé par le modèle embarqué dans RoadWise. Photo de Brett Jordan.' },
      { show: null, result: '> 87 %', name: 'de détections correctes', text: <>Livré dans une API Flask et une application Flutter avec carte, et publié <a href={DOI} target="_blank" rel="noopener">chez Springer</a>.</> },
    ],
  },
  {
    id: 'interieur',
    when: 'Août et septembre 2024',
    title: 'Donner des chiffres clairs à un service public',
    org: 'Stage data et informatique décisionnelle, Ministère de l’Intérieur, Taourirt',
    stack: ['Power BI, DAX', 'SQL', 'Python', 'Django', 'Pandas'],
    steps: [
      { show: 'data', name: 'Registre des courriers', text: 'Plus de 10 000 enregistrements à structurer.' },
      { show: 'auto', name: 'Reporting automatisé', text: 'Des scripts Python et SQL préparent les chiffres.' },
      { show: 'bars', name: 'Plus de 15 indicateurs', text: 'Volumes reçus, répartition par service, délais de traitement.' },
      { show: null, result: '5', name: 'tableaux de bord Power BI', text: 'Et une application Django pour archiver les courriers.' },
    ],
  },
];

const Panel = ({ show, result }: Step) =>
  result ? <div className="panel out">{result}</div> : <div className="panel">{typeof show === 'string' ? <Glyph kind={show as Kind} /> : show}</div>;

export function Experience() {
  return (
    <section id="experiences" className="path" aria-labelledby="experiences-titre">
      <div className="path-head">
        <h2 id="experiences-titre">Expériences</h2>
        <p>Une seule ligne, de la donnée au résultat. Le prochain arrêt est en mars 2027.</p>
      </div>
      <ol className="route">
        <li className="stop next">
          <header>
            <p className="when">Mars 2027</p>
            <h3>Stage PFE de 6 mois, dans votre équipe</h3>
            <p className="org">IA, data science, data engineering ou BI, partout en France</p>
          </header>
          <a className="btn" href={'mailto:' + EMAIL}>M’écrire</a>
        </li>
        {stops.map(({ id, when, title, org, stack, steps }) => (
          <li key={id} id={id} className="stop">
            <header>
              <p className="when">{when}</p>
              <h3>{title}</h3>
              <p className="org">{org}</p>
            </header>
            <ol className="chain">
              {steps.map((step) => (
                <li key={step.name}>
                  <Panel {...step} />
                  <div><h4>{step.name}</h4><p>{step.text}</p></div>
                </li>
              ))}
            </ol>
            <Stack items={stack} />
          </li>
        ))}
      </ol>
    </section>
  );
}
