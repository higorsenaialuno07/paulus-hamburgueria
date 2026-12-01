import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import CategorySection from "@/components/menu/CategorySection";
import ProductDialog from "@/components/menu/ProductDialog";

export default function OrderMenu({ categories, products, activeCategory, query, onResetFilters }) {
  const [selected, setSelected] = useState(null);

  const groups = useMemo(() => {
    const term = query.trim().toLowerCase();
    return categories
      .filter((category) => activeCategory === "all" || category.slug === activeCategory)
      .map((category) => ({
        category,
        items: products.filter((product) => {
          if (product.category_slug !== category.slug) return false;
          if (!term) return true;
          return `${product.name} ${product.description}`.toLowerCase().includes(term);
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [categories, products, activeCategory, query]);

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const activeCategoryData = categories.find((c) => c.slug === activeCategory);

  return (
    <section id="cardapio" className="scroll-mt-52">
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-brand-red">
              Cardápio
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-extrabold leading-none text-brand-graphite sm:text-4xl">
              {activeCategory === "all" ? "Escolha o seu favorito" : activeCategoryData?.name}
            </h2>
            <p className="mt-2 text-sm text-brand-graphite/55">
              {query.trim()
                ? `${total} ${total === 1 ? "resultado" : "resultados"} para “${query.trim()}”`
                : "Todos os itens já acumulam 5% de cashback para o seu próximo pedido."}
            </p>
          </div>
          {query.trim() && (
            <button
              type="button"
              onClick={onResetFilters}
              className="rounded-full border border-black/10 px-4 py-2 text-xs font-bold text-brand-graphite/70 transition hover:border-brand-red hover:text-brand-red"
            >
              Limpar busca
            </button>
          )}
        </div>

        {groups.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-3xl border border-dashed border-black/10 bg-white px-6 py-14 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-red/10 text-brand-red">
              <SearchX className="h-6 w-6" />
            </span>
            <p className="mt-4 font-heading text-lg font-bold text-brand-graphite">
              Nada encontrado por aqui
            </p>
            <p className="mt-1 max-w-sm text-sm text-brand-graphite/55">
              Tente outro nome ou volte para o cardápio completo.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 rounded-full bg-brand-red px-5 py-2.5 text-xs font-bold text-white transition hover:bg-brand-red-dark"
            >
              Ver cardápio completo
            </button>
          </div>
        ) : (
          <div className="mt-7 space-y-9 pb-4">
            {groups.map((group) => (
              <CategorySection
                key={group.category.slug}
                category={group.category}
                products={group.items}
                onOpenProduct={setSelected}
              />
            ))}
          </div>
        )}
      </div>

      <ProductDialog
        product={selected}
        category={categories.find((c) => c.slug === selected?.category_slug)}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}