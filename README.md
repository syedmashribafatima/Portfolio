# Portfolio Site

A fully static portfolio site for a college engineering student, built with React (Vite) and Tailwind CSS. Modern, responsive design with dark/light mode and smooth animations (Framer Motion). No backend or database — projects, skills, and everything else are just data in the code, and the contact form is handled by Formspree.

## Structure

```
portfolio-mern/
└── frontend/
    └── src/
        ├── components/   Navbar, Hero, About, Skills, Projects, Experience, Education, Contact, Footer
        ├── data/portfolioData.js   <- YOUR CONTENT GOES HERE (profile, skills, projects, experience, education)
        ├── api.js         Sends the contact form to Formspree
        └── App.jsx
```

## 1. Prerequisites

- Node.js 18+

## 2. Set up the contact form (Formspree)

1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Create a new form — Formspree gives you a form ID (the part after `/f/` in the endpoint it shows you).
3. In `frontend/`, copy the env file and paste your ID in:
   ```bash
   cd frontend
   cp .env.example .env
   ```
   Edit `.env`:
   ```
   VITE_FORMSPREE_ID=your_form_id
   ```

Submissions will land in your Formspree dashboard and get emailed to the address you signed up with. The free tier covers 50 submissions/month, which is plenty for a portfolio.

## 3. Run it locally

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

If you skip the Formspree setup, the whole site still works fine — submitting the contact form will just show a clear error asking you to configure it.

## 4. Make it yours

1. **Personal info, skills, experience, education, projects** — edit `frontend/src/data/portfolioData.js`. Every field is clearly marked as placeholder content, including a dedicated `projects` array with title, description, tech tags, and links.
2. **Resume** — drop your PDF into `frontend/public/resume.pdf` (the Hero button already links to `/resume.pdf`).
3. **Colors** — the accent color is defined in `frontend/tailwind.config.js` under `theme.extend.colors.accent`. Swap the hex values to match your brand.
4. **Fonts** — currently Inter (body) + Sora (headings), loaded from Google Fonts in `frontend/index.html`.
5. **Photo** — replace the initials avatar in `About.jsx` with an `<img>` tag once you have a headshot.

## 5. Build for production

```bash
cd frontend
npm run build
```

This outputs static files to `frontend/dist` — plain HTML/CSS/JS, no server required.

## 6. Deploy

Since this is a static site, you can deploy it for free on:

- **Vercel** — import the repo, set the root directory to `frontend`, done.
- **Netlify** — same idea: root directory `frontend`, build command `npm run build`, publish directory `dist`.
- **GitHub Pages** — run `npm run build` and push the contents of `frontend/dist` to a `gh-pages` branch (or use the `gh-pages` npm package).

Whichever host you pick, remember to set the `VITE_FORMSPREE_ID` environment variable there too (not just in your local `.env`), so the deployed contact form works.
