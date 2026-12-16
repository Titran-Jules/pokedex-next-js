import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Pokemon } from "@/types/pokemon";
import { pokemonSlug } from "@/lib/pokemon-slug";

interface DetailNavigationProps {
  previous: Pokemon | null;
  next: Pokemon | null;
}

const NAV_LINK_CLASS =
  "flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-text-secondary bg-surface hover:bg-surface-hover hover:text-text-primary border border-border hover:border-border-strong transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand";

const NAV_DISABLED_CLASS =
  "flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-text-secondary bg-surface border border-border opacity-30 cursor-not-allowed";

export default function DetailNavigation({
  previous,
  next,
}: DetailNavigationProps) {
  return (
    <nav
      aria-label="Pokémon navigation"
      className="flex items-center justify-between gap-4 w-full"
    >
      {previous ? (
        <Link
          href={`/pokemons/${pokemonSlug(previous.name)}`}
          className={NAV_LINK_CLASS}
        >
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span className="flex flex-col items-start leading-tight">
            <span className="font-pixel text-[8px] text-text-muted uppercase tracking-wider">
              Previous
            </span>
            <span className="font-display capitalize">{previous.name}</span>
          </span>
        </Link>
      ) : (
        <span aria-disabled="true" className={NAV_DISABLED_CLASS}>
          <ChevronLeft className="w-4 h-4 shrink-0" />
          <span className="font-pixel text-[8px] uppercase tracking-wider">
            Previous
          </span>
        </span>
      )}

      <span className="hidden sm:block font-pixel text-[9px] text-text-muted tracking-widest uppercase">
        Dex Laptop
      </span>

      {next ? (
        <Link
          href={`/pokemons/${pokemonSlug(next.name)}`}
          className={NAV_LINK_CLASS}
        >
          <span className="flex flex-col items-end leading-tight">
            <span className="font-pixel text-[8px] text-text-muted uppercase tracking-wider">
              Next
            </span>
            <span className="font-display capitalize">{next.name}</span>
          </span>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </Link>
      ) : (
        <span aria-disabled="true" className={NAV_DISABLED_CLASS}>
          <span className="font-pixel text-[8px] uppercase tracking-wider">
            Next
          </span>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </span>
      )}
    </nav>
  );
}
