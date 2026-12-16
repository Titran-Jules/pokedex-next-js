import { pokemonTypes } from "@/data/pokemon-type";
import type { Pokemon, PokemonType } from "@/types/pokemon";

const allowedTypes = new Set<string>(pokemonTypes);

export function parsePokemonTypes(
  value: string | string[] | undefined
): PokemonType[] {
  if (!value) return [];

  const rawValue = Array.isArray(value) ? value.join(",") : value;
  const parsedTypes = new Set<PokemonType>();

  for (const rawType of rawValue.split(",")) {
    const type = rawType.trim().toLowerCase();

    if (allowedTypes.has(type)) {
      parsedTypes.add(type as PokemonType);
    }
  }

  return [...parsedTypes];
}

export function filterPokemonList(
  pokemonList: Pokemon[],
  search: string,
  selectedTypes: PokemonType[]
): Pokemon[] {
  const query = search.trim().toLocaleLowerCase();

  return pokemonList.filter((pokemon) => {
    const matchesName = pokemon.name.toLocaleLowerCase().includes(query);
    const matchesId = pokemon.id.toString().includes(query);
    const matchesSearch = query === "" || matchesName || matchesId;
    const matchesType =
      selectedTypes.length === 0 ||
      selectedTypes.some((type) => pokemon.types.includes(type));

    return matchesSearch && matchesType;
  });
}

export function buildPokedexUrl(
  search: string,
  selectedTypes: PokemonType[]
): string {
  const params = new URLSearchParams();
  const query = search.trim();

  if (query) {
    params.set("q", query);
  }

  if (selectedTypes.length > 0) {
    params.set("types", selectedTypes.join(","));
  }

  const searchString = params.toString();

  return searchString ? `/?${searchString}` : "/";
}
