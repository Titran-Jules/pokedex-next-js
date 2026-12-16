export default function PokemonDetailSkeleton() {
  return (
    <div className="flex-1 bg-bg font-sans" aria-hidden="true">
      <div className="border-b border-border">
        <div className="max-w-6xl mx-auto w-full px-4 md:px-8 py-6">
          <div className="h-4 w-32 rounded bg-surface animate-pulse" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mt-6">
            <div className="flex flex-col items-center gap-3">
              <div className="h-5 w-14 rounded-full bg-surface animate-pulse" />
              <div className="w-44 h-44 rounded-full bg-surface animate-pulse" />
              <div className="h-8 w-40 rounded bg-surface animate-pulse" />
              <div className="h-5 w-24 rounded-full bg-surface animate-pulse" />
            </div>

            <div className="flex flex-col gap-5">
              <div className="h-20 rounded-(--radius-sm) bg-surface animate-pulse" />
              <div className="grid grid-cols-2 gap-3">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-16 rounded-(--radius-sm) bg-surface animate-pulse"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto w-full px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6">
          <div className="h-80 rounded-md bg-surface animate-pulse" />
          <div className="flex flex-col gap-6">
            <div className="h-24 rounded-md bg-surface animate-pulse" />
            <div className="h-24 rounded-md bg-surface animate-pulse" />
            <div className="h-32 rounded-md bg-surface animate-pulse" />
          </div>
        </div>
      </div>

      <span className="sr-only">Loading Pokémon...</span>
    </div>
  );
}
