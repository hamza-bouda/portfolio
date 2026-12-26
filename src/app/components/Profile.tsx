import { asset, DOI } from '../data';

export function Profile() {
  return (
    <section id="profil" className="band profile-card" aria-labelledby="profil-titre">
      <img src={asset('portrait.webp')} width={850} height={900} alt="Portrait de Hamza Bouda" />
      <div>
        <h2 id="profil-titre">Profil</h2>
        <p className="what">J’ai travaillé sur toute la chaîne de la donnée : analyse et BI, pipelines ETL, machine learning et applications d’IA. J’ai fait trois stages, dans un laboratoire de recherche en France et dans deux ministères au Maroc.</p>
        <dl>
          <div><dt>Je cherche</dt><dd>Un stage PFE de 6 mois en data analysis, data engineering, machine learning ou IA générative</dd></div>
          <div><dt>Disponible</dt><dd>Début mars 2027</dd></div>
          <div><dt>Mobilité</dt><dd>Toute la France, permis B</dd></div>
          <div><dt>Formation</dt><dd>Double diplôme d’ingénieur, <a href="#formation">EILCO (Calais) et ENSA d’Oujda</a>, 2027</dd></div>
          <div><dt>Expériences</dt><dd><a href="#lisic">LISIC</a> (2026), <a href="#aiafs">AIAFS, avec Pépite Hauts-de-France</a> (2025-2026), <a href="#equipement">ministère de l’Équipement</a> (2025), <a href="#interieur">ministère de l’Intérieur</a> (2024)</dd></div>
          <div><dt>Publication</dt><dd>Coauteur d’un <a href={DOI} target="_blank" rel="noopener">chapitre chez Springer</a> sur la détection des dégradations routières</dd></div>
          <div><dt>Langues</dt><dd>Arabe, français courant, anglais professionnel (TOEIC 910/990)</dd></div>
        </dl>
      </div>
    </section>
  );
}
