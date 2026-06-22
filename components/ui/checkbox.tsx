// filepath: components/ui/checkbox.tsx

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(({ className, ...props }, ref) => (
  <input
    type="checkbox"
    ref={ref}
    className={cn("size-4 rounded border-fornella-border text-fornella-terracotta accent-fornella-terracotta focus-ring", className)}
    {...props}
  />
));
Checkbox.displayName = "Checkbox";

export { Checkbox };
