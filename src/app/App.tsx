import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Profile } from './components/Profile';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export default function App() {
  return (
    <>
      <a className="skip" href="#profil">Aller au profil</a>
      <Header />
      <main>
        <Hero />
        <Profile />
        <Skills />
        <Experience />
        <Projects />
        <Education />
      </main>
      <Contact />
    </>
  );
}
