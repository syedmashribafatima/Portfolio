import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { profile } from "../data/portfolioData";
import { submitContactForm } from "../api";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    try {
      await submitContactForm(form);
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="bg-slate-50 dark:bg-slate-900/40 py-20">
      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          let's build something
        </motion.h2>
        <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">
          Open to internships, collaborations, or just talking about new ideas.
        </p>

        <div className="mt-10 grid gap-10 sm:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 card p-4 hover:border-accent-400 dark:hover:border-accent-600"
            >
              <Mail size={18} className="text-accent-500" />
              <span className="text-sm">xxx</span>
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 card p-4 hover:border-accent-400 dark:hover:border-accent-600"
            >
              <Github size={18} className="text-accent-500" />
              <span className="text-sm">GitHub</span>
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 card p-4 hover:border-accent-400 dark:hover:border-accent-600"
            >
              <Linkedin size={18} className="text-accent-500" />
              <span className="text-sm">LinkedIn</span>
            </a>
          </div>

          <form onSubmit={handleSubmit} className="card p-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent-400"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent-400"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent-400"
              />
            </div>

            <div>
              <label htmlFor="message" className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-accent-400"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-accent-500 hover:bg-accent-600 disabled:opacity-60 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <Send size={16} />
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>

            {status === "success" && (
              <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={16} /> Thanks! Your message has been sent.
              </p>
            )}
            {status === "error" && (
              <p className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                <AlertCircle size={16} /> {errorMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
