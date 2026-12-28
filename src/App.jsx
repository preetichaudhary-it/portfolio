import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Footer from "./components/Footer";

const sections = ['contact'];

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Resume />

      {/* temporary sections */}
      {sections.map((id) => (
        <section key={id} id={id} className="flex min-h-screen scroll-mt-20 items-center justify-center">
          <h2 className="text-3xl font-bold capitalize">{id} section</h2>
        </section>
      ))}

      <Footer />
    </div>
  )
}

export default App;