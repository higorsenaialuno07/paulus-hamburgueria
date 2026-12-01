import {
  Baby,
  Beef,
  Candy,
  CupSoda,
  Droplets,
  Flame,
  Pizza,
  Sandwich,
  Sparkles,
  Tag,
  UtensilsCrossed,
} from "lucide-react";

const ICONS = {
  pizza: Pizza,
  tag: Tag,
  flame: Flame,
  sparkles: Sparkles,
  sandwich: Sandwich,
  beef: Beef,
  baby: Baby,
  utensils: UtensilsCrossed,
  droplets: Droplets,
  candy: Candy,
  cup: CupSoda,
};

export function CategoryIcon({ icon, className }) {
  const Icon = ICONS[icon] || UtensilsCrossed;
  return <Icon className={className} aria-hidden="true" />;
}