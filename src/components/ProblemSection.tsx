import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconAlertTriangle } from "@/components/shared/Icons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const indicators = [
  "Interacciones no detectadas",
  "Duplicidad terapéutica",
  "Errores de administración",
  "Falta de adherencia",
  "Información difícil de comprender",
];

export default function ProblemSection() {
  return (
    <section className="px-[8%] py-[90px]">
      <SectionHeading
        eyebrow="El problema"
        title="La mayoría de los errores con medicamentos ocurren fuera del hospital."
        subtitle="Cada día millones de personas administran medicamentos sin herramientas que les ayuden a identificar interacciones, duplicidades, dosis incorrectas o riesgos asociados a tratamientos complejos. Pacientes crónicos, adultos mayores, niños y cuidadores enfrentan información fragmentada y difícil de interpretar. Valens+ nace para reducir estos riesgos."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-[1100px] mx-auto">
        {indicators.map((item, i) => (
          <motion.div
            key={item}
            {...fadeUp}
            transition={{ delay: i * 0.08 }}
            className="flex flex-col items-start gap-3 rounded-2xl bg-amber-50/70 border border-amber-200/70 p-5 hover:border-amber-300 hover:-translate-y-1 transition-all duration-300"
          >
            <span className="flex items-center justify-center w-9 h-9 rounded-full bg-amber-100 text-amber-600">
              <IconAlertTriangle className="w-5 h-5" />
            </span>
            <p className="text-sm font-semibold text-amber-800 leading-snug">{item}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
