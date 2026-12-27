import { FiDownload } from "react-icons/fi";

function Resume() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-linear-to-r from-purple-600 to-cyan-600 p-10 text-center text-white md:flex-row md:text-left">
            <div>
                <h2 className="text-3xl font-bold">Download My Resume</h2>
                <p className="mt-2">My education, skills and projects in one place.</p>
            </div>
            <a href="/resume.pdf" download className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-purple-600">
                <FiDownload className="h-7 w-7" />
                Download Resume
            </a>
        </div>
    </section>
  )
}

export default Resume;