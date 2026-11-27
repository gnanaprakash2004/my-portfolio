# Gnana Prakash Pragada - Portfolio

A premium responsive developer portfolio built with React, Vite, Framer Motion, and Lucide icons.

## Features

- Dark/light themes
- Responsive navigation and sticky progress indicator
- Animated role rotation, counters, cards, and page sections
- Centralized portfolio content
- Configurable project and social links
- Validated EmailJS contact form
- Custom project details modal and 404-ready SPA routing
- SEO metadata and accessible controls

## Setup

```bash
npm install
npm run dev
```

Create a `.env` file from `.env.example` and add your EmailJS service ID, template ID, and public key.

Place the user's actual resume at `public/assets/resume.pdf`. The filename used for downloads is `Gnana-Prakash-Pragada-Resume.pdf`.

Configure portfolio URLs and content in `src/data/portfolioData.js`.

## Build

```bash
npm run build
npm run preview
```

## GitHub

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u main
```

Create a repository on GitHub, copy its HTTPS or SSH URL, and replace `YOUR_GITHUB_REPOSITORY_URL`. Never commit `.env` or EmailJS private credentials.

## Vercel

1. Import the GitHub repository at <https://vercel.com/>.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Add the three `VITE_EMAILJS_*` environment variables.
6. Deploy and verify the URL.

The included `public/_redirects` supports Netlify SPA routing.

## Netlify

1. Import the repository at <https://netlify.com/>.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Add the three `VITE_EMAILJS_*` environment variables.
5. Deploy and verify the URL.

## Custom Domain

Purchase a domain from a registrar, then add it in Vercel or Netlify domain settings. Create the DNS records shown by the platform, typically `A` or `ALIAS` for the apex domain and `CNAME` for `www`. Wait for verification, then enable automatic HTTPS and redirect `www` to the apex or vice versa.
