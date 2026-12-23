# Mahalakshmi D Portfolio (React + Vite)

live link: https://mahalakshmi-portfolio-yiqi.onrender.com
## Run on Windows
1. Install the LTS version of Node.js from https://nodejs.org (keep the default options).
2. Unzip, then in VS Code choose File > Open Folder and pick the folder that contains `package.json`.
3. Open Terminal > New Terminal (PowerShell).
4. `npm install`
5. `npm run dev`, then open http://localhost:5173
6. `npm run build`, then `npm run preview` to check the production build (http://localhost:4173).

If PowerShell blocks npm, run: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## Add your files
Copy them into `public/assets`, then edit `src/data/portfolioData.js`:

    photo:'/assets/photo.jpg', resume:'/assets/resume.pdf'
    {title:'THIRANEX Certificate', image:'/assets/thiranex.jpg'}

Use JPG or PNG for certificates. A project screenshot is the last value in its `p(...)` line; for the four linked projects add `'/assets/name.png'` after the label.
Text, links, skills and internships are all in the same file. The About and Hero paragraphs are in `src/App.jsx`.

## GitHub (install Git first from https://git-scm.com)
Create an empty repository on GitHub, then:

    git init
    git add .
    git commit -m "Create personal portfolio website"
    git branch -M main
    git remote add origin YOUR_GITHUB_REPOSITORY_URL
    git push -u origin main

## Netlify
1. Sign in, choose Add new project > Import from Git > GitHub, and select the repository.
2. Build command `npm run build`, publish directory `dist`. Deploy.
3. Open Forms in the site dashboard, enable form detection, then redeploy.
4. Send a test message on the live site and confirm it appears under Forms.

This is a single page, so unknown addresses show the custom 404 page.
To update later: edit, then `git add .`, `git commit -m "Update"`, `git push`. Netlify redeploys automatically.

## Files
- `index.html`: SEO tags and the hidden form Netlify detects
- `src/App.jsx`: all sections and components
- `src/data/portfolioData.js`: your content
- `src/styles/global.css`: design
- `public/`: favicon, 404 page, redirects, your assets
- `netlify.toml`, `vite.config.js`, `package.json`: configuration
