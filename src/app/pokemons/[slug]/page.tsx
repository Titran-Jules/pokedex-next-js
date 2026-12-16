import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  getPokemonBySlug,
  getPokemonNeighbors,
  getPokemonStaticParams,
} from "@/lib/pokedex";
import PokemonDetailPage from "@/components/pokemon-detail/PokemonDetailPage";
import PokemonDetailSkeleton from "@/components/pokemon-detail/PokemonDetailSkeleton";

export function generateStaticParams() {
  return getPokemonStaticParams();
}

export async function generateMetadata({
  params,
}: PageProps<"/pokemons/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pokemon = getPokemonBySlug(slug);

  if (!pokemon) {
    return {
      title: "Pokémon not found",
    };
  }

  const description = `${pokemon.name} is a ${pokemon.types.join("/")}-type Pokémon. ${pokemon.dexEntry}`;

  return {
    title: pokemon.name,
    description,
    openGraph: {
      title: `${pokemon.name} | Pokédex`,
      description,
      type: "article",
      images: [
        {
          url: pokemon.imageUrl,
          alt: pokemon.name,
        },
      ],
    },
  };
}

async function PokemonDetailContent({
  params,
}: Pick<PageProps<"/pokemons/[slug]">, "params">) {
  const { slug } = await params;
  const pokemon = getPokemonBySlug(slug);

  if (!pokemon) {
    notFound();
  }

  const { previous, next } = getPokemonNeighbors(pokemon.id);

  return (
    <PokemonDetailPage pokemon={pokemon} previous={previous} next={next} />
  );
}

export default function PokemonPage({
  params,
}: PageProps<"/pokemons/[slug]">) {
  return (
    <Suspense fallback={<PokemonDetailSkeleton />}>
      <PokemonDetailContent params={params} />
    </Suspense>
  );
}
