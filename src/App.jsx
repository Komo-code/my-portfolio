import Navbar from "./components/navbar";
import Footer from "./components/footer";

import Home from "./pages/home";
import About from "./pages/about";
import Projects from "./pages/projects";
import Contact from "./pages/contact";

function App() {
  return (
    <div className="bg-white text-gray-800">
      {/* Navbar at the top */}
      <Navbar />

      {/* Each section */}
      <section id="home">
        <Home />
      </section>

      <section id="about" className="scroll-mt-20">
        <About />
      </section>

      <section id="projects" className="scroll-mt-20">
        <Projects />
      </section>

      <section id="contact" className="scroll-mt-20">
        <Contact />
      </section>

      {/* Footer at the bottom */}
      <Footer />
    </div>
  );
}

export default App;
