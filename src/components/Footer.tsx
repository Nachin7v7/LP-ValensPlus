import { trackEvent } from "@/hooks/useAnalytics";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-center px-[8%] py-[60px]">
      <p className="font-extrabold text-xl text-white mb-2">
        Valens<span className="text-celeste">+</span>
      </p>

      <p className="text-slate-400 text-sm max-w-[420px] mx-auto mb-6">
        Seguridad farmacológica inteligente para pacientes y familias.
      </p>

      <div className="flex justify-center gap-6 text-sm font-semibold mb-6">
        <a
          href="https://www.linkedin.com/company/valensplus"
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("linkedin_click")}
          className="text-slate-300 hover:text-celeste transition-colors"
        >
          LinkedIn
        </a>

        <a
          href="https://www.facebook.com/profile.php?id=61587328281616"
          target="_blank"
          rel="noreferrer"
          className="text-slate-300 hover:text-celeste transition-colors"
        >
          Facebook
        </a>

        <a
          href="mailto:contacto@valensplus.com"
          className="text-slate-300 hover:text-celeste transition-colors"
        >
          Contacto
        </a>
      </div>

      <div className="border-t border-white/10 max-w-[560px] mx-auto pt-6">
        <p className="text-sm text-slate-500">
          Valens+ no diagnostica ni prescribe. Plataforma informativa y
          preventiva. Consulte siempre con un profesional de salud.
        </p>

        <p className="text-xs text-slate-600 mt-3">
          © 2026 Valens+. Privacidad, seguridad y ética por diseño.
        </p>
      </div>
    </footer>
  );
}
