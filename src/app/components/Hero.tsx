import { asset, CV, EMAIL } from '../data';
import { useDark } from '../lib/hooks';
import outlines from '../maquette/accueil.json';
import { stations } from '../stations';

/** Contour d'une terrasse sur la photo, à partir de ses coins projetés. */
const hull = (points: number[][]) => {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const turn = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list: number[][]) => {
    const line: number[][] = [];
    for (const p of list) {
      while (line.length > 1 && turn(line[line.length - 2], line[line.length - 1], p) <= 0) line.pop();
      line.push(p);
    }
    return line.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())].map(([x, y]) => `${x * 1.6},${y}`).join(' ');
};

export function Hero() {
  const folder = asset(`maquette/${useDark() ? 'nuit' : 'jour'}/`);
  return (
    <section id="accueil" className="hero">
      <div className="frame">
        <picture>
          <source media="(max-aspect-ratio: 60/100)" srcSet={folder + 'accueil-m.webp'} width={1000} height={2000} />
          <img src={folder + 'accueil.webp'} srcSet={`${folder}accueil-s.webp 1440w, ${folder}accueil.webp 2400w`} sizes="max(100vw, 160svh)" width={2400} height={1500} fetchPriority="high" alt="Maquette en bois à huit terrasses, une par domaine de compétence, avec les logos des outils sur des carreaux émaillés." />
        </picture>
        <svg viewBox="0 0 160 100" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
          {stations.map(({ id, name }, i) => <a key={id} href={'#' + id} tabIndex={-1}><title>{name}</title><polygon points={hull(outlines[i])} /></a>)}
        </svg>
      </div>
      <div className="pitch">
        <h1>Hamza Bouda</h1>
        <p className="lead">Élève ingénieur Data & IA</p>
        <p>Analyse de données, data engineering, machine learning et IA générative.</p>
        <p><strong>Je cherche un stage PFE de 6 mois, à partir de début mars 2027.</strong></p>
        <div className="actions">
          <a className="btn" href={CV} target="_blank" rel="noopener">CV en PDF</a>
          <a className="btn ghost" href={'mailto:' + EMAIL}>M’écrire</a>
        </div>
      </div>
    </section>
  );
}
