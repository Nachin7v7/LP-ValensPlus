import { motion } from "framer-motion";
import { IconCheckCircle } from "@/components/shared/Icons";
import { fadeUp, fadeUpDelayed } from "@/lib/motion";
import { useI18n } from "@/i18n";

function ParentalMockup() {
  const { t } = useI18n();

  return (
    <div className="relative max-w-95 mx-auto">
      <div className="blob w-56 h-56 bg-coral/15 -top-8 -left-8" />
      <div className="relative z-10 rounded-[28px] bg-white border border-slate-200/80 shadow-[0_35px_70px_-20px_rgba(16,65,123,0.25)] p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="font-extrabold text-azul text-lg">
              {t.parental.mockup.childName}
            </p>
            <p className="text-xs text-slate-400">{t.parental.mockup.childAge}</p>
          </div>
          <span className="text-[.7rem] font-semibold uppercase tracking-wide text-celeste bg-celeste/10 rounded-full px-3 py-1">
            {t.parental.mockup.badge}
          </span>
        </div>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 mb-4">
          <p className="font-semibold text-slate-800">
            {t.parental.mockup.medication}
          </p>
          <p className="text-slate-500 text-sm mt-1">
            {t.parental.mockup.nextDose}
          </p>
        </div>

        <div className="flex flex-col gap-1.5 text-sm font-semibold text-emerald-600">
          <span className="flex items-center gap-2">
            <IconCheckCircle className="w-4 h-4" /> {t.parental.mockup.check1}
          </span>
          <span className="flex items-center gap-2">
            <IconCheckCircle className="w-4 h-4" /> {t.parental.mockup.check2}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ParentalControl() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden px-[6%] sm:px-[8%] py-16 md:py-22.5 bg-[#f4f7fb]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-287.5 mx-auto">
        <motion.div {...fadeUp} className="order-2 lg:order-1">
          <ParentalMockup />
        </motion.div>

        <motion.div {...fadeUpDelayed(0.15)} className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-4xl font-extrabold text-azul mb-6">
            {t.parental.title}
          </h2>

          <p className="text-slate-500 text-[1.05rem] mb-8">
            {t.parental.subtitle}
          </p>

          <div className="flex flex-col gap-2.5 text-slate-600 font-medium">
            {t.parental.items.map((c) => (
              <span key={c} className="flex items-center gap-2">
                <IconCheckCircle className="w-4 h-4 text-celeste" /> {c}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
