import pokedexData from "@/data/pokedex.json";
import type { Pokemon } from "@/types/pokemon";
import PokedexShell from "@/components/PokedexShell";

const pokedex = pokedexData as Pokemon[];

export default function Home() {
  return <PokedexShell initialPokemon={pokedex} />;
}
