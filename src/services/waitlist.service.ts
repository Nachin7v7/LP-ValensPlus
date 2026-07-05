import type { LeadInput } from "@/types/lead";

const CONTACT_EMAIL = "contacto@valensplus.com";

export async function submitLead(input: LeadInput): Promise<void> {
  const subject = encodeURIComponent(
    "Nueva solicitud de acceso anticipado - Valens+"
  );
  const body = encodeURIComponent(
    [
      `Nombre: ${input.name}`,
      `Email: ${input.email}`,
      `Rol: ${input.role}`,
      input.country ? `País: ${input.country}` : null,
    ]
      .filter(Boolean)
      .join("\n")
  );

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}
