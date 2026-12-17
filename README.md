# FeedbackHub

Product ideas and bugs can get lost across disconnected notes. This DataArt workshop project gives one browser a searchable feedback board for capturing, reviewing and organizing those reports.

## Features and architecture

React 19 and Vite power a responsive dashboard styled with Tailwind CSS, Inter and Lucide icons. Create, edit or confirm deletion of feedback, track category totals, combine search with filters and choose a session sort order. The form requires a category and up to 500 characters of nonblank text.

- src/App.jsx coordinates hash navigation, filters and dialogs.
- src/components contains the form, cards, statistics, controls and notifications.
- src/hooks/useFeedback.js manages immutable changes and persistence.
- src/data and src/utils define categories, validation and guarded storage.
- src/tests contains Vitest and React Testing Library checks.
- public contains original SVG artwork.

## Development

Use Node 22.12+ or Node 24 with npm. From the repository root run:

```sh
npm install
npm run dev
```

Open the address printed by Vite. Use npm ci for a clean installation from the lockfile. No keys or backend are required.

## Verification and deployment

Run npm run lint for ESLint and npm run test for the automated suite. Run npm run build then npm run preview to check the optimized bundle. For Vercel or Netlify, select Vite, use npm run build and serve dist at the domain root. Hash navigation needs no server rewrites.

## Limitations and future work

Feedback is local to this browser and origin. Twelve examples appear on first use. Deleting all entries leaves an empty board. If storage fails or another tab changes it, copy unsaved changes before reloading. Future improvements could include JSON export, shared accounts and synchronized team boards.
