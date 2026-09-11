import { profile } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="section-container py-8 text-center text-xs text-slate-400 dark:text-slate-500">
      © {new Date().getFullYear()} {profile.name}
    </footer>
  );
}
