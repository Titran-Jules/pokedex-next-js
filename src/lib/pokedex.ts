import pokedexData from "@/data/pokedex.json";
import type { Pokemon } from "@/types/pokemon";
import { pokemonSlug } from "./pokemon-slug";

export const pokedex = pokedexData as Pokemon[];

const pokemonBySlug = new Map(
  pokedex.map((pokemon) => [pokemonSlug(pokemon.name), pokemon])
);

const pokemonById = new Map(
  pokedex.map((pokemon) => [pokemon.id, pokemon])
);

export function getPokemonBySlug(slug: string): Pokemon | undefined {
  return pokemonBySlug.get(slug);
}

export function getPokemonById(id: number): Pokemon | undefined {
  return pokemonById.get(id);
}

export function getPokemonStaticParams(): { slug: string }[] {
  return pokedex.map((pokemon) => ({
    slug: pokemonSlug(pokemon.name),
  }));
}

export interface PokemonNeighbors {
  previous: Pokemon | null;
  next: Pokemon | null;
}

export function getPokemonNeighbors(id: number): PokemonNeighbors {
  const index = pokedex.findIndex((pokemon) => pokemon.id === id);

  if (index === -1) {
    return { previous: null, next: null };
  }

  return {
    previous: pokedex[index - 1] ?? null,
    next: pokedex[index + 1] ?? null,
  };
}

export interface ResolvedEvolution {
  pokemon: Pokemon;
  levelRequired: number | null;
}

export function resolveEvolutionChain(pokemon: Pokemon): ResolvedEvolution[] {
  return pokemon.evolutionChain
    .map((step): ResolvedEvolution | null => {
      const evolution = getPokemonById(step.pokemonId);

      if (!evolution) {
        return null;
      }

      return {
        pokemon: evolution,
        levelRequired: step.levelRequired,
      };
    })
    .filter((evolution): evolution is ResolvedEvolution => evolution !== null);
}
