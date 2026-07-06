import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useMovie } from "../hooks/useMovie";
import { useGenre } from "../hooks/useGenre";
import MovieGrid, { SkeletonGrid } from "../components/MovieGrid";
import type { Movie } from "../../../shared/types";

const Movies = () => {
  const [params, setParams] = useSearchParams();
  const [genre, setGenre] = useState(params.get("genre") || "");
  const [page, setPage] = useState(1);
  const [allMovies, setAllMovies] = useState<Movie[]>([]);

  const { getDiscover } = useMovie();
  const { getGenres } = useGenre();

  const genres = getGenres();
  const discover = getDiscover(genre || undefined, page);

  useEffect(() => {
    setPage(1);
    setAllMovies([]);
    const p = new URLSearchParams();
    if (genre) p.set("genre", genre);
    setParams(p, { replace: true });
  }, [genre]);

  useEffect(() => {
    if (!discover.isSuccess) return;
    setAllMovies((prev) => (page === 1 ? discover.data.results : [...prev, ...discover.data.results]));
  }, [discover.data, discover.isSuccess]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20">
      <div className="mb-8">
        <span className="marquee-tag">
          <span className="marquee-dot" /> Katalog
        </span>
        <h1 className="font-display text-4xl sm:text-5xl mt-4">
          Filmlar <span className="text-grad">to'plami</span>
        </h1>
        <p className="mt-2 text-sm sm:text-base" style={{ color: "var(--text-dim)" }}>
          Janr bo'yicha o'zingizga moslang.
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap mb-8">
        <button className={`chip ${genre === "" ? "active" : ""}`} onClick={() => setGenre("")}>
          Barchasi
        </button>
        {genres.isSuccess &&
          genres.data.genres.map((g: any) => (
            <button key={g.id} className={`chip ${String(g.id) === genre ? "active" : ""}`} onClick={() => setGenre(String(g.id))}>
              {g.name}
            </button>
          ))}
      </div>

      {discover.isLoading && page === 1 && <SkeletonGrid count={10} />}
      {discover.isError && (
        <div className="empty-state">
          <p className="font-display text-2xl text-grad mb-1">Xatolik</p>
          <p className="text-sm" style={{ color: "var(--text-dim)" }}>
            Filmlar ro'yxatini yuklab bo'lmadi. Internet aloqasini tekshiring.
          </p>
        </div>
      )}
      {allMovies.length > 0 && <MovieGrid movies={allMovies} />}

      {discover.isSuccess && discover.data.total_pages > page && (
        <div className="flex justify-center mt-10">
          <button onClick={() => setPage((p) => p + 1)} className="btn-marquee">
            {discover.isFetching ? "Yuklanmoqda..." : "Yana yuklash"}
          </button>
        </div>
      )}
    </main>
  );
};

export default Movies;
