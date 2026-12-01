import { MessageCircle, Search, ShoppingBag, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Logo from "@/components/menu/Logo";
import OpenStatus from "@/components/menu/OpenStatus";
import CategoryRail from "@/components/menu/CategoryRail";
import { useCart } from "@/components/cart/CartProvider";
import { STORE, whatsappUrl } from "@/lib/site";

export default function SiteHeader({ categories, activeCategory, onSelectCategory, query, onQueryChange }) {
  const { count, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-3 py-2.5">
          <a href="#topo" className="shrink-0" aria-label="Paulu's Hamburgueria — início">
            <Logo />
          </a>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <OpenStatus />
            </div>
            <a
              href={whatsappUrl("Olá! Gostaria de tirar uma dúvida sobre o cardápio da Paulu's.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-10 items-center gap-2 rounded-full border border-brand-green/25 bg-brand-green/10 px-4 text-xs font-bold text-brand-green transition hover:bg-brand-green hover:text-white sm:flex"
            >
              <MessageCircle className="h-4 w-4" />
              {STORE.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir carrinho com ${count} ${count === 1 ? "item" : "itens"}`}
              className="relative grid h-10 w-10 place-items-center rounded-full bg-brand-red text-white transition hover:bg-brand-red-dark active:scale-95"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full border-2 border-white bg-brand-yellow px-1 text-[10px] font-extrabold text-brand-graphite">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 pb-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-graphite/35" />
            <Input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Buscar no cardápio (ex: smash, cachorrão...)"
              aria-label="Buscar produto"
              className="h-10 rounded-full border-black/10 bg-brand-cream pl-10 pr-9 text-sm focus-visible:ring-brand-red"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                aria-label="Limpar busca"
                className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-brand-graphite/40 hover:bg-black/5 hover:text-brand-graphite"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <Select value={activeCategory} onValueChange={onSelectCategory}>
            <SelectTrigger
              aria-label="Seleção rápida de categoria"
              className="h-10 w-[148px] shrink-0 rounded-full border-black/10 bg-brand-cream text-xs font-semibold sm:w-[190px] sm:text-sm"
            >
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent className="max-h-[320px]">
              <SelectItem value="all">Todas as categorias</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.slug} value={category.slug}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="pb-2 pt-1">
          <CategoryRail
            categories={categories}
            activeCategory={activeCategory}
            onSelect={onSelectCategory}
          />
        </div>

        <div className="pb-2 md:hidden">
          <OpenStatus />
        </div>
      </div>
    </header>
  );
}