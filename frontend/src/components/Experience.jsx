import { motion } from "framer-motion";
import { experience } from "../data/portfolioData";

function TimelineContent({ item, isLeft }) {
  return (
    <div className={isLeft ? "md:text-right" : ""}>
      <p className="text-xs font-semibold uppercase tracking-wide text-accent-600 dark:text-accent-400">
        {item.period}
      </p>
      <h3 className="mt-1 font-display font-semibold text-lg">
        {item.role} · <span className="text-slate-500 dark:text-slate-400">{item.org}</span>
      </h3>
      <ul className="mt-3 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
        {item.points.map((point) => (
          <li key={point} className={`flex gap-2 ${isLeft ? "md:flex-row-reverse" : ""}`}>
            <span className="text-accent-500">—</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="timeline" className="bg-slate-50 dark:bg-slate-900/40 py-20">
      <div className="section-container">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          Timeline
        </motion.h2>

        <div className="mt-10 relative">
          {/* vertical line: left edge on mobile, centered on md+ */}
          <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800" />
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 -translate-x-1/2" />

          <div className="space-y-10 md:space-y-16">
            {experience.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.role + item.org}
                  initial={{ opacity: 0, x: isLeft ? -16 : 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-8 md:pl-0 md:grid md:grid-cols-2 md:gap-x-10 md:items-start"
                >
                  {/* dot: mobile */}
                  <span className="md:hidden absolute -left-1.5 top-1.5 h-3 w-3 rounded-full bg-accent-500 ring-4 ring-slate-50 dark:ring-slate-900 z-10" />
                  {/* dot: desktop, centered on line */}
                  <span className="hidden md:block absolute left-1/2 -translate-x-1.5 top-1.5 h-3 w-3 rounded-full bg-accent-500 ring-4 ring-slate-50 dark:ring-slate-900 z-10" />

                  {isLeft ? (
                    <>
                      <TimelineContent item={item} isLeft />
                      <div />
                    </>
                  ) : (
                    <>
                      <div />
                      <TimelineContent item={item} />
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
