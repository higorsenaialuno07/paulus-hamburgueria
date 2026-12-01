import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { isStoreOpen, STORE } from "@/lib/site";
import { cn } from "@/lib/utils";

export default function OpenStatus() {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const update = () => setOpen(isStoreOpen());
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  const isOpen = open === true;

  return (
    <div className="flex items-center gap-2 rounded-full border border-black/5 bg-white px-3 py-1.5 shadow-sm">
      <span className="relative flex h-2.5 w-2.5">
        {isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green/70" />
        )}
        <span
          className={cn(
            "relative inline-flex h-2.5 w-2.5 rounded-full",
            open === null ? "bg-brand-graphite/30" : isOpen ? "bg-brand-green" : "bg-brand-red"
          )}
        />
      </span>
      <span
        className={cn(
          "text-xs font-bold",
          open === null ? "text-brand-graphite/50" : isOpen ? "text-brand-green" : "text-brand-red"
        )}
      >
        {open === null ? "Verificando" : isOpen ? "Aberto agora" : "Fechado"}
      </span>
      <span className="hidden items-center gap-1 text-[11px] font-medium text-brand-graphite/50 sm:flex">
        <Clock className="h-3 w-3" />
        {STORE.hours.replace("Todos os dias · ", "")}
      </span>
    </div>
  );
}