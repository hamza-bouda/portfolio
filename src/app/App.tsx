import { Contact } from './components/Contact';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Path } from './components/Path';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <>
      <a className="skip" href="#projets">Aller aux projets</a>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Projects />
        <Path />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
