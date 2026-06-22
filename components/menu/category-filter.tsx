// filepath: components/menu/category-filter.tsx

"use client";

import type { MenuCategory, MenuCategoryId } from "@/types/menu";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  categories: MenuCategory[];
  activeCategory: MenuCategoryId;
  onChange: (category: MenuCategoryId) => void;
}

export function CategoryFilter({ categories, activeCategory, onChange }: CategoryFilterProps) {
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto rounded-[1.5rem] border border-fornella-border bg-white/70 p-2 shadow-soft">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onChange(category.id)}
          className={cn(
            "shrink-0 rounded-full px-4 py-2.5 text-sm font-bold transition focus-ring",
            activeCategory === category.id
              ? "bg-fornella-terracotta text-white shadow-lg shadow-red-900/20"
              : "text-fornella-muted hover:bg-fornella-cream hover:text-fornella-ink"
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
