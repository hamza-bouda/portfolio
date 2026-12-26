import { useState } from 'react';
import { reel } from '../data';

/** La même côte, le même jour, par deux satellites. Le curseur fait passer de l'un à l'autre. */
export function Compare() {
  const [cut, setCut] = useState(50);
  return (
    <div className="compare" style={{ '--cut': cut + '%' }}>
      <picture>
        <source media="(max-width: 700px)" srcSet={reel('calais-10-m')} width={760} height={760} />
        <img src={reel('calais-10')} width={1200} height={1200} {...{ fetchpriority: 'high' }} alt="Calais vue par Sentinel-2 : on distingue le port, les rues et chaque champ." />
      </picture>
      <img className="coarse" src={reel('calais-300.png')} width={40} height={40} alt="La même zone vue par Sentinel-3 : de gros carrés de couleur." />
      <span className="tag" data-side="left" aria-hidden="true">300 m</span>
      <span className="tag" data-side="right" aria-hidden="true">10 m</span>
      <span className="knob" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
      <input type="range" min={0} max={100} value={cut} onChange={(event) => setCut(+event.target.value)} aria-label="Comparer l’image à 300 mètres et l’image à 10 mètres" aria-valuetext={`${cut} % à 300 mètres par pixel`} />
    </div>
  );
}
