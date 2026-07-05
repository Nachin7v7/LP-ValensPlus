import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import {
  IconLock,
  IconShield,
  IconEye,
  IconServer,
  IconCheckCircle,
} from "@/components/shared/Icons";
import { fadeUp, fadeUpDelayed } from "@/lib/motion";
import { useI18n } from "@/i18n";

const blockIcons = [IconLock, IconShield, IconEye, IconServer];

export default function SecuritySection() {
  const { t } = useI18n();

  return (
    <section
      id="seguridad"
      className="relative overflow-hidden px-[6%] sm:px-[8%] py-16 md:py-22.5 bg-slate-950 text-white"
    >
      <div className="blob w-105 h-105 bg-celeste/10 -top-32 -left-20" />
      <div className="blob w-95 h-95 bg-coral/10 bottom-0 right-0" />

      <div className="relative z-10">
        <SectionHeading
          light
          eyebrow={t.security.eyebrow}
          title={t.security.title}
          subtitle={t.security.subtitle}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-287.5 mx-auto mb-16">
          {t.security.blocks.map((b, i) => {
            const Icon = blockIcons[i];
            return (
              <motion.div
                key={b.title}
                {...fadeUpDelayed(i * 0.1)}
                className="rounded-2xl bg-white/5 border border-white/10 p-6"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-celeste/15 text-celeste mb-4">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="font-bold text-white mb-2">{b.title}</h3>
                <p className="text-slate-400 text-sm">{b.text}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          {...fadeUp}
          className="max-w-105 mx-auto rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur"
        >
          <p className="text-xs font-bold uppercase tracking-wide text-celeste mb-4">
            {t.security.centerTitle}
          </p>

          <div className="flex flex-col gap-2.5 text-sm font-medium mb-5">
            {t.security.centerItems.map((c) => (
              <span key={c} className="flex items-center gap-2">
                <IconCheckCircle className="w-4 h-4 text-celeste" /> {c}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-slate-400 text-sm">
              {t.security.statusLabel}
            </span>
            <span className="font-bold text-emerald-400">
              {t.security.statusValue}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
