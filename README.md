# Nikhil Kumar | Developer Portfolio

A responsive portfolio website showcasing my background, selected software projects, technical skills, experience, and contact information. Project case studies are available at individual project pages.

## Built With

- Next.js 15 with the App Router
- React 19 and TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Getting Started

### Requirements

- Node.js 18.18 or later
- npm

### Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production build

```bash
npm run build
npm start
```

## Portfolio Content

- Update personal details and social links in `data/profile.ts` and `data/social.ts`.
- Add or edit project descriptions and case studies in `data/projects.ts`.
- Update skills and experience in `data/skills.ts` and `data/experience.ts`.
- Replace the resume at `public/resume/resume.pdf`.
- Add project screenshots under `public/projects/` and update `components/ProjectMockup.tsx` to display them.

Project detail pages use each project's `slug`, for example `/projects/physics-simulator`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run the configured Next.js lint command |