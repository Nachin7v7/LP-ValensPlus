import { motion } from "framer-motion";
import { PrimaryButton, SecondaryButton } from "@/components/shared/Buttons";
import { IconAlertTriangle, IconCheckCircle, IconShield } from "@/components/shared/Icons";
import { trackEvent } from "@/hooks/useAnalytics";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const trustIndicators = [
  { icon: IconShield, label: "Seguridad farmacológica" },
  { icon: IconCheckCircle, label: "Gestión familiar" },
  { icon: IconShield, label: "Protección de datos" },
];

function HeroMockup() {
  return (
    <motion.div whileHover={{ y: -8 }} className="relative w-full max-w-[380px] mx-auto">
      <div className="blob w-72 h-72 bg-celeste/25 -top-10 -right-10" />
      <div className="blob w-64 h-64 bg-coral/20 -bottom-10 -left-10" />

      <div className="relative z-10 rounded-[28px] bg-white/90 backdrop-blur border border-white shadow-[0_50px_100px_-20px_rgba(16,65,123,0.35)] p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="font-extrabold text-azul text-lg">
            Valens<span className="text-celeste">+</span>
          </span>
          <span className="text-[.65rem] font-bold uppercase tracking-wide text-slate-400">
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

        <div className="rounded-2xl bg-gradient-to-br from-red-50 to-orange-50 border border-red-200/70 p-4 mb-4">
          <p className="flex items-center gap-1.5 text-red-600 font-bold text-sm mb-1">
            <IconAlertTriangle className="w-4 h-4" /> Riesgo detectado
          </p>
          <p className="font-semibold text-slate-800 text-sm">Ibuprofeno + Warfarina</p>
          <p className="text-slate-500 text-xs mt-1">Posible interacción relevante</p>
          <button className="mt-3 text-xs font-bold text-white bg-azul rounded-full px-3 py-1.5">
            Ver detalles
          </button>
        </div>

        <div className="flex flex-col gap-1.5 text-sm text-slate-600 font-medium">
          <span className="flex items-center gap-2">
            <IconCheckCircle className="w-4 h-4 text-emerald-500" /> Perfil familiar
          </span>
          <span className="flex items-center gap-2">
            <IconCheckCircle className="w-4 h-4 text-emerald-500" /> Tratamientos activos
          </span>
          <span className="flex items-center gap-2">
            <IconCheckCircle className="w-4 h-4 text-emerald-500" /> Alertas preventivas
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-[8%] pt-12 pb-14 md:pt-[90px] md:pb-[80px] bg-gradient-to-b from-[#f2f6fb] to-white">
      <div className="blob w-[420px] h-[420px] bg-celeste/15 -top-40 left-1/4" />
      <div className="blob w-[380px] h-[380px] bg-azul/10 top-20 right-0" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center max-w-[1250px] mx-auto">
        <motion.div {...fadeUp}>
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase mb-6 px-4 py-1.5 rounded-full bg-white border border-celeste/30 text-azul shadow-sm">
            <IconShield className="w-3.5 h-3.5 text-celeste" />
            Seguridad Farmacológica Inteligente
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.7rem] leading-[1.15] font-extrabold text-azul">
            Protegemos a las personas de{" "}
            <span className="text-gradient">errores, interacciones y riesgos</span>{" "}
            asociados al uso de medicamentos.
          </h1>

          <p className="text-slate-500 max-w-[560px] mt-6 text-[1.05rem]">
            Valens+ ayuda a pacientes, familias y cuidadores a comprender
            tratamientos, detectar posibles riesgos farmacológicos y tomar
            decisiones más seguras desde el hogar.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">
            <PrimaryButton
              href="#waitlist"
              withArrow
              onClick={() => trackEvent("hero_cta_click")}
            >
              Solicitar acceso anticipado
            </PrimaryButton>

            <SecondaryButton href="#capacidades">Conocer la plataforma</SecondaryButton>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 mt-10 text-sm font-semibold text-slate-500">
            {trustIndicators.map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-celeste" /> {label}
              </span>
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
