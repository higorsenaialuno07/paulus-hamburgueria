import { useState } from "react";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/components/cart/CartProvider";
import CheckoutForm from "@/components/cart/CheckoutForm";
import { brl } from "@/lib/site";

export default function CartSheet() {
  const { isOpen, closeCart, items, count, subtotal, cashback, setQty, removeItem, clear } = useCart();
  const [sent, setSent] = useState(null);

  const handleSent = (summary) => {
    setSent(summary);
    clear();
  };

  const handleOpenChange = (open) => {
    if (!open) {
      closeCart();
      setSent(null);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-black/5 px-5 py-4 text-left">
          <SheetTitle className="font-heading text-xl font-extrabold">
            {sent ? "Pedido enviado" : "Seu pedido"}
          </SheetTitle>
          <SheetDescription className="text-[11.5px] text-brand-graphite/50">
            {sent
              ? "Confira o resumo enviado no WhatsApp."
              : "Confira os itens e finalize com entrega ou retirada."}
          </SheetDescription>
        </SheetHeader>

        {sent ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-green/10 text-brand-green">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <p className="mt-4 font-heading text-xl font-extrabold">Obrigado, {sent.name}!</p>
            <p className="mt-2 max-w-xs text-[12.5px] leading-relaxed text-brand-graphite/55">
              Abrimos o WhatsApp com o resumo do seu pedido de{" "}
              <strong className="text-brand-graphite">{brl(sent.total)}</strong>. Envie a mensagem
              para confirmarmos {sent.fulfillment === "delivery" ? "a entrega" : "a retirada"}.
            </p>
            <div className="mt-5 w-full rounded-2xl bg-brand-cream p-4 text-left">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-brand-graphite/45">
                Cashback deste pedido
              </p>
              <p className="mt-1 font-heading text-2xl font-extrabold text-brand-green">
                {brl(sent.cashback || 0)}
              </p>
              <p className="mt-1 text-[10.5px] text-brand-graphite/45">
                Guarde o valor para usar no seu próximo pedido.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSent(null);
                closeCart();
              }}
              className="mt-6 w-full rounded-full bg-brand-red py-3 text-sm font-bold text-white transition hover:bg-brand-red-dark"
            >
              Fechar
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-red/10 text-brand-red">
              <ShoppingBag className="h-7 w-7" />
            </span>
            <p className="mt-4 font-heading text-lg font-extrabold">Seu carrinho está vazio</p>
            <p className="mt-1.5 max-w-[240px] text-[12.5px] leading-relaxed text-brand-graphite/55">
              Escolha seus lanches no cardápio e acumule 5% de cashback no pedido.
            </p>
            <button
              type="button"
              onClick={closeCart}
              className="mt-5 rounded-full bg-brand-red px-5 py-2.5 text-xs font-bold text-white transition hover:bg-brand-red-dark"
            >
              Ver cardápio
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            <div className="border-b border-black/5 px-5 py-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-graphite/45">
                {count} {count === 1 ? "item" : "itens"}
              </p>
            </div>

            <ul className="divide-y divide-black/5">
              {items.map((item) => (
                <li key={item.key} className="flex gap-3 px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-bold leading-tight text-brand-graphite">
                      {item.name}
                    </p>
                    {item.notes && (
                      <p className="mt-1 text-[11px] italic leading-snug text-brand-graphite/45">
                        {item.notes}
                      </p>
                    )}
                    <p className="mt-1 text-[12px] font-semibold text-brand-graphite/70">
                      {brl(item.price * item.qty)}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setQty(item.key, item.qty - 1)}
                      aria-label={`Diminuir ${item.name}`}
                      className="grid h-7 w-7 place-items-center rounded-full border border-black/10 text-brand-graphite transition hover:bg-black/5"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-5 text-center text-[12.5px] font-bold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty(item.key, Math.min(99, item.qty + 1))}
                      aria-label={`Aumentar ${item.name}`}
                      className="grid h-7 w-7 place-items-center rounded-full bg-brand-red text-white transition hover:bg-brand-red-dark"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.key)}
                      aria-label={`Remover ${item.name}`}
                      className="ml-1 grid h-7 w-7 place-items-center rounded-full text-brand-graphite/30 transition hover:bg-brand-red/10 hover:text-brand-red"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <CheckoutForm
              items={items}
              subtotal={subtotal}
              cashback={cashback}
              onSent={handleSent}
            />
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}