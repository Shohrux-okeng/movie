import { Link } from "react-router-dom";
import { useFavorites } from "../../../shared/useFavorites";
import MovieGrid from "../components/MovieGrid";

const Favorites = () => {
  const { favorites, clearFavorites } = useFavorites();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20">
      <div className="mb-8 flex items-end justify-between flex-wrap gap-3">
        <div>
          <span className="marquee-tag">
            <span className="marquee-dot" /> Shaxsiy
          </span>
          <h1 className="font-display text-4xl sm:text-5xl mt-4">
            Sevimli <span className="text-grad">filmlar</span>
          </h1>
        </div>
        {favorites.length > 0 && (
          <button
            onClick={() => {
              if (confirm("Barcha sevimli filmlarni o'chirishni xohlaysizmi?")) clearFavorites();
            }}
            className="btn-ghost text-sm px-4 py-2.5"
          >
            Hammasini tozalash
          </button>
        )}
      </div>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <p className="font-display text-2xl text-grad mb-1">Hali sevimlilar yo'q</p>
          <p className="text-sm mb-5" style={{ color: "var(--text-dim)" }}>
            Yoqtirgan filmlaringizdagi yurak belgisini bosing.
          </p>
          <Link to="/movies" className="btn-marquee inline-block">
            Filmlarni ko'rish
          </Link>
        </div>
      ) : (
        <MovieGrid movies={favorites} />
      )}
    </main>
  );
};

export default Favorites;
