import type { ReactNode } from 'react';
import { DOI, reel } from '../data';
import { Stack } from '../lib/match';
import { Arrow } from './Icons';
import { River } from './River';

interface JobProps { id: string; tone?: string; title: string; org: string; when: string; stack: string[]; media?: ReactNode; children: ReactNode }

function Job({ id, tone = '', title, org, when, stack, media, children }: JobProps) {
  return (
    <article id={id} className={`case ${tone}`} data-plain={!media}>
      <header>
        <h3>{title}</h3>
        <p className="org">{org}</p>
        <p className="when">{when}</p>
      </header>
      {media && <div className="media">{media}</div>}
      <div className="body">
        <ul>{children}</ul>
        <Stack items={stack} />
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experiences" aria-labelledby="experiences-titre">
      <h2 id="experiences-titre" className="opener">Expériences</h2>

      <Job
        id="lisic" tone="sea"
        title="Affiner des images satellites avec du deep learning"
        org="Stage ingénieur R&D, LISIC, Université du Littoral Côte d’Opale"
        when="Saint-Omer, juin à septembre 2026"
        stack={['PyTorch', 'TensorLy, NL-JTAE', 'MATLAB', 'NumPy', 'Python']}
        media={
          <div className="duo">
            <figure><img className="pixel" src={reel('port-300.png')} width={20} height={20} loading="lazy" alt="Le port de Calais en vingt gros carrés de côté." /><figcaption>Le port de Calais par Sentinel-3, qui passe presque chaque jour</figcaption></figure>
            <figure><img src={reel('port-10')} width={600} height={600} loading="lazy" alt="Le port de Calais avec ses quais, ses rues et un navire." /><figcaption>Le même jour par Sentinel-2, qui passe tous les cinq jours environ</figcaption></figure>
          </div>
        }
      >
        <li>Super-résolution par fusion Sentinel-2 / Sentinel-3 : décomposition de Tucker à cœur parcimonieux et deep learning.</li>
        <li>Portage de MATLAB vers PyTorch, comparaison de solveurs et de modèles NL-JTAE avec un protocole auto-supervisé, sur GPU (cluster Ritchie).</li>
        <li>Benchmark sur 20 scènes : erreur ERGAS réduite de 8 % par rapport à une méthode fondée sur la décomposition CP.</li>
      </Job>

      <Job
        id="aiafs"
        title="Prévoir les crues pour piloter les vannes"
        org="Porteur de projet AIAFS (AI Anti-Flood System), avec Pépite Hauts-de-France"
        when="Pas-de-Calais, décembre 2025 à avril 2026"
        stack={['Talend', 'PostgreSQL', 'TensorFlow, Keras', 'XGBoost', 'Flask', 'Python']}
        media={
          <>
            <figure><River /><figcaption>La crue de l’automne 2023 dans les données du projet : niveau de la Liane à la station La Selle, en mètres.</figcaption></figure>
            <div className="duo">
              <figure><img src={reel('marais-sept')} width={900} height={900} loading="lazy" alt="Le marais au nord de Saint-Omer, vert et sec." /><figcaption>Le marais de Saint-Omer le 7 septembre 2023</figcaption></figure>
              <figure><img src={reel('marais-janv')} width={900} height={900} loading="lazy" alt="Le même marais en hiver, largement couvert d’eau." /><figcaption>Le 10 janvier 2024. En bleu, l’eau apparue entre les deux passages</figcaption></figure>
            </div>
          </>
        }
      >
        <li>Pipelines ETL Talend et PostgreSQL pour préparer les mesures des stations du Pas-de-Calais.</li>
        <li>Prévision du niveau des rivières à 5 heures avec LSTM, RNN et XGBoost : erreur moyenne (MAE) réduite de 10 % face à la persistance.</li>
        <li>Restitution des prévisions par une API Flask.</li>
      </Job>

      <Job
        id="equipement" tone="road"
        title="Détecter les dégradations des routes sur des photos"
        org="Stage assistant ingénieur, Ministère de l’Équipement, du Transport, de la Logistique et de l’Eau"
        when="Oujda, juillet à septembre 2025"
        stack={['YOLOv8', 'Faster R-CNN, SSD', 'PyTorch', 'Flask', 'Flutter']}
        media={
          <figure>
            <div className="detect"><img src={reel('route')} width={640} height={640} loading="lazy" alt="Une route de campagne avec un nid-de-poule plein d’eau, encadré par le détecteur." /><span>Nid-de-poule, 90 %</span></div>
            <figcaption>Détection faite par le modèle embarqué dans RoadWise, mon application de signalement des routes abîmées. Photo de Brett Jordan.</figcaption>
          </figure>
        }
      >
        <li>SmartRoute+ : détection de 7 types de dégradations routières sur plus de 3 000 images.</li>
        <li>Comparaison de YOLOv8, Faster R-CNN et SSD. YOLO retenu, avec plus de 87 % de détections correctes sur le jeu de test.</li>
        <li>Intégration dans une API Flask et une application Flutter avec cartographie des dégradations.</li>
        <li>Résultats publiés dans <a href={DOI} target="_blank" rel="noopener">un chapitre chez Springer <Arrow /></a></li>
      </Job>

      <Job
        id="interieur"
        title="Donner des chiffres clairs à un service public"
        org="Stage data et informatique décisionnelle, Ministère de l’Intérieur"
        when="Taourirt, août et septembre 2024"
        stack={['Power BI, DAX', 'SQL', 'Python', 'Django', 'Pandas']}
      >
        <li>Structuration de plus de 10 000 enregistrements et automatisation du reporting en Python et SQL.</li>
        <li>5 tableaux de bord Power BI, autour de plus de 15 indicateurs : volumes reçus, répartition par service, délais de traitement.</li>
        <li>Application Django d’archivage des courriers.</li>
      </Job>
    </section>
  );
}
