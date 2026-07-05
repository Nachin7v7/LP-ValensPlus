import { motion } from "framer-motion";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconCheckCircle } from "@/components/shared/Icons";
import { fadeUp } from "@/lib/motion";
import { useI18n } from "@/i18n";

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

const rowMarks: { tradicional: Mark; recordatorio: Mark; valens: Mark }[] = [
  { tradicional: "no", recordatorio: "no", valens: "yes" },
  { tradicional: "no", recordatorio: "no", valens: "yes" },
  { tradicional: "no", recordatorio: "partial", valens: "yes" },
  { tradicional: "no", recordatorio: "no", valens: "yes" },
  { tradicional: "no", recordatorio: "no", valens: "yes" },
  { tradicional: "no", recordatorio: "partial", valens: "yes" },
  { tradicional: "no", recordatorio: "no", valens: "yes" },
];

export default function ComparisonTable() {
  const { t } = useI18n();

  return (
    <section className="px-[6%] sm:px-[8%] py-16 md:py-22.5 bg-[#f4f7fb]">
      <SectionHeading
        eyebrow={t.comparison.eyebrow}
        title={t.comparison.title}
      />

      <motion.div
        {...fadeUp}
        className="max-w-225 mx-auto overflow-x-auto rounded-3xl border border-slate-200/80 bg-white shadow-[0_30px_60px_-25px_rgba(16,65,123,0.2)]"
      >
        <table className="w-full min-w-160 text-sm">
          <thead>
            <tr>
              <th className="text-left font-bold text-azul p-4 bg-white">
                {t.comparison.headers.feature}
              </th>
              <th className="font-semibold text-slate-400 p-4 bg-white">
                {t.comparison.headers.traditional}
              </th>
              <th className="font-semibold text-slate-400 p-4 bg-white">
                {t.comparison.headers.reminders}
              </th>
              <th className="font-extrabold text-white p-4 bg-linear-to-br from-azul to-[#0b3159] rounded-t-none">
                {t.comparison.headers.valens}
              </th>
            </tr>
          </thead>
          <tbody>
            {t.comparison.rows.map((feature, i) => {
              const r = rowMarks[i];
              return (
                <tr
                  key={feature}
                  className={i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}
                >
                  <td className="text-left font-semibold text-slate-700 p-4">
                    {feature}
                  </td>
                  <td className={`text-center p-4 ${markStyles[r.tradicional]}`}>
                    {marks[r.tradicional]}
                  </td>
                  <td className={`text-center p-4 ${markStyles[r.recordatorio]}`}>
                    {marks[r.recordatorio]}
                  </td>
                  <td className="text-center p-4 bg-celeste/5">
                    {r.valens === "yes" ? (
                      <IconCheckCircle className="w-5 h-5 text-celeste mx-auto" />
                    ) : (
                      <span className={markStyles[r.valens]}>
                        {marks[r.valens]}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </motion.div>
    </section>
  );
}
