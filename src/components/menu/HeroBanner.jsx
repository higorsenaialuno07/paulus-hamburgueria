import { ArrowRight, Clock, MapPin, MessageCircle } from "lucide-react";
import { Image } from "@/components/ui/image";
import { KIDS_HERO_IMAGE } from "@/lib/menu-images";
import { STORE, whatsappUrl } from "@/lib/site";

export default function HeroBanner() {
  return (
    <section id="espaco-kids" className="relative overflow-hidden bg-brand-graphite text-white">
      <div className="absolute inset-0 rays-yellow opacity-60" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-stretch lg:grid-cols-[1.05fr_0.95fr]">
        <div className="px-5 pb-10 pt-12 sm:px-8 lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-graphite">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
            Espaço Kids
          </span>

          <h1 className="mt-5 max-w-xl font-heading text-[34px] font-extrabold leading-[1.02] sm:text-5xl lg:text-[52px]">
            A diversão das crianças
            <span className="block text-brand-yellow">também faz parte.</span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
            Na Paulu&apos;s Hamburgueria, a diversão das crianças também faz parte da experiência!
            Enquanto os pequenos brincam, a família aproveita nossos deliciosos hambúrgueres. Traga
            sua família!
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#cardapio"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-brand-red px-6 text-sm font-bold text-white shadow-[0_14px_30px_-14px_rgba(211,26,32,0.9)] transition hover:bg-brand-red-dark active:scale-[0.98]"
            >
              Ver cardápio
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappUrl("Olá! Quero fazer um pedido na Paulu's Hamburgueria.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 text-sm font-bold text-white transition hover:border-brand-green hover:bg-brand-green"
            >
              <MessageCircle className="h-4 w-4" />
              Pedir no WhatsApp
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium text-white/55 sm:text-xs">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-yellow" />
              {STORE.hours}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand-yellow" />
              {STORE.city}
            </span>
          </div>
        </div>

        <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[520px]">
          <Image
            src={KIDS_HERO_IMAGE}
            alt="Crianças brincando no Espaço Kids da Paulu's Hamburgueria enquanto a família janta"
            fittingType="fill"
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite via-brand-graphite/30 to-transparent lg:bg-gradient-to-r lg:from-brand-graphite lg:via-brand-graphite/10 lg:to-transparent" />
          <div className="absolute bottom-5 left-5 rounded-2xl bg-brand-red px-4 py-3 shadow-xl lg:bottom-8 lg:left-8">
            <p className="font-heading text-2xl font-extrabold leading-none text-white">5%</p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/85">
              de cashback
              <br />
              em cada pedido
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}