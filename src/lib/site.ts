const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");

export const company = {
  legalName: "PRIMOR PARTNERSHIP HOLDING LTDA",
  cnpj: "59.120.382/0001-30",
  city: "Barueri, SP",
  partner: "João Antonio Lopes Corrêa",
};

export const businesses = [
  {
    name: "Prisma Point",
    what: "Estúdio que cria sites e lojas online.",
    url: "https://prismapointstudios.com",
  },
  {
    name: "L'OR Parfum",
    what: "Loja de perfumes de nicho.",
    url: "https://lorparfum.com.br",
  },
];
