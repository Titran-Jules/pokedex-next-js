# Pokédex Next

A retro-inspired Pokédex built with Next.js, React, TypeScript, and Tailwind CSS. Browse the original 151 Pokémon, search by name or number, filter by type, and explore their stats, abilities, weaknesses, and evolution chains.

> This is a fan-made demo project. Pokémon and Pokémon character names are trademarks of Nintendo, Game Freak, and Creatures Inc.

## Features

- Animated Pokédex boot screen shown once per session
- Grid of the original 151 Pokémon
- Debounced search by name or Pokédex number
- Multi-select type filter
- Filters synced with the URL (`/?q=char&types=fire`), so views are shareable and restored on back navigation
- Server-filtered grid with small client islands for filters, intro screen, and theme toggle
- Dedicated Pokémon detail pages at `/pokemons/[slug]` with:
  - Immersive type-colored hero and official artwork
  - Pokédex entry and quick facts (height, weight, base XP, total stats)
  - Stat radar chart and stat bars
  - Abilities, weaknesses, and a clickable evolution chain
  - Previous/next Pokémon navigation
- All 151 detail pages statically generated with per-Pokémon metadata
- `/pokemons` redirects to `/`
- Not-found page for unknown Pokémon slugs
- Shared header and light/dark theme toggle persisted in `localStorage`
- Responsive layout
- Optimized images via `next/image`

## Tech Stack

| Technology | Usage |
| --- | --- |
| [Next.js 16](https://nextjs.org/) | App Router, static prerendering, metadata, image optimization |
| [React 19](https://react.dev/) | UI and client-side interactions |
| [TypeScript](https://www.typescriptlang.org/) | Type-safe components and data models |
| [Tailwind CSS 4](https://tailwindcss.com/) | Styling and theming |
| [Lucide](https://lucide.dev/) | Icons |
| [PokeAPI](https://pokeapi.co/) | Pokémon data and artwork URLs |

## Getting Started

### Prerequisites

- Node.js 20.9 or newer
- npm

### Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run the TypeScript type checker |

## Project Structure

```text
src/
├── app/
│   ├── globals.css              # Tailwind import, theme tokens, animations
│   ├── layout.tsx               # Root layout, shared header, metadata
│   ├── page.tsx                 # Home list, reads URL search params
│   └── pokemons/
│       ├── page.tsx             # Redirects to /
│       └── [slug]/
│           ├── page.tsx         # Static detail page and metadata
│           └── not-found.tsx    # Unknown Pokémon not-found page
├── components/
│   ├── PokedexExplorer.tsx      # Server-rendered filters and Pokémon grid
│   ├── layout/                  # Header, PokedexFilters island, search bar, type filter, theme toggle
│   ├── pokemon-grid/            # Pokémon grid, cards, and loading skeleton
│   ├── pokemon-detail/          # Detail page, navigation, stats, evolution chain
│   └── ui/                      # Intro screen, Pokéball, type badge/icon
├── data/
│   ├── pokedex.json             # Committed Pokémon dataset
│   ├── pokedex.ts               # Script that generates the dataset from PokeAPI
│   ├── pokemon-type.ts          # Pokémon type list and type definition
│   └── pokemon-type-meta.ts     # Type labels, active styles, and hero gradients
├── hooks/
│   ├── usePokedexIntro.ts       # One-time session intro state
│   └── useTheme.ts              # Light/dark theme with persistence
├── lib/
│   ├── pokedex-filters.ts       # URL parsing, filtering, and filter URL builder
│   ├── pokedex.ts               # Slug lookup, neighbors, evolution resolution
│   └── pokemon-slug.ts          # Pokémon name to URL slug helper
└── types/
    └── pokemon.ts               # Pokémon domain types
```

The home page is a Server Component that reads `q` and `types` from `searchParams`, validates and filters `pokedex.json` on the server, and renders the filtered grid. `PokedexFilters` is the client island for the search input and type chips: it updates the UI optimistically, debounces search changes, and calls `router.replace` with `scroll: false`, so filtered views remain shareable and survive back navigation. The grid and cards stay server-rendered, while the intro screen and theme toggle are separate client components. The intro screen is tracked in `sessionStorage` and does not replay during the same session.

Each Pokémon is statically generated at `/pokemons/[slug]` via `generateStaticParams`, with per-Pokémon metadata from `generateMetadata`. Unknown slugs call `notFound()`. The root layout renders the shared header and theme toggle across the home list and detail pages.

## Data

The dataset contains the original 151 Pokémon with:

- Name, Pokédex number, and types
- Pokédex flavor text
- Height, weight, base experience, and base stats
- Abilities, including hidden abilities
- Weaknesses and damage multipliers
- Evolution chain and required levels
- Official artwork URLs

The data is stored in `src/data/pokedex.json`, so the app builds without calling PokeAPI. To regenerate it:

```bash
npx tsx src/data/pokedex.ts
```

The generation script fetches data sequentially from PokeAPI and may take a while to complete.

## Theming

The interface uses CSS custom properties for colors in `src/app/globals.css`. The theme is controlled by `useTheme` and toggled from the shared header, which:

- Stores the selected theme in `localStorage`
- Toggles the `dark` class on the `<html>` element
- Keeps the theme in sync across browser tabs

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

The project can be deployed to [Vercel](https://vercel.com/) or any platform that supports Next.js. The home page and all 151 Pokémon detail pages are prerendered with the App Router, and Pokémon artwork is optimized through the Next.js Image Optimization API.

```bash
npm run build
npm run start
```

## Acknowledgements

- Pokémon data and artwork provided by [PokeAPI](https://pokeapi.co/)
- Built with [Next.js](https://nextjs.org/), [React](https://react.dev/), and [Tailwind CSS](https://tailwindcss.com/)
