import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Marquee2 from './components/Marquee2';
import SmoothScroll from './components/SmoothScroll';

export default function App() {
  return (
    <div className="relative min-h-screen bg-cream text-ink">
      <Nav />
      <main className="relative">
        <Hero />
        <About />
        <Marquee2 />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
