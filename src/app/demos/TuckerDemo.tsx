import { useEffect, useRef, useState } from 'react';
import { asset } from '../data';
import { useSeen } from '../lib/hooks';
import { loadPixels } from '../lib/image';
import { decompose, rebuild, type Tucker } from '../lib/tucker';

const N = 160;
const MAX = 110;
const KEEP = [0.5, 1, 2, 5, 10, 20, 50, 100];
const percent = (value: number) => (value * 100).toLocaleString('fr-FR', { maximumFractionDigits: value < 0.1 ? 1 : 0 }) + ' %';

export function TuckerDemo() {
  const [ref, near] = useSeen<HTMLDivElement>('600px 0px 600px 0px');
  const image = useRef<HTMLCanvasElement>(null);
  const heat = useRef<HTMLCanvasElement>(null);
  const [model, setModel] = useState<Tucker | null>(null);
  const [rank, setRank] = useState(32);
  const [keep, setKeep] = useState(KEEP.length - 1);
  const [stats, setStats] = useState({ error: 0, weight: 0 });

  useEffect(() => {
    if (!near) return;
    let live = true;
    void loadPixels(asset('sat/tucker.webp')).then((source) => {
      if (!live) return;
      const context = image.current!.getContext('2d', { willReadFrequently: true })!;
      context.drawImage(source, 0, 0, N, N);
      const { data } = context.getImageData(0, 0, N, N);
      const x = new Float32Array(N * N * 3);
      for (let i = 0; i < N * N; i++) for (let c = 0; c < 3; c++) x[i * 3 + c] = data[i * 4 + c] / 255;
      setTimeout(() => live && setModel(decompose(x, N)), 30);
    });
    return () => {
      live = false;
    };
  }, [near]);

  useEffect(() => {
    if (!model) return;
    const frame = requestAnimationFrame(() => {
      const result = rebuild(model, rank, KEEP[keep] / 100);
      const picture = new ImageData(N, N);
      for (let i = 0; i < N * N; i++) {
        for (let c = 0; c < 3; c++) picture.data[i * 4 + c] = result.image[i * 3 + c] * 255;
        picture.data[i * 4 + 3] = 255;
      }
      image.current!.getContext('2d')!.putImageData(picture, 0, 0);

      // Le cœur : intensité en échelle logarithmique ; en rouge, les coefficients gardés.
      const map = new ImageData(MAX, MAX);
      const top = Math.log1p(Math.abs(model.g[0]) * 60);
      for (let row = 0; row < MAX; row++)
        for (let col = 0; col < MAX; col++) {
          const o = (row * MAX + col) * 4;
          let all = 0;
          let kept = 0;
          for (let c = 0; c < 3; c++) {
            all = Math.max(all, Math.abs(model.g[(row * N + col) * 3 + c]));
            if (row < rank && col < rank) kept = Math.max(kept, Math.abs(result.core[(row * rank + col) * 3 + c]));
          }
          const level = Math.log1p((kept || all) * 60) / top;
          const from = kept ? [90, 16, 36] : [16, 46, 62];
          const to = kept ? [255, 196, 188] : [70, 116, 130];
          for (let c = 0; c < 3; c++) map.data[o + c] = from[c] + (to[c] - from[c]) * level;
          map.data[o + 3] = 255;
        }
      heat.current!.getContext('2d')!.putImageData(map, 0, 0);
      setStats({ error: result.error, weight: result.weight });
    });
    return () => cancelAnimationFrame(frame);
  }, [model, rank, keep]);

  return (
    <div className="demo tucker" ref={ref} aria-busy={!model}>
      <figure>
        <canvas ref={image} width={N} height={N} role="img" aria-label={`Extrait de Calais reconstruit au rang ${rank}`} />
        <figcaption>Image reconstruite</figcaption>
      </figure>
      <figure>
        <canvas ref={heat} width={MAX} height={MAX} role="img" aria-label="Cœur du tenseur : les coefficients gardés sont en rouge" />
        <figcaption>Cœur du tenseur, coefficients gardés en rouge</figcaption>
      </figure>
      <div className="tucker-side">
        <dl>
          <div><dt>Taille face à l’image</dt><dd>{model ? percent(stats.weight) : '…'}</dd></div>
          <div><dt>Erreur relative</dt><dd>{model ? percent(stats.error) : '…'}</dd></div>
        </dl>
        <label htmlFor="rank"><span>Rang <b>{rank}</b></span>
          <input id="rank" type="range" min={1} max={MAX} value={rank} style={{ '--v': ((rank - 1) / (MAX - 1)) * 100 + '%' }} onChange={(event) => setRank(+event.target.value)} />
        </label>
        <label htmlFor="keep"><span>Coefficients du cœur gardés <b>{KEEP[keep].toLocaleString('fr-FR')} %</b></span>
          <input id="keep" type="range" min={0} max={KEEP.length - 1} value={keep} aria-valuetext={KEEP[keep] + ' %'} style={{ '--v': (keep / (KEEP.length - 1)) * 100 + '%' }} onChange={(event) => setKeep(+event.target.value)} />
        </label>
      </div>
    </div>
  );
}
