import { createContext, Fragment, useContext } from 'react';

/** Compétences trouvées dans l'offre du visiteur : elles sont surlignées dans toute la page. */
export const Matches = createContext<ReadonlySet<string>>(new Set());

export function Term({ children }: { children: string }) {
  return useContext(Matches).has(children) ? <mark>{children}</mark> : <>{children}</>;
}

export const Stack = ({ items }: { items: string[] }) => (
  <p className="stack">
    {items.map((item, i) => <Fragment key={item}>{i > 0 && ', '}<Term>{item}</Term></Fragment>)}
  </p>
);
