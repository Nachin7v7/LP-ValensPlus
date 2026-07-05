import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import {
  IconAlertTriangle,
  IconSparkles,
  IconClipboard,
  IconShield,
  IconEye,
  IconHeart,
} from "@/components/shared/Icons";
import { fadeUpDelayed } from "@/lib/motion";
import { useI18n } from "@/i18n";

const capabilityIcons = [
  IconAlertTriangle,
  IconSparkles,
  IconClipboard,
  IconShield,
  IconEye,
  IconHeart,
];

export default function Features() {
  const { t } = useI18n();

  return (
    <section id="capacidades" className="px-[6%] sm:px-[8%] py-16 md:py-22.5">
      <SectionHeading eyebrow={t.features.eyebrow} title={t.features.title} />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-287.5 mx-auto">
        {t.features.items.map((f, i) => {
          const Icon = capabilityIcons[i];
          return (
            <motion.div
              key={f.title}
              {...fadeUpDelayed((i % 3) * 0.12)}
              className="rounded-3xl bg-white border border-slate-200/80 p-7 h-full"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-full bg-linear-to-br from-azul to-celeste text-white mb-5">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-bold text-azul mb-3">{f.title}</h3>
              <p className="text-slate-500 text-[.98rem]">{f.text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
