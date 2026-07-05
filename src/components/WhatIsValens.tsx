import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function WhatIsValens() {
  return (
    <section className="px-[8%] py-[90px] bg-[#f4f7fb]">
      <motion.div {...fadeUp} className="max-w-[760px] mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-azul">
          Una capa de seguridad farmacológica para el hogar.
        </h2>

        <p className="mt-6 text-[1.05rem] text-slate-500 leading-relaxed">
          Valens+ combina inteligencia clínica, organización terapéutica y
          monitoreo preventivo para ayudar a las personas a gestionar
          medicamentos de forma más segura.
        </p>

        <div className="mt-8 inline-block border-l-4 border-celeste bg-white rounded-r-xl px-6 py-4 text-left shadow-sm">
          <p className="font-bold text-azul">No sustituye al profesional sanitario.</p>
          <p className="text-slate-500">Lo complementa.</p>
        </div>
      </motion.div>
    </section>
  );
}
