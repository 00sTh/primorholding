import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a Primor Holding trata os dados enviados pelo formulário.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <>
      <section className="hero-gradient pt-40 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="section-eyebrow mb-5">
            <span className="gold-line" />
            Legal
          </div>
          <h1 className="section-title">Política de Privacidade</h1>
          <p className="text-[#6B6057] mt-4 text-sm">Última atualização: janeiro de 2027</p>
        </div>
      </section>

      <section className="section-padding section-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card-dark p-8 md:p-12 prose prose-invert max-w-none">
            <div className="space-y-8 text-[#6B6057] text-sm leading-relaxed">
              <p>O controlador dos dados é a PRIMOR PARTNERSHIP HOLDING LTDA, CNPJ 59.120.382/0001-30, de Barueri, SP. O site é hospedado na Vercel e as mensagens do formulário ficam em um banco de dados da Neon.</p>
              <div>
                <h2 className="text-[#1C1510] font-serif text-xl font-semibold mb-3">1. Informações que coletamos</h2>
                <p>Coletamos informações fornecidas diretamente por você ao preencher formulários de contato em nosso site, como nome, e-mail, telefone, empresa e mensagem. O endereço IP é usado para limitar envios repetidos.</p>
              </div>
              <div>
                <h2 className="text-[#1C1510] font-serif text-xl font-semibold mb-3">2. Como usamos suas informações</h2>
                <p>As informações coletadas são utilizadas exclusivamente para responder às suas solicitações de contato.</p>
              </div>
              <div>
                <h2 className="text-[#1C1510] font-serif text-xl font-semibold mb-3">3. Compartilhamento de dados</h2>
                <p>Não compartilhamos suas informações pessoais com terceiros, exceto com os provedores de hospedagem e banco de dados citados acima ou quando exigido por lei.</p>
              </div>
              <div>
                <h2 className="text-[#1C1510] font-serif text-xl font-semibold mb-3">4. Seus direitos</h2>
                <p>Você tem o direito de acessar, corrigir ou solicitar a exclusão de seus dados pessoais. Faça o pedido pelo formulário da página de contato.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
