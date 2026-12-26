import { useEffect, useMemo, useState } from 'react';
import { Check, Cross } from '../components/Icons';
import { calmMotion, useSeen } from '../lib/hooks';

type Row = [label: string, value: number];
interface Question {
  ask: string;
  tables: string;
  sql: string;
  answer?: string;
  unit?: string;
  kind?: 'bars' | 'columns';
  rows?: Row[];
}

const QUESTIONS: Question[] = [
  {
    ask: 'Quelles régions vendent le plus en 2026 ?',
    tables: 'commandes, regions',
    sql: `SELECT r.nom AS region, SUM(c.montant) AS ventes
FROM commandes c
JOIN regions r ON r.id = c.region_id
WHERE c.date >= '2026-01-01'
GROUP BY r.nom
ORDER BY ventes DESC
LIMIT 5`,
    answer: 'Les Hauts-de-France arrivent en tête avec 412 k€, soit 24 k€ de plus que l’Île-de-France.',
    unit: 'k€',
    kind: 'bars',
    rows: [['Hauts-de-France', 412], ['Île-de-France', 388], ['Occitanie', 251], ['Bretagne', 197], ['Grand Est', 164]],
  },
  {
    ask: 'Comment évoluent les ventes mois par mois ?',
    tables: 'commandes',
    sql: `SELECT DATE_TRUNC('month', c.date) AS mois,
       SUM(c.montant) AS ventes
FROM commandes c
WHERE c.date >= '2026-01-01'
GROUP BY mois
ORDER BY mois
LIMIT 12`,
    answer: 'Les ventes passent de 96 k€ en janvier à 171 k€ en décembre, soit +78 %, avec un creux en août.',
    unit: 'k€',
    kind: 'columns',
    rows: [['Jan', 96], ['Fév', 104], ['Mar', 121], ['Avr', 118], ['Mai', 137], ['Juin', 152], ['Juil', 131], ['Août', 109], ['Sep', 144], ['Oct', 158], ['Nov', 167], ['Déc', 171]],
  },
  {
    ask: 'Quel est le panier moyen par canal ?',
    tables: 'commandes',
    sql: `SELECT c.canal, ROUND(AVG(c.montant), 0) AS panier
FROM commandes c
GROUP BY c.canal
ORDER BY panier DESC
LIMIT 10`,
    answer: 'La boutique a le panier moyen le plus élevé : 64 €, contre 48 € sur le site web.',
    unit: '€',
    kind: 'bars',
    rows: [['Boutique', 64], ['Application', 53], ['Site web', 48]],
  },
  {
    ask: 'Supprime les commandes de 2025.',
    tables: 'commandes',
    sql: `DELETE FROM commandes
WHERE date < '2026-01-01'`,
  },
];

const ALLOWED = ['commandes', 'regions', 'clients'];

/** Version simplifiée des contrôles du projet, qui analyse l'arbre SQL avec SQLGlot. */
function inspect(sql: string) {
  const code = sql.replace(/--.*$|\/\*[\s\S]*?\*\//gm, ' ').replace(/'(?:[^']|'')*'/g, "''").trim();
  const tables = [...code.matchAll(/\b(?:from|join|into|update|table)\s+([\w.]+)/gi)].map((match) => match[1].toLowerCase());
  const unknown = tables.filter((table) => !ALLOWED.includes(table));
  return [
    { rule: 'Lecture seule', ok: /^(select|with)\b/i.test(code) && !/\b(insert|update|delete|drop|alter|create|truncate|grant)\b/i.test(code) },
    { rule: 'Une seule instruction', ok: !/;\s*\S/.test(code) },
    { rule: 'Colonnes explicites', ok: !/\bselect\s+(distinct\s+)?(\w+\.)?\*/i.test(code) },
    { rule: unknown.length ? `Table interdite : ${unknown[0]}` : 'Tables autorisées', ok: tables.length > 0 && !unknown.length },
    { rule: 'Aucune fonction système', ok: !/\b(pg_read_file|xp_cmdshell|sys_eval|openrowset|sleep|pg_sleep)\b/i.test(code) },
  ];
}

export function AskDemo() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [index, setIndex] = useState(0);
  const [sql, setSql] = useState(QUESTIONS[0].sql);
  const [step, setStep] = useState(4);
  const question = QUESTIONS[index];
  const rules = useMemo(() => inspect(sql), [sql]);
  const passed = rules.every((rule) => rule.ok);
  const edited = sql !== question.sql;

  useEffect(() => {
    if (!seen || step >= 4) return;
    const timer = setTimeout(() => setStep(step + 1), 420);
    return () => clearTimeout(timer);
  }, [seen, step]);

  const choose = (next: number) => {
    setIndex(next);
    setSql(QUESTIONS[next].sql);
    setStep(calmMotion() ? 4 : 0);
  };

  const max = Math.max(...(question.rows ?? [['', 1]]).map(([, value]) => value));

  return (
    <div className="demo ask" ref={ref}>
      <div className="ask-in">
        <p className="cap">Posez une question</p>
        <div className="chips">
          {QUESTIONS.map(({ ask }, i) => (
            <button key={ask} aria-pressed={i === index} onClick={() => choose(i)}>{ask.replace(' ?', '\u202f?')}</button>
          ))}
        </div>
        <label className="cap" htmlFor="sql">SQL généré, à modifier pour tester les contrôles</label>
        <textarea id="sql" spellCheck={false} rows={8} data-wait={step < 1} value={sql} onChange={(event) => setSql(event.target.value)} />
        <ul className="rules" data-wait={step < 2}>
          {rules.map(({ rule, ok }, i) => (
            <li key={i} data-ok={ok}>{ok ? <Check /> : <Cross />}{rule}</li>
          ))}
        </ul>
      </div>
      <div className="ask-out" aria-live="polite" data-wait={step < 3}>
        {!passed ? (
          <div className="refused">
            <strong>Requête refusée</strong>
            <p>{rules[0].ok ? 'Un contrôle a échoué. Rien n’a été envoyé à la base.' : 'La base n’est accessible qu’en lecture. Rien n’a été supprimé ni modifié.'}</p>
          </div>
        ) : edited || !question.rows ? (
          <div className="accepted">
            <strong>Requête acceptée</strong>
            <p>Les cinq contrôles passent. Ici, seules les questions préparées renvoient un résultat.</p>
            {question.rows && <button className="btn small" onClick={() => setSql(question.sql)}>Revenir à la requête générée</button>}
          </div>
        ) : (
          <>
            <p className="answer">{question.answer}</p>
            <div className={question.kind} data-grow={step >= 4} key={index}>
              {question.rows.map(([label, value]) => (
                <div key={label} style={{ '--v': value / max }}>
                  <span>{label}</span>
                  <i />
                  <b>{question.kind === 'bars' ? `${value} ${question.unit}` : value}</b>
                </div>
              ))}
            </div>
            {question.kind === 'columns' && <p className="note">Ventes en k€</p>}
          </>
        )}
        <p className="note">Données d’exemple. Tables consultées : {question.tables}.</p>
      </div>
    </div>
  );
}
