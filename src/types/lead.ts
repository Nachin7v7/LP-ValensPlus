export type LeadRole =
  | "paciente"
  | "familiar"
  | "cuidador"
  | "profesional_sanitario"
  | "farmacia";

export interface Lead {
  id: string;
  name: string;
  email: string;
  role: LeadRole;
  country?: string;
  createdAt: string;
}

export interface LeadInput {
  name: string;
  email: string;
  role: LeadRole;
  country?: string;
}
