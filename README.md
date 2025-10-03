# Adam Yaghmour — Resume Site (Vite + React + Tailwind)

This is a print-friendly, dark-mode resume website built with React + Tailwind.
It includes sections for Summary, Education, Projects, Extracurriculars, Skills, and Contact.

## Quick Start (Local Dev)
1) Install Node.js 18+ from https://nodejs.org
2) Open a terminal in this folder and run:
   ```bash
   npm install
   npm run dev
   ```
3) Open the shown local URL in your browser.

## Edit Your Info
Open `src/App.jsx` and edit the `DATA` object at the top (name, summary, education, projects, etc.).

## Deploy to Vercel (GitHub web UI, no CLI required)
1) Create a new repo on GitHub (https://github.com/new). Name it for example: `adam-resume`.
2) Click **Add file > Upload files** and drag all the files from this folder (not the zip) into GitHub. Commit.
3) Go to https://vercel.com → **Continue with GitHub** → Import your repo → **Deploy**.
4) You’ll get a URL like `https://adam-resume.vercel.app`.
5) Add your custom domain in Vercel → Project → Settings → Domains. Follow the DNS instructions it shows.

## Build for Production (optional)
```bash
npm run build
npm run preview
```

Enjoy!
