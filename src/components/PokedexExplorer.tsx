"use client";

import { useEffect, useState } from "react";
import type { Pokemon, PokemonType } from "@/types/pokemon";
import { pokemonTypes } from "@/data/pokemon-type";

import { usePokedexIntro } from "@/hooks/usePokedexIntro";
import { usePokemonList } from "@/hooks/usePokemonList";
import { useSelectedPokemon } from "@/hooks/useSelectedPokemon";

import { SearchBar } from "@/components/layout/SearchBar";
import TypeFilterBar from "@/components/layout/TypeFilterBar";
import PokemonGrid from "@/components/pokemon-grid/PokemonGrid";
import DetailPanel from "@/components/pokemon-detail/DetailPanel";
import PokedexIntro from "@/components/ui/PokedexIntro";

interface PokedexExplorerProps {
  initialPokemon: Pokemon[];
  initialSearch?: string;
  initialTypes?: string;
}

function parseTypeList(value: string): PokemonType[] {
  if (!value) return [];

  const allowedTypes = new Set<string>(pokemonTypes);
  const parsedTypes = new Set<PokemonType>();

  for (const rawType of value.split(",")) {
    const type = rawType.trim().toLowerCase();
    if (allowedTypes.has(type)) {
      parsedTypes.add(type as PokemonType);
    }
  }

  return [...parsedTypes];
}

export default function PokedexExplorer({
  initialPokemon,
  initialSearch = "",
  initialTypes = "",
}: PokedexExplorerProps) {
  const { hasSeenIntro, markIntroAsSeen } = usePokedexIntro();
  const [initialTypeList] = useState(() => parseTypeList(initialTypes));

  const {
    pokemonList,
    searchQuery,
    setSearchQuery,
    selectedTypes,
    toggleType,
    resetTypes,
    totalCount,
    filteredCount,
  } = usePokemonList({
    initialList: initialPokemon,
    initialSearch,
    initialTypes: initialTypeList,
  });

  const {
    selectedPokemon,
    selectPokemon,
    goToPrev,
    goToNext,
    hasPrev,
    hasNext,
  } = useSelectedPokemon(initialPokemon);

  useEffect(() => {
    const params = new URLSearchParams();
    const query = searchQuery.trim();

    if (query) {
      params.set("q", query);
    }

    if (selectedTypes.length > 0) {
      params.set("types", selectedTypes.join(","));
    }

    const nextSearch = params.toString();
    const currentSearch = window.location.search.replace(/^\?/, "");

    if (nextSearch === currentSearch) return;

    const nextUrl = nextSearch ? `?${nextSearch}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [searchQuery, selectedTypes]);

  return (
    <>
      {!hasSeenIntro && <PokedexIntro onComplete={markIntroAsSeen} />}

      <div className="flex-1 bg-bg text-text-primary flex flex-col font-sans transition-colors duration-300">
        <section className="px-4 md:px-8 pt-5 pb-4 border-b border-border/50">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="w-full sm:max-w-xl">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            <span className="font-pixel text-[9px] text-text-muted uppercase tracking-wider">
              {filteredCount} / {totalCount} Pokémon
            </span>
          </div>
        </section>

        <TypeFilterBar
          selectedTypes={selectedTypes}
          onToggleType={toggleType}
          onReset={resetTypes}
        />

        <div className="flex flex-1 items-start">
          <main className="flex-1 min-w-0 p-4 md:p-6">
            {pokemonList.length > 0 ? (
              <PokemonGrid
                pokemonList={pokemonList}
                selectedId={selectedPokemon?.id ?? null}
                onSelectPokemon={(pokemon) => selectPokemon(pokemon.id)}
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <p className="font-display text-lg text-text-muted">
                  Aucun Pokémon ne correspond à votre recherche.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    resetTypes();
                  }}
                  className="mt-3 text-xs font-semibold text-brand underline hover:text-brand-hover transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </main>

          {selectedPokemon && (
            <aside className="hidden lg:block w-95 xl:w-105 shrink-0 bg-bg-elevated p-6 border-l border-border sticky top-15 max-h-[calc(100vh-3.75rem)] overflow-y-auto transition-colors duration-300">
              <DetailPanel
                pokemon={selectedPokemon}
                onPrev={goToPrev}
                onNext={goToNext}
                hasPrev={hasPrev}
                hasNext={hasNext}
                onSelectPokemon={selectPokemon}
                allPokemon={initialPokemon}
              />
            </aside>
          )}
        </div>
      </div>
    </>
  );
}
