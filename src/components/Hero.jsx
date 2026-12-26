import { ArrowRight, Mail } from "lucide-react";

function Hero() {
  return (
    <section
        id="home"
        className="mx-auto flex min-h-[85vh] max-w-6xl scroll-mt-20 flex-col items-center justify-center gap-12 px-6 py-12 md:flex-row"
    >
        {/* Photo with gradient border */}
        <div className="flex justify-center md:w-1/2">
            <div className="rounded-2xl bg-linear-to-br from-purple-500 to-cyan-400 p-1.5 shadow-2xl shadow-purple-500/40">
                <img 
                    src="/profile.jpeg"
                    alt="Preeti Chaudhary"
                    className="h-64 w-64 rounded-2xl object-cover md:h-80 md:w-80"
                />
            </div>
        </div>

        {/* Introduction */}
        <div className="text-center md:w-1/2 md:text-left">
            <p className="font-semibold tracking-widest text-cyan-500">HELLO, I'M</p>
            
            <h1 className="mt-3 text-4xl font-extrabold md:text-6xl">
                Preeti Chaudhary
            </h1>

            <h2 className="mt-4 bg-linear-to-r from-purple-500 to-cyan-500 bg-clip-text text-xl font-medium text-transparent md:text-2xl">
                3rd Year BSc IT (Honors) Student | Aspiring Web Developer & Tech Enthusiast
            </h2>

            <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-400">
                A passionate 3rd Year BSc IT (Hons) student at Ganpat University, 
                exploring web development, database management, and UI/UX design while
                staying curious about new technology.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
                <a
                    href="#projects"
                    className="rounded-lg bg-linear-to-r from-purple-500 to-cyan-500 px-6 py-3 font-semibold text-white transition hover:scale-105 flex items-center gap-2"
                >
                    View Projects
                    <ArrowRight size={20} strokeWidth={2} />
                </a>
                <a
                    href="#contact"
                    className="rounded-lg border border-slate-300 px-6 py-3 font-semibold transition hover:border-cyan-500 dark:border-slate-700 flex items-center gap-2"
                >
                    Contact Me
                    <Mail size={20} strokeWidth={2} />
                </a>
            </div>
        </div>
    </section>
  )
}

export default Hero;