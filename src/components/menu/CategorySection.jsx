import { Image } from "@/components/ui/image";
import ProductCard from "@/components/menu/ProductCard";
import { CATEGORY_IMAGES } from "@/lib/menu-images";

export default function CategorySection({ category, products, onOpenProduct }) {
  return (
    <section id={`categoria-${category.slug}`} className="scroll-mt-52">
      <div className="relative overflow-hidden rounded-3xl">
        <div className="relative h-40 sm:h-48">
          <Image
            src={CATEGORY_IMAGES[category.slug]}
            alt=""
            fittingType="fill"
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-graphite via-brand-graphite/85 to-brand-graphite/25" />
          <div className="absolute inset-0 rays-yellow opacity-25" aria-hidden="true" />
          <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
            <h2 className="font-heading text-2xl font-extrabold uppercase leading-none text-white sm:text-3xl">
              {category.name}
            </h2>
            <p className="mt-2 max-w-md text-[12px] leading-snug text-white/65 sm:text-sm">
              {category.subtitle}
            </p>
          </div>
          <span className="absolute right-4 top-4 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
            {products.length} {products.length === 1 ? "item" : "itens"}
          </span>
        </div>
      </div>

      <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id || product.slug}
            product={product}
            category={category}
            onOpen={onOpenProduct}
          />
        ))}
      </div>
    </section>
  );
}