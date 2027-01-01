import { ArrowUpRight } from "lucide-react";
import { businesses } from "@/lib/site";

export default function PortfolioSection() {
  return (
    <section className="section-padding" id="empresas">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title mb-12">Empresas</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {businesses.map((business) => (
            <li key={business.name}>
              <a
                href={business.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-dark block h-full p-8"
              >
                <h3 className="font-serif text-3xl font-semibold text-[#1C1510] mb-2">
                  {business.name}
                </h3>
                <p className="text-[#6B6057] mb-6">{business.what}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#765A2B] break-all">
                  {new URL(business.url).host}
                  <ArrowUpRight className="w-4 h-4 flex-shrink-0" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
