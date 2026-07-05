import { useEffect, useState } from "react";
import { PrimaryButton } from "@/components/shared/Buttons";
import { useI18n } from "@/i18n";
import type { Language } from "@/i18n/translations";

const languages: Language[] = ["es", "en"];

function LanguageToggle() {
  const { lang, setLang } = useI18n();

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center rounded-full border border-slate-200 bg-white/80 p-0.5 text-xs font-bold"
    >
      {languages.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            lang === code
              ? "bg-azul text-white"
              : "text-slate-400 hover:text-azul"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}

export default function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#capacidades", label: t.nav.links.capacidades },
    { href: "#familia", label: t.nav.links.familia },
    { href: "#seguridad", label: t.nav.links.seguridad },
    { href: "#faq", label: t.nav.links.faq },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-md border-b border-slate-200/70 shadow-[0_4px_20px_rgba(15,23,42,0.05)]"
          : "bg-white/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-312.5 mx-auto px-[5%] sm:px-[6%] py-3 sm:py-3.5 flex items-center justify-between gap-3 sm:gap-6">
        <a href="#top" className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <img
            src="/logo.jpg"
            alt="Valens+"
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl object-cover"
          />
          <div className="leading-tight">
            <p className="font-extrabold text-azul text-base sm:text-lg">
              Valens<span className="text-celeste">+</span>
            </p>
            <p className="hidden sm:block text-[.65rem] font-semibold uppercase tracking-wide text-slate-400">
              {t.nav.tagline}
            </p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-500">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hover:text-azul transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle />

          <div className="hidden sm:block">
            <PrimaryButton
              href="#waitlist"
              sx={{ padding: "10px 20px", fontSize: ".9rem" }}
            >
              {t.nav.cta}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </header>
  );
}
