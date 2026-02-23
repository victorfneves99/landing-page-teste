import { z } from "zod";

export const leadSchema = z.object({
  nome: z
    .string()
    .min(2, "Informe seu nome completo")
    .max(120, "Nome muito longo"),
  telefone: z
    .string()
    .min(10, "Informe um telefone com DDD")
    .max(20, "Telefone inválido")
    .regex(/^[0-9()\-\s+]+$/, "Use apenas números e caracteres válidos"),
  email: z.string().email("Informe um e-mail válido"),
});

export type LeadFormData = z.infer<typeof leadSchema>;
