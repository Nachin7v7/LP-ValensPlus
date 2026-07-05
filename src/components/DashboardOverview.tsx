import { motion } from "framer-motion";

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
    <section className="px-[8%] py-[90px]">
      <motion.div {...fadeUp} className="text-center max-w-[720px] mx-auto mb-14">
        <h2 className="text-3xl md:text-4xl font-extrabold text-azul">
          Un producto pensado para acompañar día a día.
        </h2>
      </motion.div>

      <motion.div
        {...fadeUp}
        className="max-w-[720px] mx-auto rounded-[24px] bg-white border border-slate-200 shadow-[0_30px_60px_rgba(15,23,42,0.1)] p-8"
      >
        <p className="text-xs font-bold uppercase tracking-wide text-celeste mb-6">
          Panel Valens+
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-extrabold text-azul">{s.value}</p>
              <p className="text-slate-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-5">
          <span className="text-slate-500 text-sm">Estado general</span>
          <span className="font-bold text-emerald-600">Seguro</span>
        </div>
      </motion.div>
    </section>
  );
}
