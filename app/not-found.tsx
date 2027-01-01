import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="section-title">Página não encontrada</h1>
      <Link href="/" className="btn-gold">
        Voltar ao início
      </Link>
    </main>
  );
}
