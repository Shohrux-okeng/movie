import { Link } from "react-router-dom";
import { POSTER_URL, PLACEHOLDER_POSTER } from "../../../shared/constants";
import type { Movie } from "../../../shared/types";
import { useFavorites } from "../../../shared/useFavorites";

interface Props {
  movie: Movie;
}

const MovieCard = ({ movie }: Props) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(movie.id);
  const poster = movie.poster_path ? `${POSTER_URL}${movie.poster_path}` : PLACEHOLDER_POSTER;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "—";
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "—";

  return (
    <Link to={`/movie/${movie.id}`} className="ticket-card fade-up block" aria-label={movie.title}>
      <div className="poster-wrap">
        <img
          loading="lazy"
          src={poster}
          alt={`${movie.title} plakati`}
          className="loaded"
          onError={(e) => {
            (e.target as HTMLImageElement).src = PLACEHOLDER_POSTER;
          }}
        />
        <button
          className={`heart-btn ${fav ? "active" : ""} absolute top-2 right-2 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/50 backdrop-blur`}
          title="Sevimlilarga qo'shish"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(movie);
          }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#f5f3ff" strokeWidth={2}>
            <path d="M12 21s-7.5-4.6-10-9.3C0.3 7.8 2 4 6 4c2.3 0 3.8 1.3 6 3.5C14.2 5.3 15.7 4 18 4c4 0 5.7 3.8 4 7.7C19.5 16.4 12 21 12 21z" />
          </svg>
        </button>
      </div>
      <div className="ticket-perforation" />
      <div className="ticket-stub">
        <span className="rating-pill">★ {rating}</span>
        <span className="font-display text-sm truncate flex-1 px-1" title={movie.title}>
          {movie.title}
        </span>
        <span className="year-pill">{year}</span>
      </div>
    </Link>
  );
};

export default MovieCard;
