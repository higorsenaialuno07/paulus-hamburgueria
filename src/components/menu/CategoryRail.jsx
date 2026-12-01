import { CategoryIcon } from "@/components/menu/category-icons";
import { cn } from "@/lib/utils";

export default function CategoryRail({ categories, activeCategory, onSelect }) {
  const options = [{ slug: "all", name: "Tudo", icon: "utensils" }, ...categories];

  return (
    <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:gap-3">
      {options.map((category) => {
        const active = activeCategory === category.slug;
        return (
          <button
            key={category.slug}
            type="button"
            onClick={() => onSelect(category.slug)}
            aria-pressed={active}
            className="group flex w-[74px] shrink-0 flex-col items-center gap-1.5 sm:w-[84px]"
          >
            <span
              className={cn(
                "grid h-14 w-14 place-items-center rounded-full border-2 transition-all duration-200 sm:h-16 sm:w-16",
                active
                  ? "border-brand-yellow bg-brand-red text-white shadow-[0_8px_20px_-8px_rgba(211,26,32,0.9)] scale-105"
                  : "border-transparent bg-brand-red/10 text-brand-red group-hover:bg-brand-red group-hover:text-white"
              )}
            >
              <CategoryIcon icon={category.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
            </span>
            <span
              className={cn(
                "line-clamp-2 text-center text-[10.5px] font-semibold leading-tight transition-colors sm:text-[11.5px]",
                active ? "text-brand-red" : "text-brand-graphite/60 group-hover:text-brand-graphite"
              )}
            >
              {category.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}