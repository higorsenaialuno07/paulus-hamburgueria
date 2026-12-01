import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { brl } from "@/lib/site";

export default function CartBar() {
  const { count, subtotal, openCart } = useCart();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-4 sm:pb-4">
      <button
        type="button"
        onClick={openCart}
        aria-label="Abrir carrinho"
        className="mx-auto flex w-full max-w-3xl items-center gap-3 rounded-2xl bg-brand-red px-3 py-2.5 text-left text-white shadow-[0_20px_45px_-18px_rgba(211,26,32,0.95)] transition hover:bg-brand-red-dark active:scale-[0.995] sm:px-4 sm:py-3"
      >
        <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15">
          <ShoppingBag className="h-5 w-5" />
          {count > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full border-2 border-brand-red bg-brand-yellow px-1 text-[10px] font-extrabold text-brand-graphite">
              {count}
            </span>
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
            Carrinho
          </span>
          <span className="block truncate font-heading text-[17px] font-extrabold leading-tight">
            {count === 0
              ? "Carrinho vazio"
              : `${count} ${count === 1 ? "item" : "itens"} · ${brl(subtotal)}`}
          </span>
        </span>

        <span className="shrink-0 rounded-full bg-brand-yellow px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wide text-brand-graphite sm:text-xs">
          {count === 0 ? "Ver cardápio" : "Ver carrinho"}
        </span>
      </button>
    </div>
  );
}