import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const bloques = [
  {
    title: "Cifrado de datos",
    text: "Protección avanzada de información sensible.",
  },
  {
    title: "Control de acceso",
    text: "Solo usuarios autorizados pueden acceder a la información.",
  },
  {
    title: "Privacidad por diseño",
    text: "La protección de datos forma parte de la arquitectura del sistema.",
  },
  {
    title: "Infraestructura segura",
    text: "Entornos diseñados para minimizar riesgos y proteger la continuidad operativa.",
  },
];

const centro = [
  "Datos cifrados",
  "Acceso protegido",
  "Actividad auditada",
  "Infraestructura segura",
];

export default function SecuritySection() {
  return (
    <section className="px-[8%] py-[90px] bg-slate-950 text-white">
      <SectionHeading
        light
        eyebrow="Seguridad y privacidad"
        title="La protección de los datos es parte del tratamiento."
        subtitle="La información de salud requiere los más altos estándares de protección. Valens+ ha sido diseñado bajo principios de privacidad, seguridad y control del usuario."
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-[1150px] mx-auto mb-16">
        {bloques.map((b, i) => (
          <motion.div
            key={b.title}
            {...fadeUp}
            transition={{ delay: i * 0.1 }}
            className="rounded-[18px] bg-white/5 border border-white/10 p-6"
          >
            <h3 className="font-bold text-celeste mb-2">{b.title}</h3>
            <p className="text-slate-400 text-sm">{b.text}</p>
          </motion.div>
        ))}
      </div>

      <motion.div {...fadeUp} className="max-w-[420px] mx-auto rounded-[22px] bg-white/5 border border-white/10 p-6">
        <p className="text-xs font-bold uppercase tracking-wide text-celeste mb-4">
          Centro de Seguridad
        </p>

        <div className="flex flex-col gap-2 text-sm font-medium mb-5">
          {centro.map((c) => (
            <span key={c}>✓ {c}</span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-slate-400 text-sm">Estado</span>
          <span className="font-bold text-emerald-400">Protegido</span>
        </div>
      </motion.div>
    </section>
  );
}
