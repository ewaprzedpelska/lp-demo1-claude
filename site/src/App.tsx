import { global } from './content/pl';
import { Hero } from './sections/Hero';
import { Persona } from './sections/Persona';
import { Journey } from './sections/Journey';
import { NotAlone } from './sections/NotAlone';
import { Help } from './sections/Help';
import { Hypotheses } from './sections/Hypotheses';
import { Sources } from './sections/Sources';
import { Closing } from './sections/Closing';

export default function App() {
  return (
    <>
      <a className="skip" href="#ida">{global.skipToContent}</a>
      <main>
        <Hero />
        <Persona />
        <Journey />
        <NotAlone />
        <Help />
        <Hypotheses />
        <Sources />
        <Closing />
      </main>
      <footer className="site-footer">
        <a href="/hero-lab-2/index.html">Propozycje hero (hero lab) →</a>
      </footer>
    </>
  );
}
