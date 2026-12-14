# Vignesh K — Portfolio

React + Vite + Tailwind CSS + Lucide icons. Dark/light mode, typing headline, project filter, scroll reveal, validated contact form.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Build and preview
```bash
npm run build      # outputs to dist/
npm run preview
```

## Edit your content
Everything lives in **`src/data/portfolio.js`**:
- `profile`: intro text, email (empty = hidden), GitHub, LinkedIn, optional `formEndpoint`
- `skills`: add or remove skills per category
- `projects`: copy a block to add a project (set `category`, `github`, `live`, `image`)
- `experience` / `education`: replace the placeholder bullet points with your real responsibilities

New project categories: add the name to `projectCategories` and use it in the project's `category`.

**Project screenshots:** put images in `public/images/` and set `image: "/images/your-file.png"`.

**Resume:** replace `public/resume.pdf` with your real resume (keep the file name).

**Contact form:** it validates name, email and message. To receive messages:
1. Easiest: set `email` in `profile`; the form opens the visitor's email app.
2. Or create a free form at https://formspree.io and paste its URL into `formEndpoint`.

## Deploy
**Vercel:** push to GitHub, import the repo at vercel.com. Framework: Vite (auto-detected), build `npm run build`, output `dist`.

**Netlify:** import the repo, build command `npm run build`, publish directory `dist`.

**GitHub Pages:** in `vite.config.js` add `base: "/<repo-name>/"`, run `npm run build`, then publish the `dist` folder (for example with the `gh-pages` package).

## Structure
```
public/            resume.pdf, images/
src/data/          portfolio.js  (all content)
src/components/    Navbar, Hero, About, Skills, Projects, ProjectCard, Experience, Education, Resume, Contact, Footer, BackToTop, Reveal, SectionTitle
src/hooks/         useTheme, useTyping
```
# Portfolio
