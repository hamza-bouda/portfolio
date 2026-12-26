import { useEffect, useRef, useState } from 'react';
import { asset } from '../data';
import { calmMotion, useDark } from '../lib/hooks';
import places from '../maquette/plaques.json';
import { stations, type Tech } from '../stations';

/** Images de caméra entre deux terrasses. */
const STEPS = 28;
const plaques = places as unknown as Record<string, Record<string, number[][]>>;
const clamp = (x: number) => Math.max(0, Math.min(1, x));

export function Skills() {
  const tour = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [at, setAt] = useState(0);
  const [still, setStill] = useState(true);
  const [lit, setLit] = useState<string | null>(null);
  const folder = asset(`maquette/${useDark() ? 'nuit' : 'jour'}/`);

  /* Le défilement déplace la caméra : une suite d'images entre deux arrêts, une photo nette à l'arrêt */
  useEffect(() => {
    const pen = canvas.current!.getContext('2d')!;
    const stops = [...tour.current!.querySelectorAll<HTMLElement>('.stop')];
    const frames: (HTMLImageElement | null)[] = [];
    const calm = calmMotion();
    let goal = 0;
    let place = -1;
    let handle = 0;
    let shown = -1;

    /* Autour de la position : d'abord une image sur quatre, puis les images entre elles */
    const fetchAround = () => {
      const last = (stations.length - 1) * STEPS;
      const first = Math.max(0, (Math.floor(goal) - 1) * STEPS);
      for (const [start, stride] of [[0, 4], [2, 4], [1, 2]]) {
        for (let i = first + start; i <= Math.min(last, first + 3 * STEPS); i += stride) {
          if (frames[i] !== undefined) continue;
          frames[i] = null;
          const image = new Image();
          image.fetchPriority = 'low';
          image.src = `${folder}m${String(i).padStart(3, '0')}.webp`;
          image.decode().then(() => { frames[i] = image; shown = -1; wake(); }, () => {});
        }
      }
    };
    const nearest = (index: number) => {
      for (let gap = 0; gap <= STEPS; gap++) {
        const image = frames[index - gap] ?? frames[index + gap];
        if (image) return image;
      }
    };
    const tick = () => {
      handle = 0;
      place = calm || place < 0 ? goal : Math.abs(goal - place) < 0.002 ? goal : place + (goal - place) * 0.2;
      const position = place * STEPS;
      if (!calm && Math.abs(position - shown) > 0.01) {
        const image = nearest(Math.floor(position));
        const next = frames[Math.floor(position) + 1];
        if (image) {
          pen.globalAlpha = 1;
          pen.drawImage(image, 0, 0, 720, 720);
          if (next && position % 1 > 0.02) {
            pen.globalAlpha = position % 1;
            pen.drawImage(next, 0, 0, 720, 720);
          }
          shown = position;
        }
      }
      setAt(Math.round(place));
      setStill(calm || Math.abs(place - Math.round(place)) < 0.004);
      if (place !== goal) wake();
    };
    const wake = () => { handle ||= requestAnimationFrame(tick); };
    const measure = () => {
      const bounds = tour.current!.getBoundingClientRect();
      if (bounds.top > innerHeight * 2 || bounds.bottom < -innerHeight) return;
      const from = innerHeight * 0.96;
      const to = innerHeight * (matchMedia('(max-aspect-ratio: 95/100)').matches ? 0.56 : 0.34);
      const travel = stops.slice(1).reduce((sum, stop) => sum + clamp((from - stop.getBoundingClientRect().top) / (from - to)), 0);
      goal = Math.round(travel * STEPS) / STEPS;
      if (!calm) fetchAround();
      if (goal !== place) wake();
    };
    measure();
    addEventListener('scroll', measure, { passive: true });
    addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(handle);
      removeEventListener('scroll', measure);
      removeEventListener('resize', measure);
    };
  }, [folder]);

  const mark = (id: string) => ({ onPointerEnter: () => setLit(id), onPointerLeave: () => setLit(null), 'data-lit': lit === id });
  const names = (list: Tech[]) => list.map(({ id, name }, i) => <span key={id}>{i > 0 && ', '}<span className="word" {...mark(id)}>{name}</span></span>);

  return (
    <section id="competences" className="tour" ref={tour} aria-labelledby="competences-titre">
      <div className="shot" aria-hidden="true" data-still={still}>
        <canvas ref={canvas} width={720} height={720} />
        {stations.map(({ id }, i) => Math.abs(i - at) < 2 && (
          <img key={folder + id} data-on={still && i === at} src={`${folder}s${i}.webp`} srcSet={`${folder}s${i}-s.webp 800w, ${folder}s${i}.webp 1440w`} sizes="(max-aspect-ratio: 95/100) 100vw, max(57vw, 100svh)" width={1440} height={1440} loading="lazy" alt="" />
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          {still && stations[at].tech.map(({ id, name }) => (
            <polygon key={id} points={plaques[stations[at].id][id].join(' ')} {...mark(id)}><title>{name}</title></polygon>
          ))}
        </svg>
      </div>

      <div className="stops">
        {stations.map(({ id, name, text, tech }, i) => {
          const also = tech.filter(({ use, basic }) => !use && !basic);
          const basic = tech.filter((item) => item.basic);
          return (
            <section key={id} id={id} className="stop" aria-labelledby={id + '-titre'}>
              {i === 0 && <h2 id="competences-titre">Compétences</h2>}
              <h3 id={id + '-titre'}>{name}</h3>
              <p className="what">{text}</p>
              <table>
                <thead className="sr"><tr><th>Outil</th><th>Où je l’ai utilisé</th></tr></thead>
                <tbody>
                  {tech.filter(({ use }) => use).map((item) => (
                    <tr key={item.id} {...mark(item.id)}><th scope="row">{item.name}</th><td>{item.use}</td></tr>
                  ))}
                </tbody>
              </table>
              {also.length > 0 && <p className="rest">Aussi : {names(also)}.</p>}
              {basic.length > 0 && <p className="rest">Notions : {names(basic)}.</p>}
            </section>
          );
        })}
      </div>
    </section>
  );
}
