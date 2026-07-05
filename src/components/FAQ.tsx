import { useState, type SyntheticEvent } from "react";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import SectionHeading from "@/components/shared/SectionHeading";
import { IconPlus } from "@/components/shared/Icons";
import { trackEvent } from "@/hooks/useAnalytics";
import { useI18n } from "@/i18n";

export default function FAQ() {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState<number | false>(false);

  function handleChange(index: number) {
    return (_: SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? index : false);
      if (isExpanded) trackEvent("faq_open");
    };
  }

  return (
    <section id="faq" className="px-[6%] sm:px-[8%] py-16 md:py-22.5 bg-[#f4f7fb]">
      <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} />

      <div className="max-w-190 mx-auto flex flex-col gap-3">
        {t.faq.items.map((faq, i) => (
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
                    expanded === i
                      ? "bg-azul text-white rotate-45"
                      : "bg-celeste/10 text-azul"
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
