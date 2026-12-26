import { useMemo, useState } from 'react';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Offer } from './components/Offer';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Matches } from './lib/match';

export default function App() {
  const [matches, setMatches] = useState<string[]>([]);
  return (
    <Matches.Provider value={useMemo(() => new Set(matches), [matches])}>
      <a className="skip" href="#experiences">Aller aux expériences</a>
      <Header />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Offer onMatches={setMatches} />
        <Skills />
        <Education />
      </main>
      <Contact />
    </Matches.Provider>
  );
}
