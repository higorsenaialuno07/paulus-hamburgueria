import { useState } from "react";
import { Banknote, Bike, CreditCard, Loader2, Store, Wallet } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { brl, STORE, whatsappUrl } from "@/lib/site";
import { createOrder } from "@/lib/server-fns";
import { cn } from "@/lib/utils";

const PAYMENTS = [
  { value: "pix", label: "Pix", icon: Wallet },
  { value: "cartao", label: "Cartão", icon: CreditCard },
  { value: "dinheiro", label: "Dinheiro", icon: Banknote },
];

export default function CheckoutForm({ items, subtotal, cashback, onSent }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [fulfillment, setFulfillment] = useState("delivery");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("pix");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = "Informe seu nome";
    if (phone.replace(/\D/g, "").length < 10) nextErrors.phone = "Informe um WhatsApp válido com DDD";
    if (fulfillment === "delivery" && address.trim().length < 6)
      nextErrors.address = "Informe o endereço completo para entrega";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setError("");
    setSending(true);
    const tab = window.open("about:blank", "_blank");

    try {
      const result = await createOrder({
        data: {
          customer_name: name.trim(),
          phone: phone.trim(),
          fulfillment,
          address: fulfillment === "delivery" ? address.trim() : "",
          payment_method: payment,
          notes: notes.trim(),
          items: items.map((item) => ({ id: item.id, qty: item.qty, notes: item.notes || "" })),
        },
      });

      const url = whatsappUrl(result.whatsapp_text);
      if (tab) tab.location.href = url;
      else window.open(url, "_blank", "noopener,noreferrer");

      onSent({
        total: result.subtotal,
        cashback: result.cashback,
        name: name.trim(),
        fulfillment,
      });
    } catch {
      if (tab) tab.close();
      setError(
        "Não conseguimos registrar seu pedido agora. Tente novamente ou fale com a gente no WhatsApp."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="px-5 pb-6 pt-4">
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setFulfillment("delivery")}
          className={cn(
            "flex flex-col items-start gap-1 rounded-2xl border-2 p-3 text-left transition",
            fulfillment === "delivery"
              ? "border-brand-red bg-brand-red/5"
              : "border-black/10 bg-white hover:border-brand-red/30"
          )}
        >
          <Bike className={cn("h-4 w-4", fulfillment === "delivery" ? "text-brand-red" : "text-brand-graphite/40")} />
          <span className="text-[12.5px] font-bold">Entrega</span>
          <span className="text-[10.5px] text-brand-graphite/50">Delivery em Muriaé</span>
        </button>
        <button
          type="button"
          onClick={() => setFulfillment("pickup")}
          className={cn(
            "flex flex-col items-start gap-1 rounded-2xl border-2 p-3 text-left transition",
            fulfillment === "pickup"
              ? "border-brand-red bg-brand-red/5"
              : "border-black/10 bg-white hover:border-brand-red/30"
          )}
        >
          <Store className={cn("h-4 w-4", fulfillment === "pickup" ? "text-brand-red" : "text-brand-graphite/40")} />
          <span className="text-[12.5px] font-bold">Retirada</span>
          <span className="text-[10.5px] text-brand-graphite/50">Retirar no balcão</span>
        </button>
      </div>

      <div className="mt-4 grid gap-3">
        <div>
          <label htmlFor="checkout-name" className="text-[11px] font-bold uppercase tracking-wider text-brand-graphite/45">
            Seu nome
          </label>
          <Input
            id="checkout-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Como podemos te chamar?"
            maxLength={60}
            className="mt-1.5 h-11 rounded-xl border-black/10 bg-white"
          />
          {errors.name && <p className="mt-1 text-[11px] font-medium text-brand-red">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="checkout-phone" className="text-[11px] font-bold uppercase tracking-wider text-brand-graphite/45">
            WhatsApp
          </label>
          <Input
            id="checkout-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(32) 99999-9999"
            inputMode="tel"
            maxLength={20}
            className="mt-1.5 h-11 rounded-xl border-black/10 bg-white"
          />
          {errors.phone && <p className="mt-1 text-[11px] font-medium text-brand-red">{errors.phone}</p>}
        </div>

        {fulfillment === "delivery" && (
          <div>
            <label htmlFor="checkout-address" className="text-[11px] font-bold uppercase tracking-wider text-brand-graphite/45">
              Endereço de entrega
            </label>
            <Input
              id="checkout-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Rua, número, bairro e ponto de referência"
              maxLength={140}
              className="mt-1.5 h-11 rounded-xl border-black/10 bg-white"
            />
            {errors.address && <p className="mt-1 text-[11px] font-medium text-brand-red">{errors.address}</p>}
          </div>
        )}

        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-brand-graphite/45">
            Forma de pagamento
          </span>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {PAYMENTS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setPayment(option.value)}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-xl border-2 py-2.5 text-[11.5px] font-bold transition",
                  payment === option.value
                    ? "border-brand-red bg-brand-red text-white"
                    : "border-black/10 bg-white text-brand-graphite/70 hover:border-brand-red/30"
                )}
              >
                <option.icon className="h-3.5 w-3.5" />
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="checkout-notes" className="text-[11px] font-bold uppercase tracking-wider text-brand-graphite/45">
            Observações do pedido
          </label>
          <Textarea
            id="checkout-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Troco, referência, alguma preferência..."
            maxLength={220}
            className="mt-1.5 min-h-[64px] resize-none rounded-xl border-black/10 bg-white text-sm"
          />
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-brand-cream p-3.5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-brand-graphite/60">Subtotal</span>
          <span className="font-semibold">{brl(subtotal)}</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between text-sm">
          <span className="text-brand-graphite/60">Cashback deste pedido</span>
          <span className="font-bold text-brand-green">{brl(cashback)}</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-black/10 pt-2.5">
          <span className="font-heading text-base font-bold">Total</span>
          <span className="font-heading text-xl font-extrabold">{brl(subtotal)}</span>
        </div>
        {fulfillment === "delivery" && (
          <p className="mt-2 text-[10.5px] leading-snug text-brand-graphite/45">
            A taxa de entrega é confirmada no atendimento pelo WhatsApp.
          </p>
        )}
      </div>

      {error && (
        <p className="mt-3 rounded-xl bg-brand-red/10 px-3 py-2 text-[11.5px] font-medium leading-snug text-brand-red">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-red text-sm font-bold text-white transition hover:bg-brand-red-dark disabled:opacity-70"
      >
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {sending ? "Enviando pedido..." : "Enviar pedido no WhatsApp"}
      </button>
      <p className="mt-2 text-center text-[10.5px] text-brand-graphite/40">
        Seu pedido abre no WhatsApp de {STORE.phoneDisplay} com o resumo completo.
      </p>
    </form>
  );
}