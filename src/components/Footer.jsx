import { FiArrowUp } from "react-icons/fi";

function Footer() {
  return (
    <footer className="border-t border-slate-200 px-4 py-8 dark:border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 md:flex-row md:text-left">
          <div>
            <p>&copy; {new Date().getFullYear()} Preeti Chaudhary. All Rights Reserved.</p>
            <p className="mt-1">Open to software & web development internships.</p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-300 px-4 py-2 font-semibold transition hover:border-cyan-500 hover:text-cyan-500 dark:border-slate-700"
          >
            <FiArrowUp className="h-4 w-4" />
            Back to top
          </button>
        </div>
    </footer>
  )
}

export default Footer;