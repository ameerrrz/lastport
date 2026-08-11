import { About } from "./components/About";
import { Atmosphere, Spotlight } from "./components/Atmosphere";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export default function App() {
  return (
    <div className="relative min-h-screen font-sans antialiased">
      <Atmosphere />
      <Spotlight />
      <Nav />

      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
