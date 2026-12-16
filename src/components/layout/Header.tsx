import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 h-15 bg-bg-elevated/80 backdrop-blur-md border-b border-border px-4 md:px-8 transition-colors duration-300">
      <div className="max-w-7xl h-full mx-auto flex items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="Back to the Pokédex"
          className="flex items-center gap-3 group"
        >
          <Image
            src="/logo_pokedex.png"
            alt="Pokédex Logo"
            width={32}
            height={32}
            className="w-8 h-8 object-contain transition-transform duration-300 group-hover:rotate-12"
          />
          <span className="font-display font-bold text-xl md:text-2xl text-text-primary tracking-tight">
            Pokédex
          </span>
        </Link>

        <ThemeToggle />
      </div>
    </header>
  );
}
