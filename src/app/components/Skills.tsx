import { Fragment } from 'react';
import { Term } from '../lib/match';
import { fields } from '../skills';
import { Glyph } from './Flow';

export function Skills() {
  return (
    <section id="competences" className="skills" aria-labelledby="competences-titre">
      <h2 id="competences-titre">Compétences</h2>
      {fields.map(({ id, kind, name, text, skills, notions }) => (
        <div key={id} id={id} className="field">
          <div className="panel"><Glyph kind={kind} /></div>
          <h3>{name}</h3>
          <div>
            <p className="tools">{skills.map((skill, i) => <Fragment key={skill.name}>{i > 0 && ' / '}<Term>{skill.name}</Term></Fragment>)}</p>
            <p>{text}</p>
            <details>
              <summary>Où j’ai utilisé chaque outil</summary>
              <dl>{skills.filter(({ use }) => use).map((skill) => <div key={skill.name}><dt>{skill.name}</dt><dd>{skill.use}</dd></div>)}</dl>
            </details>
            {notions && <p className="notions">Notions : {notions.join(', ')}.</p>}
          </div>
        </div>
      ))}
    </section>
  );
}
