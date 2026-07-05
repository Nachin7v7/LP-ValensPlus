import { motion } from "framer-motion";
import { IconCheckCircle } from "@/components/shared/Icons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const stats = [
  { label: "Pacientes gestionados", value: "4" },
  { label: "Tratamientos activos", value: "12" },
  { label: "Interacciones detectadas", value: "2" },
  { label: "Alertas resueltas", value: "7" },
];

export default function DashboardOverview() {
  return (
    <section className="relative overflow-hidden px-[8%] py-16 md:py-[90px]">
      <div className="blob w-[380px] h-[380px] bg-celeste/10 top-10 left-1/2 -translate-x-1/2" />

      <motion.div {...fadeUp} className="relative z-10 text-center max-w-[720px] mx-auto mb-14">
        <h2 className="text-3xl md:text-4xl font-extrabold text-azul">
          Un producto pensado para acompañar día a día.
        </h2>
      </motion.div>

      <motion.div
        {...fadeUp}
        className="relative z-10 max-w-[720px] mx-auto rounded-[28px] bg-white border border-slate-200/80 shadow-[0_40px_80px_-25px_rgba(16,65,123,0.25)] p-8"
      >
        <p className="text-xs font-bold uppercase tracking-wide text-celeste mb-6">
          Panel Valens+
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-extrabold text-gradient">{s.value}</p>
              <p className="text-slate-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-5">
          <span className="text-slate-500 text-sm">Estado general</span>
          <span className="flex items-center gap-1.5 font-bold text-emerald-600">
            <IconCheckCircle className="w-4 h-4" /> Seguro
          </span>
        </div>
      </motion.div>
    </section>
  );
}
