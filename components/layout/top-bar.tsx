// filepath: components/layout/top-bar.tsx

import { Clock, Flame, MapPin } from "lucide-react";
import { restaurantInfo, storeStatus } from "@/lib/constants";

export function TopBar() {
  return (
    <div className="border-b border-white/10 bg-fornella-wine text-white">
      <div className="container-page flex items-center justify-between gap-4 py-2 text-xs sm:text-sm">
        <div className="flex min-w-0 items-center gap-2 font-semibold">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-300 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-green-300" />
          </span>
          <span>{storeStatus.label}</span>
          <span className="hidden text-white/60 sm:inline">• {storeStatus.description}</span>
        </div>
        <div className="hidden items-center gap-4 text-white/80 md:flex">
          <span className="inline-flex items-center gap-1"><Clock className="size-3.5" /> {restaurantInfo.openingHours}</span>
          <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" /> Retirada disponível</span>
          <span className="inline-flex items-center gap-1"><Flame className="size-3.5" /> Forno aceso</span>
        </div>
      </div>
    </div>
  );
}
