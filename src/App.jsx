import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Experience from './components/Experience';
import ProjectGallery from './components/ProjectGallery';
import LogicGames from './components/LogicGames';
import Skills from './components/Skills';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import ScrollProgress from './components/ScrollProgress';

function App() {
  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white selection:bg-neonCyan selection:text-black">
      <Cursor />
      <ScrollProgress />
      <Hero />
      <AboutMe />
      <Experience />
      <ProjectGallery />
      <LogicGames />
      <Skills />
      <Roadmap />
      <Footer />
    </div>
  );
}

export default App;
