import { motion } from "framer-motion";
import { IconCheckCircle } from "@/components/shared/Icons";
import { fadeUp } from "@/lib/motion";
import { useI18n } from "@/i18n";

export default function DashboardOverview() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden px-[6%] sm:px-[8%] py-16 md:py-22.5">
      <div className="blob w-95 h-95 bg-celeste/10 top-10 left-1/2 -translate-x-1/2" />

      <motion.div
        {...fadeUp}
        className="relative z-10 text-center max-w-180 mx-auto mb-14"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-azul">
          {t.dashboard.title}
        </h2>
      </motion.div>

      <motion.div
        {...fadeUp}
        className="relative z-10 max-w-180 mx-auto rounded-[28px] bg-white border border-slate-200/80 shadow-[0_40px_80px_-25px_rgba(16,65,123,0.25)] p-6 sm:p-8"
      >
        <p className="text-xs font-bold uppercase tracking-wide text-celeste mb-6">
          {t.dashboard.panelTitle}
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {t.dashboard.stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-gradient">{s.value}</p>
              <p className="text-slate-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-5">
          <span className="text-slate-500 text-sm">
            {t.dashboard.statusLabel}
          </span>
          <span className="flex items-center gap-1.5 font-bold text-emerald-600">
            <IconCheckCircle className="w-4 h-4" /> {t.dashboard.statusValue}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
