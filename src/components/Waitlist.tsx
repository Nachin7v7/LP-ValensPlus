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
import { fadeUp, fadeUpDelayed } from "@/lib/motion";
import { submitLead } from "@/services/waitlist.service";
import { trackEvent } from "@/hooks/useAnalytics";
import { useI18n } from "@/i18n";
import type { LeadRole } from "@/types/lead";

const roleValues: LeadRole[] = [
  "paciente",
  "familiar",
  "cuidador",
  "profesional_sanitario",
  "farmacia",
];

function MobileMockup() {
  const { t } = useI18n();

  return (
    <div className="relative max-w-70 mx-auto">
      <div className="blob w-56 h-56 bg-celeste/20 -top-8 -right-8" />
      <div className="relative z-10 rounded-[28px] bg-white border border-slate-200/80 shadow-[0_35px_70px_-20px_rgba(16,65,123,0.3)] p-5">
        <p className="font-extrabold text-azul mb-4">
          Valens<span className="text-celeste">+</span>
        </p>

        <p className="text-slate-500 text-sm mb-4">{t.waitlist.mockup.greeting}</p>

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 mb-4">
          <p className="text-xs text-slate-400 mb-1">
            {t.waitlist.mockup.nextDoseLabel}
          </p>
          <p className="font-semibold text-slate-800">
            {t.waitlist.mockup.medication}
          </p>
          <p className="text-slate-500 text-sm mt-1">{t.waitlist.mockup.time}</p>
          <p className="flex items-center gap-1.5 text-emerald-600 text-sm font-semibold mt-2">
            <IconCheckCircle className="w-4 h-4" /> {t.waitlist.mockup.taken}
          </p>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">{t.waitlist.mockup.statusLabel}</span>
          <span className="font-semibold text-emerald-600">
            {t.waitlist.mockup.statusValue}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Waitlist() {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<LeadRole>("paciente");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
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
        err instanceof Error ? err.message : t.waitlist.errorFallback,
      );
    }
  }

  return (
    <section
      id="waitlist"
      className="relative overflow-hidden px-[6%] sm:px-[8%] py-16 md:py-25 bg-linear-to-b from-white to-[#f2f6fb]"
    >
      <div className="blob w-95 h-95 bg-coral/10 top-10 -left-20" />

      <motion.div
        {...fadeUp}
        className="relative z-10 text-center max-w-180 mx-auto mb-14"
      >
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase mb-5 px-4 py-1.5 rounded-full bg-white text-azul border border-celeste/30 shadow-sm">
          <IconShield className="w-3.5 h-3.5 text-celeste" /> {t.waitlist.badge}
        </span>

        <h2 className="text-3xl md:text-4xl font-extrabold text-azul">
          {t.waitlist.title}
        </h2>

        <p className="mt-5 text-[1.05rem] text-slate-500">
          {t.waitlist.subtitle}
        </p>
      </motion.div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-250 mx-auto">
        <motion.div
          {...fadeUp}
          className="rounded-[28px] bg-white border border-slate-200/80 shadow-[0_35px_70px_-25px_rgba(16,65,123,0.25)] p-6 sm:p-8"
        >
          {status === "success" ? (
            <Alert severity="success" sx={{ borderRadius: "14px" }}>
              <p className="font-bold mb-1">{t.waitlist.successTitle}</p>
              <p>{t.waitlist.successText}</p>
            </Alert>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <TextField
                label={t.waitlist.nameLabel}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                fullWidth
              />

              <TextField
                label={t.waitlist.emailLabel}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
              />

              <div>
                <FormLabel sx={{ fontSize: ".9rem", fontWeight: 600 }}>
                  {t.waitlist.roleLabel}
                </FormLabel>
                <RadioGroup
                  value={role}
                  onChange={(e) => setRole(e.target.value as LeadRole)}
                >
                  {roleValues.map((value) => (
                    <FormControlLabel
                      key={value}
                      value={value}
                      control={<Radio size="small" />}
                      label={t.waitlist.roles[value]}
                    />
                  ))}
                </RadioGroup>
              </div>

              {status === "error" && (
                <Alert severity="error" sx={{ borderRadius: "14px" }}>
                  {errorMessage}
                </Alert>
              )}

              <PrimaryButton
                type="submit"
                disabled={status === "loading"}
                sx={{ width: "100%", justifyContent: "center" }}
              >
                {status === "loading" ? (
                  <CircularProgress size={22} sx={{ color: "white" }} />
                ) : (
                  t.waitlist.submit
                )}
              </PrimaryButton>

              <a
                href="mailto:contacto@valensplus.com"
                onClick={() => trackEvent("contact_click")}
                className="text-center text-sm font-semibold text-azul hover:text-celeste transition-colors"
              >
                {t.waitlist.contactLink}
              </a>
            </form>
          )}
        </motion.div>

        <motion.div {...fadeUpDelayed(0.15)}>
          <MobileMockup />
        </motion.div>
      </div>
    </section>
  );
}
