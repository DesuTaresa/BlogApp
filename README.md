# Verdant Journal — Modern Editorial Blog Application

A responsive editorial blogging platform built with **React**, **Vite**, **React Router DOM**, and **CSS3**, powered by the **JSONPlaceholder API**.

## Features

- **Editorial Feed (`/`):** Fetches blog posts dynamically from JSONPlaceholder with `useEffect` and `useState`, featuring animated loading skeletons, error recovery with retry, empty states, and real-time search across titles, content, and authors.
- **Article Reader (`/posts/:id`):** Uses `useParams` to load and display complete article content, reading time estimates, author details, previous/next navigation, and dedicated handling for invalid IDs, 404 responses, and API errors.
- **Publish Story Form (`/create`):** Controlled inputs (`title`, `author`, `content`) with per-field validation on blur, change, and submit, character counters, `POST` submission handling, immediate local state update via React Context, and automatic redirect back to the homepage with confirmation feedback.
- **About & Custom 404 (`/about`, `*`):** Dedicated publication overview page and a custom 404 page showing the unmatched route with quick navigation back home.
- **Shared Responsive Layout:** Sticky header navigation with active `NavLink` highlighting, accessible keyboard/mobile drawer navigation, scroll-to-top on route transitions, and a multi-column responsive footer.

## Tech Stack

- **React 19** (`useState`, `useEffect`, `useMemo`, `useRef`, `useContext`)
- **Vite 8**
- **React Router DOM 7**
- **JavaScript (ES Modules)**
- **CSS3** (custom properties, responsive CSS Grid/Flexbox, reduced-motion support)
- **JSONPlaceholder API** (`https://jsonplaceholder.typicode.com/posts`)

## Project Structure

```text
BlogApp/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Footer.css
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   ├── Navbar.css
│   │   ├── Navbar.jsx
│   │   ├── PostCard.css
│   │   ├── PostCard.jsx
│   │   ├── StatusPanel.css
│   │   └── StatusPanel.jsx
│   ├── context/
│   │   ├── PostsProvider.jsx
│   │   └── postsContextValue.js
│   ├── hooks/
│   │   └── useDocumentTitle.js
│   ├── pages/
│   │   ├── AboutPage.css
│   │   ├── AboutPage.jsx
│   │   ├── CreatePostPage.css
│   │   ├── CreatePostPage.jsx
│   │   ├── HomePage.css
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── PostDetailsPage.css
│   │   └── PostDetailsPage.jsx
│   ├── services/
│   │   └── postsApi.js
│   ├── styles/
│   │   └── global.css
│   ├── utils/
│   │   ├── postFilters.js
│   │   ├── postFormatters.js
│   │   └── postValidation.js
│   ├── App.jsx
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Getting Started Locally

### Prerequisites

- **Node.js** `20+` (note: some dev tooling packages declare Node `>=22` engines, though Node `v20.20+` runs `dev`, `lint`, and `build` cleanly)
- **npm** `10+`

### Installation & Scripts

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:5173)
npm run dev

# 3. Run ESLint checks
npm run lint

# 4. Build production bundle into dist/
npm run build

# 5. Preview the production build locally
npm run preview
```

## JSONPlaceholder API Note

This application uses the public [JSONPlaceholder `/posts` endpoint](https://jsonplaceholder.typicode.com/posts):

- **GET requests** return 100 sample posts and individual post records (`1`–`100`).
- **POST requests** are simulated by JSONPlaceholder—it returns a `201 Created` payload with synthetic `id: 101` without saving new posts on the remote server.
- To handle this cleanly, `PostsProvider` assigns a unique session ID (`101`, `102`, …) and prepends the newly published article to local React state so it appears immediately on the homepage and can be viewed at `/posts/:id` during the active browser session. A full page reload resets in-memory session posts.

## Pushing to GitHub

Run these commands inside the project root (`BlogApp/`):

```bash
# Initialize Git (if not already initialized)
git init

# Stage and commit all project files
git add .
git commit -m "feat: complete Verdant Journal React blog application"

# Rename default branch to main
git branch -M main

# Create an empty repository on GitHub (without README/.gitignore), then link & push:
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

## Deploying to Vercel

This project includes [vercel.json](vercel.json) preconfigured for Vite (`dist/` output directory) and SPA rewrites so direct URL navigation and page refreshes on `/posts/:id`, `/create`, or `/about` route cleanly to `index.html`.

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. Push your repository to **GitHub** using the instructions above.
2. Sign in to [vercel.com](https://vercel.com) and click **Add New… → Project**.
3. Import your GitHub repository.
4. Confirm the build settings (auto-detected from `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** and wait ~30–60 seconds for the build to complete.

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally (one-time)
npm install -g vercel

# Authenticate and deploy from the project root
vercel

# Deploy to production
vercel --prod
```

### How to Obtain Your Live Deployment URL

- **From the Vercel Dashboard:** Once deployment finishes, click **Visit** on the deployment summary screen, or open your project's **Overview / Domains** tab to copy the live URL (formatted like `https://<your-project-name>.vercel.app`).
- **From the Vercel CLI:** Running `vercel --prod` prints the live production URL directly in your terminal output under `Production: https://...`.
- **Verification after deploying:** Open the live URL, test searching on `/`, open `/posts/1` directly and refresh the browser (confirming `vercel.json` SPA rewrites work), create a post on `/create`, visit `/about`, and visit an unknown route such as `/test-404`.
