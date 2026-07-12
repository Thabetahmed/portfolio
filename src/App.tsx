import { Header } from './components/layout/Header';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Hero } from './components/sections/Hero';
import { Journey } from './components/sections/Journey';
import { ProfileStrip } from './components/sections/ProfileStrip';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <ProfileStrip />
        <About />
        <Projects />
        <Journey />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
