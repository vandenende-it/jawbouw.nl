---
name: Webfabrik Jawbouw Development Skill
description: Core architectural rules, best practices, and configuration context for the Jawbouw React application. Read this before modifying any code.
---

# Webfabrik Jawbouw AI Development Guidelines

You are developing for the Webfabrik Jawbouw web application. 

## Key Context
This project appears to have evolved from an Astro starter template (giving rise to vestigial files like `.astro/` or astro ESLint plugins), but it is **currently a pure React Single Page Application (SPA)** built with Vite. Do not generate `.astro` files.

### Technology Stack
- **Core UI**: React 18
- **Language**: TypeScript (strict mode enabled)
- **Bundler**: Vite
- **Styling**: Tailwind CSS
- **Routing**: `react-router-dom` (Version 6)
- **SEO & Head Management**: `react-helmet-async`
- **Testing**: Vitest, `@testing-library/react`, `@testing-library/jest-dom`
- **Backend/Forms**: Netlify Functions (`netlify/functions/`), `resend`, `axios`, `react-google-recaptcha-v3`, `validator`
- **Utility Libraries**: `clsx`, `tailwind-merge`

## Code Conventions & Rules

### 1. TypeScript & React
- **Always use TypeScript**. Write strong types for Props and state.
- **Components must be Functional Components** utilizing modern Hooks.
- **Encapsulate** functionality into smaller, reusable components located in `src/components/`.
- Pages should go into `src/pages/` and be wired up using React Router.
- Structural wraps (headers, footers) belong in `src/layouts/`.

### 2. Styling Strategy
- **Tailwind Only**: Handle almost all styling through Tailwind utility classes.
- Use `clsx` and `tailwind-merge` when composing classes dynamically so overlaps are resolved cleanly. Example: `twMerge(clsx(classes))`.

### 3. SEO Optimization
- You must include SEO considerations when building `src/pages/` components.
- Wrap page heads using the `<Helmet>` component from `react-helmet-async` to emit proper `<title>` and `<meta name="description">` tags.

### 4. API & Backend
- Backend code and endpoints reside in `netlify/functions/`.
- Use Netlify functions to safely execute backend tasks (like sending emails with Resend) so API keys are omitted from the client bundle.
- Call local backend paths from the frontend using `axios` (e.g., `axios.post('/.netlify/functions/email-handler', data)`).

### 5. Testing
- If asked to add logic or components, add an accompanying `.test.tsx` file in `src/test/` or alongside the component.
- Ensure Vite test commands pass when running `npm run test` or `vitest`.

## Execution Workflow
1. Use `read_file` to understand component relationships.
2. Draft edits ensuring correct TypeScript and Tailwind syntax.
3. Don't assume Astro components are needed; assume pure React unless explicitly told otherwise.
