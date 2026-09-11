import { useState } from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import { profile } from "../data/portfolioData";

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="top" className="section-container pt-16 pb-24 sm:pt-24 sm:pb-32">
      <div className="grid gap-10 lg:gap-16 lg:grid-cols-2 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-6xl font-extrabold tracking-tight"
          >
            Hi, I'm {profile.name}
            <span className="block text-slate-500 dark:text-slate-400 mt-2 text-2xl sm:text-3xl font-semibold">
              {profile.tagline}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 max-w-2xl text-base sm:text-lg text-slate-600 dark:text-slate-300"
          >
            {profile.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={profile.resumeUrl}
              target = "_blank" rel = "noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-accent-400/60 hover:bg-accent-500/20 hover:text-accent-700 dark:hover:text-accent-300 hover:shadow-lg hover:shadow-accent-500/20"
            >
              View Resume
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full justify-self-center lg:justify-self-end"
        >
          <div className="relative aspect-square w-full max-w-md mx-auto lg:mx-0 lg:ml-auto rounded-3xl overflow-hidden bg-gradient-to-br from-accent-200 to-accent-500 dark:from-accent-700 dark:to-accent-400 shadow-xl ring-1 ring-black/5 dark:ring-white/10">
            {!photoFailed ? (
              <img
                src={profile.photoUrl}
                alt={profile.name}
                onError={() => setPhotoFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/90">
                <User size={48} strokeWidth={1.5} />
                <span className="text-xs font-medium px-4 text-center">
                  Add your photo at frontend/public/profile-photo.jpg
                </span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
