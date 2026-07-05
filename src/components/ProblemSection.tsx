import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";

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

      <motion.div
        {...fadeUp}
        className="flex flex-wrap justify-center gap-4 max-w-[900px] mx-auto"
      >
        {indicators.map((item) => (
          <span
            key={item}
            className="flex items-center gap-2 text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-4 py-2"
          >
            ⚠ {item}
          </span>
        ))}
      </motion.div>
    </section>
  );
}
