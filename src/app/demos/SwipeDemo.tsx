import { useMemo, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Cross, Heart, Replay } from '../components/Icons';
import { calmMotion } from '../lib/hooks';

type Shape = 'pull' | 'veste' | 'jupe' | 'jean' | 'robe' | 'chemise' | 'manteau' | 'tee';
interface Item { id: number; name: string; shape: Shape; fill: string; tags: string[] }

const ITEMS: Item[] = [
  { id: 0, name: 'Pull torsadé', shape: 'pull', fill: '#efe2c4', tags: ['maille', 'écru', 'classique'] },
  { id: 1, name: 'Veste de travail', shape: 'veste', fill: '#2f5aa8', tags: ['toile', 'bleu', 'workwear'] },
  { id: 2, name: 'Jupe plissée', shape: 'jupe', fill: '#c9213b', tags: ['fluide', 'rouge', 'classique'] },
  { id: 3, name: 'Jean droit', shape: 'jean', fill: '#4a6c97', tags: ['denim', 'bleu', 'workwear'] },
  { id: 4, name: 'Pull col rond', shape: 'pull', fill: '#c9213b', tags: ['maille', 'rouge', 'décontracté'] },
  { id: 5, name: 'Manteau long', shape: 'manteau', fill: '#a87b4e', tags: ['laine', 'camel', 'classique'] },
  { id: 6, name: 'Chemise en jean', shape: 'chemise', fill: '#6f94bd', tags: ['denim', 'bleu', 'décontracté'] },
  { id: 7, name: 'Robe portefeuille', shape: 'robe', fill: '#1f6b57', tags: ['fluide', 'vert', 'classique'] },
  { id: 8, name: 'T-shirt épais', shape: 'tee', fill: '#efe2c4', tags: ['coton', 'écru', 'décontracté'] },
  { id: 9, name: 'Veste matelassée', shape: 'veste', fill: '#5b6b3a', tags: ['toile', 'vert', 'workwear'] },
  { id: 10, name: 'Gilet boutonné', shape: 'chemise', fill: '#8c2f45', tags: ['maille', 'rouge', 'classique'] },
  { id: 11, name: 'Pull marin', shape: 'pull', fill: '#22406e', tags: ['maille', 'bleu', 'décontracté'] },
];

const TOP = 'M78 34 Q100 50 122 34 L150 46 Q166 54 172 78 L186 158 L160 164 L150 112 L150 208 Q100 216 50 208 L50 112 L40 164 L14 158 L28 78 Q34 54 50 46 Z';
const OUTLINE: Record<Shape, string> = {
  pull: TOP,
  veste: TOP,
  chemise: TOP,
  manteau: 'M80 22 Q100 38 120 22 L146 32 Q160 40 165 62 L178 150 L154 154 L146 100 L154 232 Q100 240 46 232 L54 100 L46 154 L22 150 L35 62 Q40 40 54 32 Z',
  tee: 'M76 40 Q100 60 124 40 L154 50 L184 92 L158 110 L148 98 L148 206 Q100 212 52 206 L52 98 L42 110 L16 92 L46 50 Z',
  jupe: 'M66 48 L134 48 L172 206 Q100 224 28 206 Z',
  jean: 'M60 28 L140 28 L150 226 L112 228 L100 92 L88 228 L50 226 Z',
  robe: 'M74 24 L86 24 Q100 62 114 24 L126 24 L136 70 L126 112 L162 222 Q100 236 38 222 L74 112 L64 70 Z',
};
const DETAIL: Record<Shape, ReactNode> = {
  pull: <><path d="M50 196 Q100 204 150 196M78 34 Q100 58 122 34M42 150 14 145M158 150l28-5" /><path d="M78 74v112m22-108v112m22-116v112" strokeDasharray="7 7" /></>,
  veste: <><path d="M100 45v168M78 34 92 66l8-20 8 20 14-32" /><path d="M62 92h26v26H62zM112 92h26v26h-26zM60 150h30v34H60zM110 150h30v34h-30z" /></>,
  chemise: <><path d="M100 46v166M78 34l10 24 12-12 12 12 10-24" /><path d="M100 74h.1M100 100h.1M100 126h.1M100 152h.1M100 178h.1" strokeWidth="6" /></>,
  manteau: <><path d="M100 40v196M80 22l12 52 8-28 8 28 12-52" /><path d="M58 150h28M114 150h28" /><path d="M90 96h.1M90 122h.1M112 96h.1M112 122h.1" strokeWidth="6" /></>,
  tee: <path d="M76 40 Q100 70 124 40M50 198 Q100 204 150 198M158 104 180 90M42 104 20 90" />,
  jupe: <path d="M64 60 Q100 64 136 60M78 62 58 210M92 63l-10 150M108 63l10 150M122 62l20 148" />,
  jean: <path d="M59 42h82M100 42v50M100 70q-12-4-12-28M64 42q2 18 18 20M136 42q-2 18-18 20M52 214l37 2M148 214l-37 2" />,
  robe: <path d="M74 112q26 8 52 0M86 24q18 60 38 88M114 24Q104 54 96 66M92 116 78 228M110 116l16 112" />,
};

