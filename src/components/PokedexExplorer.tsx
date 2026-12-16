"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Pokemon, PokemonType } from "@/types/pokemon";
import { pokemonTypes } from "@/data/pokemon-type";

import { usePokedexIntro } from "@/hooks/usePokedexIntro";
import { usePokemonList } from "@/hooks/usePokemonList";

import { SearchBar } from "@/components/layout/SearchBar";
import TypeFilterBar from "@/components/layout/TypeFilterBar";
import PokemonGrid from "@/components/pokemon-grid/PokemonGrid";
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

const URL_SYNC_ECHO_TTL_MS = 1000;

export default function PokedexExplorer({
  initialPokemon,
  initialSearch = "",
  initialTypes = "",
}: PokedexExplorerProps) {
  const { hasSeenIntro, markIntroAsSeen } = usePokedexIntro();
  const searchParams = useSearchParams();
  const currentSearch = searchParams.toString();
  const pendingUrlWritesRef = useRef<Map<string, number>>(new Map());
  const [initialTypeList] = useState(() => parseTypeList(initialTypes));

  const {
    pokemonList,
    searchQuery,
    setSearchQuery,
    selectedTypes,
    setSelectedTypes,
    toggleType,
    resetTypes,
    totalCount,
    filteredCount,
  } = usePokemonList({
    initialList: initialPokemon,
    initialSearch,
    initialTypes: initialTypeList,
  });

  // Keep the URL in sync with local filter state without triggering RSC fetches.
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
    const currentLocationSearch = window.location.search.replace(/^\?/, "");

    if (nextSearch === currentLocationSearch) return;

    pendingUrlWritesRef.current.set(nextSearch, Date.now());

    const nextUrl = nextSearch ? `?${nextSearch}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [searchQuery, selectedTypes]);

  // Follow external URL changes (links, back/forward, Activity restoration).
  useEffect(() => {
    const now = Date.now();

    for (const [search, timestamp] of pendingUrlWritesRef.current) {
      if (now - timestamp > URL_SYNC_ECHO_TTL_MS) {
        pendingUrlWritesRef.current.delete(search);
      }
    }

    if (pendingUrlWritesRef.current.has(currentSearch)) {
      pendingUrlWritesRef.current.delete(currentSearch);
      return;
    }

    pendingUrlWritesRef.current.clear();

    const params = new URLSearchParams(currentSearch);
    const urlSearch = params.get("q") ?? "";
    const urlTypes = parseTypeList(params.get("types") ?? "");

    setSearchQuery((previous) => (previous === urlSearch ? previous : urlSearch));
    setSelectedTypes((previous) => {
      const isSame =
        previous.length === urlTypes.length &&
        previous.every((type, index) => type === urlTypes[index]);

      return isSame ? previous : urlTypes;
    });
  }, [currentSearch, setSearchQuery, setSelectedTypes]);

  return (
    <>
      {!hasSeenIntro && <PokedexIntro onComplete={markIntroAsSeen} />}

      <div className="flex-1 bg-bg text-text-primary flex flex-col font-sans transition-colors duration-300">
        <h1 className="sr-only">Pokédex</h1>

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

        <main className="flex-1 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            {pokemonList.length > 0 ? (
              <PokemonGrid pokemonList={pokemonList} />
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <p className="font-display text-lg text-text-muted">
                  No Pokémon matches your search.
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
          </div>
        </main>
      </div>
    </>
  );
}
