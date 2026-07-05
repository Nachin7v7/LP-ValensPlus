import { motion } from "framer-motion";
import { Card, CardContent } from "@mui/material";
import SectionHeading from "@/components/shared/SectionHeading";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const audiences = [
  { title: "Pacientes", text: "Comprenden mejor sus tratamientos." },
  { title: "Familias", text: "Coordinan medicamentos de manera más segura." },
  { title: "Cuidadores", text: "Centralizan seguimiento y control." },
  { title: "Farmacias", text: "Pueden fortalecer la educación farmacéutica." },
  { title: "Instituciones de salud", text: "Mejoran continuidad y seguridad terapéutica." },
];

export default function Ecosystem() {
  return (
    <section className="px-[8%] py-[90px]">
      <SectionHeading eyebrow="Para quién es Valens+" title="Diseñado para cada actor del cuidado." />

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-[1200px] mx-auto">
        {audiences.map((a, i) => (
          <motion.div key={a.title} {...fadeUp} transition={{ delay: i * 0.1 }}>
            <Card
              sx={{
                borderRadius: "18px",
                border: "1px solid #e5e7eb",
                boxShadow: "none",
                height: "100%",
                "&:hover": { boxShadow: "0 20px 40px rgba(0,0,0,.08)" },
              }}
            >
              <CardContent>
                <h3 className="font-bold text-azul mb-2">{a.title}</h3>
                <p className="text-slate-500 text-sm">{a.text}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
