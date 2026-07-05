import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconCheckCircle } from "@/components/shared/Icons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

type Mark = "yes" | "no" | "partial";

const marks: Record<Mark, string> = {
  yes: "✓",
  no: "–",
  partial: "~",
};

const markStyles: Record<Mark, string> = {
  yes: "text-emerald-600 font-bold",
  no: "text-slate-300",
  partial: "text-amber-500 font-bold",
};

const rows: { feature: string; tradicional: Mark; recordatorio: Mark; valens: Mark }[] = [
  { feature: "Interpretación de recetas", tradicional: "no", recordatorio: "no", valens: "yes" },
  { feature: "Detección de interacciones", tradicional: "no", recordatorio: "no", valens: "yes" },
  { feature: "Seguimiento familiar", tradicional: "no", recordatorio: "partial", valens: "yes" },
  { feature: "Control parental", tradicional: "no", recordatorio: "no", valens: "yes" },
  { feature: "Prevención farmacológica", tradicional: "no", recordatorio: "no", valens: "yes" },
  { feature: "Historial terapéutico", tradicional: "no", recordatorio: "partial", valens: "yes" },
  { feature: "Protección avanzada de datos", tradicional: "no", recordatorio: "no", valens: "yes" },
];

export default function ComparisonTable() {
  return (
    <section className="px-[8%] py-16 md:py-[90px] bg-[#f4f7fb]">
      <SectionHeading eyebrow="Diferenciación" title="¿Por qué Valens+ es diferente?" />

      <motion.div
        {...fadeUp}
        className="max-w-[900px] mx-auto overflow-x-auto rounded-[24px] border border-slate-200/80 bg-white shadow-[0_30px_60px_-25px_rgba(16,65,123,0.2)]"
      >
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr>
              <th className="text-left font-bold text-azul p-4 bg-white">Función</th>
              <th className="font-semibold text-slate-400 p-4 bg-white">Métodos tradicionales</th>
              <th className="font-semibold text-slate-400 p-4 bg-white">Apps de recordatorio</th>
              <th className="font-extrabold text-white p-4 bg-gradient-to-br from-azul to-[#0b3159] rounded-t-none">
                Valens+
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.feature} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}>
                <td className="text-left font-semibold text-slate-700 p-4">{r.feature}</td>
                <td className={`text-center p-4 ${markStyles[r.tradicional]}`}>{marks[r.tradicional]}</td>
                <td className={`text-center p-4 ${markStyles[r.recordatorio]}`}>{marks[r.recordatorio]}</td>
                <td className="text-center p-4 bg-celeste/5">
                  {r.valens === "yes" ? (
                    <IconCheckCircle className="w-5 h-5 text-celeste mx-auto" />
                  ) : (
                    <span className={markStyles[r.valens]}>{marks[r.valens]}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </section>
  );
}
