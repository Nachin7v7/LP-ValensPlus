import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconHeart, IconUsers, IconShield, IconPill, IconBuilding } from "@/components/shared/Icons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const audiences = [
  { icon: IconHeart, title: "Pacientes", text: "Comprenden mejor sus tratamientos." },
  { icon: IconUsers, title: "Familias", text: "Coordinan medicamentos de manera más segura." },
  { icon: IconShield, title: "Cuidadores", text: "Centralizan seguimiento y control." },
  { icon: IconPill, title: "Farmacias", text: "Pueden fortalecer la educación farmacéutica." },
  { icon: IconBuilding, title: "Instituciones de salud", text: "Mejoran continuidad y seguridad terapéutica." },
];

export default function Ecosystem() {
  return (
    <section className="px-[8%] py-[90px]">
      <SectionHeading eyebrow="Para quién es Valens+" title="Diseñado para cada actor del cuidado." />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-[1200px] mx-auto">
        {audiences.map((a, i) => (
          <motion.div
            key={a.title}
            {...fadeUp}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl bg-white border border-slate-200/80 p-6 h-full hover:shadow-[0_20px_45px_-20px_rgba(16,65,123,0.2)] hover:-translate-y-1 hover:border-celeste/40 transition-all duration-300"
          >
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-celeste/10 text-azul mb-4">
              <a.icon className="w-5 h-5" />
            </span>
            <h3 className="font-bold text-azul mb-2">{a.title}</h3>
            <p className="text-slate-500 text-sm">{a.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
