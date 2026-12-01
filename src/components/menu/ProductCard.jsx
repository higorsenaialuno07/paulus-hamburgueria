import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { CategoryIcon } from "@/components/menu/category-icons";
import { useCart } from "@/components/cart/CartProvider";
import { brl, cashbackFor, discountPercent } from "@/lib/site";

export default function ProductCard({ product, category, onOpen }) {
  const { addItem } = useCart();
  const discount = discountPercent(product.price, product.original_price);
  const cashback = cashbackFor(product.price);

  const handleQuickAdd = () => {
    addItem(product, 1, "");
    toast.success(`${product.name} no carrinho`, {
      description: `Você acumulou ${brl(cashback)} de cashback`,
    });
  };

  return (
    <article className="group relative flex flex-col rounded-2xl border border-black/[0.06] bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-brand-red/20 hover:shadow-[0_20px_45px_-28px_rgba(26,26,26,0.45)]">
      {discount > 0 ? (
        <span className="absolute right-3 top-3 rounded-full bg-brand-yellow px-2 py-0.5 text-[10px] font-extrabold text-brand-graphite">
          -{discount}%
        </span>
      ) : product.badge ? (
        <span className="absolute right-3 top-3 rounded-full bg-brand-graphite/5 px-2 py-0.5 text-[10px] font-bold text-brand-graphite/60">
          {product.badge}
        </span>
      ) : null}

      <div className="flex items-start gap-3 pr-14">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-red/10 to-brand-yellow/25 text-brand-red">
          <CategoryIcon icon={category?.icon} className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <button type="button" onClick={() => onOpen(product)} className="block text-left">
            <h3 className="font-heading text-[17px] font-bold leading-tight text-brand-graphite transition-colors group-hover:text-brand-red">
              {product.name}
            </h3>
          </button>
          <p className="mt-1 text-[11px] font-semibold text-brand-green">
            Receba {brl(cashback)} em cashback
          </p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-[12.5px] leading-relaxed text-brand-graphite/60">
        {product.description}
      </p>

      <div className="mt-4 flex items-end justify-between gap-3 pt-1">
        <div>
          {product.original_price ? (
            <span className="block text-[11px] font-medium text-brand-graphite/40 line-through">
              {brl(product.original_price)}
            </span>
          ) : null}
          <span className="font-heading text-[22px] font-extrabold leading-none text-brand-graphite">
            {brl(product.price)}
          </span>
        </div>
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Adicionar ${product.name} ao carrinho`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-red text-white shadow-[0_10px_20px_-10px_rgba(211,26,32,0.9)] transition hover:bg-brand-red-dark active:scale-90"
        >
          <ShoppingCart className="h-[18px] w-[18px]" />
        </button>
      </div>
    </article>
  );
}