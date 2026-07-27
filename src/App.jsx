import Navbar from "./components/layout/Navbar";
import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Skills from "./components/skills/Skills";
import Projects from "./components/projects/Projects";
import Contact from "./components/contact/Contact";
import Footer from "./components/layout/Footer";
import Experience from "./components/experience/Experience";
function App() {
  return (
    <div className="min-h-screen bg-[#050B1F] text-white overflow-x-hidden">

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* About */}
      <About />

      {/* Skills */}
      <Skills />

      {/* Experience */}
      <Experience />

      {/* Projects */}
      <Projects />

      {/* Contact */}
       <Contact />

      {/* Footer */}
       <Footer /> 

    </div>
  );
}

export default App;