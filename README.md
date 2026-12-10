# Webfabrik Jawbouw

A modern, responsive Single Page Application (SPA) built for Webfabrik Jawbouw. 

This project is built using React 18, Vite, TypeScript, and Tailwind CSS. It is designed to be deployed on Netlify, taking advantage of Netlify Serverless Functions for backend integrations (like sending capabilities via Resend).

## 🚀 Tech Stack

- **Frontend Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Routing**: [React Router](https://reactrouter.com/) (v6)
- **SEO & Meta Tags**: `react-helmet-async`
- **Testing**: [Vitest](https://vitest.dev/) & React Testing Library
- **Backend / API**: Netlify Serverless Functions (`netlify/functions/`)
- **Email & Forms**: Resend, React Google reCAPTCHA v3, Validator

## 📦 Getting Started

### Prerequisites
Make sure you have Node.js installed. We recommend using `nvm` (Node Version Manager) to match the version specified in the `.nvmrc` if present.

### Installation

Clone the repository and install the dependencies:

```bash
npm install
```

### Development Scripts

Run the following commands in your terminal to work with the project:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the local Vite development server at `localhost:5173`. |
| `npm run build` | Compiles TypeScript and builds the app for production into `./dist/`. |
| `npm run preview` | Previews the production build locally before deployment. |
| `npm run lint` | Runs ESLint to catch errors and enforce code styles. |
| `npm run test` | Runs the test suite using Vitest. |
| `npm run netlify:dev` | Starts the Netlify CLI local development environment (serves both frontend and functions). |

*Note: For testing Netlify Functions locally alongside the frontend, use `npm run netlify:dev` instead of `npm run dev`.*

## 📂 Project Structure

- `/src/components/`: Reusable React application components.
- `/src/pages/`: React components representing individual routes.
- `/src/layouts/`: Structural components like Headers and Footers.
- `/src/assets/`: Static assets imported by components (e.g., global CSS).
- `/public/`: Public static assets that bypass the module bundler.
- `/netlify/functions/`: Backend serverless endpoints.
- `/dist/`: Production build output directory (generated on build).

## ✉️ Email (Resend)

The contact form is handled by `netlify/functions/contact.ts`, which sends mail through [Resend](https://resend.com).

- **Resend account**: `jawbouw@webfabrik.nl` (created specifically for this site; Resend's free plan allows one domain per account).
- **Sender**: `website@jawbouw.nl`, so the `jawbouw.nl` domain must be verified in that Resend account.
- **Environment variables** (set in the Netlify project `jawbouw`, see `.env.template` for local use):

| Variable | Purpose |
| :--- | :--- |
| `RESEND_API` | Resend API key from the account above. |
| `FORM_TO_EMAIL` | Address that receives contact form submissions. |
| `RECAPTCHA_SECRET_KEY` | Server-side reCAPTCHA v3 secret. |
| `VITE_RECAPTCHA_SITE_KEY` | Public reCAPTCHA v3 site key used by the frontend. |

History: the form used SendGrid (2024) and briefly MailerSend (Oct 2025) before moving to Resend (Nov 2025).

## 🌍 Deployment

This project is configured to be deployed on **Netlify**. 
A `netlify.toml` file is included in the project root to configure the build command (`npm run build`) and the publish directory (`dist`).

Any serverless code placed in `netlify/functions/` will be automatically compiled and deployed as Netlify backend endpoints alongside the static frontend site.

## 📝 License

See the [LICENSE](LICENSE) file for more information.
