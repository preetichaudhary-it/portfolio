import Navbar from "./components/Navbar";

const sections = ['home', 'about', 'skills', 'projects', 'contact'];

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950">
      <Navbar />

      {/* temporary sections */}
      {sections.map((id) => (
        <section key={id} id={id} className="flex min-h-screen scroll-mt-20 items-center justify-center">
          <h2 className="text-3xl font-bold capitalize">{id} section</h2>
        </section>
      ))}
    </div>
  )
}

export default App;