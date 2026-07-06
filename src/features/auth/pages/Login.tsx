import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLang } from "../../../shared/LanguageContext";
import { useAuth } from "../../../shared/AuthContext"; // Qo'shildi

export default function Login() {
  const { t } = useLang();
  const navigate = useNavigate();
  const { login } = useAuth(); // Qo'shildi
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) { 
      setError("Barcha maydonlarni to'ldiring."); 
      return; 
    }
    
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);

    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");
    const user = existingUsers.find((u: any) => u.email === email);

    if (!user) {
      setError("Foydalanuvchi topilmadi. Iltimos, avval ro'yxatdan o'ting.");
      return;
    }

    if (user.password !== password) {
      setError("Parol noto'g'ri. Iltimos, qayta urinib ko'ring.");
      return;
    }

    // Global holatni yangilash
    login({ name: user.name, email: user.email });
    
    // Bosh sahifaga yo'naltirish
    navigate("/");
  };

  return (
    <main className="min-h-[80dvh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="blob w-64 h-64 fixed top-10 left-0" style={{ background: "var(--magenta)", opacity: 0.12 }} />
        <div className="blob w-64 h-64 fixed bottom-10 right-0" style={{ background: "var(--cyan)", opacity: 0.1, animationDelay: "-6s" }} />

        <div className="auth-card relative z-10">
          <Link to="/" className="font-display text-2xl text-grad block mb-6">KINOZAL</Link>

          <h1 className="font-display text-3xl sm:text-4xl mb-1">{t("login_title")}</h1>
          <p className="text-sm mb-7" style={{ color: "var(--text-dim)" }}>{t("login_subtitle")}</p>

          {error && (
            <div className="mb-5 rounded-xl px-4 py-3 text-sm font-medium"
              style={{ background: "rgba(255,46,146,0.1)", border: "1px solid rgba(255,46,146,0.3)", color: "var(--magenta)" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-dim)" }}>
                {t("email")}
              </label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="email@example.com" className="input-glass" autoComplete="email" />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-dim)" }}>
                {t("password")}
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="input-glass pr-12"
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--text-faint)" }}>
                  {showPass
                    ? <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/></svg>
                    : <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary justify-center mt-2"
              style={{ borderRadius: "12px", padding: "0.85rem", opacity: loading ? 0.7 : 1 }}>
              {loading
                ? <><svg className="animate-spin mr-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 12a9 9 0 1 1-18 0"/></svg> Yuklanmoqda...</>
                : t("login_btn")
              }
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: "var(--text-dim)" }}>
            {t("no_account")}{" "}
            <Link to="/register" className="font-semibold hover:underline" style={{ color: "var(--cyan)" }}>
              {t("nav_register")}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}