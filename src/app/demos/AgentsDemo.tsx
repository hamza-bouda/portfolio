import { useEffect, useRef, useState } from 'react';
import { Check, Replay } from '../components/Icons';
import { calmMotion } from '../lib/hooks';

const GATE = 20;
const LANES = [
  { agent: 'Claude', task: 'Planifie', from: 0, to: GATE },
  { agent: 'Codex', task: 'Module d’export', from: 22, to: 64 },
  { agent: 'Claude', task: 'Bouton et aperçu', from: 22, to: 56 },
  { agent: 'Codex', task: 'Tests automatisés', from: 22, to: 70 },
  { agent: 'Claude', task: 'Relit et fusionne', from: 74, to: 100 },
];

export function AgentsDemo() {
  const [time, setTime] = useState(GATE);
  const [running, setRunning] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    if (!running) return;
    if (calmMotion()) {
      setTime(100);
      setRunning(false);
      return;
    }
    let last = performance.now();
    let now = GATE;
    const tick = (stamp: number) => {
      now = Math.min(100, now + (stamp - last) * 0.018);
      last = stamp;
      setTime(now);
      if (now < 100) frame.current = requestAnimationFrame(tick);
      else setRunning(false);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [running]);

  const done = time >= 100;
  const waiting = time <= GATE && !running;

  return (
    <div className="demo agents">
      <div className="agents-head">
        <div>
          <p className="cap">Objectif donné par l’utilisateur</p>
          <p className="goal">Ajouter un export PDF au rapport</p>
        </div>
        {waiting ? (
          <button className="btn" onClick={() => setRunning(true)}><Check /> Approuver le plan</button>
        ) : (
          <button className="btn ghost" disabled={running} onClick={() => { setTime(GATE); setRunning(false); }}><Replay /> Recommencer</button>
        )}
      </div>
      <div className="lanes">
        {LANES.map(({ agent, task, from, to }) => {
          const part = Math.max(0, Math.min(1, (time - from) / (to - from)));
          return (
            <div className="lane" key={task} data-agent={agent}>
              <span>{agent}<small>{task}</small></span>
              <div className="track">
                <div className="bar" data-done={part === 1} style={{ left: from + '%', width: to - from + '%', '--p': part * 100 + '%' }}><em>{task}</em></div>
              </div>
            </div>
          );
        })}
        <div className="cursor" aria-hidden="true"><i style={{ left: time + '%' }} /></div>
      </div>
      <p className="status" aria-live="polite">
        {waiting ? 'Le plan est prêt. Rien ne démarre sans votre accord.' : done ? 'Terminé : les trois résultats sont relus puis fusionnés.' : time < 72 ? 'Les agents travaillent en parallèle.' : 'Un agent relit le travail des autres.'}
      </p>
    </div>
  );
}
