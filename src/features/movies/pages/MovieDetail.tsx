import { useParams } from "react-router-dom";
import { useMovie } from "../hooks/useMovie";
import { useFavorites } from "../../../shared/useFavorites";
import MovieGrid from "../components/MovieGrid";
import { POSTER_URL, IMAGE_URL, PLACEHOLDER_POSTER, PLACEHOLDER_BACKDROP } from "../../../shared/constants";

const MovieDetail = () => {
  const { id } = useParams();
  const { getMovieById } = useMovie();
  const { isFavorite, toggleFavorite } = useFavorites();

  const { data: movie, isLoading, isError } = getMovieById(id);

  if (isLoading) {
    return (
      <main className="py-24 text-center">
        <p className="font-display text-3xl text-grad animate-pulse">Yuklanmoqda...</p>
      </main>
    );
  }

  if (isError || !movie) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-24">
        <div className="empty-state">
          <p className="font-display text-2xl text-grad mb-2">Film topilmadi</p>
          <p className="text-sm mb-5" style={{ color: "var(--text-dim)" }}>
            Bu film mavjud emas yoki internet aloqasida muammo bor.
          </p>
        </div>
      </main>
    );
  }

  const backdrop = movie.backdrop_path ? `${IMAGE_URL}${movie.backdrop_path}` : PLACEHOLDER_BACKDROP;
  const poster = movie.poster_path ? `${POSTER_URL}${movie.poster_path}` : PLACEHOLDER_POSTER;
  const fav = isFavorite(movie.id);
  const trailer = movie.videos?.results?.find((v: any) => v.site === "YouTube" && v.type === "Trailer");
  const cast = movie.credits?.cast?.slice(0, 10) || [];
  const similar = movie.similar?.results?.slice(0, 10) || [];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-20">
      <div className="relative -mx-4 sm:-mx-6 rounded-b-3xl overflow-hidden mb-8" style={{ aspectRatio: "16/7", maxHeight: 480 }}>
        <img
          src={backdrop}
          alt=""
          className="w-full h-full object-cover opacity-40"
          onError={(e) => {
            (e.target as HTMLImageElement).src = PLACEHOLDER_BACKDROP;
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--bg) 5%, transparent 60%), linear-gradient(to right, var(--bg) 0%, transparent 40%)",
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 -mt-44 sm:-mt-56 relative z-10">
        <div className="ticket-card mx-auto md:mx-0 w-56 sm:w-full max-w-[280px]">
          <div className="poster-wrap">
            <img
              src={poster}
              alt={movie.title}
              className="loaded"
              onError={(e) => {
                (e.target as HTMLImageElement).src = PLACEHOLDER_POSTER;
              }}
            />
          </div>
        </div>

        <div className="pt-2 md:pt-20">
          {movie.genres?.length > 0 && (
            <div className="flex gap-2 flex-wrap mb-3">
              {movie.genres.map((g: any) => (
                <span key={g.id} className="chip">
                  {g.name}
                </span>
              ))}
            </div>
          )}

          <h1 className="font-display text-4xl sm:text-6xl leading-[0.95]">{movie.title}</h1>
          {movie.tagline && (
            <p className="mt-2 italic text-sm sm:text-base" style={{ color: "var(--text-faint)" }}>
              "{movie.tagline}"
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 mt-5">
            <span className="rating-pill text-base">★ {movie.vote_average ? movie.vote_average.toFixed(1) : "—"}/10</span>
            {movie.vote_count ? (
              <span className="text-sm" style={{ color: "var(--text-faint)" }}>
                ({movie.vote_count.toLocaleString()} ovoz)
              </span>
            ) : null}
            {movie.release_date && <span className="year-pill">{movie.release_date.slice(0, 4)}</span>}
            {movie.runtime ? <span className="year-pill">{Math.floor(movie.runtime / 60)} soat {movie.runtime % 60} daqiqa</span> : null}
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <button onClick={() => toggleFavorite(movie)} className="btn-marquee">
              {fav ? "✓ Sevimlilarda" : "♡ Sevimlilarga qo'shish"}
            </button>
            {trailer && (
              <a href={`https://www.youtube.com/watch?v=${trailer.key}`} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                ▶ Treylerni ko'rish
              </a>
            )}
          </div>

          <p className="mt-7 max-w-2xl leading-relaxed text-sm sm:text-base" style={{ color: "var(--text-dim)" }}>
            {movie.overview || "Tavsif mavjud emas."}
          </p>
        </div>
      </div>

      {cast.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl mb-5">Aktyorlar tarkibi</h2>
          <div className="flex gap-4 overflow-x-auto pb-3 -mx-1 px-1">
            {cast.map((c: any) => (
              <div key={c.id} className="shrink-0 w-28 text-center">
                <div
                  className="rounded-2xl overflow-hidden mb-2"
                  style={{ aspectRatio: "1/1", background: "var(--bg-card)", border: "1px solid var(--line)" }}
                >
                  <img
                    src={c.profile_path ? `${POSTER_URL}${c.profile_path}` : PLACEHOLDER_POSTER}
                    alt={c.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = PLACEHOLDER_POSTER;
                    }}
                  />
                </div>
                <p className="text-xs font-semibold truncate">{c.name}</p>
                <p className="text-xs truncate" style={{ color: "var(--text-faint)" }}>
                  {c.character}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {similar.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-3xl mb-5">O'xshash filmlar</h2>
          <MovieGrid movies={similar} />
        </section>
      )}
    </main>
  );
};

export default MovieDetail;
