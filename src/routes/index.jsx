import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CartProvider } from "@/components/cart/CartProvider";
import CartBar from "@/components/cart/CartBar";
import CartSheet from "@/components/cart/CartSheet";
import SiteHeader from "@/components/menu/SiteHeader";
import HeroBanner from "@/components/menu/HeroBanner";
import OrderMenu from "@/components/menu/OrderMenu";
import CashbackSection from "@/components/menu/CashbackSection";
import StoreInfo from "@/components/menu/StoreInfo";
import SiteFooter from "@/components/menu/SiteFooter";
import { getMenu } from "@/lib/server-fns";

export const Route = createFileRoute("/")({
  loader: async () => await getMenu(),
  head: () => ({
    meta: [
      { title: "Paulu's Hamburgueria — Cardápio, delivery e retirada em Muriaé" },
      {
        name: "description",
        content:
          "Cardápio digital da Paulu's Hamburgueria em Muriaé - MG: pizza burgers, cachorrões, smash, porções e Espaço Kids. Peça delivery ou retire no balcão e ganhe 5% de cashback.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { categories, products } = Route.useLoaderData();
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");

  const handleSelectCategory = (slug) => {
    setActiveCategory(slug);
    if (slug !== "all" && typeof document !== "undefined") {
      document.getElementById("cardapio")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const resetFilters = () => {
    setActiveCategory("all");
    setQuery("");
  };

  return (
    <CartProvider>
      <div id="topo" className="min-h-screen bg-brand-cream">
        <SiteHeader
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          query={query}
          onQueryChange={setQuery}
        />

        <main>
          <HeroBanner />
          <OrderMenu
            categories={categories}
            products={products}
            activeCategory={activeCategory}
            query={query}
            onResetFilters={resetFilters}
          />
          <CashbackSection />
          <StoreInfo />
        </main>

        <SiteFooter />
        <CartBar />
        <CartSheet />
      </div>
    </CartProvider>
  );
}