function Garment({ item }: { item: Item }) {
  const id = 'g' + item.id;
  return (
    <svg viewBox="0 0 200 244" role="img" aria-label={`${item.name}, ${item.tags.join(', ')}`}>
      <clipPath id={id}><path d={OUTLINE[item.shape]} /></clipPath>
      <path d={OUTLINE[item.shape]} fill="#0a2230" opacity=".16" transform="translate(7 8)" />
      <path d={OUTLINE[item.shape]} fill={item.fill} />
      <g clipPath={`url(#${id})`}>
        <path d="M118 0h90v250H100q26-120 18-250Z" fill="#0a2230" opacity=".17" />
        <path d="M0 0h62Q44 120 58 250H0Z" fill="#fff" opacity=".13" />
        <g fill="none" stroke="#0a2230" strokeOpacity=".42" strokeWidth="2.2" strokeLinecap="round">{DETAIL[item.shape]}</g>
      </g>
    </svg>
  );
}

export function SwipeDemo() {
  const [weights, setWeights] = useState<Record<string, number>>({});
  const [seen, setSeen] = useState<number[]>([]);
  const [current, setCurrent] = useState<{ item: Item; why: string } | null>({ item: ITEMS[0], why: 'Première carte, votre profil est vide.' });
  const [leaving, setLeaving] = useState(0);
  const [shift, setShift] = useState(0);
  const grab = useRef<number | null>(null);

  const vote = (like: boolean) => {
    if (!current || leaving) return;
    const { item } = current;
    const nextWeights = { ...weights };
    for (const tag of item.tags) nextWeights[tag] = (nextWeights[tag] ?? 0) + (like ? 1 : -0.7);
    const nextSeen = [...seen, item.id];
    const rest = ITEMS.filter(({ id }) => !nextSeen.includes(id));
    const score = ({ tags }: Item) => tags.reduce((sum, tag) => sum + (nextWeights[tag] ?? 0), 0);
    const ranked = [...rest].sort((a, b) => score(b) - score(a));
    // Une carte sur quatre explore un tag encore inconnu, pour ne pas enfermer le profil.
    const fresh = nextSeen.length % 4 === 3 ? rest.find(({ tags }) => tags.some((tag) => !(tag in nextWeights))) : undefined;
    const pick = fresh ?? ranked[0];
    let next: { item: Item; why: string } | null = null;
    if (pick) {
      const liked = pick.tags.filter((tag) => (nextWeights[tag] ?? 0) > 0);
      next = {
        item: pick,
        why: fresh ? `Exploration : vous n’avez pas encore vu « ${pick.tags.find((tag) => !(tag in nextWeights))} ».` : liked.length ? `Proposé car vous aimez : ${liked.join(', ')}.` : 'Rien ne ressort encore, on continue de chercher.',
      };
    }
    setWeights(nextWeights);
    setSeen(nextSeen);
    setLeaving(like ? 1 : -1);
    setTimeout(() => {
      setCurrent(next);
      setLeaving(0);
      setShift(0);
    }, calmMotion() ? 0 : 240);
  };

  const restart = () => {
    setWeights({});
    setSeen([]);
    setCurrent({ item: ITEMS[0], why: 'Première carte, votre profil est vide.' });
  };

  const down = (event: PointerEvent<HTMLDivElement>) => {
    grab.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent) => grab.current !== null && setShift(event.clientX - grab.current);
  const up = () => {
    if (grab.current === null) return;
    grab.current = null;
    if (Math.abs(shift) > 80) vote(shift > 0);
    else setShift(0);
  };

  const profile = useMemo(() => Object.entries(weights).filter(([, w]) => Math.abs(w) > 0.05).sort((a, b) => b[1] - a[1]), [weights]);
  const shown = profile.length > 7 ? [...profile.slice(0, 5), ...profile.slice(-2)] : profile;
  const max = Math.max(1, ...shown.map(([, w]) => Math.abs(w)));
  const x = leaving ? leaving * 460 : shift;

  return (
    <div className="demo swipe">
      <div className="deck">
        <div className="under" aria-hidden="true" />
        {current ? (
          <div
            className="look"
            key={current.item.id}
            data-drag={grab.current !== null}
            style={{ transform: `translateX(${x}px) rotate(${x / 18}deg)`, opacity: leaving ? 0 : 1 }}
            onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          >
            <Garment item={current.item} />
            <p><strong>{current.item.name}</strong><span>{current.item.tags.join(' · ')}</span></p>
          </div>
        ) : (
          <div className="look end">
            <strong>Vous avez tout vu</strong>
            <p>{profile[0]?.[1] > 0 ? `Votre style penche vers : ${profile.slice(0, 3).filter(([, w]) => w > 0).map(([tag]) => tag).join(', ')}.` : 'Rien ne vous a plu cette fois.'}</p>
            <button className="btn" onClick={restart}><Replay /> Recommencer</button>
          </div>
        )}
        {current && (
          <div className="votes">
            <button onClick={() => vote(false)}><Cross /> Passer</button>
            <button className="like" onClick={() => vote(true)}><Heart /> J’aime</button>
          </div>
        )}
      </div>
      <div className="profile">
        <p className="cap">Ce que l’algorithme a compris</p>
        {shown.length ? (
          <ul>
            {shown.map(([tag, weight]) => (
              <li key={tag} data-neg={weight < 0} style={{ '--v': Math.abs(weight) / max }}>
                <span>{tag}</span><i /><b>{weight > 0 ? 'aime' : 'évite'}</b>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty">Faites glisser une carte, ou utilisez les boutons. Le profil se construit à chaque choix.</p>
        )}
        <p className="why" aria-live="polite">{current?.why}</p>
      </div>
    </div>
  );
}
