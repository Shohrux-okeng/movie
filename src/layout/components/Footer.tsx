import { Link } from "react-router-dom";
import { useLang } from "../../shared/LanguageContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer style={{ background: "var(--bg-soft)", borderTop: "1px solid var(--line)" }} className="mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14
                      grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">

        {/* 1. Logo + app badges */}
        <div className="col-span-2 md:col-span-1 flex flex-col gap-5">
          <Link to="/" aria-label="KINOZAL bosh sahifa">
            <span className="footer-mark flex gap-1 items-end h-8">
              <span style={{ height: "18px", opacity: 0.5 }} />
              <span style={{ height: "28px" }} />
              <span style={{ height: "22px", opacity: 0.75 }} />
              <span style={{ height: "32px" }} />
            </span>
          </Link>

          <a href="#" className="store-badge">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M3 2.5L13.5 12 3 21.5V2.5z" fill="#34A853"/>
              <path d="M3 2.5L16 9.5l-2.5 2.5L3 2.5z" fill="#FBBC04"/>
              <path d="M3 21.5L16 14.5l-2.5-2.5L3 21.5z" fill="#EA4335"/>
              <path d="M16 9.5l4 2.2c.8.45.8 1.65 0 2.1L16 14.5l-2.5-2.5 2.5-2.5z" fill="#4285F4"/>
            </svg>
            <div className="text-left leading-tight">
              <p className="text-[10px]" style={{ color: "var(--text-faint)" }}>GET IT ON</p>
              <p className="text-sm font-bold">Google Play</p>
            </div>
          </a>

          <a href="#" className="store-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.4 1c.1 1-.3 2-1 2.8-.7.8-1.8 1.4-2.8 1.3-.1-1 .4-2 1-2.7.7-.8 1.9-1.4 2.8-1.4zM20 17.2c-.5 1.2-.8 1.7-1.5 2.7-1 1.4-2.3 3.2-4 3.2-1.5 0-1.9-1-3.9-1-2 0-2.5 1-4 1-1.7 0-3-1.6-4-3-2.7-3.9-3-8.5-1.3-11 1.2-1.7 3-2.7 4.7-2.7 1.7 0 2.8 1 4.2 1 1.4 0 2.2-1 4.2-1 1.5 0 3.1.8 4.2 2.2-3.7 2-3.1 7.3 1.4 8.6z"/>
            </svg>
            <div className="text-left leading-tight">
              <p className="text-[10px]" style={{ color: "var(--text-faint)" }}>Download on the</p>
              <p className="text-sm font-bold">App Store</p>
            </div>
          </a>
        </div>

        {/* 2. O'zimiz haqimizda */}
        <div>
          <p className="footer-heading">{t("footer_about")}</p>
          {[
            { icon: "M4 4h16v16H4zM4 9h16M9 4v16", label: t("footer_offer") },
            { icon: "M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z", label: t("footer_ads") },
            { icon: "M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM9.5 9a2.5 2.5 0 0 1 5 0c0 2-2 2.5-2 4M12 17h.01", label: t("footer_faq") },
            { icon: "M3 5a2 2 0 0 1 2-2h2l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v2a2 2 0 0 1-2 2A16 16 0 0 1 3 5z", label: t("footer_contacts") },
          ].map(({ icon, label }) => (
            <a key={label} href="#" className="footer-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d={icon}/>
              </svg>
              {label}
            </a>
          ))}
        </div>

        {/* 3. Kategoriyalar */}
        <div>
          <p className="footer-heading">{t("footer_categories")}</p>
          {[
            { icon: "M4 4h16v16H4zM4 9h16M9 4v16", label: t("footer_cinema"), to: "/movies" },
            { icon: "M2 7h20v14H2zM6 7V5a2 2 0 0 1 4 0v2M14 7V5a2 2 0 0 1 4 0v2", label: t("footer_theatre"), to: "#" },
            { icon: "M9 18V5l12-2v13M9 9l12-2", label: t("footer_concerts"), to: "#" },
            { icon: "M6 18l6-12 6 12M4 14h16", label: t("footer_sport"), to: "#" },
          ].map(({ icon, label, to }) => (
            <Link key={label} to={to} className="footer-link">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d={icon}/>
              </svg>
              {label}
            </Link>
          ))}
        </div>

        {/* 4. Bog'lanish + ijtimoiy */}
        <div>
          <p className="footer-heading">{t("footer_contact_us")}</p>
          <a href="tel:+998958973338" className="text-lg font-bold mb-6 block" style={{ color: "var(--magenta)" }}>
            +998 (95) 897-33-38
          </a>

          <p className="footer-heading">{t("footer_social")}</p>
          <div className="flex gap-2 flex-wrap">
            {/* Instagram */}
            <a href="#" className="social-icon" aria-label="Instagram">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
            {/* Facebook */}
            <a href="#" className="social-icon" aria-label="Facebook">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 22v-8.5H16l.5-3.5h-3V8c0-1 .3-1.7 1.8-1.7H16.5V3.1C16 3 15 2.9 13.8 2.9c-2.5 0-4.3 1.5-4.3 4.4v2.7H7v3.5h2.5V22h4z"/>
              </svg>
            </a>
            {/* YouTube */}
            <a href="#" className="social-icon" aria-label="YouTube">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.6 7.2s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C15.9 4 12 4 12 4s-3.9 0-6.7.2c-.4 0-1.3.1-2.1.9-.6.6-.8 2.1-.8 2.1S2.2 9 2.2 10.7v1.6c0 1.8.2 3.5.2 3.5s.2 1.5.8 2.1c.8.8 1.9.8 2.4.9C7.4 19 12 19 12 19s3.9 0 6.7-.2c.4 0 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.2-1.7.2-3.5v-1.6c0-1.7-.2-3.5-.2-3.5zM9.9 14.6V8.9l5.4 2.9-5.4 2.8z"/>
              </svg>
            </a>
            {/* Telegram */}
            <a href="#" className="social-icon" aria-label="Telegram">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.9 4.3 3.6 11.4c-1.3.5-1.3 1.2-.2 1.5l4.7 1.5 1.8 5.5c.2.6.4.8.8.8.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.7-1.4z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Alt chiziq */}
      <div style={{ borderTop: "1px solid var(--line)" }}>
        <p className="max-w-7xl mx-auto px-4 sm:px-6 py-5 text-center text-xs" style={{ color: "var(--text-faint)" }}>
          © {new Date().getFullYear()} KINOZAL. Film ma'lumotlari{" "}
          <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
            TMDB
          </a>{" "}
          orqali. Demo maqsadida yaratilgan.
        </p>
      </div>
    </footer>
  );
}
