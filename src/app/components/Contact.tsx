import { useState } from 'react';
import { CV, EMAIL, GITHUB, LINKEDIN, PHONE, reel } from '../data';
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
    <footer id="contact" className="contact">
      <img src={reel('mer')} width={1800} height={900} loading="lazy" alt="" />
      <div className="sheet">
        <h2>Contact</h2>
        <p>Je cherche un stage PFE de 6 mois à partir de début mars 2027, en IA, data science, data engineering ou BI.</p>
        <p className="mail"><a href={'mailto:' + EMAIL}>{EMAIL}</a></p>
        <div className="actions">
          <a className="btn" href={CV} download><Down /> Télécharger le CV</a>
          <button className="btn ghost" onClick={copy}>{copied ? <Check /> : <Copy />}<span aria-live="polite">{copied ? 'Adresse copiée' : 'Copier l’adresse'}</span></button>
        </div>
        <ul className="reach">
          <li><a href={'tel:' + PHONE.replaceAll(' ', '')}>{PHONE}</a></li>
          <li><a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn <Arrow /></a></li>
          <li><a href={GITHUB} target="_blank" rel="noopener">GitHub <Arrow /></a></li>
        </ul>
      </div>
      <div className="credits">
        <p>© {new Date().getFullYear()} Hamza Bouda</p>
        <p>Images : contient des données Copernicus Sentinel-2 et Sentinel-3 modifiées (2023, 2024). Route : <a href="https://www.flickr.com/photos/x1brett/8465007686" target="_blank" rel="noopener">« Gurt Pothole » de Brett Jordan</a>, <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a>, recadrée. Vêtements : <a href="https://github.com/alexeygrigorev/clothing-dataset" target="_blank" rel="noopener">Clothing dataset</a>, domaine public. Les captures viennent de mes applications.</p>
      </div>
    </footer>
  );
}
