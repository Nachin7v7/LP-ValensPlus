import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconLock, IconShield, IconEye, IconServer, IconCheckCircle } from "@/components/shared/Icons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const bloques = [
  {
    icon: IconLock,
    title: "Cifrado de datos",
    text: "Protección avanzada de información sensible.",
  },
  {
    icon: IconShield,
    title: "Control de acceso",
    text: "Solo usuarios autorizados pueden acceder a la información.",
  },
  {
    icon: IconEye,
    title: "Privacidad por diseño",
    text: "La protección de datos forma parte de la arquitectura del sistema.",
  },
  {
    icon: IconServer,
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
    <section id="seguridad" className="relative overflow-hidden px-[8%] py-[90px] bg-slate-950 text-white">
      <div className="blob w-[420px] h-[420px] bg-celeste/10 -top-32 -left-20" />
      <div className="blob w-[380px] h-[380px] bg-coral/10 bottom-0 right-0" />

      <div className="relative z-10">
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
              className="rounded-2xl bg-white/5 border border-white/10 p-6 hover:bg-white/10 hover:border-celeste/30 transition-all duration-300"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-celeste/15 text-celeste mb-4">
                <b.icon className="w-5 h-5" />
              </span>
              <h3 className="font-bold text-white mb-2">{b.title}</h3>
              <p className="text-slate-400 text-sm">{b.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...fadeUp} className="max-w-[420px] mx-auto rounded-[24px] bg-white/5 border border-white/10 p-6 backdrop-blur">
          <p className="text-xs font-bold uppercase tracking-wide text-celeste mb-4">
            Centro de Seguridad
          </p>

          <div className="flex flex-col gap-2.5 text-sm font-medium mb-5">
            {centro.map((c) => (
              <span key={c} className="flex items-center gap-2">
                <IconCheckCircle className="w-4 h-4 text-celeste" /> {c}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <span className="text-slate-400 text-sm">Estado</span>
            <span className="font-bold text-emerald-400">Protegido</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
