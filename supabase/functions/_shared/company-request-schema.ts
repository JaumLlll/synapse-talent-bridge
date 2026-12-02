import { z } from "https://esm.sh/zod@3.25.76";

export const companyRequestSchema = z.object({
  company_name: z.string().trim().min(1, "Informe o nome da empresa.").max(150),
  contact_name: z.string().trim().min(1, "Informe seu nome.").max(100),
  email: z.string().trim().email("Informe um e-mail válido.").max(255),
  phone: z.string().trim().min(8, "Informe um telefone válido.").max(30).regex(/^[+\d\s().-]+$/, "Informe um telefone válido."),
  message: z.string().trim().min(1, "Conte sobre sua necessidade.").max(2000),
}).strict();