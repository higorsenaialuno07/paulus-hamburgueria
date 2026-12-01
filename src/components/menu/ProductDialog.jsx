import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingCart, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/components/cart/CartProvider";
import { brl, cashbackFor } from "@/lib/site";

export default function ProductDialog({ product, category, onClose }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (product) {
      setQty(1);
      setNotes("");
    }
  }, [product]);

  if (!product) return null;

  const cashback = cashbackFor(product.price * qty);

  const handleAdd = () => {
    addItem(product, qty, notes);
    toast.success(`${qty}x ${product.name} no carrinho`, {
      description: `Você acumulou ${brl(cashback)} de cashback`,
    });
    onClose();
  };

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md gap-0 overflow-hidden rounded-3xl border-0 p-0">
        <div className="relative overflow-hidden bg-brand-graphite px-6 pb-6 pt-7 text-white">
          <div className="absolute inset-0 rays-yellow opacity-50" aria-hidden="true" />
          <div className="relative">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-yellow">
              {category?.name || "Cardápio"}
            </p>
            <DialogTitle className="mt-2 pr-6 font-heading text-2xl font-extrabold leading-tight">
              {product.name}
            </DialogTitle>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand-green/15 px-2.5 py-1 text-[11px] font-semibold text-brand-green">
              <Sparkles className="h-3 w-3" />
              Receba {brl(cashback)} em cashback
            </p>
          </div>
        </div>

        <div className="px-6 py-5">
          <p className="text-[13px] leading-relaxed text-brand-graphite/65">{product.description}</p>

          <div className="mt-5 flex items-center justify-between">
            <span className="font-heading text-2xl font-extrabold text-brand-graphite">
              {brl(product.price)}
            </span>
            <div className="flex items-center gap-3 rounded-full border border-black/10 px-1.5 py-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
                className="grid h-8 w-8 place-items-center rounded-full text-brand-graphite transition hover:bg-black/5 active:scale-90"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-5 text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(99, q + 1))}
                aria-label="Aumentar quantidade"
                className="grid h-8 w-8 place-items-center rounded-full bg-brand-red text-white transition hover:bg-brand-red-dark active:scale-90"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <label
            htmlFor="product-notes"
            className="mt-5 block text-[11px] font-bold uppercase tracking-wider text-brand-graphite/45"
          >
            Observações
          </label>
          <Textarea
            id="product-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            maxLength={220}
            placeholder="Ex: sem cebola, maionese à parte, ponto da carne..."
            className="mt-1.5 min-h-[76px] resize-none rounded-2xl border-black/10 bg-brand-cream text-sm"
          />
        </div>

        <div className="px-6 pb-6">
          <button
            type="button"
            onClick={handleAdd}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-red text-sm font-bold text-white transition hover:bg-brand-red-dark active:scale-[0.99]"
          >
            <ShoppingCart className="h-4 w-4" />
            Adicionar · {brl(product.price * qty)}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}