import { useState, type SyntheticEvent } from "react";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconPlus } from "@/components/shared/Icons";
import { trackEvent } from "@/hooks/useAnalytics";

const faqs = [
  {
    question: "¿Valens+ reemplaza a mi médico?",
    answer:
      "No. Valens+ ayuda a comprender y organizar información farmacológica, pero no sustituye el criterio clínico profesional.",
  },
  {
    question: "¿Cómo detecta posibles riesgos?",
    answer:
      "Analizando información farmacológica relevante para identificar posibles interacciones e incompatibilidades.",
  },
  {
    question: "¿Mis datos están protegidos?",
    answer:
      "Sí. La plataforma está diseñada bajo principios de privacidad y seguridad.",
  },
  {
    question: "¿Puedo gestionar familiares?",
    answer:
      "Sí. Valens+ permite administrar varios perfiles desde una misma cuenta.",
  },
  {
    question: "¿Funciona para adultos mayores?",
    answer: "Sí. Es uno de los principales escenarios de uso.",
  },
];

export default function FAQ() {
  const [expanded, setExpanded] = useState<number | false>(false);

  function handleChange(index: number) {
    return (_: SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? index : false);
      if (isExpanded) trackEvent("faq_open");
    };
  }

  return (
    <section id="faq" className="px-[8%] py-16 md:py-[90px] bg-[#f4f7fb]">
      <SectionHeading eyebrow="Preguntas frecuentes" title="¿Tienes dudas sobre Valens+?" />

      <div className="max-w-[760px] mx-auto flex flex-col gap-3">
        {faqs.map((faq, i) => (
          <Accordion
            key={faq.question}
            expanded={expanded === i}
            onChange={handleChange(i)}
            disableGutters
            sx={{
              borderRadius: "16px !important",
              border: "1px solid #e5e7eb",
              boxShadow: "none",
              overflow: "hidden",
              "&::before": { display: "none" },
              "&:hover": { borderColor: "#2dbecb55" },
            }}
          >
            <AccordionSummary
              expandIcon={
                <span
                  className={`flex items-center justify-center w-7 h-7 rounded-full transition-all duration-300 ${
                    expanded === i ? "bg-azul text-white rotate-45" : "bg-celeste/10 text-azul"
                  }`}
                >
                  <IconPlus className="w-4 h-4" />
                </span>
              }
            >
              <span className="font-bold text-azul">{faq.question}</span>
            </AccordionSummary>
            <AccordionDetails>
              <p className="text-slate-500">{faq.answer}</p>
            </AccordionDetails>
          </Accordion>
        ))}
      </div>
    </section>
  );
}
