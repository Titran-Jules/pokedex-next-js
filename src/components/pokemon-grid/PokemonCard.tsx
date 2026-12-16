import Image from "next/image";
import Link from "next/link";
import type { PokemonType } from "../../types/pokemon";
import { pokemonSlug } from "@/lib/pokemon-slug";
import TypeBadge from "../ui/TypeBadge";

interface PokemonCardProps {
  id: number;
  imageUrl: string;
  name: string;
  types?: PokemonType[];
  index?: number;
}

export default function PokemonCard({
  id,
  imageUrl,
  name,
  types = [],
  index = 0,
}: PokemonCardProps) {
  const formattedId = String(id).padStart(3, "0");
  const href = `/pokemons/${pokemonSlug(name)}`;

  return (
    <Link
      href={href}
      style={{ animationDelay: `${(index % 12) * 50}ms` }}
      className="group flex flex-col items-center p-3 bg-surface/30 hover:bg-surface-hover border border-border hover:border-brand/50 rounded-md transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand animate-card-reveal"
    >
      <span className="self-start font-pixel text-text-muted text-[10px]">
        #{formattedId}
      </span>

      <div className="w-16 h-16 sm:w-20 sm:h-20 my-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
        <Image
          src={imageUrl}
          alt={name}
          width={80}
          height={80}
          loading="lazy"
          className="max-w-full max-h-full object-contain drop-shadow-md"
        />
      </div>

      <span className="font-display font-bold text-text-primary text-sm mb-2 capitalize">
        {name}
      </span>

      <div className="flex flex-wrap justify-center gap-1.5 w-full">
        {types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </div>
    </Link>
  );
}
