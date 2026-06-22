// filepath: components/shared/section-heading.tsx

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-3xl", align === "center" ? "text-center" : "text-left", className)}>
      {eyebrow ? <Badge variant="gold" className="mb-4">{eyebrow}</Badge> : null}
      <h2 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-fornella-ink sm:text-5xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-base leading-8 text-fornella-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}
