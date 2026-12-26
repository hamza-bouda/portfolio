import river from '../liane.json';

const W = 640, H = 330, top = 56, bottom = 286, left = 46;
const x = (hour: number) => left + (hour / (river.niveau.length - 1)) * (W - left);
const y = (level: number) => bottom - (level / 1.8) * (bottom - top);
const peak = river.niveau.indexOf(Math.max(...river.niveau));
const line = river.niveau.map((level, hour) => `${x(hour).toFixed(1)},${y(level).toFixed(1)}`).join(' ');
const days: [number, string][] = [[0, '28 oct.'], [120, '2 nov.'], [240, '7 nov.'], [360, '12 nov.']];

/** Niveau de la Liane, une valeur par heure, du 28 octobre au 14 novembre 2023. */
export function River() {
  return (
    <svg className="river" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Niveau de la Liane en automne 2023. Il passe d’environ 0,4 mètre à 1,77 mètre le 2 novembre.">
      {[0, 0.5, 1, 1.5].map((level) => (
        <g key={level}>
          <line x1={left} x2={W} y1={y(level)} y2={y(level)} />
          <text x={left - 8} y={y(level)} dominantBaseline="central" textAnchor="end">{String(level).replace('.', ',')}</text>
        </g>
      ))}
      {days.map(([hour, name]) => <text key={name} x={x(hour)} y={H - 8} textAnchor={hour ? 'middle' : 'start'}>{name}</text>)}
      <polyline points={line} />
      <circle cx={x(peak)} cy={y(river.niveau[peak])} r={5} />
      <text className="peak" x={x(peak)} y={y(river.niveau[peak]) - 18} textAnchor="middle">1,77 m le 2 novembre</text>
    </svg>
  );
}
