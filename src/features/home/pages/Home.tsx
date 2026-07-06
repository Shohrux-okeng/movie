import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMovie } from "../../movies/hooks/useMovie";
import { useGenre } from "../../movies/hooks/useGenre";
import MovieGrid, { SkeletonGrid } from "../../movies/components/MovieGrid";
import { useLang } from "../../../shared/LanguageContext";

export default function Home() {
  const navigate = useNavigate();
  const { t } = useLang();
  const [q, setQ] = useState("");

  const { getTrending, getDiscover } = useMovie();
  const { getGenres } = useGenre();

  const trending = getTrending();
  const popular  = getDiscover();
  const genres   = getGenres();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    navigate(`/search?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <main>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden">
        <div className="blob w-[500px] h-[500px] fixed -top-40 -left-24" style={{ background: "var(--magenta)" }} />
        <div className="blob w-[500px] h-[500px] fixed top-20 right-0" style={{ background: "var(--cyan)", animationDelay: "-4s" }} />
        <div className="blob w-[350px] h-[350px] fixed top-80 left-1/3" style={{ background: "var(--gold)", animationDelay: "-8s" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-20 text-center">
          <span className="marquee-tag mx-auto">
            <span className="marquee-dot" /> {t("hero_tag")}
          </span>

          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl mt-6 leading-[0.92]">
            {t("hero_title1")}<br />
            <span className="text-grad">{t("hero_title2")}</span>
          </h1>

          <p className="mt-6 max-w-xl mx-auto text-base sm:text-lg" style={{ color: "var(--text-dim)" }}>
            {t("hero_subtitle")}
          </p>

          {/* Qidiruv */}
          <form onSubmit={handleSearch} className="mt-8 max-w-2xl mx-auto">
            <div className="search-bar">
              <svg className="s-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input value={q} onChange={e => setQ(e.target.value)}
                placeholder={t("search_placeholder")} type="text" autoComplete="off"
                className="text-base sm:text-lg" />
              {q && (
                <button type="button" className="s-clear" onClick={() => setQ("")}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path d="M18 6 6 18M6 6l12 12"/>
                  </svg>
                </button>
              )}
              <button type="submit" className="s-submit">{t("search_btn")}</button>
            </div>
          </form>

          {/* Janr chip'lari */}
          <div className="mt-6 flex items-center justify-center gap-2 flex-wrap">
            {genres.isSuccess && genres.data.genres.slice(0, 9).map((g: any) => (
              <button key={g.id} className="chip" onClick={() => navigate(`/movies?genre=${g.id}`)}>
                {g.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── TREND ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16">
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-display text-3xl sm:text-4xl">🔥 {t("trending")}</h2>
          <button className="text-sm font-semibold hover:underline" style={{ color: "var(--text-dim)" }}
            onClick={() => navigate("/movies")}>
            Barchasi →
          </button>
        </div>
        {trending.isLoading && <SkeletonGrid count={10} />}
        {trending.isSuccess && <MovieGrid movies={trending.data.results.slice(0, 10)} />}
        {trending.isError && <p style={{ color: "var(--text-dim)" }} className="text-sm">Yuklab bo'lmadi.</p>}
      </section>

      {/* ── MASHHUR ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-display text-3xl sm:text-4xl">⭐ {t("popular")}</h2>
        </div>
        {popular.isLoading && <SkeletonGrid count={10} />}
        {popular.isSuccess && <MovieGrid movies={popular.data.results} />}
        {popular.isError && <p style={{ color: "var(--text-dim)" }} className="text-sm">Yuklab bo'lmadi.</p>}
      </section>
    </main>
  );
}
