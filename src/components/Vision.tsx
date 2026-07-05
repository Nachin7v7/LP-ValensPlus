import { motion } from "framer-motion";
import { IconSparkles } from "@/components/shared/Icons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function Vision() {
  return (
    <section className="relative overflow-hidden px-[8%] py-16 md:py-[100px] bg-gradient-to-br from-azul to-[#0b3159] text-white text-center">
      <div className="blob w-[400px] h-[400px] bg-celeste/15 -top-24 -right-20" />
      <div className="blob w-[320px] h-[320px] bg-coral/15 -bottom-20 -left-16" />

      <motion.div {...fadeUp} className="relative z-10 max-w-[780px] mx-auto">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase mb-6 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-celeste">
          <IconSparkles className="w-3.5 h-3.5" /> Nuestra visión
        </span>

        <h2 className="text-3xl md:text-4xl font-extrabold">
          Estamos construyendo una nueva generación de seguridad
          farmacológica.
        </h2>

        <p className="mt-6 text-[1.05rem] text-slate-200 leading-relaxed">
          Creemos que la prevención no debe comenzar cuando aparece un
          problema. Nuestra misión es llevar herramientas de seguridad
          farmacológica inteligente a cada hogar, ayudando a las personas a
          tomar decisiones más seguras y mejor informadas sobre sus
          tratamientos.
        </p>
      </motion.div>
    </section>
  );
}
