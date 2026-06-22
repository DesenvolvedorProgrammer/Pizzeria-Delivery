// filepath: components/menu/menu-item-skeleton.tsx

import { Skeleton } from "@/components/ui/skeleton";

export function MenuItemSkeleton() {
  return (
    <div className="rounded-[1.75rem] border border-fornella-border bg-white/80 p-4 shadow-soft">
      <Skeleton className="aspect-[4/3] w-full rounded-[1.35rem]" />
      <Skeleton className="mt-4 h-6 w-2/3" />
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-4/5" />
      <div className="mt-5 flex items-center justify-between">
        <Skeleton className="h-9 w-28 rounded-full" />
        <Skeleton className="h-10 w-32 rounded-full" />
      </div>
    </div>
  );
}
