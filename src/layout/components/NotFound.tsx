import { Link } from "react-router-dom";
import { useLang } from "../././../shared/LanguageContext";

export default function NotFound() {
  const { t }: any = useLang(); 

  return (
    <main className="flex-1 min-h-[70dvh] grid place-items-center text-center px-4 py-24">
      <div>
        <p className="font-display text-9xl text-grad mb-3">404</p>
        
        <h1 className="font-display text-3xl sm:text-4xl mb-4">
          {t("not_found_title") || "Bu sahifa kinoteatrdan chiqib ketgan"}
        </h1>
        
        <p className="mb-8 max-w-sm mx-auto" style={{ color: "var(--text-dim)" }}>
          {t("not_found_desc") || "Qidirayotgan sahifangiz topilmadi yoki o'chirib yuborilgan."}
        </p>
        
        <Link to="/" className="btn-primary inline-flex">
          {t("back_to_home") || "Bosh sahifaga qaytish"}
        </Link>
      </div>
    </main>
  );
}