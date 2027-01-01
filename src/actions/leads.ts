"use server";

import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { contactSchema } from "@/schemas/contact.schema";
import { isRateLimited, ipFromHeaders, RATE_LIMITS } from "@/lib/rate-limit";
import type { ActionResult } from "@/types";

async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("Não autorizado.");
  }
  return session;
}

export async function submitLead(
  _prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    phone: (formData.get("phone") as string) || undefined,
    company: (formData.get("company") as string) || undefined,
    message: formData.get("message") as string,
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Verifique os campos e tente novamente.",
      values: raw,
      errors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const ip = ipFromHeaders(await headers());
  if (
    isRateLimited(`lead:${ip}`, RATE_LIMITS.lead.limit, RATE_LIMITS.lead.windowMs)
  ) {
    return {
      success: false,
      values: raw,
      message: "Muitas solicitações. Aguarde um momento e tente novamente.",
    };
  }

  try {
    await prisma.lead.create({ data: parsed.data });
  } catch (error) {
    console.error("lead não gravado", error);
    return {
      success: false,
      message: "Não foi possível enviar agora. Tente novamente mais tarde.",
      values: raw,
    };
  }

  return {
    success: true,
    message: "Recebemos a sua mensagem.",
  };
}

export async function toggleLeadRead(id: string, currentRead: boolean) {
  await requireAdmin();
  await prisma.lead.update({
    where: { id },
    data: { read: !currentRead },
  });
}

export async function getLeads() {
  await requireAdmin();
  return prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getLeadById(id: string) {
  await requireAdmin();
  return prisma.lead.findUnique({ where: { id } });
}
