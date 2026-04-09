# Hakille Landing

Landing site for Hakille, built with Vite, React, TypeScript, and Tailwind CSS.

## Overview

This repository contains the public-facing Hakille website. It includes:

- a homepage focused on Hakille's AGI vision
- dedicated pages for intelligence, applications, Africa, research, and AGI
- company pages such as about, partners, publications, careers, and contact
- model overview and case-study pages
- legal pages for terms, privacy, and security
- Vercel-ready SPA deployment configuration

## Tech Stack

- Vite
- React 18
- TypeScript
- React Router
- Tailwind CSS
- Framer Motion
- Firebase client SDK

## Requirements

- Node.js 20+ recommended
- npm

## Local Development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Environment Variables

Copy `.env.example` to `.env` and set the values required by your environment.

Firebase variables used by the app:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Other variables present in `.env.example` can be kept if they are still used by your deployment workflow.

## Project Structure

```text
src/
  components/         Shared UI and common animated components
  pages/Landing/      Public pages and landing-specific sections
  routes/             Application route configuration
  lib/                External service setup such as Firebase
public/
  images/             Static site imagery
vercel.json           Vercel build and SPA rewrite config
```

## Deployment

### GitHub

This project is intended to be pushed to:

- `https://github.com/hakille-Technologie/hakille-landing.git`

Example push flow:

```bash
git branch -M main
git push -u origin main
```

### Vercel

The project already includes:

- `vercel.json`
- an existing local `.vercel/project.json` link
- SPA rewrites to route all requests through `index.html`

Production build settings:

- install command: `npm install`
- build command: `npm run build`
- output directory: `dist`

If the repository is connected to Vercel, pushes to the tracked branch can trigger deployments automatically.

## Notes

- The current app builds successfully with `npm run build`.
- Keep `dist/` as generated build output only.
