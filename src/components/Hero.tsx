import { motion } from "framer-motion";
import { Button } from "@mui/material";
import { trackEvent } from "@/hooks/useAnalytics";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const trustIndicators = [
  "Seguridad farmacológica",
  "Gestión familiar",
  "Protección de datos",
];

function HeroMockup() {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="w-full max-w-[380px] mx-auto"
    >
      <div className="rounded-[24px] bg-white border border-slate-200 shadow-[0_40px_80px_rgba(15,23,42,0.15)] p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="font-extrabold text-azul text-lg">
            Valens<span className="text-celeste">+</span>
          </span>
          <span className="text-[.7rem] font-semibold uppercase tracking-wide text-slate-400">
            Seguridad Farmacológica
          </span>
        </div>

        <div className="flex justify-between text-sm mb-4">
          <div>
            <p className="text-slate-400 text-xs">Paciente</p>
            <p className="font-semibold text-slate-800">María González</p>
          </div>
          <div className="text-right">
            <p className="text-slate-400 text-xs">Medicamentos activos</p>
            <p className="font-semibold text-slate-800">4</p>
          </div>
        </div>

        <div className="rounded-[16px] bg-red-50 border border-red-200 p-4 mb-4">
          <p className="text-red-600 font-bold text-sm mb-1">
            ⚠ Riesgo detectado
          </p>
          <p className="font-semibold text-slate-800 text-sm">
            Ibuprofeno + Warfarina
          </p>
          <p className="text-slate-500 text-xs mt-1">
            Posible interacción relevante
          </p>
          <button className="mt-3 text-xs font-bold text-white bg-azul rounded-full px-3 py-1.5">
            Ver detalles
          </button>
        </div>

        <div className="flex flex-col gap-1.5 text-sm text-slate-600">
          <span>✓ Perfil familiar</span>
          <span>✓ Tratamientos activos</span>
          <span>✓ Alertas preventivas</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="px-[8%] pt-[80px] pb-[70px] bg-gradient-to-b from-[#f8fafc] to-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center max-w-[1250px] mx-auto">
        <motion.div {...fadeUp}>
          <span className="inline-block text-xs font-bold tracking-[0.12em] uppercase mb-6 px-3 py-1 rounded-full bg-celeste/10 text-azul">
            Seguridad Farmacológica Inteligente
          </span>

          <h1 className="text-[2.6rem] leading-[1.15] font-extrabold text-azul">
            Protegemos a las personas de errores, interacciones y riesgos
            asociados al uso de medicamentos.
          </h1>

          <p className="text-slate-500 max-w-[560px] mt-6 text-[1.05rem]">
            Valens+ ayuda a pacientes, familias y cuidadores a comprender
            tratamientos, detectar posibles riesgos farmacológicos y tomar
            decisiones más seguras desde el hogar.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <a href="#waitlist" onClick={() => trackEvent("hero_cta_click")}>
              <Button
                variant="contained"
                sx={{
                  background: "#e77c5e",
                  padding: "16px 28px",
                  borderRadius: "14px",
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: "1.05rem",
                  "&:hover": { background: "#2dbecb" },
                }}
              >
                Solicitar acceso anticipado
              </Button>
            </a>

            <a href="#capacidades">
              <Button
                variant="outlined"
                sx={{
                  borderColor: "#10417b",
                  color: "#10417b",
                  padding: "16px 28px",
                  borderRadius: "14px",
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: "1.05rem",
                  "&:hover": { borderColor: "#2dbecb", color: "#2dbecb" },
                }}
              >
                Conocer la plataforma
              </Button>
            </a>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 mt-10 text-sm font-semibold text-slate-500">
            {trustIndicators.map((item) => (
              <span key={item}>✓ {item}</span>
            ))}
          </div>
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }}>
          <HeroMockup />
        </motion.div>
      </div>
    </section>
  );
}
