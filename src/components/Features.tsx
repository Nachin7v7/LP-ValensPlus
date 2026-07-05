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

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const capabilities = [
  {
    icon: IconAlertTriangle,
    title: "Detección de interacciones",
    text: "Analiza posibles interacciones entre medicamentos, suplementos y alimentos para identificar riesgos antes de que se conviertan en un problema.",
  },
  {
    icon: IconSparkles,
    title: "Interpretación inteligente",
    text: "Transforma indicaciones médicas complejas en instrucciones claras y comprensibles.",
  },
  {
    icon: IconClipboard,
    title: "Seguimiento terapéutico",
    text: "Centraliza tratamientos, horarios y recordatorios en un único lugar.",
  },
  {
    icon: IconShield,
    title: "Prevención farmacológica",
    text: "Identifica posibles duplicidades, incompatibilidades y situaciones de riesgo.",
  },
  {
    icon: IconEye,
    title: "Historial unificado",
    text: "Mantiene un registro organizado de tratamientos y cambios terapéuticos.",
  },
  {
    icon: IconHeart,
    title: "Apoyo a cuidadores",
    text: "Facilita el seguimiento de personas dependientes, adultos mayores y pacientes crónicos.",
  },
];

export default function Features() {
  return (
    <section id="capacidades" className="px-[8%] py-[90px]">
      <SectionHeading
        eyebrow="Capacidades principales"
        title="Una plataforma completa de seguridad farmacológica."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-[1150px] mx-auto">
        {capabilities.map((f, i) => (
          <motion.div
            key={f.title}
            {...fadeUp}
            transition={{ delay: (i % 3) * 0.12 }}
            className="rounded-3xl bg-white border border-slate-200/80 p-7 h-full hover:shadow-[0_25px_50px_-15px_rgba(16,65,123,0.15)] hover:-translate-y-1.5 hover:border-celeste/40 transition-all duration-300"
          >
            <span className="flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-azul to-celeste text-white mb-5">
              <f.icon className="w-5 h-5" />
            </span>
            <h3 className="text-lg font-bold text-azul mb-3">{f.title}</h3>
            <p className="text-slate-500 text-[.98rem]">{f.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
