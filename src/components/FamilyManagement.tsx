import { motion } from "framer-motion";
import { IconCheckCircle, IconAlertTriangle } from "@/components/shared/Icons";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const idealPara = ["Padres", "Hijos", "Adultos mayores", "Pacientes crónicos", "Cuidadores"];

const beneficios = [
  "Seguimiento centralizado",
  "Historial individual",
  "Control compartido",
  "Mayor seguridad en el hogar",
];

const familyMembers = ["Ana", "Carlos", "Mateo", "Abuela Rosa"];

function FamilyMockup() {
  return (
    <div className="relative max-w-[420px] mx-auto">
      <div className="blob w-64 h-64 bg-celeste/15 -bottom-8 -right-8" />
      <div className="relative z-10 rounded-[28px] bg-white border border-slate-200/80 shadow-[0_35px_70px_-20px_rgba(16,65,123,0.25)] overflow-hidden">
        <div className="flex">
          <aside className="w-[150px] shrink-0 bg-gradient-to-b from-azul to-[#0b3159] text-white p-4">
            <p className="text-[.65rem] font-bold uppercase tracking-normal text-celeste mb-4 leading-tight">
              Familia Pérez
            </p>
            <ul className="flex flex-col gap-3 text-sm font-semibold">
              {familyMembers.map((name) => (
                <li key={name} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-celeste" />
                  {name}
                </li>
              ))}
            </ul>
          </aside>

          <div className="flex-1 p-5 flex flex-col gap-4">
            <div>
              <p className="font-bold text-azul">Ana</p>
              <p className="text-xs text-slate-400 mt-1">3 tratamientos activos</p>
              <p className="flex items-center gap-1.5 text-emerald-600 text-sm font-semibold mt-2">
                <IconCheckCircle className="w-4 h-4" /> Adherencia 98%
              </p>
              <p className="text-slate-500 text-xs mt-1">Sin riesgos detectados</p>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <p className="font-bold text-azul">Abuela Rosa</p>
              <p className="text-xs text-slate-400 mt-1">5 tratamientos activos</p>
              <p className="flex items-center gap-1.5 text-amber-600 text-sm font-semibold mt-2">
                <IconAlertTriangle className="w-4 h-4" /> Revisar interacción
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FamilyManagement() {
  return (
    <section id="familia" className="relative overflow-hidden px-[8%] py-16 md:py-[90px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center max-w-[1150px] mx-auto">
        <motion.div {...fadeUp}>
          <h2 className="text-3xl md:text-4xl font-extrabold text-azul mb-6">
            Una plataforma para toda la familia.
          </h2>

          <p className="text-slate-500 text-[1.05rem] mb-8">
            Gestiona múltiples perfiles desde una sola cuenta.
          </p>

          <p className="font-bold text-azul mb-3">Ideal para:</p>
          <div className="flex flex-wrap gap-3 mb-8">
            {idealPara.map((item) => (
              <span
                key={item}
                className="text-sm font-semibold text-azul bg-celeste/15 border border-celeste/20 rounded-full px-4 py-1.5"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 text-slate-600 font-medium">
            {beneficios.map((b) => (
              <span key={b} className="flex items-center gap-2">
                <IconCheckCircle className="w-4 h-4 text-celeste" /> {b}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }}>
          <FamilyMockup />
        </motion.div>
      </div>
    </section>
  );
}
