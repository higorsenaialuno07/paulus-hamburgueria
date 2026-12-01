export const STORE = {
  name: "Paulu's Hamburgueria",
  subtitle: "hamburgueria",
  city: "Muriaé — MG",
  address: "Av. Armando Nunes de Abreu, Av. Frederico Corveto Napoleão",
  cep: "36887-079",
  phoneDisplay: "(32) 98804-7752",
  whatsapp: "5532988047752",
  hours: "Todos os dias · 16:45 às 00:00",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Paulu%27s+Hamburgueria+Muria%C3%A9+MG",
};

export const CASHBACK_RATE = 0.05;

export function brl(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(value) || 0);
}

export function cashbackFor(price) {
  return Math.round(Number(price) * CASHBACK_RATE * 100) / 100;
}

export function discountPercent(price, original) {
  if (!original || original <= price) return 0;
  return Math.round((1 - price / original) * 100);
}

export function isStoreOpen(date = new Date()) {
  const parts = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const hour = Number(parts.find((p) => p.type === "hour")?.value || 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value || 0);
  // Abre 16:45 e fecha à 00:00 — qualquer horário a partir das 16:45 está aberto.
  return hour * 60 + minute >= 16 * 60 + 45;
}

export function whatsappUrl(text) {
  const base = `https://wa.me/${STORE.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}