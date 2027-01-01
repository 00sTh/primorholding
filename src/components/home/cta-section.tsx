import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section-alt section-padding">
      <div className="max-w-2xl mx-auto text-center px-4">
        <h2 className="section-title mb-4">Contato</h2>
        <p className="section-subtitle mb-8">
          Escreva pelo formulário para falar com a Primor Holding.
        </p>
        <Link href="/contato" className="btn-gold">
          Enviar mensagem
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
