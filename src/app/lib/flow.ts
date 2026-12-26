/**
 * Le flux : une même ligne qui change de forme selon l'étape.
 * Points épars (données), lignes rangées (automatisation), réseau (modèle),
 * suite de mots (LLM), branches parallèles (agents).
 * Tout est calculé le long d'un axe `t`, avec un écart `s` autour de lui ;
 * `place` pose ensuite le dessin à l'horizontale ou à la verticale.
 */
export type Point = [t: number, s: number];
export type Kind = 'data' | 'auto' | 'model' | 'bars' | 'agents';

export interface Drawing {
  lines: string[];
  mesh: string[];
  dots: [x: number, y: number, r: number][];
  blocks: [x: number, y: number, w: number, h: number][];
  rings: [x: number, y: number, r: number][];
}

export const spread = (count: number, reach: number) =>
  Array.from({ length: count }, (_, i) => (count === 1 ? 0 : -reach + (2 * reach * i) / (count - 1)));

/** Tirage fixe : le dessin est le même à chaque visite. */
export function draw(seed: number) {
  let state = seed;
  return (min: number, max: number) => {
    state = (state * 16807) % 2147483647;
    return min + ((state - 1) / 2147483646) * (max - min);
  };
}

const round = (value: number) => Math.round(value * 10) / 10;

export function pen(vertical: boolean, center: number, squeeze = 1) {
  const place = ([t, s]: Point): Point => {
    const [x, y] = vertical ? [center + s * squeeze, t] : [t, center + s * squeeze];
    return [round(x), round(y)];
  };
  /** Courbe qui quitte et rejoint chaque point dans le sens du flux. */
  const curve = (points: Point[]) =>
    points.reduce((path, [t, s], i) => {
      if (!i) return 'M' + place([t, s]);
      const [t0, s0] = points[i - 1];
      const mid = (t0 + t) / 2;
      return `${path}C${place([mid, s0])} ${place([mid, s])} ${place([t, s])}`;
    }, '');
  const straight = (points: Point[]) => points.map((point, i) => (i ? 'L' : 'M') + place(point)).join('');
  const block = (t: number, s: number, length: number, thick: number): Drawing['blocks'][number] => {
    const [x, y] = place([t, s]);
    return vertical ? [round(x - thick / 2), y, thick, length] : [x, round(y - thick / 2), length, thick];
  };
  const dot = (point: Point, r: number): Drawing['dots'][number] => [...place(point), r];
  return { curve, straight, block, dot };
}

/** Une étape seule : la ligne entre au centre, se transforme, puis ressort au centre. */
export function step(kind: Kind, vertical: boolean): Drawing & { size: [number, number] } {
  const T = vertical ? 120 : 240;
  const S = 120;
  const reach = 42;
  const at = (part: number) => part * T;
  const { curve, straight, block, dot } = pen(vertical, S / 2);
  const rand = draw(kind.length * 97 + 11);
  const out: Drawing = { lines: [], mesh: [], dots: [], blocks: [], rings: [] };
  const lead = 400;
  const enter = () => out.lines.push(straight([[-lead, 0], [at(0.06), 0]]));
  const leave = () => out.lines.push(straight([[at(0.94), 0], [T + lead, 0]]));

  if (kind === 'data') {
    for (let i = 0; i < 34; i++) out.dots.push(dot([rand(at(0.05), at(0.66)), rand(-reach - 6, reach + 6)], rand(1.6, 3.4)));
    for (const s of spread(9, reach)) out.mesh.push(curve([[rand(at(0.2), at(0.5)), s + rand(-6, 6)], [at(0.94), 0]]));
  } else {
    enter();
  }
  if (kind === 'auto') {
    for (const s of spread(5, reach)) {
      out.mesh.push(curve([[at(0.06), 0], [at(0.28), s], [at(0.72), s], [at(0.94), 0]]));
      for (const t of spread(vertical ? 4 : 6, at(0.19))) out.blocks.push(block(at(0.5) + t - 4, s, 8, 8));
    }
  }
  if (kind === 'model') {
    const layers = [spread(1, 0), spread(4, reach - 6), spread(6, reach + 4), spread(3, reach - 16), spread(1, 0)];
    const where = [0.06, 0.28, 0.5, 0.72, 0.94].map(at);
    layers.slice(1).forEach((layer, k) => layers[k].forEach((from) => layer.forEach((to) => out.mesh.push(straight([[where[k], from], [where[k + 1], to]])))));
    layers.slice(1, 4).forEach((layer, k) => layer.forEach((s) => out.dots.push(dot([where[k + 1], s], 5))));
  }
  if (kind === 'bars') {
    const sizes = [0.42, 0.3, 0.5, 0.2, 0.36];
    spread(5, reach).forEach((s, i) => {
      out.mesh.push(curve([[at(0.06), 0], [at(0.26), s]]), curve([[at(0.26 + sizes[i]), s], [at(0.94), 0]]));
      out.blocks.push(block(at(0.26), s, at(sizes[i]), 11));
    });
  }
  if (kind === 'agents') {
    for (const s of spread(4, reach - 4)) {
      out.mesh.push(curve([[at(0.2), 0], [at(0.5), s], [at(0.8), 0]]));
      out.blocks.push(block(at(0.5) - 8, s, 16, 16));
    }
    out.lines.push(straight([[at(0.06), 0], [at(0.2), 0]]), straight([[at(0.8), 0], [at(0.94), 0]]));
    out.rings.push(dot([at(0.2), 0], 8), dot([at(0.8), 0], 8));
  }
  leave();
  return { ...out, size: vertical ? [S, T] : [T, S] };
}

