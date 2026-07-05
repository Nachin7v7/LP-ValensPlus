import { useEffect, useState } from "react";
import { PrimaryButton } from "@/components/shared/Buttons";

const links = [
  { href: "#capacidades", label: "Capacidades" },
  { href: "#familia", label: "Familia" },
  { href: "#seguridad", label: "Seguridad" },
  { href: "#faq", label: "FAQ" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-md border-b border-slate-200/70 shadow-[0_4px_20px_rgba(15,23,42,0.05)]"
          : "bg-white/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-[1250px] mx-auto px-[6%] py-3.5 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3 shrink-0">
          <img src="/logo.jpg" alt="Valens+" className="h-10 w-10 rounded-xl object-cover" />
          <div className="leading-tight">
            <p className="font-extrabold text-azul text-lg">
              Valens<span className="text-celeste">+</span>
            </p>
            <p className="text-[.65rem] font-semibold uppercase tracking-wide text-slate-400">
              Seguridad farmacológica
            </p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-azul transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <PrimaryButton href="#waitlist" sx={{ padding: "10px 20px", fontSize: ".9rem" }}>
          Solicitar acceso
        </PrimaryButton>
      </div>
    </header>
  );
}
