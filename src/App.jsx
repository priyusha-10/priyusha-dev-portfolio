import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Certifications />
        {/* Projects Component to be added if needed, skipping for now as per resume data mainly */}
        <Contact />
      </main>
      
      <footer style={{textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)', fontSize: '0.8rem'}}>
        <p>Designed & Built by Priyusha Chigurupati</p>
      </footer>
    </div>
  )
}

export default App
