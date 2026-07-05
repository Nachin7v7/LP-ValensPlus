import { motion } from "framer-motion";
import { Card, CardContent } from "@mui/material";
import SectionHeading from "@/components/shared/SectionHeading";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const cards = [
  {
    label: "Interacción detectada",
    main: "Ibuprofeno + Warfarina",
    detail: "Riesgo potencial identificado.",
  },
  {
    label: "Duplicidad terapéutica",
    main: "Paracetamol + Acetaminofén",
    detail: "Mismo principio activo detectado.",
  },
  {
    label: "Riesgo alimentario",
    main: "Warfarina + Espinaca",
    detail: "Posible interferencia detectada.",
  },
];

export default function ProtectionExamples() {
  return (
    <section className="px-[8%] py-[90px] bg-[#f4f7fb]">
      <SectionHeading
        eyebrow="Cómo te protege Valens+"
        title="Riesgos que Valens+ identifica antes que se conviertan en un problema."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 max-w-[1150px] mx-auto">
        {cards.map((c, i) => (
          <motion.div key={c.label} {...fadeUp} transition={{ delay: i * 0.15 }}>
            <Card
              sx={{
                borderRadius: "20px",
                border: "1px solid #fecaca",
                boxShadow: "none",
                height: "100%",
                "&:hover": { boxShadow: "0 20px 40px rgba(0,0,0,.08)" },
              }}
            >
              <CardContent>
                <p className="text-red-600 font-bold text-sm mb-3">
                  ⚠ {c.label}
                </p>
                <p className="font-extrabold text-azul text-lg mb-2">
                  {c.main}
                </p>
                <p className="text-slate-500 text-[.95rem]">{c.detail}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
