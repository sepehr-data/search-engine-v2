# search-engine-v2

UI of a search engine built with **Vue.js 3**.

> This repository contains the front‑end UI for a search engine application.

## Tech Stack

- [Vue 3](https://vuejs.org/)
- [Vite](https://vitejs.dev/) as the build tool
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) for styling
- PostCSS tooling

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (recommended: **v18+**)
- npm (comes with Node.js) or another Node package manager such as pnpm or yarn

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/sepehr-data/search-engine-v2.git
cd search-engine-v2
npm install
```

> If you use `yarn` or `pnpm`, replace the `npm` commands below with the equivalent for your package manager.

### Development server

Start the local dev server (via Vite):

```bash
npm run dev
```

This will start the app on a local port (commonly `http://localhost:5173`). Check your terminal output for the exact URL.

### Production build

Create an optimized production build:

```bash
npm run build
```

Preview the built app locally (useful for testing the production build):

```bash
npm run preview
```

> If your `package.json` uses different script names, adjust the commands above accordingly.

## Project Structure

A high‑level overview of the main files and folders:

```text
search-engine-v2/
├── public/
│   └── img/              # Public/static image assets
├── src/                  # Vue 3 application source
│   ├── components/       # Reusable UI components (search box, results list, etc.)
│   ├── assets/           # Front‑end assets (optional - create as needed)
│   └── ...               # App entry, views, composables, etc.
├── index.html            # Vite HTML entry point
├── package.json          # Project metadata, scripts and dependencies
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
├── tailwind.config.js    # Tailwind configuration
└── postcss.config.js     # PostCSS / Tailwind integration
```

*Note:* Some folders (like `components/` or `assets/`) may not exist yet until you add them.

## How to Connect Your Search API

This project is designed as a UI layer that you can hook up to any search backend (REST, GraphQL, etc.). A typical integration flow might be:

1. Add configuration for your API endpoint (for example via environment variables using Vite's `VITE_` prefix).
2. Create a composable or service (e.g. `src/services/search.ts`) that calls your API.
3. Use that service inside your Vue components (e.g. a search box component and a results list component).
4. Handle loading states, error states, and pagination as needed in the UI.

Because this repository contains only the UI, the exact API contract is up to your backend implementation.

## Scripts (reference)

Commonly used scripts in a Vite + Vue setup include:

- `npm run dev` – start the development server
- `npm run build` – build for production
- `npm run preview` – locally preview the production build

Check `package.json` to see the exact scripts available in this project and update this section if you add more (e.g. `lint`, `test`, etc.).

## Roadmap / Ideas

Here are some ideas you might want to implement in this UI:

- Search results list with highlighting of matched terms
- Faceted filters (date, type, tags, etc.)
- Pagination or infinite scrolling
- "Did you mean...?" suggestions
- Recent / saved searches
- Dark mode toggle
- Internationalization (i18n)

Feel free to update this section to reflect your own plans.

## Contributing

If you want to extend or improve this UI:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/my-new-feature`.
3. Commit your changes: `git commit -m "Add some feature"`.
4. Push to the branch: `git push origin feature/my-new-feature`.
5. Open a pull request.

## License

This repository currently does not declare a license.  
If you intend to open‑source it, consider adding a license (for example MIT, Apache‑2.0, or another license of your choice) and update this section accordingly.
