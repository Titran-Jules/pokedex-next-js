import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Pokemon } from "@/types/pokemon";
import { resolveEvolutionChain } from "@/lib/pokedex";
import { typeMeta } from "@/data/pokemon-type-meta";
import DetailHeader from "./DetailHeader";
import DetailNavigation from "./DetailNavigation";
import DexEntry from "./DexEntry";
import QuickStats from "./QuickStats";
import StatsRadar from "./StatsRadar";
import StatsBarList from "./StatsBarList";
import AbilitiesList from "./AbilitiesList";
import WeaknessesList from "./WeaknessesList";
import EvolutionChain from "./EvolutionChain";

interface PokemonDetailPageProps {
  pokemon: Pokemon;
  previous: Pokemon | null;
  next: Pokemon | null;
}

export default function PokemonDetailPage({
  pokemon,
  previous,
  next,
}: PokemonDetailPageProps) {
  const { stats } = pokemon;
  const statTotal =
    stats.hp +
    stats.attack +
    stats.defense +
    stats.specialAttack +
    stats.specialDefense +
    stats.speed;

  const formattedAbilities = pokemon.abilities.map(
    (ability) => `${ability.name}${ability.isHidden ? " (Hidden)" : ""}`
  );
  const formattedWeaknesses = pokemon.weaknesses.map((weakness) => weakness.type);
  const evolutions = resolveEvolutionChain(pokemon);

  const formattedId = String(pokemon.id).padStart(3, "0");
  const mainType = pokemon.types[0];
  const heroGradient = mainType
    ? typeMeta[mainType].heroGradient
    : "from-brand/20 via-bg to-bg";

  return (
    <div className="flex-1 bg-bg text-text-primary font-sans transition-colors duration-300">
      <section className={`bg-linear-to-br ${heroGradient} border-b border-border`}>
        <div className="max-w-6xl mx-auto w-full px-4 md:px-8 py-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-semibold text-text-secondary hover:text-text-primary transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Pokédex
            </Link>
            <span className="text-text-muted">/</span>
            <span className="font-pixel text-[9px] text-text-muted uppercase tracking-wider truncate">
              #{formattedId} {pokemon.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mt-4">
            <DetailHeader
              id={pokemon.id}
              name={pokemon.name}
              imageUrl={pokemon.imageUrl}
              types={pokemon.types}
            />

            <div className="flex flex-col gap-5 w-full">
              <DexEntry description={pokemon.dexEntry} />
              <QuickStats
                height={pokemon.heightM}
                weight={pokemon.weightKg}
                baseExp={pokemon.baseXp}
                statTotal={statTotal}
              />
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto w-full px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
          <section className="bg-surface p-5 rounded-md border border-border shadow-sm">
            <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
              <h2 className="font-pixel text-[9px] text-text-muted tracking-wider uppercase">
                Stats
              </h2>
              <div className="flex items-center gap-1.5">
                <span className="font-pixel text-[8px] text-text-muted uppercase">
                  TOTAL:
                </span>
                <span className="font-display font-bold text-base text-amber-400">
                  {statTotal}
                </span>
              </div>
            </div>

            <StatsRadar stats={stats} />

            <div className="mt-4 pt-2">
              <StatsBarList stats={stats} />
            </div>
          </section>

          <div className="flex flex-col gap-6">
            <AbilitiesList abilities={formattedAbilities} />
            <WeaknessesList weaknesses={formattedWeaknesses} />
            <EvolutionChain
              evolutions={evolutions}
              currentPokemonId={pokemon.id}
            />
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border">
          <DetailNavigation previous={previous} next={next} />
        </div>
      </main>
    </div>
  );
}
