import { motion } from "framer-motion";
import { IconSparkles } from "@/components/shared/Icons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function WhatIsValens() {
  return (
    <section className="relative overflow-hidden px-[8%] py-16 md:py-[90px] bg-[#f4f7fb]">
      <div className="blob w-[360px] h-[360px] bg-celeste/10 top-0 left-1/2 -translate-x-1/2" />

      <motion.div {...fadeUp} className="relative z-10 max-w-[760px] mx-auto text-center">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase mb-5 px-4 py-1.5 rounded-full bg-white text-azul border border-celeste/30 shadow-sm">
          <IconSparkles className="w-3.5 h-3.5 text-celeste" /> Qué es Valens+
        </span>

        <h2 className="text-3xl md:text-4xl font-extrabold text-azul">
          Una capa de seguridad farmacológica para el hogar.
        </h2>

        <p className="mt-6 text-[1.05rem] text-slate-500 leading-relaxed">
          Valens+ combina inteligencia clínica, organización terapéutica y
          monitoreo preventivo para ayudar a las personas a gestionar
          medicamentos de forma más segura.
        </p>

        <div className="mt-8 inline-block border-l-4 border-celeste bg-white rounded-r-2xl px-6 py-4 text-left shadow-[0_20px_45px_-15px_rgba(16,65,123,0.2)]">
          <p className="font-bold text-azul">No sustituye al profesional sanitario.</p>
          <p className="text-slate-500">Lo complementa.</p>
        </div>
      </motion.div>
    </section>
  );
}
