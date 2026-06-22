// filepath: components/ui/textarea.tsx

import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea
    className={cn(
      "flex min-h-[100px] w-full rounded-2xl border border-fornella-border bg-white px-4 py-3 text-sm text-fornella-ink shadow-sm transition-colors placeholder:text-stone-400 focus-ring",
      className
    )}
    ref={ref}
    {...props}
  />
));
Textarea.displayName = "Textarea";

export { Textarea };
