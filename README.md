# United HVAC — Website Concept

A clean, mobile-first website concept for **United HVAC LLC** in Orlando, Florida. The page brings service information, a simple service process, and contact actions together in one place.

## Highlights

- HVAC service overview and step-by-step service information
- FAQ and contact-focused calls to action
- Responsive navigation and mobile-friendly layout
- Business content and settings organized in `src/constants.ts`

This is a front-end website, not a scheduling or dispatch platform. Verify the business’s current services, service area, contact information, reviews, and legal notices before launch.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. Run `npm run build` to create the production bundle and `npm run preview` to view it.

## Project structure

- `src/constants.ts` — site constants and content
- `src/components/` — hero, services, steps, FAQ, and footer
- `src/index.css` — styles

The repository includes `.env.example` for runtime configuration. Never put live secrets in the repository.