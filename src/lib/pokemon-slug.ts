/**
 * Builds a stable, URL-safe slug from a Pokémon name.
 *
 * Examples:
 * - "Charizard" -> "charizard"
 * - "Mr Mime" -> "mr-mime"
 * - "Nidoran F" -> "nidoran-f"
 */
export function pokemonSlug(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
