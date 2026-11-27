# Gnana Prakash Pragada — Developer Portfolio

A responsive React + Vite portfolio featuring a lightweight canvas particle background, GSAP/ScrollTrigger motion, and centralized profile content.

## Run locally

```bash
npm install
npm run dev
```

Create `.env` from `.env.example` if you want to send contact messages through EmailJS. Without those values, the form prepares an email using the visitor's default mail app.

```bash
cp .env.example .env
```

On PowerShell, use `Copy-Item .env.example .env`.

The `VITE_EMAILJS_*` values are included in the client bundle at build time. Use only EmailJS's intended public key here; never put private server credentials or unrelated API secrets in `VITE_*` variables.

## Content and assets

- Edit profile details, skills, experience, projects, achievements, and certifications in `src/data/portfolioData.js`.
- The existing profile photo is `public/assets/profile.jpg`.
- Project repository and live-demo links are blank until real URLs are provided; add verified links in the project data.
- Add the actual resume at `public/assets/resume.pdf` and set `personal.resume` before enabling the download button.

## Production build

```bash
npm run lint
npm run build
npm run preview
```

The Vite production output is `dist/`.

## Publish this existing repository to GitHub

This project already has Git history. Check it before committing or adding a remote:

```bash
git status --short
git branch --show-current
git remote -v
```

Create an empty GitHub repository (do not initialize it with another README or license). Stage and commit only the changes you intend to publish:

```bash
git add .
git status --short
git commit -m "Update developer portfolio"
```

If `git remote -v` shows an existing `origin`, keep it and push the current branch:

```bash
git push -u origin main
```

If there is no remote, add the URL of the repository you created, then push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace the two uppercase values with your GitHub username and repository name. If your current branch is not `main`, use the branch shown by `git branch --show-current`. Do not reinitialize the repository, replace an existing remote, or force-push.

## Deploy on Vercel

1. Push the existing repository to GitHub using the safe steps above.
2. Sign in at <https://vercel.com/>, choose **Add New → Project**, and import the repository.
3. Use the Vite settings: install `npm install`, build `npm run build`, output directory `dist`.
4. If EmailJS sending is configured, add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` under the project's Environment Variables, then redeploy. The form retains its mail-app fallback when they are not set.
5. Deploy, open the Vercel-generated URL, and test the hero, section navigation, project details, contact links, and contact form.

This is a single-page site with in-page navigation and no client-side route paths, so it does not need a `vercel.json` rewrite. No public deployment URL is claimed until Vercel completes a deployment.

The `public/_redirects` file is retained for Netlify hosting; Vercel does not use it.
