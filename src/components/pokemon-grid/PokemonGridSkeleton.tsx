interface PokemonGridSkeletonProps {
  count?: number;
}

export default function PokemonGridSkeleton({ count = 18 }: PokemonGridSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-2"
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col items-center p-3 border border-border rounded-md bg-surface/40 animate-pulse"
        >
          <span className="self-start h-2.5 w-8 rounded bg-surface-hover" />
          <div className="w-16 h-16 sm:w-20 sm:h-20 my-3 rounded-full bg-surface-hover" />
          <span className="h-3 w-16 rounded bg-surface-hover mb-2" />
          <span className="h-4 w-12 rounded-full bg-surface-hover" />
        </div>
      ))}
    </div>
  );
}
