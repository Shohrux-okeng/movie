import MovieCard from "./MovieCard";
import type { Movie } from "../../../shared/types";

export const SkeletonGrid = ({ count = 10 }: { count?: number }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="skeleton" style={{ aspectRatio: "2 / 3" }} />
    ))}
  </div>
);

interface GridProps {
  movies: Movie[];
  emptyTitle?: string;
  emptyHint?: string;
}

const MovieGrid = ({ movies, emptyTitle = "Hech narsa topilmadi", emptyHint = "Boshqa janr yoki kalit so'z bilan urinib ko'ring." }: GridProps) => {
  if (!movies || movies.length === 0) {
    return (
      <div className="empty-state col-span-full">
        <p className="font-display text-2xl text-grad mb-1">{emptyTitle}</p>
        <p className="text-sm" style={{ color: "var(--text-dim)" }}>
          {emptyHint}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
      {movies.map((m, i) => (
        <div key={m.id} className="fade-up" style={{ animationDelay: `${Math.min(i * 40, 400)}ms` }}>
          <MovieCard movie={m} />
        </div>
      ))}
    </div>
  );
};

export default MovieGrid;
