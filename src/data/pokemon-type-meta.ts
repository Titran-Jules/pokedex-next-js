import type { PokemonType } from "./pokemon-type";

interface TypeMeta {
    label: string;
    activeClass: string;
    textClass: string;
    heroGradient: string;
}

export const typeMeta: Record<PokemonType, TypeMeta> = {
    normal: {
        label: "Normal",
        activeClass: "bg-type-normal/15 border-type-normal text-type-normal",
        textClass: "text-type-normal",
        heroGradient: "from-type-normal/20 via-bg to-bg",
    },
    fire: {
        label: "Fire",
        activeClass: "bg-type-fire/15 border-type-fire text-type-fire",
        textClass: "text-type-fire",
        heroGradient: "from-type-fire/20 via-bg to-bg",
    },
    water: {
        label: "Water",
        activeClass: "bg-type-water/15 border-type-water text-type-water",
        textClass: "text-type-water",
        heroGradient: "from-type-water/20 via-bg to-bg",
    },
    electric: {
        label: "Electric",
        activeClass: "bg-type-electric/15 border-type-electric text-type-electric",
        textClass: "text-type-electric",
        heroGradient: "from-type-electric/20 via-bg to-bg",
    },
    grass: {
        label: "Grass",
        activeClass: "bg-type-grass/15 border-type-grass text-type-grass",
        textClass: "text-type-grass",
        heroGradient: "from-type-grass/20 via-bg to-bg",
    },
    ice: {
        label: "Ice",
        activeClass: "bg-type-ice/15 border-type-ice text-type-ice",
        textClass: "text-type-ice",
        heroGradient: "from-type-ice/20 via-bg to-bg",
    },
    fighting: {
        label: "Fighting",
        activeClass: "bg-type-fighting/15 border-type-fighting text-type-fighting",
        textClass: "text-type-fighting",
        heroGradient: "from-type-fighting/20 via-bg to-bg",
    },
    poison: {
        label: "Poison",
        activeClass: "bg-type-poison/15 border-type-poison text-type-poison",
        textClass: "text-type-poison",
        heroGradient: "from-type-poison/20 via-bg to-bg",
    },
    ground: {
        label: "Ground",
        activeClass: "bg-type-ground/15 border-type-ground text-type-ground",
        textClass: "text-type-ground",
        heroGradient: "from-type-ground/20 via-bg to-bg",
    },
    flying: {
        label: "Flying",
        activeClass: "bg-type-flying/15 border-type-flying text-type-flying",
        textClass: "text-type-flying",
        heroGradient: "from-type-flying/20 via-bg to-bg",
    },
    psychic: {
        label: "Psychic",
        activeClass: "bg-type-psychic/15 border-type-psychic text-type-psychic",
        textClass: "text-type-psychic",
        heroGradient: "from-type-psychic/20 via-bg to-bg",
    },
    bug: {
        label: "Bug",
        activeClass: "bg-type-bug/15 border-type-bug text-type-bug",
        textClass: "text-type-bug",
        heroGradient: "from-type-bug/20 via-bg to-bg",
    },
    rock: {
        label: "Rock",
        activeClass: "bg-type-rock/15 border-type-rock text-type-rock",
        textClass: "text-type-rock",
        heroGradient: "from-type-rock/20 via-bg to-bg",
    },
    ghost: {
        label: "Ghost",
        activeClass: "bg-type-ghost/15 border-type-ghost text-type-ghost",
        textClass: "text-type-ghost",
        heroGradient: "from-type-ghost/20 via-bg to-bg",
    },
    dragon: {
        label: "Dragon",
        activeClass: "bg-type-dragon/15 border-type-dragon text-type-dragon",
        textClass: "text-type-dragon",
        heroGradient: "from-type-dragon/20 via-bg to-bg",
    },
    dark: {
        label: "Dark",
        activeClass: "bg-type-dark/15 border-type-dark text-type-dark",
        textClass: "text-type-dark",
        heroGradient: "from-type-dark/20 via-bg to-bg",
    },
    steel: {
        label: "Steel",
        activeClass: "bg-type-steel/15 border-type-steel text-type-steel",
        textClass: "text-type-steel",
        heroGradient: "from-type-steel/20 via-bg to-bg",
    },
    fairy: {
        label: "Fairy",
        activeClass: "bg-type-fairy/15 border-type-fairy text-type-fairy",
        textClass: "text-type-fairy",
        heroGradient: "from-type-fairy/20 via-bg to-bg",
    },
};