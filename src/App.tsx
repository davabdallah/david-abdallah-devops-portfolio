import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { About } from './components/sections/About';
import { Certifications } from './components/sections/Certifications';
import { Contact } from './components/sections/Contact';
import { Expertise } from './components/sections/Expertise';
import { Hero } from './components/sections/Hero';
import { Mentorship } from './components/sections/Mentorship';
import { Projects } from './components/sections/Projects';
import { TechStack } from './components/sections/TechStack';

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-night text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Certifications />
        <TechStack />
        <Mentorship />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
