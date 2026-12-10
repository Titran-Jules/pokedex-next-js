import { useState, useMemo, useCallback } from "react";
import type { Pokemon } from "../types/pokemon";

export function useSelectedPokemon(pokemonList: Pokemon[], initialId?: number) {
  const [selectedId, setSelectedId] = useState<number | null>(
    initialId ?? pokemonList[0]?.id ?? null
  );

  const currentIndex = useMemo(() => {
    const index = pokemonList.findIndex((p) => p.id === selectedId);
    if (index !== -1) return index;
    return pokemonList.length > 0 ? 0 : -1;
  }, [pokemonList, selectedId]);

  const selectedPokemon =
    currentIndex === -1 ? null : pokemonList[currentIndex];

  const effectiveSelectedId = selectedPokemon?.id ?? null;

  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex !== -1 && currentIndex < pokemonList.length - 1;

  const goToPrev = useCallback(() => {
    if (hasPrev) {
      setSelectedId(pokemonList[currentIndex - 1].id);
    }
  }, [hasPrev, pokemonList, currentIndex]);

  const goToNext = useCallback(() => {
    if (hasNext) {
      setSelectedId(pokemonList[currentIndex + 1].id);
    }
  }, [hasNext, pokemonList, currentIndex]);

  const selectPokemon = useCallback((id: number) => {
    setSelectedId(id);
  }, []);

  return {
    selectedPokemon,
    selectedId: effectiveSelectedId,
    selectPokemon,
    goToPrev,
    goToNext,
    hasPrev,
    hasNext,
  };
}
