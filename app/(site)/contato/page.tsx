import type { Metadata } from "next";
import { company } from "@/lib/site";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contato",
  description: "Envie uma mensagem para a Primor Holding pelo formulário.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <>
      <section className="hero-gradient pt-40 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="section-title">Contato</h1>
        </div>
      </section>
      <section className="section-padding section-alt">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <ContactForm />
          <p className="text-sm text-[#6B6057]">
            {company.legalName} · CNPJ {company.cnpj} · {company.city}
          </p>
        </div>
      </section>
    </>
  );
}
