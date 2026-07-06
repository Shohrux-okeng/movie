import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLang } from "../../../shared/LanguageContext";

export default function Register() {
  const { t } = useLang();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name || !form.email || !form.password) { 
      setError("Barcha maydonlarni to'ldiring."); 
      return; 
    }
    if (form.password.length < 6) { 
      setError("Parol kamida 6 ta belgidan iborat bo'lishi kerak."); 
      return; 
    }
    if (form.password !== form.confirm) { 
      setError("Parollar mos kelmaydi."); 
      return; 
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);

    const existingUsers = JSON.parse(localStorage.getItem("users") || "[]");

    const userExists = existingUsers.find((u: any) => u.email === form.email);
    if (userExists) {
      setError("Bu email allaqachon ro'yxatdan o'tgan. Iltimos, tizimga kiring.");
      return;
    }

    const newUser = { name: form.name, email: form.email, password: form.password };
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    setSuccess("Muvaffaqiyatli ro'yxatdan o'tdingiz! Tizimga kirish sahifasiga yo'naltirilmoqdasiz...");
    
    setTimeout(() => {
      navigate("/login");
    }, 2000);
  };

  return (
    <main className="min-h-[80dvh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="blob w-64 h-64 fixed top-10 right-0" style={{ background: "var(--violet)", opacity: 0.12 }} />
        <div className="blob w-64 h-64 fixed bottom-10 left-0" style={{ background: "var(--orange)", opacity: 0.1, animationDelay: "-5s" }} />

        <div className="auth-card relative z-10">
          <Link to="/" className="font-display text-2xl text-grad block mb-6">KINOZAL</Link>

          <h1 className="font-display text-3xl sm:text-4xl mb-1">{t("register_title")}</h1>
          <p className="text-sm mb-7" style={{ color: "var(--text-dim)" }}>{t("register_subtitle")}</p>

          {error && (
            <div className="mb-5 rounded-xl px-4 py-3 text-sm font-medium"
              style={{ background: "rgba(255,46,146,0.1)", border: "1px solid rgba(255,46,146,0.3)", color: "var(--magenta)" }}>
              {error}
            </div>
          )}

          {success && (
            <div className="mb-5 rounded-xl px-4 py-3 text-sm font-medium"
              style={{ background: "rgba(46,255,146,0.1)", border: "1px solid rgba(46,255,146,0.3)", color: "#10b981" }}>
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {([
              { key: "name",    label: t("name"),             type: "text",     ph: "Ism Familiya",       ac: "name" },
              { key: "email",   label: t("email"),            type: "email",    ph: "email@example.com",  ac: "email" },
            ] as const).map(f => (
              <div key={f.key}>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-dim)" }}>{f.label}</label>
                <input type={f.type} value={form[f.key]} onChange={set(f.key)}
                  placeholder={f.ph} className="input-glass" autoComplete={f.ac} />
              </div>
            ))}

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-dim)" }}>{t("password")}</label>
              <div className="relative">
                <input type={showPass ? "text" : "password"} value={form.password} onChange={set("password")}
                  placeholder="••••••••" className="input-glass pr-12" autoComplete="new-password" />
                <button type="button" onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "var(--text-faint)" }}>
                  {showPass
                    ? <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M1 1l22 22"/></svg>
                    : <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  }
                </button>
              </div>
              {form.password && (
                <div className="mt-1.5 h-1 rounded-full overflow-hidden" style={{ background: "var(--line)" }}>
                  <div className="h-full rounded-full transition-all"
                    style={{
                      width: form.password.length < 4 ? "25%" : form.password.length < 7 ? "55%" : "100%",
                      background: form.password.length < 4 ? "var(--magenta)" : form.password.length < 7 ? "var(--orange)" : "var(--cyan)",
                    }} />
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-dim)" }}>{t("confirm_password")}</label>
              <input type={showPass ? "text" : "password"} value={form.confirm} onChange={set("confirm")}
                placeholder="••••••••" className="input-glass" autoComplete="new-password"
                style={{ borderColor: form.confirm && form.confirm !== form.password ? "var(--magenta)" : undefined }} />
            </div>

            <button type="submit" disabled={loading || !!success}
              className="btn-primary justify-center mt-2"
              style={{ borderRadius: "12px", padding: "0.85rem", opacity: (loading || success) ? 0.7 : 1 }}>
              {loading
                ? <><svg className="animate-spin mr-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 12a9 9 0 1 1-18 0"/></svg> Yuklanmoqda...</>
                : t("register_btn")
              }
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: "var(--text-dim)" }}>
            {t("have_account")}{" "}
            <Link to="/login" className="font-semibold hover:underline" style={{ color: "var(--cyan)" }}>
              {t("nav_login")}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}