import SectionTitle from "./SectionTitle";

const education = [
    {
        status: 'CURRENT (2024 - 2028)',
        course: 'BSc IT (Honors)',
        place: 'Ganpat University',
        detail: 'Mehsana, Gujarat, India',
    },
    {
        status: 'COMPLETED (2024)',
        course: 'HSC (Higher Secondary)',
        place: 'Kendriya Vidyalaya AFS Naliya',
        detail: 'Science Stream - Kutch, Gujarat, India',
    },
]

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
        <SectionTitle label="INTRO" title="About Me" />

        <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-4 leading-relaxed text-slate-600 dark:text-slate-400">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Education & Background
                </h3>

                <p>
                    I am a 3rd Year BSc IT (Hons) student at Ganpat University, building
                    a strong foundation in computer science while turning ideas into
                    clean, user-friendly digital experiences.
                </p>

                <p>
                    My interests include Web Development, DBMS, UI/UX design and
                    AI-powered applications. I am eager to contribute to real-world projects 
                    through internships and collaborative opportunities.
                </p>
            </div>

            <div className="space-y-4">
                {education.map((item) => (
                    <div key={item.course} className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
                        <p className="text-sm font-semibold text-purple-500">{item.status}</p>
                        <h4 className="mt-1 text-xl font-bold">{item.course}</h4>
                        <p>{item.place}</p>
                        <p className="text-cyan-500">{item.detail}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  )
}

export default About;