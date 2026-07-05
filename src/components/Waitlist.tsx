import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Alert,
  CircularProgress,
} from "@mui/material";
import { PrimaryButton } from "@/components/shared/Buttons";
import { IconCheckCircle, IconShield } from "@/components/shared/Icons";
import { submitLead } from "@/services/waitlist.service";
import { trackEvent } from "@/hooks/useAnalytics";
import type { LeadRole } from "@/types/lead";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const roleOptions: { value: LeadRole; label: string }[] = [
  { value: "paciente", label: "Paciente" },
  { value: "familiar", label: "Familiar" },
  { value: "cuidador", label: "Cuidador" },
  { value: "profesional_sanitario", label: "Profesional sanitario" },
  { value: "farmacia", label: "Farmacia" },
];

function MobileMockup() {
  return (
    <div className="relative max-w-[280px] mx-auto">
      <div className="blob w-56 h-56 bg-celeste/20 -top-8 -right-8" />
      <div className="relative z-10 rounded-[28px] bg-white border border-slate-200/80 shadow-[0_35px_70px_-20px_rgba(16,65,123,0.3)] p-5">
        <p className="font-extrabold text-azul mb-4">
          Valens<span className="text-celeste">+</span>
        </p>

        <p className="text-slate-500 text-sm mb-4">Buenos días, Ana</p>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 mb-4">
          <p className="text-xs text-slate-400 mb-1">Próxima dosis</p>
          <p className="font-semibold text-slate-800">Metformina</p>
          <p className="text-slate-500 text-sm mt-1">08:00</p>
          <p className="flex items-center gap-1.5 text-emerald-600 text-sm font-semibold mt-2">
            <IconCheckCircle className="w-4 h-4" /> Tomada
          </p>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Estado</span>
          <span className="font-semibold text-emerald-600">Sin alertas activas</span>
        </div>
      </div>
    </div>
  );
}

export default function Waitlist() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<LeadRole>("paciente");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      await submitLead({ name, email, role });
      trackEvent("waitlist_signup");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "No se pudo completar el registro."
      );
    }
  }

  return (
    <section id="waitlist" className="relative overflow-hidden px-[8%] py-16 md:py-[100px] bg-gradient-to-b from-white to-[#f2f6fb]">
      <div className="blob w-[380px] h-[380px] bg-coral/10 top-10 -left-20" />

      <motion.div {...fadeUp} className="relative z-10 text-center max-w-[720px] mx-auto mb-14">
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase mb-5 px-4 py-1.5 rounded-full bg-white text-azul border border-celeste/30 shadow-sm">
          <IconShield className="w-3.5 h-3.5 text-celeste" /> Acceso anticipado
        </span>

        <h2 className="text-3xl md:text-4xl font-extrabold text-azul">
          La seguridad farmacológica no debería depender de la suerte.
        </h2>

        <p className="mt-5 text-[1.05rem] text-slate-500">
          Únete a las personas que quieren tomar decisiones más seguras sobre
          medicamentos.
        </p>
      </motion.div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center max-w-[1000px] mx-auto">
        <motion.div {...fadeUp} className="rounded-[28px] bg-white border border-slate-200/80 shadow-[0_35px_70px_-25px_rgba(16,65,123,0.25)] p-8">
          {status === "success" ? (
            <Alert severity="success" sx={{ borderRadius: "14px" }}>
              <p className="font-bold mb-1">
                Ya formas parte de la lista de acceso anticipado.
              </p>
              <p>
                Te mantendremos informado sobre avances, pruebas beta y
                lanzamiento oficial.
              </p>
            </Alert>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <TextField
                label="Nombre completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                fullWidth
              />

              <TextField
                label="Correo electrónico"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
              />

              <div>
                <FormLabel sx={{ fontSize: ".9rem", fontWeight: 600 }}>
                  Soy:
                </FormLabel>
                <RadioGroup
                  value={role}
                  onChange={(e) => setRole(e.target.value as LeadRole)}
                >
                  {roleOptions.map((opt) => (
                    <FormControlLabel
                      key={opt.value}
                      value={opt.value}
                      control={<Radio size="small" />}
                      label={opt.label}
                    />
                  ))}
                </RadioGroup>
              </div>

              {status === "error" && (
                <Alert severity="error" sx={{ borderRadius: "14px" }}>
                  {errorMessage}
                </Alert>
              )}

              <PrimaryButton type="submit" disabled={status === "loading"} sx={{ width: "100%", justifyContent: "center" }}>
                {status === "loading" ? (
                  <CircularProgress size={22} sx={{ color: "white" }} />
                ) : (
                  "Solicitar acceso anticipado"
                )}
              </PrimaryButton>

              <a
                href="mailto:contacto@valensplus.com"
                onClick={() => trackEvent("contact_click")}
                className="text-center text-sm font-semibold text-azul hover:text-celeste transition-colors"
              >
                Contactar al equipo
              </a>
            </form>
          )}
        </motion.div>

        <motion.div {...fadeUp} transition={{ duration: 0.5, delay: 0.15 }}>
          <MobileMockup />
        </motion.div>
      </div>
    </section>
  );
}
