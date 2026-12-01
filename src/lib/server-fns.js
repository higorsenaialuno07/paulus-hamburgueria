import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@base44/sdk";
import { z } from "zod";

const serverBase44 = createClient({
  appId: "6b0f0d7dd53d31da0aaa003d",
  appBaseUrl: "https://app.base44.com",
});

const CASHBACK_RATE = 0.05;

const PAYMENT_LABELS = {
  pix: "Pix",
  cartao: "Cartão",
  dinheiro: "Dinheiro",
};

function brl(value) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
}

export const getMenu = createServerFn({ method: "GET" }).handler(async () => {
  const [categories, products] = await Promise.all([
    serverBase44.entities.Category.filter({ active: true }, { sort: "order", limit: 50 }),
    serverBase44.entities.Product.filter({ available: true }, { sort: "order", limit: 300 }),
  ]);

  return {
    categories: (categories.items || []).map((c) => ({
      id: c.id,
      slug: c.slug,
      name: c.name,
      subtitle: c.subtitle || "",
      icon: c.icon || "utensils",
      order: c.order || 0,
    })),
    products: (products.items || []).map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description || "",
      price: Number(p.price) || 0,
      original_price: p.original_price ? Number(p.original_price) : null,
      category_slug: p.category_slug,
      badge: p.badge || null,
      order: p.order || 0,
    })),
  };
});

const orderSchema = z.object({
  customer_name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(8).max(24),
  fulfillment: z.enum(["delivery", "pickup"]),
  address: z.string().trim().max(180).optional(),
  payment_method: z.enum(["pix", "cartao", "dinheiro"]),
  notes: z.string().trim().max(400).optional(),
  items: z
    .array(
      z.object({
        id: z.string().min(1).max(80),
        qty: z.number().int().min(1).max(50),
        notes: z.string().trim().max(220).optional(),
      })
    )
    .min(1)
    .max(40),
});

export const createOrder = createServerFn({ method: "POST" })
  .validator(orderSchema)
  .handler(async ({ data }) => {
    const ids = [...new Set(data.items.map((item) => item.id))];

    const page = await serverBase44.entities.Product.filter(
      { id: { $in: ids } },
      { limit: 200 }
    );
    const products = page.items || [];
    const byId = new Map(products.map((product) => [product.id, product]));

    const items = data.items.map((line) => {
      const product = byId.get(line.id);
      if (!product) throw new Error("Um dos itens do pedido não está mais disponível.");
      return {
        name: product.name,
        price: Number(product.price) || 0,
        qty: line.qty,
        notes: line.notes || "",
      };
    });

    const subtotal = Math.round(items.reduce((sum, i) => sum + i.price * i.qty, 0) * 100) / 100;
    const cashback = Math.round(subtotal * CASHBACK_RATE * 100) / 100;

    const order = await serverBase44.entities.Order.create({
      customer_name: data.customer_name,
      phone: data.phone,
      fulfillment: data.fulfillment,
      address: data.fulfillment === "delivery" ? data.address || "" : "",
      payment_method: data.payment_method,
      items,
      subtotal,
      cashback,
      notes: data.notes || "",
      status: "novo",
    });

    const lines = [
      "*NOVO PEDIDO — Paulu's Hamburgueria*",
      "",
      `*Cliente:* ${data.customer_name}`,
      `*Telefone:* ${data.phone}`,
      `*Tipo:* ${data.fulfillment === "delivery" ? "Delivery" : "Retirada no balcão"}`,
    ];
    if (data.fulfillment === "delivery" && data.address) lines.push(`*Endereço:* ${data.address}`);
    lines.push(`*Pagamento:* ${PAYMENT_LABELS[data.payment_method]}`, "", "*Itens:*");
    items.forEach((item) => {
      lines.push(`${item.qty}x ${item.name} — ${brl(item.price * item.qty)}`);
      if (item.notes) lines.push(`   _${item.notes}_`);
    });
    lines.push("", `*Subtotal:* ${brl(subtotal)}`, `*Cashback acumulado:* ${brl(cashback)}`);
    if (data.notes) lines.push("", `*Observações:* ${data.notes}`);
    lines.push("", `Pedido #${String(order.id).slice(-6)} pelo cardápio digital.`);

    return {
      order_id: order.id,
      subtotal,
      cashback,
      whatsapp_text: lines.join("\n"),
    };
  });