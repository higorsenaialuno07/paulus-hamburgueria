import { BadgePercent, RotateCcw, ShoppingBag, Wallet } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    title: "Peça pelo cardápio",
    text: "Escolha seus lanches e finalize o pedido em poucos toques.",
  },
  {
    icon: Wallet,
    title: "Acumule 5% de cashback",
    text: "O valor aparece no carrinho e vai junto no resumo do seu pedido.",
  },
  {
    icon: RotateCcw,
    title: "Volte e use quando quiser",
    text: "Seu cashback fica guardado para abater no próximo pedido na Paulu's.",
  },
];

export default function CashbackSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl bg-brand-red px-6 py-9 text-white sm:px-10 sm:py-11">
        <div className="absolute inset-0 rays-yellow opacity-40" aria-hidden="true" />
        <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-brand-graphite">
              <BadgePercent className="h-3.5 w-3.5" />
              Cashback Paulu&apos;s
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-none sm:text-4xl">
              5% de volta em
              <span className="block text-brand-yellow">todo pedido.</span>
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/75">
              Aqui cliente bom volta sempre — e ganha por isso. Cada item do cardápio mostra quanto
              você recebe de cashback antes mesmo de pedir.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
              >
                <step.icon className="h-5 w-5 text-brand-yellow" />
                <p className="mt-3 font-heading text-sm font-bold leading-tight">{step.title}</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/70">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}