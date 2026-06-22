// filepath: components/ui/radio-group.tsx

import * as React from "react";
import { cn } from "@/lib/utils";

interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {}

function RadioGroup({ className, ...props }: RadioGroupProps) {
  return <div className={cn("grid gap-3", className)} {...props} />;
}

interface RadioGroupItemProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const RadioGroupItem = React.forwardRef<HTMLInputElement, RadioGroupItemProps>(({ className, ...props }, ref) => (
  <input
    type="radio"
    ref={ref}
    className={cn("size-4 accent-fornella-terracotta focus-ring", className)}
    {...props}
  />
));
RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem };
