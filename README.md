# David Abdallah DevOps Portfolio

Production-ready single-page portfolio website for **David Abdallah**, Senior Cloud & DevOps Technical Lead.

Built for recruiters, hiring managers, and freelance clients who need a clear view of cloud leadership, DevOps delivery, platform engineering, security, observability, and FinOps experience.

## Tech Stack

- React
- Vite
- TypeScript
- TailwindCSS
- Framer Motion
- Lucide React icons
- Vercel deployment config
- GitHub Actions CI workflow

## Project Structure

```text
.
├── .github/workflows/ci.yml
├── public/
│   ├── David-Abdallah-CV.pdf
│   ├── favicon.svg
│   ├── og-image.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── scripts/
│   └── create-cv-pdf.mjs
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   ├── About.tsx
│   │   │   ├── Certifications.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Expertise.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Mentorship.tsx
│   │   │   ├── Projects.tsx
│   │   │   └── TechStack.tsx
│   │   └── ui/
│   │       ├── Badge.tsx
│   │       ├── ButtonLink.tsx
│   │       ├── CloudScene.tsx
│   │       ├── PlatformDiagram.tsx
│   │       ├── Reveal.tsx
│   │       └── SectionHeading.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── hooks/
│   │   └── useActiveSection.ts
│   ├── utils/
│   │   ├── animations.ts
│   │   └── cn.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── .nvmrc
├── vercel.json
└── vite.config.ts
```

## Local Setup

Use Node.js 20+ and npm 10+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```bash
http://localhost:5173
```

## Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Lint

```bash
npm run lint
```

## Update Portfolio Content

Most editable portfolio content is centralized here:

```bash
src/data/portfolio.ts
```

Update these before launching:

- `email`
- `githubUrl`
- `linkedinUrl`
- `cvUrl`
- project impact wording
- certificate details
- sitemap and Open Graph URL if using a custom domain

## Replace or Regenerate CV

The current repo includes a lightweight generated PDF so the **Download CV** button works immediately.

To regenerate the placeholder:

```bash
npm run generate:cv
```

To use a final resume, replace:

```bash
public/David-Abdallah-CV.pdf
```

## GitHub Setup

### 1. Initialize Git

This repository is already initialized locally. If starting from scratch:

```bash
git init
git branch -M main
git add .
git commit -m "Initial DevOps portfolio website"
```

### 2. Create a GitHub Repository

1. Go to [GitHub](https://github.com).
2. Click **New repository**.
3. Name it, for example:

```bash
david-abdallah-devops-portfolio
```

4. Keep it public or private.
5. Do not initialize with README, `.gitignore`, or license if pushing this existing repo.
6. Click **Create repository**.

### 3. Connect Local Repo to GitHub

Replace `YOUR_USERNAME` with your GitHub username:

```bash
git remote add origin https://github.com/YOUR_USERNAME/david-abdallah-devops-portfolio.git
git branch -M main
git push -u origin main
```

If you use SSH:

```bash
git remote add origin git@github.com:YOUR_USERNAME/david-abdallah-devops-portfolio.git
git branch -M main
git push -u origin main
```

## Vercel Deployment

### Option A: Deploy from Vercel Dashboard

1. Go to [Vercel](https://vercel.com).
2. Click **Add New Project**.
3. Import the GitHub repository.
4. Vercel should detect **Vite** automatically.
5. Confirm these settings:

```text
Framework Preset: Vite
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

6. Click **Deploy**.

### Option B: Deploy with Vercel CLI

Install Vercel CLI:

```bash
npm install -g vercel
```

Login:

```bash
vercel login
```

Deploy preview:

```bash
vercel
```

Deploy production:

```bash
vercel --prod
```

## Trigger a New Deployment

After Vercel is connected to GitHub, every push to `main` triggers a production deployment unless you change the project settings.

```bash
git add .
git commit -m "Update portfolio content"
git push
```

## GitHub Actions CI

This repo includes an optional CI workflow:

```bash
.github/workflows/ci.yml
```

It runs on pushes and pull requests to `main`:

```text
npm install
npm run lint
npm run build
```

## Vercel Configuration

The `vercel.json` file defines:

- Vite framework
- install command
- build command
- output directory
- SPA rewrite fallback
- immutable caching for built assets

## Deployment Troubleshooting

### Build fails because dependencies are missing

Run:

```bash
npm install
npm run build
```

Commit `package.json` changes before redeploying.

### Vercel uses the wrong build settings

Set these manually in Vercel project settings:

```text
Install Command: npm install
Build Command: npm run build
Output Directory: dist
```

### Page refresh returns 404

The included `vercel.json` rewrite sends all routes to `index.html`. Make sure `vercel.json` is committed and redeploy.

### CV download returns 404

Confirm the file exists:

```bash
public/David-Abdallah-CV.pdf
```

Then rebuild and redeploy.

### SEO image or sitemap points to the wrong domain

Update:

```bash
index.html
public/sitemap.xml
public/robots.txt
```

Replace `https://davidabdallah.dev` with the final domain.

## Useful Commands

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
git add .
git commit -m "Initial DevOps portfolio website"
git push -u origin main
vercel
vercel --prod
```
