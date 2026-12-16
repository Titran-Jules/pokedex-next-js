import Link from "next/link";
import type { Pokemon, PokemonType } from "@/types/pokemon";
import PokedexFilters from "@/components/layout/PokedexFilters";
import PokemonGrid from "@/components/pokemon-grid/PokemonGrid";
import PokedexIntro from "@/components/ui/PokedexIntro";

interface PokedexExplorerProps {
  pokemonList: Pokemon[];
  totalCount: number;
  search: string;
  selectedTypes: PokemonType[];
}

export default function PokedexExplorer({
  pokemonList,
  totalCount,
  search,
  selectedTypes,
}: PokedexExplorerProps) {
  return (
    <>
      <PokedexIntro />

      <div className="flex-1 bg-bg text-text-primary flex flex-col font-sans transition-colors duration-300">
        <h1 className="sr-only">Pokédex</h1>

        <PokedexFilters
          search={search}
          selectedTypes={selectedTypes}
          filteredCount={pokemonList.length}
          totalCount={totalCount}
        />

        <main className="flex-1 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {pokemonList.length > 0 ? (
              <PokemonGrid pokemonList={pokemonList} />
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <p className="font-display text-lg text-text-muted">
                  No Pokémon matches your search.
                </p>
                <Link
                  href="/"
                  className="mt-3 text-xs font-semibold text-brand underline hover:text-brand-hover transition-colors"
                >
                  Reset Filters
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
