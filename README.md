# SkillKwiz Website

Responsive SkillKwiz marketing and assessment demo built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Requirements

- Node.js 22.x (Node.js 20.0 or later is supported by the current Next.js release)
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>.

## Checks and production run

```bash
npm run lint
npm run build
npm start
```

The production server runs at <http://localhost:3000> by default.

## Routes

- `/` — Home page, four-slide banner, feature sections, overview video, and demo sign-in/sign-up.
- `/about` — Company information and the about video.
- `/services` — Front-end demo workflows for employee and employer assessment requests.
- `/blog` — Article cards that link to the SkillKwiz website.
- `/resources` — Downloadable overview and sample assessment report.

## Demo behavior and environment

This repository contains a front-end demonstration. It has no API, database, or real authentication service. Sign-in, sign-up, assessment forms, scheduling, and employer profile edits are client-side demonstrations; they do not send or persist personal data. The downloadable candidate report contains sample data only.

No environment variables are required. `.env.example` is present as a safe placeholder and contains no credentials.

## Deploy to Vercel

Import the intended GitHub repository into Vercel and use the Next.js framework preset. Keep the project root as the Root Directory, leave the build command as `npm run build`, and leave the output directory at its default. No environment variables are required for the current demo. Vercel will install from `package-lock.json`.
