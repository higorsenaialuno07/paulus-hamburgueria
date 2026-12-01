import { Baby, Clock, MapPin, MessageCircle, Navigation, Truck, Users } from "lucide-react";
import OpenStatus from "@/components/menu/OpenStatus";
import { STORE, whatsappUrl } from "@/lib/site";

const highlights = [
  { icon: Users, title: "Salão interno", text: "Climatizado e confortável para a família." },
  { icon: MapPin, title: "Mesas externas", text: "Para curtir a noite de Muriaé." },
  { icon: Baby, title: "Espaço Kids", text: "As crianças brincam enquanto vocês jantam." },
  { icon: Truck, title: "Delivery rápido", text: "Seu lanche quentinho na porta de casa." },
];

export default function StoreInfo() {
  return (
    <section id="sobre" className="mx-auto max-w-6xl scroll-mt-52 px-4 pt-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-brand-red">
            A casa
          </p>
          <h2 className="mt-1.5 font-heading text-3xl font-extrabold leading-none text-brand-graphite sm:text-4xl">
            Venha para a Paulu&apos;s
          </h2>
        </div>
        <OpenStatus />
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl border border-black/[0.06] bg-white p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-red/10 text-brand-red">
            <MapPin className="h-5 w-5" />
          </span>
          <h3 className="mt-3 font-heading text-base font-bold">Endereço</h3>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-brand-graphite/60">
            {STORE.address}
            <br />
            {STORE.city} · CEP {STORE.cep}
          </p>
          <a
            href={STORE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-graphite px-4 py-2 text-[11px] font-bold text-white transition hover:bg-brand-red"
          >
            <Navigation className="h-3.5 w-3.5" />
            Como chegar
          </a>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-white p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-yellow/25 text-brand-graphite">
            <Clock className="h-5 w-5" />
          </span>
          <h3 className="mt-3 font-heading text-base font-bold">Horário</h3>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-brand-graphite/60">
            Segunda a domingo
            <br />
            <span className="font-semibold text-brand-graphite">16:45 às 00:00</span>
          </p>
          <p className="mt-3 text-[11px] font-medium text-brand-graphite/45">
            Atendimento presencial, retirada e delivery no mesmo horário.
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-white p-5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-green/10 text-brand-green">
            <MessageCircle className="h-5 w-5" />
          </span>
          <h3 className="mt-3 font-heading text-base font-bold">Pedidos e dúvidas</h3>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-brand-graphite/60">
            WhatsApp e telefone
            <br />
            <span className="font-semibold text-brand-graphite">{STORE.phoneDisplay}</span>
          </p>
          <a
            href={whatsappUrl("Olá! Gostaria de falar com a Paulu's Hamburgueria.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-green px-4 py-2 text-[11px] font-bold text-white transition hover:bg-brand-green/90"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Chamar no WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3 rounded-2xl border border-black/[0.06] bg-white p-4"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-cream text-brand-red">
              <item.icon className="h-4 w-4" />
            </span>
            <div>
              <p className="font-heading text-sm font-bold leading-tight">{item.title}</p>
              <p className="mt-1 text-[11.5px] leading-snug text-brand-graphite/55">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}