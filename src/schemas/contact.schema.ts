import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(120),
  email: z.string().email("E-mail inválido").max(200),
  phone: z.string().max(30).optional(),
  company: z.string().max(120).optional(),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres").max(5000),
});

export type ContactInput = z.infer<typeof contactSchema>;
