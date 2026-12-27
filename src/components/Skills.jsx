import SectionTitle from "./SectionTitle";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaJava, FaGithub, FaGitAlt, } from 'react-icons/fa';
import { FiDatabase, FiMessageCircle, FiMonitor, FiTool, } from 'react-icons/fi';
import { SiC, SiMongodb, SiMysql } from 'react-icons/si';

const groups = [
    {
        title: 'Frontend',
        icon: FiMonitor,
        skills: [
            { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500' },
            { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-500' },
            { name: 'JavaScript', icon: FaJs, color: 'text-yellow-400' },
            { name: 'React', icon: FaReact, color: 'text-cyan-400' },
        ],
    },
    {
        title: 'Languages',
        icon: FiMessageCircle,
        skills: [
            { name: 'C', icon: SiC, color: 'text-indigo-400' },
            { name: 'Java', icon: FaJava, color: 'text-orange-400' },
            { name: 'Python', icon: FaPython, color: 'text-sky-500' },
        ],
    },
    {
        title: 'Database',
        icon: FiDatabase,
        skills: [
            { name: 'MySQL', icon: SiMysql, color: 'text-sky-600' },
            { name: 'MongoDB', icon: SiMongodb, color: 'text-green-500' },
        ],
    },
    {
        title: 'Tools & Version Control',
        icon: FiTool,
        skills: [
            { name: 'Git', icon: FaGitAlt, color: 'text-red-500' },
            { name: 'GitHub', icon: FaGithub, color: 'text-slate-900 dark:text-white' },
        ],
    },
]

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <SectionTitle label="COMPETENCE" title="My Tech Stack" />

        <div className="grid gap-6 md:grid-cols-2">
            {groups.map((group) => (
                <div
                    key={group.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900/50"
                >
                    <h3 className="flex items-center gap-3 font-bold tracking-wide text-purple-500 uppercase">
                        <group.icon className="shrink-0 text-2xl" />
                        {group.title}
                    </h3>

                    <ul className="mt-5 flex flex-wrap gap-3">
                        {group.skills.map((skill) => (
                            <li
                                key={skill.name}
                                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-lg shadow-cyan-500/10 transition hover:-translate-y-1 hover:border-purple-500 dark:border-slate-700 dark:bg-slate-900"
                            >
                                <skill.icon className={`text-2xl ${skill.color}`} />
                                {skill.name}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </section>
  )
}

export default Skills;