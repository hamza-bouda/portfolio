import { useState } from 'react';
import { asset, CV, EMAIL, GITHUB, LINKEDIN, PHONE } from '../data';
import { useDark } from '../lib/hooks';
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
      <img src={asset(`maquette/${useDark() ? 'nuit' : 'jour'}/contact.webp`)} width={1430} height={1430} loading="lazy" alt="" />
      <div className="sheet">
        <h2>Contact</h2>
        <p className="what">Je cherche un stage PFE de 6 mois à partir de début mars 2027, en IA, data science, data engineering ou BI.</p>
        <p className="mail"><a href={'mailto:' + EMAIL}>{EMAIL}</a></p>
        <div className="actions">
          <button className="btn" onClick={copy}>{copied ? <Check /> : <Copy />}<span aria-live="polite">{copied ? 'Adresse copiée' : 'Copier l’adresse'}</span></button>
          <a className="btn ghost" href={CV} download><Down /> Télécharger le CV</a>
        </div>
        <ul className="reach">
          <li><a className="link" href={'tel:' + PHONE.replaceAll(' ', '')}>{PHONE}</a></li>
          <li><a className="link" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn <Arrow /></a></li>
          <li><a className="link" href={GITHUB} target="_blank" rel="noopener">GitHub <Arrow /></a></li>
        </ul>
      </div>
      <p className="credits">© {new Date().getFullYear()} Hamza Bouda. La maquette est une image de synthèse. Les logos appartiennent à leurs propriétaires. L’extrait de Calais contient des données Copernicus Sentinel-2 modifiées (2026).</p>
    </footer>
  );
}
