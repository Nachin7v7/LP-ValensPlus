import { motion } from "framer-motion";
import { Card, CardContent } from "@mui/material";
import SectionHeading from "@/components/shared/SectionHeading";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const capabilities = [
  {
    title: "Detección de interacciones",
    text: "Analiza posibles interacciones entre medicamentos, suplementos y alimentos para identificar riesgos antes de que se conviertan en un problema.",
  },
  {
    title: "Interpretación inteligente",
    text: "Transforma indicaciones médicas complejas en instrucciones claras y comprensibles.",
  },
  {
    title: "Seguimiento terapéutico",
    text: "Centraliza tratamientos, horarios y recordatorios en un único lugar.",
  },
  {
    title: "Prevención farmacológica",
    text: "Identifica posibles duplicidades, incompatibilidades y situaciones de riesgo.",
  },
  {
    title: "Historial unificado",
    text: "Mantiene un registro organizado de tratamientos y cambios terapéuticos.",
  },
  {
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
          <motion.div key={f.title} {...fadeUp} transition={{ delay: (i % 3) * 0.12 }}>
            <Card
              sx={{
                borderRadius: "20px",
                border: "1px solid #e5e7eb",
                boxShadow: "none",
                height: "100%",
                "&:hover": { boxShadow: "0 20px 40px rgba(0,0,0,.08)" },
              }}
            >
              <CardContent>
                <h3 className="text-lg font-bold text-azul mb-3">
                  {f.title}
                </h3>
                <p className="text-slate-500 text-[.98rem]">{f.text}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
