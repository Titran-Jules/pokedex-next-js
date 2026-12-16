import { Suspense } from "react";
import pokedexData from "@/data/pokedex.json";
import type { Pokemon } from "@/types/pokemon";
import { filterPokemonList, parsePokemonTypes } from "@/lib/pokedex-filters";
import PokedexExplorer from "@/components/PokedexExplorer";
import PokemonGridSkeleton from "@/components/pokemon-grid/PokemonGridSkeleton";

const pokedex = pokedexData as Pokemon[];

async function PokedexHome({
  searchParams,
}: Pick<PageProps<"/">, "searchParams">) {
  const params = await searchParams;

  const initialSearch = typeof params.q === "string" ? params.q : "";
  const initialTypes = parsePokemonTypes(params.types);
  const pokemonList = filterPokemonList(pokedex, initialSearch, initialTypes);

  return (
    <PokedexExplorer
      pokemonList={pokemonList}
      totalCount={pokedex.length}
      search={initialSearch}
      selectedTypes={initialTypes}
    />
  );
}

function PokedexFallback() {
  return (
    <div className="flex-1 bg-bg flex flex-col font-sans">
      <span className="sr-only">Loading Pokédex...</span>
      <div className="px-4 md:px-8 pt-5 pb-4 border-b border-border/50">
        <div className="max-w-7xl mx-auto h-9 w-full rounded-full bg-surface animate-pulse" />
      </div>
      <div className="p-4 md:p-6">
        <PokemonGridSkeleton />
      </div>
    </div>
  );
}

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <Suspense fallback={<PokedexFallback />}>
      <PokedexHome searchParams={searchParams} />
    </Suspense>
  );
}
