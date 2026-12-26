import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';
import { asset, CV, EMAIL } from '../data';
import { calmMotion } from '../lib/hooks';
import { createSuperRes, type SuperRes } from '../lib/superres';
import { Down } from './Icons';

const REST = 0.7;
const isTall = () => innerWidth / innerHeight < 0.8;

/** Cadre la scène pour laisser la mer sous le texte et le port juste en dessous. */
function focus(width: number, height: number) {
  if (!isTall()) return { x: 0.62, y: 0.62 };
  const image = (width * 1664) / 768;
  const port = image * 0.6 - height * 0.76;
  return { x: 0.5, y: image > height ? Math.min(1, Math.max(0, port / (image - height))) : 0.5 };
}

export function Hero() {
  const scene = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<SuperRes | null>(null);
  const rest = useRef(REST);
  const [state, setState] = useState<'loading' | 'ready' | 'still'>('loading');
  const [natural, setNatural] = useState(false);
  const [sharp, setSharp] = useState(REST);

  // L'aperçu à 300 m, posé en fond pendant le chargement, suit le même cadrage que la toile.
  useLayoutEffect(() => {
    const box = scene.current!;
    const place = () => {
      const { x, y } = focus(box.clientWidth, box.clientHeight);
      box.style.backgroundPosition = `${x * 100}% ${y * 100}%`;
    };
    place();
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, []);

  useEffect(() => {
    let live = true;
    const prefix = isTall() ? 'sat/calais-m-' : 'sat/calais-';
    createSuperRes(
      canvas.current!,
      { ir: asset(prefix + 'ir.webp'), rgb: asset(prefix + 'rgb.webp') },
      focus,
      calmMotion(),
    )
      .then((created) => {
        if (!live) return created.destroy();
        engine.current = created;
        setState('ready');
        created.setFront(rest.current);
      })
      .catch(() => live && setState('still')); // sans WebGL2 : l'image nette, sans balayage
    return () => {
      live = false;
      engine.current?.destroy();
      engine.current = null;
    };
  }, []);

  const follow = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || !engine.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    const value = engine.current.frontAt((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
    engine.current.setFront(value);
    setSharp(value);
  };
  const release = () => {
    engine.current?.setFront(rest.current);
    setSharp(rest.current);
  };
  const slide = (value: number) => {
    rest.current = value;
    setSharp(value);
    engine.current?.setFront(value);
  };
  const choose = (on: boolean) => {
    setNatural(on);
    void engine.current?.setNatural(on);
  };

  return (
    <section id="accueil" className="hero">
      <div ref={scene} className="scene" data-state={state} data-natural={natural} onPointerMove={follow} onPointerLeave={release}>
        <canvas ref={canvas} role="img" aria-label="Calais, son port et sa côte vus par le satellite Sentinel-2. La partie gauche est nette, à 10 mètres par pixel ; la partie droite est en gros pixels de 300 mètres." />
        <div className="pitch">
          <h1>Hamza Bouda</h1>
          <p className="lead">Élève ingénieur Data &amp; IA. Je conçois et déploie des systèmes de machine learning, de vision par ordinateur et d’IA générative.</p>
          <p className="offer">Je cherche un stage PFE de 6 mois, à partir de début mars 2027.</p>
          <div className="actions">
            <a className="btn" href="#projets">Voir les projets</a>
            <a className="btn ghost" href={CV} download><Down /> Télécharger le CV</a>
            <a className="btn text" href={'mailto:' + EMAIL}>M’écrire</a>
          </div>
        </div>
      </div>
      <div className="console">
        <p><strong>Calais, le 27 mai 2026.</strong> L’image passe de 300 m à 10 m par pixel, l’écart entre les satellites Sentinel-3 et Sentinel-2. Réduire cet écart était le sujet de mon stage de recherche au LISIC.</p>
        <label className="sweep" htmlFor="sweep">
          <span>300 m</span>
          <input id="sweep" type="range" min="0" max="1" step="0.01" value={sharp} style={{ '--v': sharp * 100 + '%' }} aria-label="Part de l’image affichée à 10 mètres par pixel" aria-valuetext={Math.round(sharp * 100) + ' % à 10 mètres'} onChange={(event) => slide(+event.target.value)} />
          <span>10 m</span>
        </label>
        <div className="seg" role="group" aria-label="Bandes affichées">
          <button aria-pressed={!natural} onClick={() => choose(false)}>Infrarouge</button>
          <button aria-pressed={natural} onClick={() => choose(true)}>Couleurs naturelles</button>
        </div>
      </div>
    </section>
  );
}
