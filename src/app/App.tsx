import { useMemo, useState } from 'react';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Works } from './components/Works';
import { Matches } from './lib/match';

export default function App() {
  const [matches, setMatches] = useState<string[]>([]);
  return (
    <Matches.Provider value={useMemo(() => new Set(matches), [matches])}>
      <a className="skip" href="#travaux">Aller aux travaux</a>
      <Header />
      <main>
        <Hero />
        <Works matches={matches} onMatches={setMatches} />
        <Experience />
        <Projects />
        <Skills />
        <Education />
      </main>
      <Contact />
    </Matches.Provider>
  );
}
