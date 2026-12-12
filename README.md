# Pokédex Next

A retro-inspired Pokédex built with Next.js, React, TypeScript, and Tailwind CSS. Browse the original 151 Pokémon, search by name or number, filter by type, and explore their stats, abilities, weaknesses, and evolution chains.

> This is a fan-made demo project. Pokémon and Pokémon character names are trademarks of Nintendo, Game Freak, and Creatures Inc.

## Features

- Animated Pokédex boot screen
- Grid of the original 151 Pokémon
- Real-time search by name or Pokédex number
- Multi-select type filter
- Detail panel with:
  - Official artwork and Pokédex entry
  - Height, weight, base XP, and total stats
  - Stat radar chart and stat bars
  - Abilities, weaknesses, and evolution chain
- Previous/next Pokémon navigation
- Light and dark themes persisted in `localStorage`
- Responsive grid layout
- Optimized images via `next/image`

## Tech Stack

| Technology | Usage |
| --- | --- |
| [Next.js 16](https://nextjs.org/) | App Router, static prerendering, image optimization |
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
│   ├── globals.css          # Tailwind import, theme tokens, animations
│   ├── layout.tsx           # Root layout and metadata
│   └── page.tsx             # Server page, statically imports Pokédex data
├── components/
│   ├── PokedexShell.tsx     # Client-side application shell
│   ├── layout/              # Header, search bar, type filter
│   ├── pokemon-grid/        # Pokémon grid and cards
│   ├── pokemon-detail/      # Detail panel and stat/evolution sections
│   └── ui/                  # Intro screen, Pokéball, type badge/icon
├── data/
│   ├── pokedex.json         # Committed Pokémon dataset
│   ├── pokedex.ts           # Script that generates the dataset from PokeAPI
│   ├── pokemon-type.ts      # Pokémon type list and type definition
│   └── pokemon-type-meta.ts # Type labels and Tailwind class mappings
├── hooks/
│   ├── usePokemonList.ts    # Search, filtering, and sorting
│   ├── useSelectedPokemon.ts # Selection and previous/next navigation
│   └── useTheme.ts          # Light/dark theme with persistence
└── types/
    └── pokemon.ts           # Pokémon domain types
```

The home page is a Server Component that imports `pokedex.json` at build time and passes the data to `PokedexShell`, a Client Component that handles search, filtering, selection, and theming.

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

The interface uses CSS custom properties for colors in `src/app/globals.css`. The theme is controlled by `useTheme`, which:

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

The project can be deployed to [Vercel](https://vercel.com/) or any platform that supports Next.js. The home page is prerendered as static content, and Pokémon artwork is optimized through the Next.js Image Optimization API.

```bash
npm run build
npm run start
```

## Acknowledgements

- Pokémon data and artwork provided by [PokeAPI](https://pokeapi.co/)
- Built with [Next.js](https://nextjs.org/), [React](https://react.dev/), and [Tailwind CSS](https://tailwindcss.com/)
