import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeProvider';
import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Experience from './sections/Experience';
import Education from './sections/Education';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import GitHubActivity from './sections/GitHubActivity';
import Blogs from './sections/Blogs';
import Contact from './sections/Contact';

function App() {
  return (
    <ThemeProvider>
      {/* Visitors who ask for reduced motion get fades only: transforms are skipped site-wide */}
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen overflow-x-hidden">
          <Navbar />
          <main className="overflow-x-hidden">
            <Hero />
            <Experience />
            <Education />
            <Skills />
            <Projects />
            <Blogs />
            <GitHubActivity />
            <Contact />
          </main>
          <Footer />
        </div>
        <Intro />
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
