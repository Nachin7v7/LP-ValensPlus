import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function Vision() {
  return (
    <section className="px-[8%] py-[100px] bg-azul text-white text-center">
      <motion.div {...fadeUp} className="max-w-[780px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Estamos construyendo una nueva generación de seguridad
          farmacológica.
        </h2>

        <p className="mt-6 text-[1.05rem] text-slate-200 leading-relaxed">
          Creemos que la prevención no debe comenzar cuando aparece un
          problema. Nuestra misión es llevar herramientas de seguridad
          farmacológica inteligente a cada hogar, ayudando a las personas a
          tomar decisiones más seguras y mejor informadas sobre sus
          tratamientos.
        </p>
      </motion.div>
    </section>
  );
}
