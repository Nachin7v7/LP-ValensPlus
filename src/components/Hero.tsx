import { motion } from "framer-motion";
import { PrimaryButton, SecondaryButton } from "@/components/shared/Buttons";
import {
  IconAlertTriangle,
  IconCheckCircle,
  IconShield,
} from "@/components/shared/Icons";
import { fadeUp, fadeUpDelayed } from "@/lib/motion";
import { trackEvent } from "@/hooks/useAnalytics";
import { useI18n } from "@/i18n";

const trustIcons = [IconShield, IconCheckCircle, IconShield];

function HeroMockup() {
  const { t } = useI18n();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative w-full max-w-64 mx-auto lg:mr-70 lg:mt-20"
    >
      <div className="absolute -top-6 -right-4 h-32 w-32 rounded-full bg-celeste/20 blur-[50px]" />
      <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-coral/15 blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/90 backdrop-blur-xl shadow-[0_20px_40px_rgba(18,52,86,0.22)]">
        <div className="relative p-3.5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-black text-azul leading-none">
              Valens<span className="text-celeste">+</span>
            </h3>

            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
              {t.hero.mockup.status}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-linear-to-br from-celeste to-azul text-white text-[11px] font-bold shadow-md">
              MG
            </div>

            <div>
              <p className="text-xs font-bold text-slate-800">
                {t.hero.mockup.patientName}
              </p>
              <p className="text-[10px] text-slate-500">
                {t.hero.mockup.patientMeta}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-red-200 bg-white p-3 shadow-[0_10px_20px_rgba(239,68,68,.12)]">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-red-100">
                <IconAlertTriangle className="h-3.5 w-3.5 text-red-600" />
              </div>
              <p className="text-xs font-bold text-red-600">
                {t.hero.mockup.riskLabel}
              </p>
            </div>

            <h4 className="text-xs font-bold text-slate-800">
              {t.hero.mockup.riskPair}
            </h4>

            <p className="mt-1 text-[10px] text-slate-500 leading-snug">
              {t.hero.mockup.riskDetail}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="top"
      className="hero-bg relative overflow-hidden px-[6%] sm:px-[8%] pt-12 pb-14 md:pt-22.5 md:pb-20"
    >
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-312.5 mx-auto">
        <motion.div {...fadeUp}>
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase mb-6 px-4 py-1.5 rounded-full bg-white border border-celeste/30 text-azul shadow-sm">
            <IconShield className="w-3.5 h-3.5 text-celeste" />
            {t.hero.badge}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.7rem] leading-[1.15] font-extrabold text-azul">
            {t.hero.titleStart}{" "}
            <span className="text-gradient">{t.hero.titleHighlight}</span>{" "}
            {t.hero.titleEnd}
          </h1>

          <p className="text-slate-500 max-w-140 mt-6 text-[1.05rem]">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap gap-4 mt-8 sm:mt-10">
            <PrimaryButton
              href="#waitlist"
              withArrow
              onClick={() => trackEvent("hero_cta_click")}
            >
              {t.hero.ctaPrimary}
            </PrimaryButton>

            <SecondaryButton href="#capacidades">
              {t.hero.ctaSecondary}
            </SecondaryButton>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-8 sm:mt-10 text-sm font-semibold text-slate-500">
            {t.hero.trust.map((label, i) => {
              const Icon = trustIcons[i];
              return (
                <span key={label} className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-celeste" /> {label}
                </span>
              );
            })}
          </div>
        </motion.div>

        <motion.div {...fadeUpDelayed(0.15)} className="hidden lg:block">
          <HeroMockup />
        </motion.div>
      </div>
    </section>
  );
}
