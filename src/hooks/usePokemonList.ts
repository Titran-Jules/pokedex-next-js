import { useCallback, useMemo, useState } from "react";
import type { Pokemon, PokemonType } from "../types/pokemon";

export type SortOption = "id-asc" | "id-desc" | "name-asc" | "name-desc" | "stats-desc";

export interface UsePokemonListOption {
    initialList: Pokemon[];
    initialSort?: SortOption;
    initialSearch?: string;
    initialTypes?: PokemonType[];
}

export function usePokemonList({
    initialList,
    initialSort = "id-asc",
    initialSearch = "",
    initialTypes = [],
}: UsePokemonListOption) {
    const [searchQuery, setSearchQuery] = useState(initialSearch);
    const [selectedTypes, setSelectedTypes] = useState<PokemonType[]>(initialTypes);
    const [sortBy, setSortBy] = useState<SortOption>(initialSort);

    const toggleType = useCallback((type: PokemonType) => {
        setSelectedTypes((prev) => prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]);
    }, []);

    const resetTypes = useCallback(() => {
        setSelectedTypes([]);
    }, []);

    const filteredPokemon = useMemo(() => {
        return initialList
            .filter((pokemon) => {
                const query = searchQuery.trim().toLocaleLowerCase();
                const matchesName = pokemon.name.toLocaleLowerCase().includes(query);
                const matchesId = pokemon.id.toString().includes(query);
                const matchesSearch = query === "" || matchesName || matchesId;

                const matchesType = 
                    selectedTypes.length === 0 ||
                    selectedTypes.some((t) => pokemon.types.includes(t));

                return matchesSearch && matchesType;
            })
            .sort((a, b) => {
                switch (sortBy) {
                    case "id-desc":
                        return b.id - a.id;
                    case "name-asc":
                        return a.name.localeCompare(b.name);
                    case "name-desc":
                        return b.name.localeCompare(a.name);
                    case "stats-desc": {
                        const totalA = Object.values(a.stats).reduce((acc, curr) => acc + curr, 0);
                        const totalB = Object.values(b.stats).reduce((acc, curr) => acc + curr, 0);
                        return totalB - totalA;
                    }
                    case "id-asc":
                    default:
                        return a.id - b.id;
                }
            });
    }, [initialList, searchQuery, selectedTypes, sortBy]);

    return {
        pokemonList: filteredPokemon,
        searchQuery,
        setSearchQuery,
        selectedTypes,
        setSelectedTypes,
        toggleType,
        resetTypes,
        sortBy,
        setSortBy,
        totalCount: initialList.length,
        filteredCount: filteredPokemon.length,
    };
}