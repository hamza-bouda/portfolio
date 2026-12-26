import { useRef, useState, type KeyboardEvent } from 'react';
import { profiles } from '../data';

export function Skills() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const profile = profiles[index];

  const onKey = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + profiles.length) % profiles.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="competences" className="band sand skills" aria-labelledby="competences-titre">
      <h2 id="competences-titre">Quel profil cherchez-vous ?</h2>
      <div className="tabs" role="tablist" aria-label="Profils" onKeyDown={onKey}>
        {profiles.map(({ id, label }, i) => (
          <button key={id} id={'tab-' + id} ref={(node) => { tabs.current[i] = node; }} role="tab" aria-selected={i === index} aria-controls="profil" tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}>{label}</button>
        ))}
      </div>
      <div id="profil" role="tabpanel" aria-labelledby={'tab-' + profile.id} className="panel">
        <div>
          <p className="big">{profile.intro}</p>
          <ul className="tools">{profile.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </div>
        <ul className="proofs">
          {profile.proofs.map(({ href, name, text }) => (
            <li key={name}><a href={href}><strong>{name}</strong><span>{text}</span></a></li>
          ))}
        </ul>
      </div>
      <p className="also">Je programme en Python, SQL, R, TypeScript, Java et C.</p>
    </section>
  );
}
