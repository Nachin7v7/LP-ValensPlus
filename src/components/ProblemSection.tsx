import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconAlertTriangle } from "@/components/shared/Icons";
import { fadeUpDelayed } from "@/lib/motion";
import { useI18n } from "@/i18n";

export default function ProblemSection() {
  const { t } = useI18n();

  return (
    <section className="px-[6%] sm:px-[8%] py-16 md:py-22.5">
      <SectionHeading
        eyebrow={t.problem.eyebrow}
        title={t.problem.title}
        subtitle={t.problem.subtitle}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-275 mx-auto">
        {t.problem.indicators.map((item, i) => (
          <motion.div
            key={item}
            {...fadeUpDelayed(i * 0.08)}
            className="flex flex-col items-start gap-3 rounded-2xl bg-amber-50/70 border border-amber-200/70 p-5"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-amber-100 text-amber-600">
              <IconAlertTriangle className="w-5 h-5" />
            </span>
            <p className="text-sm font-semibold text-amber-800 leading-snug">
              {item}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
