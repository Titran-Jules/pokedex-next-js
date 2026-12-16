import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ResolvedEvolution } from "@/lib/pokedex";
import { pokemonSlug } from "@/lib/pokemon-slug";

interface EvolutionChainProps {
  evolutions?: ResolvedEvolution[];
  currentPokemonId: number;
}

export default function EvolutionChain({
  evolutions = [],
  currentPokemonId,
}: EvolutionChainProps) {
  if (evolutions.length === 0) return null;

  return (
    <div className="w-full bg-surface p-4 rounded-md border border-border">
      <span className="font-pixel text-[9px] text-text-muted tracking-wider uppercase block mb-3">
        EVOLUTIONS
      </span>

      <div className="flex items-center justify-between gap-2 bg-surface-hover p-3 rounded-(--radius-sm) border border-border overflow-x-auto">
        {evolutions.map((evo, index) => {
          const isCurrent = evo.pokemon.id === currentPokemonId;

          return (
            <div key={evo.pokemon.id} className="flex items-center gap-2 shrink-0">
              <Link
                href={`/pokemons/${pokemonSlug(evo.pokemon.name)}`}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex flex-col items-center group rounded-md px-1 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                  isCurrent ? "pointer-events-none" : ""
                }`}
              >
                <div
                  className={`w-12 h-12 p-1 rounded-full border flex items-center justify-center transition-colors ${
                    isCurrent
                      ? "bg-brand/15 border-brand"
                      : "bg-bg-elevated border-border group-hover:border-brand"
                  }`}
                >
                  <Image
                    src={evo.pokemon.imageUrl}
                    alt={evo.pokemon.name}
                    width={48}
                    height={48}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                <span
                  className={`text-[10px] font-display font-semibold capitalize mt-1 transition-colors ${
                    isCurrent
                      ? "text-brand"
                      : "text-text-primary group-hover:text-brand"
                  }`}
                >
                  {evo.pokemon.name}
                </span>

                {evo.levelRequired !== null && (
                  <span className="text-[8px] text-text-muted">
                    Lv. {evo.levelRequired}
                  </span>
                )}
              </Link>

              {index < evolutions.length - 1 && (
                <ChevronRight className="w-4 h-4 text-text-muted shrink-0" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
