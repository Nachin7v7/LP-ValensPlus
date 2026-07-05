import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import {
  IconHeart,
  IconUsers,
  IconShield,
  IconPill,
  IconBuilding,
} from "@/components/shared/Icons";
import { fadeUpDelayed } from "@/lib/motion";
import { useI18n } from "@/i18n";

const audienceIcons = [IconHeart, IconUsers, IconShield, IconPill, IconBuilding];

export default function Ecosystem() {
  const { t } = useI18n();

  return (
    <section className="px-[6%] sm:px-[8%] py-16 md:py-22.5">
      <SectionHeading
        eyebrow={t.ecosystem.eyebrow}
        title={t.ecosystem.title}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-300 mx-auto">
        {t.ecosystem.audiences.map((a, i) => {
          const Icon = audienceIcons[i];
          return (
            <motion.div
              key={a.title}
              {...fadeUpDelayed(i * 0.1)}
              className="rounded-2xl bg-white border border-slate-200/80 p-6 h-full"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-celeste/10 text-azul mb-4">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="font-bold text-azul mb-2">{a.title}</h3>
              <p className="text-slate-500 text-sm">{a.text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