/** Le grand flux de l'accueil : cinq étapes d'un seul tenant, et un trajet par ligne pour les impulsions. */
export function river(vertical: boolean) {
  const length = vertical ? 680 : 1000;
  const reach = vertical ? 38 : 66;
  const center = vertical ? 48 : 80;
  const scale = length / 1000;
  const at = (t: number) => t * scale;
  const k = reach / 66;
  const { curve, straight, block, dot } = pen(vertical, center);
  const rand = draw(4211);
  const empty = (): Drawing => ({ lines: [], mesh: [], dots: [], blocks: [], rings: [] });
  const parts = [empty(), empty(), empty(), empty(), empty()];
  const [data, auto, model, llm, agents] = parts;

  const lanes = spread(12, reach);
  const starts = lanes.map((s): Point => [at(rand(4, 96)), s * 0.6 + rand(-26, 26) * k]);
  const layers = [spread(6, 60 * k), spread(8, 66 * k), spread(4, 48 * k)];
  const depth = [430, 500, 570].map(at);
  const team = spread(4, 54 * k);

  for (let i = 0; i < 64; i++) data.dots.push(dot([at(rand(0, 1) ** 1.4 * 168), rand(-reach - 8 * k, reach + 8 * k)], rand(1.1, 3) * (vertical ? 0.85 : 1)));
  const route = lanes.map((lane, i): string => {
    data.mesh.push(curve([starts[i], [at(205), lane]]));
    const cell = [layers[0][i >> 1], layers[1][(i * 5) % 8], layers[2][(i * 3) % 4]];
    auto.mesh.push(curve([[at(205), lane], [at(372), lane], [depth[0], cell[0]]]));
    for (let c = 0; c < 6; c++) auto.blocks.push(block(at(228 + c * 26) - 2.6 * (vertical ? 0.8 : 1), lane, vertical ? 4.2 : 5.2, vertical ? 4.2 : 5.2));
    const token = layers[2][(i * 3) % 4];
    const mate = team[(i * 7) % 4];
    return (
      curve([starts[i], [at(205), lane], [at(372), lane], [depth[0], cell[0]]]) +
      straight([[depth[0], cell[0]], [depth[1], cell[1]], [depth[2], cell[2]], [at(800), token]]).replace(/^[^L]*/, '') +
      curve([[at(800), token], [at(836), 0], [at(900), mate], [at(962), 0], [at(1000), 0]]).replace(/^M[^C]*/, '')
    );
  });
  [0, 1].forEach((l) => layers[l].forEach((a) => layers[l + 1].forEach((b) => model.mesh.push(straight([[depth[l], a], [depth[l + 1], b]])))));
  layers.forEach((layer, l) => layer.forEach((s) => model.dots.push(dot([depth[l], s], vertical ? 3.4 : 4.6))));
  for (const s of layers[2]) {
    llm.mesh.push(straight([[depth[2], s], [at(612), s]]));
    let t = 612;
    while (t < 792) {
      let size = rand(9, 34);
      if (800 - t - size < 14) size = 800 - t;
      llm.blocks.push(block(at(t), s, at(size), 13 * (vertical ? 0.8 : 1)));
      t += size + 5;
    }
    agents.mesh.push(curve([[at(800), s], [at(836), 0]]));
  }
  for (const s of team) {
    agents.mesh.push(curve([[at(836), 0], [at(900), s], [at(962), 0]]));
    const size = vertical ? 13 : 20;
    agents.blocks.push(block(at(900) - size / 2, s, size, size));
  }
  agents.lines.push(straight([[at(962), 0], [at(1000) + 2400, 0]]));
  agents.rings.push(dot([at(836), 0], vertical ? 7 : 10), dot([at(962), 0], vertical ? 7 : 10));
  return { parts, route, size: (vertical ? [center * 2, length] : [length, center * 2]) as [number, number] };
}
