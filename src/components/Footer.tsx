import { trackEvent } from "@/hooks/useAnalytics";
import { useI18n } from "@/i18n";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-slate-950 text-center px-[6%] sm:px-[8%] py-15">
      <p className="font-extrabold text-xl text-white mb-2">
        Valens<span className="text-celeste">+</span>
      </p>

      <p className="text-slate-400 text-sm max-w-105 mx-auto mb-6">
        {t.footer.tagline}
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
          {t.footer.contact}
        </a>
      </div>

      <div className="border-t border-white/10 max-w-140 mx-auto pt-6">
        <p className="text-sm text-slate-500">{t.footer.disclaimer}</p>

        <p className="text-xs text-slate-600 mt-3">{t.footer.copyright}</p>
      </div>
    </footer>
  );
}
