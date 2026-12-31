<div align="center" title="Time took to code the portfolio.">

[![wakatime](https://wakatime.com/badge/user/20baa14b-89a3-4e46-acd9-e4abaeefd2fe/project/f1b84ecb-0e50-4497-b6da-9c208332ea36.svg?style=for-the-badge)](https://wakatime.com/badge/user/20baa14b-89a3-4e46-acd9-e4abaeefd2fe/project/f1b84ecb-0e50-4497-b6da-9c208332ea36)

</div>

# A Portfolio Website

This repository contains my  personal portfolio website. It is a responsive single page React application presenting an introduction, technical skills, selected projects, contact links, and supporting pages.

The application uses Vite and React, React Router for navigation, and GitHub Pages for static hosting.

## Technology stack

- React 19 and React DOM
- React Router DOM 7
- Vite 7
- Plain CSS (`src/styles` and styles beside components/pages)
- ESLint 9
- GitHub Actions and GitHub Pages

## Requirements

- Node.js 22 or a compatible modern Node.js LTS release
- npm and Git

## Run locally

From the repository root:

```bash
npm ci
npm run dev
```

Vite normally serves the app at `http://localhost:5173`. The development server supports hot module replacement.

Available commands:

```bash
npm run dev       # Start the development server
npm start         # Alias for npm run dev
npm run lint      # Run ESLint
npm run build     # Create the production build in dist/
npm run preview   # Serve the generated production build locally
```

## Application architecture

`src/main.jsx` is the entry point. It mounts React, wraps the application in `BrowserRouter`, and defines these routes:

| Path           | Page                                |
| -------------- | ----------------------------------- |
| `/`            | Portfolio home page (`src/App.jsx`) |
| `/about`       | About page                          |
| `/project`     | Projects page                       |
| `/worst`       | Worst page                          |
| any other path | Not-found page                      |

The home page composes `Home`, `Skill`, `Project`, and `Footer`; the site-wide `Navbar` is rendered by `main.jsx` outside the route elements.

```text
src/
├── main.jsx                 # React bootstrap and route definitions
├── App.jsx                  # Home page composition
├── pages/                   # Route-level page components
├── components/              # Reusable UI components
├── data/                    # Portfolio content and external URLs
├── assets/                  # Imported icons and static assets
└── styles/                  # Global and application-level CSS
public/                      # Directly served files, such as logo/favicon
```

Project cards and profile links are data-driven. Update `src/data/projects.js` for project entries and `src/data/constants.js` for shared external URLs.

## Deployment

`.github/workflows/deploy.yml` deploys automatically on every push to `main`:

1. GitHub Actions checks out the repository and sets up Node.js 22.
2. Dependencies are installed with `npm ci`.
3. `npm run build` generates `dist/`.
4. `dist/` is published to the `github-pages` branch using `peaceiris/actions-gh-pages`.

GitHub Pages must be configured to use the `github-pages` branch as its source. Vite currently has `base: '/'`, which is correct for a user site served at the root domain. If the site moves to a project-page URL, update `base` in `vite.config.js` to the repository path.

After a change, commit and push to `main`:

```bash
git add .
git commit -m "Describe the change"
git push origin main
```

Check the deployment result in the repository's **Actions** tab.

## Development notes

- Use `npm ci` for reproducible installs and commit `package-lock.json` when dependencies change.
- Keep reusable content in `src/data` instead of duplicating it in components.
- Add routes in `src/main.jsx` and create the corresponding page component.
- Put imported images/icons in `src/assets`; put files needing stable public URLs in `public`.
- Verify both live and repository URLs when adding or renaming a project in `src/data/projects.js`.
- No test suite is currently configured. Run `npm run lint` and `npm run build` before merging.
- This is a client-side routed static site, so verify direct navigation and refreshes on nested paths after deployment. If GitHub Pages returns 404s for refreshed nested routes, add a Pages-compatible SPA fallback or adjust the hosting strategy.
- The current build does not require environment variables. Never commit secrets.
- When code pushed to the `main` branch then automatically workflow creates an new branch named `github-pages` and deploy that on Vercel.

## Typical change workflow

1. Create a branch from `main`.
2. Start the app with `npm run dev`.
3. Update the relevant page, component, data, or style file.
4. Run `npm run lint` and `npm run build`.
5. Use `npm run preview` to review production behavior when needed.
6. Push the branch and merge to `main` when ready to deploy.
