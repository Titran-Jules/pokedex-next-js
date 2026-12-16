"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { PokemonType } from "@/types/pokemon";
import { buildPokedexUrl } from "@/lib/pokedex-filters";
import { SearchBar } from "./SearchBar";
import TypeFilterBar from "./TypeFilterBar";

const SEARCH_DEBOUNCE_MS = 200;

interface PokedexFiltersProps {
  search: string;
  selectedTypes: PokemonType[];
  filteredCount: number;
  totalCount: number;
}

interface FilterState {
  query: string;
  types: PokemonType[];
}

export default function PokedexFilters({
  search,
  selectedTypes,
  filteredCount,
  totalCount,
}: PokedexFiltersProps) {
  const router = useRouter();
  const [filters, setFilters] = useState<FilterState>({
    query: search,
    types: selectedTypes,
  });
  const [previousProps, setPreviousProps] = useState({
    search,
    selectedTypes,
  });

  if (
    search !== previousProps.search ||
    selectedTypes !== previousProps.selectedTypes
  ) {
    setPreviousProps({ search, selectedTypes });
    setFilters({ query: search, types: selectedTypes });
  }

  const { query, types } = filters;

  const navigate = useCallback(
    (nextQuery: string, nextTypes: PokemonType[]) => {
      const url = buildPokedexUrl(nextQuery, nextTypes);
      const currentUrl = `${window.location.pathname}${window.location.search}`;

      if (url === currentUrl) return;

      router.replace(url, { scroll: false });
    },
    [router]
  );

  useEffect(() => {
    if (query === search) return;

    const timer = setTimeout(() => {
      navigate(query, types);
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [query, search, types, navigate]);

  const handleSearchChange = (value: string) => {
    setFilters((previous) => ({ ...previous, query: value }));
  };

  const handleToggleType = (type: PokemonType) => {
    const nextTypes = types.includes(type)
      ? types.filter((selectedType) => selectedType !== type)
      : [...types, type];

    setFilters({ query, types: nextTypes });
    navigate(query, nextTypes);
  };

  const handleResetTypes = () => {
    setFilters({ query, types: [] });
    navigate(query, []);
  };

  return (
    <>
      <section className="px-4 md:px-8 pt-5 pb-4 border-b border-border/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="w-full sm:max-w-xl">
            <SearchBar value={query} onChange={handleSearchChange} />
          </div>
          <span className="font-pixel text-[9px] text-text-muted uppercase tracking-wider">
            {filteredCount} / {totalCount} Pokémon
          </span>
        </div>
      </section>

      <TypeFilterBar
        selectedTypes={types}
        onToggleType={handleToggleType}
        onReset={handleResetTypes}
      />
    </>
  );
}
