import { motion } from "framer-motion";
import { IconSparkles } from "@/components/shared/Icons";
import { fadeUp } from "@/lib/motion";
import { useI18n } from "@/i18n";

export default function Vision() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden px-[6%] sm:px-[8%] py-16 md:py-25 bg-linear-to-br from-azul to-[#0b3159] text-white text-center">
      <div className="blob w-100 h-100 bg-celeste/15 -top-24 -right-20" />
      <div className="blob w-80 h-80 bg-coral/15 -bottom-20 -left-16" />

      <motion.div {...fadeUp} className="relative z-10 max-w-195 mx-auto">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase mb-6 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-celeste">
          <IconSparkles className="w-3.5 h-3.5" /> {t.vision.badge}
        </span>

        <h2 className="text-3xl md:text-4xl font-extrabold">{t.vision.title}</h2>

        <p className="mt-6 text-[1.05rem] text-slate-200 leading-relaxed">
          {t.vision.subtitle}
        </p>
      </motion.div>
    </section>
  );
}
