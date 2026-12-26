import { useEffect, useMemo, useRef, useState } from 'react';
import { river, step, type Drawing, type Kind } from '../lib/flow';
import { calm, useVertical } from '../lib/theme';

const Shape = ({ lines, mesh, dots, blocks, rings }: Drawing) => (
  <g>
    {mesh.map((d, i) => <path key={i} className="mesh" d={d} />)}
    {lines.map((d, i) => <path key={i} className="line" d={d} />)}
    {blocks.map(([x, y, width, height], i) => <rect key={i} x={x} y={y} width={width} height={height} rx={2} />)}
    {dots.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}
    {rings.map(([cx, cy, r], i) => <circle key={i} className="ring" cx={cx} cy={cy} r={r} />)}
  </g>
);

/** Une étape du flux, dessinée dans son panneau. */
export function Glyph({ kind }: { kind: Kind }) {
  const vertical = useVertical();
  const drawing = useMemo(() => step(kind, vertical), [kind, vertical]);
  return <svg className="glyph" viewBox={`0 0 ${drawing.size.join(' ')}`} aria-hidden="true"><Shape {...drawing} /></svg>;
}

const seconds = 4;
const wait = (i: number) => ((i * 7) % 12) * 0.07;

/** Le flux de l'accueil. Les impulsions le parcourent une fois au chargement, puis au survol. */
export function River() {
  const vertical = useVertical();
  const { parts, route, size } = useMemo(() => river(vertical), [vertical]);
  const [running, setRunning] = useState(false);
  const pulses = useRef<SVGGElement>(null);
  const start = () => !calm() && setRunning(true);

  useEffect(() => {
    const timer = setTimeout(start, 500);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!running) return;
    pulses.current?.querySelectorAll<SVGAnimationElement>('animateMotion').forEach((motion, i) => motion.beginElementAt(wait(i)));
    const timer = setTimeout(() => setRunning(false), (seconds + 0.9) * 1000);
    return () => clearTimeout(timer);
  }, [running, vertical]);

  return (
    <svg className="river" viewBox={`0 0 ${size.join(' ')}`} aria-hidden="true" onPointerEnter={start}>
      {parts.map((part, i) => <Shape key={i} {...part} />)}
      {running && (
        <g ref={pulses} className="pulses">
          {route.map((path, i) => (
            <circle key={i} r={vertical ? 3.4 : 4.4} style={{ animation: `pulse ${seconds}s ${wait(i)}s linear both` }}>
              <animateMotion path={path} dur={`${seconds}s`} begin="indefinite" fill="freeze" calcMode="linear" />
            </circle>
          ))}
        </g>
      )}
    </svg>
  );
}
