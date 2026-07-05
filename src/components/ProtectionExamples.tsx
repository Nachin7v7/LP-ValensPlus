import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconAlertTriangle } from "@/components/shared/Icons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const cards = [
  {
    label: "Interacción detectada",
    main: "Ibuprofeno + Warfarina",
    detail: "Riesgo potencial identificado.",
  },
  {
    label: "Duplicidad terapéutica",
    main: "Paracetamol + Acetaminofén",
    detail: "Mismo principio activo detectado.",
  },
  {
    label: "Riesgo alimentario",
    main: "Warfarina + Espinaca",
    detail: "Posible interferencia detectada.",
  },
];

export default function ProtectionExamples() {
  return (
    <section className="px-[8%] py-[90px] bg-[#f4f7fb]">
      <SectionHeading
        eyebrow="Cómo te protege Valens+"
        title="Riesgos que Valens+ identifica antes que se conviertan en un problema."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-[1150px] mx-auto">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            {...fadeUp}
            transition={{ delay: i * 0.15 }}
            className="rounded-3xl bg-white border border-red-100 p-7 hover:shadow-[0_25px_50px_-15px_rgba(220,38,38,0.18)] hover:-translate-y-1.5 transition-all duration-300"
          >
            <span className="flex items-center justify-center w-11 h-11 rounded-full bg-red-50 text-red-500 mb-5">
              <IconAlertTriangle className="w-5 h-5" />
            </span>
            <p className="text-red-600 font-bold text-sm mb-3 uppercase tracking-wide">{c.label}</p>
            <p className="font-extrabold text-azul text-lg mb-2">{c.main}</p>
            <p className="text-slate-500 text-[.95rem]">{c.detail}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
