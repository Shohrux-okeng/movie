import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../shared/AuthContext";
import { useLang } from "../../shared/LanguageContext";
import { useTheme } from "../../shared/ThemeContext";

export default function Navbar() {
  const { t, lang, setLang, changeLanguage }: any = useLang();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [profileOpen, setProfileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const firstLetter = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  const handleLangChange = (newLang: string) => {
    if (changeLanguage) changeLanguage(newLang);
    else if (setLang) setLang(newLang);
    setLangOpen(false);
  };

  const languages: Record<string, string> = {
    uz: "O'zbekcha",
    ru: "Русский",
    en: "English"
  };

  return (
    <header className="navbar h-20 flex items-center border-b w-full relative z-50" style={{ borderColor: "var(--line)", background: "var(--bg)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex items-center justify-between">
        
        {/* LOGO */}
        <Link to="/" className="font-display text-3xl sm:text-4xl font-extrabold tracking-wider text-grad drop-shadow-md select-none">
          KINOZAL
        </Link>

        {/* O'NG TOMON */}
        <div className="flex items-center gap-2 sm:gap-4 relative">
          
          {/* TILLAR DROPDOWN */}
          <div className="relative">
            <button
              onClick={() => { setLangOpen(!langOpen); setProfileOpen(false); }}
              className="text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 transition-all hover:bg-black/5 dark:hover:bg-white/5 active:scale-95 uppercase"
              style={{ color: "var(--text)" }}
            >
              <span>{lang || "uz"}</span>
              <svg className={`transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            {langOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setLangOpen(false)} />
                <div className="absolute right-0 mt-2 w-36 rounded-xl p-1 z-20 shadow-xl border animate-fade-up" style={{ background: "var(--bg-card)", borderColor: "var(--line)" }}>
                  {Object.entries(languages).map(([code, label]) => (
                    <button
                      key={code}
                      onClick={() => handleLangChange(code)}
                      className="w-full text-left px-3 py-2 text-xs font-medium rounded-lg transition-colors flex items-center justify-between"
                      style={{ 
                        color: lang === code ? "var(--cyan)" : "var(--text)",
                        background: lang === code ? "rgba(46,255,146,0.1)" : "transparent"
                      }}
                    >
                      {label}
                      {lang === code && <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--cyan)" }} />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* TUNGI REJIM */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-xl transition-all hover:bg-black/5 dark:hover:bg-white/5 active:scale-95"
            style={{ color: "var(--text)" }}
          >
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>

          {/* PROFIL / LOGIN */}
          {!user ? (
            <div className="flex items-center gap-2 ml-1">
              <Link to="/login" className="text-sm px-3 py-2 font-medium transition-colors hover:opacity-80 hidden sm:block" style={{ color: "var(--text)" }}>
                {t("nav_login") || "Kirish"}
              </Link>
              <Link to="/register" className="btn-primary text-sm px-4 py-2 font-semibold shadow-lg whitespace-nowrap" style={{ borderRadius: "11px" }}>
                {t("nav_register") || "Ro'yxatdan o'tish"}
              </Link>
            </div>
          ) : (
            <div className="relative ml-1">
              <button 
                onClick={() => { setProfileOpen(!profileOpen); setLangOpen(false); }}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-lg transition-all hover:scale-105 active:scale-95 border-2"
                style={{ 
                  background: "var(--grad-hero)", 
                  color: "#fff",
                  borderColor: "var(--cyan)",
                  boxShadow: "0 0 15px rgba(46,255,146,0.3)"
                }}
              >
                {firstLetter}
              </button>

              {/* Profil Dropdown */}
              {profileOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setProfileOpen(false)} />
                  
                  <div className="absolute right-0 mt-3 w-56 rounded-2xl p-2 z-20 shadow-2xl border animate-fade-up"
                    style={{ background: "var(--bg-card)", borderColor: "var(--line)" }}
                  >
                    <div className="px-4 py-3 border-b mb-1" style={{ borderColor: "var(--line)" }}>
                      <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: "var(--text-dim)" }}>Profil</p>
                      <p className="text-base font-bold truncate" style={{ color: "var(--text)" }}>{user.name}</p>
                      <p className="text-xs truncate mt-0.5" style={{ color: "var(--text-dim)" }}>{user.email}</p>
                    </div>

                    {/* SEVIMLILAR HAVOLASI */}
                    <Link 
                      to="/favorites" 
                      onClick={() => setProfileOpen(false)}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-all"
                      style={{ color: "var(--text)" }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                      {t("nav_favorites") || "Sevimlilar"}
                    </Link>

                    {/* Chiqish tugmasi */}
                    <button 
                      onClick={() => { logout(); setProfileOpen(false); }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold rounded-xl text-red-500 hover:bg-red-500/10 hover:text-red-400 transition-all"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                      </svg>
                      {t("logout") || "Chiqish"}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}