import { Instagram, MapPin, MessageCircle } from "lucide-react";
import Logo from "@/components/menu/Logo";
import { STORE, whatsappUrl } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="mt-14 bg-brand-graphite pb-28 pt-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="[&_p]:text-white">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/55">
              Hambúrgueres artesanais, cachorrões generosos e um Espaço Kids para a família toda.
              Feito com carinho em Muriaé — MG.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={whatsappUrl("Olá! Vim pelo cardápio digital da Paulu's.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Paulu's"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-green"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Paulu's"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-red"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={STORE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Como chegar à Paulu's"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-brand-yellow hover:text-brand-graphite"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-brand-yellow">
              Cardápio
            </p>
            <ul className="mt-3 space-y-2 text-[13px] text-white/60">
              <li>
                <a href="#cardapio" className="transition hover:text-white">
                  Todos os lanches
                </a>
              </li>
              <li>
                <a href="#categoria-ofertas" className="transition hover:text-white">
                  Ofertas do dia
                </a>
              </li>
              <li>
                <a href="#categoria-porcoes" className="transition hover:text-white">
                  Porções para dividir
                </a>
              </li>
              <li>
                <a href="#categoria-bebidas" className="transition hover:text-white">
                  Bebidas e sucos
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-brand-yellow">
              Contato
            </p>
            <ul className="mt-3 space-y-2 text-[13px] text-white/60">
              <li>{STORE.address}</li>
              <li>
                {STORE.city} · CEP {STORE.cep}
              </li>
              <li>{STORE.phoneDisplay}</li>
              <li>{STORE.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-[11px] text-white/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Paulu&apos;s Hamburgueria. Todos os direitos reservados.</p>
          <p>Cardápio digital · Delivery e retirada</p>
        </div>
      </div>
    </footer>
  );
}