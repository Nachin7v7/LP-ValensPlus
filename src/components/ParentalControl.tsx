import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const caracteristicas = [
  "Perfiles infantiles",
  "Supervisión parental",
  "Historial terapéutico",
  "Alertas y recordatorios",
];

function ParentalMockup() {
  return (
    <div className="rounded-[24px] bg-white border border-slate-200 shadow-[0_30px_60px_rgba(15,23,42,0.12)] p-6 max-w-[380px] mx-auto">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="font-extrabold text-azul text-lg">Mateo</p>
          <p className="text-xs text-slate-400">7 años</p>
        </div>
        <span className="text-[.7rem] font-semibold uppercase tracking-wide text-celeste bg-celeste/10 rounded-full px-3 py-1">
          Tratamiento activo
        </span>
      </div>

      <div className="rounded-[16px] bg-slate-50 border border-slate-200 p-4 mb-4">
        <p className="font-semibold text-slate-800">Amoxicilina</p>
        <p className="text-slate-500 text-sm mt-1">Próxima dosis: 18:00</p>
      </div>

      <div className="flex flex-col gap-1.5 text-sm font-semibold text-emerald-600">
        <span>✓ Dosis registrada</span>
        <span>✓ Seguimiento activo</span>
      </div>
    </div>
  );
}

export default function ParentalControl() {
  return (
    <section className="px-[8%] py-[90px] bg-[#f4f7fb]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center max-w-[1150px] mx-auto">
        <motion.div {...fadeUp} className="order-2 lg:order-1">
          <ParentalMockup />
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }} className="order-1 lg:order-2">
          <h2 className="text-3xl md:text-4xl font-extrabold text-azul mb-6">
            Más tranquilidad para quienes cuidan.
          </h2>

          <p className="text-slate-500 text-[1.05rem] mb-8">
            Valens+ ayuda a reducir errores frecuentes en la administración de
            medicamentos pediátricos mediante seguimiento organizado y acceso
            rápido a información relevante.
          </p>

          <div className="flex flex-col gap-2 text-slate-600 font-medium">
            {caracteristicas.map((c) => (
              <span key={c}>✓ {c}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
