import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react"; 

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

function Navbar() {
    const [isDark, setIsDark] = useState(true)

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark)
    }, [isDark])

    return (
        <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white text-slate-900 dark:border-slate-800 dark:bg-slate-950 dark:text-white">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
                <a href="#home" className="text-2xl font-bold">
                    Preeti Chaudhary
                </a>
                
                <ul className="order-last flex w-full justify-center gap-6 md:order-none md:w-auto">
                    {links.map((link) => (
                        <li key={link}>
                            <a href={`#${link.toLowerCase()}`} className="hover:text-cyan-500">
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
                 
                <button
                    onClick={() => setIsDark(!isDark)}
                    className="cursor-pointer rounded-full border border-slate-300 px-3 py-2 dark:border-slate-700"
                    aria-label="Change theme"
                >
                    {isDark ? <Moon size={20}/> : <Sun size={20}/>}
                </button>
            </div>
        </nav>
    )
}

export default Navbar;