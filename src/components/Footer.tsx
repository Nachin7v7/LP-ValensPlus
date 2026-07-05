import { trackEvent } from "@/hooks/useAnalytics";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 text-center px-[8%] py-[50px]">
      <div className="font-semibold text-azul mb-3">
        Valens+ · Seguridad farmacológica inteligente para pacientes y
        familias.
      </div>

      <div className="flex justify-center gap-4">
        <a
          href="https://www.linkedin.com/company/valensplus"
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent("linkedin_click")}
          className="font-semibold text-[#0a66c2]"
        >
          LinkedIn
        </a>

        <span>•</span>

        <a
          href="https://www.facebook.com/profile.php?id=61587328281616"
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-[#1877f2]"
        >
          Facebook
        </a>
      </div>

      <p className="text-sm text-[#94a3b8] mt-4">
        Valens+ no diagnostica ni prescribe. Plataforma informativa y
        preventiva. Consulte siempre con un profesional de salud.
      </p>

      <p className="text-xs text-[#94a3b8] mt-2">
        © 2026 Valens+. Privacidad, seguridad y ética por diseño.
      </p>
    </footer>
  );
}
