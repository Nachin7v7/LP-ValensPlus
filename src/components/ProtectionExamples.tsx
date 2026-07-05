import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconAlertTriangle } from "@/components/shared/Icons";
import { fadeUpDelayed } from "@/lib/motion";
import { useI18n } from "@/i18n";

export default function ProtectionExamples() {
  const { t } = useI18n();

  return (
    <section className="px-[6%] sm:px-[8%] py-16 md:py-22.5 bg-[#f4f7fb]">
      <SectionHeading
        eyebrow={t.protection.eyebrow}
        title={t.protection.title}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-287.5 mx-auto">
        {t.protection.cards.map((c, i) => (
          <motion.div
            key={c.label}
            {...fadeUpDelayed(i * 0.15)}
            className="rounded-3xl bg-white border border-red-100 p-7"
          >
            <span className="flex items-center justify-center w-11 h-11 rounded-full bg-red-50 text-red-500 mb-5">
              <IconAlertTriangle className="w-5 h-5" />
            </span>
            <p className="text-red-600 font-bold text-sm mb-3 uppercase tracking-wide">
              {c.label}
            </p>
            <p className="font-extrabold text-azul text-lg mb-2">{c.main}</p>
            <p className="text-slate-500 text-[.95rem]">{c.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
