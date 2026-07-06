import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useMovie } from "../hooks/useMovie";
import MovieGrid, { SkeletonGrid } from "../components/MovieGrid";
import { useLang } from "../../../shared/LanguageContext";

export default function Search() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const [input, setInput] = useState(params.get("q") || "");
  const [query, setQuery] = useState(params.get("q") || "");

  const { getMovies } = useMovie();
  const result = getMovies(query || undefined);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(input);
      const p = new URLSearchParams();
      if (input.trim()) p.set("q", input.trim());
      setParams(p, { replace: true });
    }, 450);
    return () => clearTimeout(timer);
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(input);
  };

  const suggestions = ["Action", "Comedy", "Horror", "Drama", "Sci-Fi"];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-20">
      {/* Sarlavha */}
      <div className="text-center mb-10">
        <span className="marquee-tag"><span className="marquee-dot" /> {t("nav_search")}</span>
        <h1 className="font-display text-5xl sm:text-6xl mt-4">
          Filmni <span className="text-grad">toping</span>
        </h1>
        <p className="mt-3 max-w-md mx-auto text-sm sm:text-base" style={{ color: "var(--text-dim)" }}>
          Minglab filmlar orasidan xohlagan narsangizni qidiring
        </p>
      </div>

      {/* Katta qidiruv paneli */}
      <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-6">
        <div className="search-bar">
          <svg className="s-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            type="text"
            placeholder={t("search_placeholder")}
            className="text-base sm:text-lg"
            autoComplete="off"
            autoFocus
          />
          {input && (
            <button type="button" className="s-clear"
              onClick={() => { setInput(""); setQuery(""); }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </button>
          )}
          <button type="submit" className="s-submit">{t("search_btn")}</button>
        </div>
      </form>

      {/* Tezkor chip'lar */}
      {!query && (
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {suggestions.map(s => (
            <button key={s} className="chip" onClick={() => { setInput(s); setQuery(s); }}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Natijalar */}
      {!query && (
        <div className="empty-state">
          <svg className="mx-auto mb-4" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={{ color: "var(--text-faint)" }}>
            <circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <p className="font-display text-2xl text-grad mb-1">Qidiruvni boshlang</p>
          <p className="text-sm" style={{ color: "var(--text-dim)" }}>
            Yuqoridagi maydonga film nomini yozing yoki yuqoridagi chip'lardan birini tanlang.
          </p>
        </div>
      )}

      {query && result.isLoading && <SkeletonGrid count={10} />}

      {query && result.isError && (
        <div className="empty-state">
          <p className="font-display text-2xl text-grad mb-1">Xatolik yuz berdi</p>
          <p className="text-sm" style={{ color: "var(--text-dim)" }}>Internet aloqasini tekshirib, qayta urinib ko'ring.</p>
        </div>
      )}

      {query && result.isSuccess && (
        <>
          <p className="mb-5 text-sm" style={{ color: "var(--text-dim)" }}>
            "<span style={{ color: "var(--text)" }}>{query}</span>" bo'yicha{" "}
            <span style={{ color: "var(--cyan)", fontWeight: 700 }}>{result.data.results.length}</span> ta natija
          </p>
          <MovieGrid movies={result.data.results}
            emptyTitle="Hech narsa topilmadi"
            emptyHint="Boshqa kalit so'z bilan urinib ko'ring." />
        </>
      )}
    </main>
  );
}
