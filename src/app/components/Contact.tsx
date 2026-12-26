import { useState } from 'react';
import { asset, CV, EMAIL, GITHUB, LINKEDIN, PHONE } from '../data';
import { Arrow, Check, Copy, Down } from './Icons';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* presse-papiers refusé : l'adresse reste affichée et sélectionnable */
    }
  };

  return (
    <footer id="contact" className="end-scene">
      <div className="band sea contact">
        <div>
          <h2>Un stage à pourvoir en mars 2027 ? Écrivez-moi.</h2>
          <p>Je cherche un stage PFE de 6 mois en AI engineering, data science, data engineering ou BI. Je suis à Calais, mobile partout en France, avec le permis B.</p>
        </div>
        <div className="reach">
          <p className="mail"><a href={'mailto:' + EMAIL}>{EMAIL}</a></p>
          <div className="actions">
            <button className="btn" onClick={copy}>{copied ? <Check /> : <Copy />}<span aria-live="polite">{copied ? 'Adresse copiée' : 'Copier l’adresse'}</span></button>
            <a className="btn ghost" href={CV} download><Down /> Télécharger le CV</a>
          </div>
          <ul>
            <li><a className="link" href={'tel:' + PHONE.replaceAll(' ', '')}>{PHONE}</a></li>
            <li><a className="link" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn <Arrow /></a></li>
            <li><a className="link" href={GITHUB} target="_blank" rel="noopener">GitHub <Arrow /></a></li>
          </ul>
        </div>
      </div>
      <img className="oasis" src={asset('sat/oasis.webp')} width={1600} height={800} loading="lazy" alt="L’oasis de Taourirt en infrarouge : une rivière de champs rouges traverse le désert" />
      <div className="band sea credits">
        <p>© {new Date().getFullYear()} Hamza Bouda</p>
        <p>Images : Taourirt, Oujda, Calais et Saint-Omer. Contient des données Copernicus Sentinel-2 modifiées (2026). En infrarouge, la végétation apparaît en rouge.</p>
      </div>
    </footer>
  );
}
