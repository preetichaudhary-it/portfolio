import SectionTitle from "./SectionTitle";

const projects = [
    {
        title: 'Personal Portfolio - Developer Showcase',
        image: '/portfolio.png',
        description: 'A responsive developer portfolio, featuring categorized tech stacks, project showcases, and seamless dark/light mode switching.',
        tags: ['React', 'Tailwind CSS'],
        github: 'https://github.com/preetichaudhary-it/portfolio',
        demo: 'https://github.com/preetichaudhary-it/portfolio',
    },
    {
        title: 'BlogHub - Multiuser Blogging Web Application',
        image: '/bloghub.png',
        description: 'A full-stack multi-user blogging platform featuring user authentication, rich-text editing, image uploads, and role-based admin controls.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Django', 'SQLite'],
        github: 'https://github.com/preetichaudhary-it/bloghub',
        demo: 'https://github.com/preetichaudhary-it/bloghub',
    },
    {
        title: 'DailySpend - Expense Tracker Web Application',
        image: '/expense.png',
        description: 'A responsive personal finance tracker that lets users log, categorize, filter, and search daily income and expenses with real-time balance updates.',
        tags: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
        github: 'https://github.com/preetichaudhary-it/expense-tracker',
        demo: 'https://github.com/preetichaudhary-it/expense-tracker',
    },
]

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <SectionTitle label="PORTFOLIO" title="My Projects" />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
                <div key={project.title} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
                    <img 
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        className="aspect-video w-full object-cover object-top"
                    />

                    <div className="flex grow flex-col p-6">
                        <h3 className="text-xl font-bold">{project.title}</h3>
                        <p className="mt-2 grow text-slate-600 dark:text-slate-400">{project.description}</p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                                <span key={tag} className="rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold text-cyan-600 dark:bg-slate-900 dark:text-cyan-400">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-3 text-center font-semibold">
                            <a href={project.github} className="rounded-lg border border-slate-300 py-2 dark:border-slate-700 hover:border-purple-500">
                                GitHub
                            </a>
                            <a href={project.demo} className="rounded-lg bg-linear-to-r from-purple-500 to-cyan-500 py-2 text-white">
                                Live Demo
                            </a>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </section>
  )
}

export default Projects;