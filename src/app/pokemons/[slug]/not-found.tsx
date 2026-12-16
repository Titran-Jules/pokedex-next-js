import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function PokemonNotFound() {
  return (
    <main className="flex-1 bg-bg text-text-primary flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center mb-6">
        <SearchX className="w-7 h-7 text-brand" />
      </div>

      <span className="font-pixel text-[9px] text-text-muted uppercase tracking-widest mb-3">
        Error 404
      </span>

      <h1 className="font-display text-3xl md:text-4xl font-bold mb-3">
        Pokémon not found
      </h1>

      <p className="max-w-md text-sm text-text-secondary leading-relaxed mb-8">
        This Pokémon does not exist in the Kanto Pokédex. It may have been
        mistyped or is not part of the first 151.
      </p>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand hover:bg-brand-hover text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Pokédex
      </Link>
    </main>
  );
}
