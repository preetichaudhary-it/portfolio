import { useState } from "react";
import SectionTitle from "./SectionTitle";
import { FiMail, FiMapPin } from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const myEmail = 'preetichaudhary20066@gmail.com';
const inputStyle = 'w-full rounded-lg border border-slate-300 bg-transparent p-4 outline-none focus:border-cyan-500 dark:border-slate-700';

function Contact() {

    const [form, setForm] = useState({ name: '', email: '', message: ''})
    
    function handleChange(event) {
        setForm({ ...form, [event.target.name]: event.target.value })
    }

    function handleSubmit(event) {
        event.preventDefault()
        const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
        const body = encodeURIComponent(`${form.message}\n\nReply to: ${form.email}`)
        window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`
    }

    return (
        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
            <SectionTitle label="CONNECT" title="Get In Touch" />

            <div className="grid gap-10 md:grid-cols-2">
                <div className="space-y-4">
                    <h3 className="text-2xl font-bold">Let's talk about projects or opportunities!</h3>
                    <p className="text-slate-600 dark:text-slate-400">
                        I am open to internships, freelance projects and collaborations.
                    </p>

                    <p>
                        <a 
                            href={`mailto:${myEmail}`} 
                            className="inline-flex items-center gap-2 break-all hover:text-cyan-500"
                        >
                            <FiMail className="h-5.5 w-5.5 shrink-0 text-purple-400"/>
                            {myEmail}
                        </a>
                    </p>

                    <p className="inline-flex items-center gap-2">
                        <FiMapPin className="h-5.5 w-5.5 text-purple-400"/>
                        Mehsana, Gujarat, India
                    </p>

                    <div className="mt-2 flex gap-4 font-semibold text-cyan-500">
                        <a 
                            href="https://linkedin.com/in/preeti-chaudhary3" 
                            target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-2 transition hover:text-purple-400"
                        >
                            <FaLinkedin className="h-5 w-5" />
                            LinkedIn
                        </a>
                        <a 
                            href="https://github.com/preetichaudhary-it" 
                            target="_blank" rel="noreferrer"
                            className="inline-flex items-center gap-2 transition hover:text-purple-400"
                        >
                            <FaGithub className="h-5 w-5" />
                            GitHub
                        </a>
                    </div>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-slate-300 p-8 dark:border-slate-700">
                    <input 
                        name="name" 
                        placeholder="Full Name" 
                        value={form.name} 
                        onChange={handleChange} 
                        required 
                        className={inputStyle} 
                    />
                    <input 
                        name="email" 
                        type="email"
                        placeholder="Email Address" 
                        value={form.email} 
                        onChange={handleChange} 
                        required 
                        className={inputStyle} 
                    />
                    <textarea 
                        name="message" 
                        rows="5"
                        placeholder="Your Message" 
                        value={form.message} 
                        onChange={handleChange} 
                        required 
                        className={inputStyle} 
                    />
                    <button 
                        type="submit"
                        className="w-full cursor-pointer rounded-lg bg-linear-to-r from-purple-500 to-cyan-500 py-4 font-semibold text-white"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    )
  
}

export default Contact;