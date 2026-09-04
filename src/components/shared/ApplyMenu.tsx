import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { INTERNSHIP_ROLES } from "@/content/studio";
import { cn } from "@/lib/utils";

interface ApplyMenuProps {
  label?: string;
  className?: string;
  variant?: "primary" | "secondary";
  align?: "start" | "center" | "end";
}

export function ApplyMenu({
  label = "Apply to the internship",
  className,
  variant = "secondary",
  align = "end",
}: ApplyMenuProps) {
  return (
    <Popover>
      <PopoverTrigger
        className={cn(
          "studio-button",
          variant === "primary" ? "studio-button-primary" : "studio-button-secondary",
          className,
        )}
      >
        {label}
        <ArrowRight className="h-4 w-4" />
      </PopoverTrigger>

      <PopoverContent
        align={align}
        sideOffset={10}
        collisionPadding={20}
        className="w-[min(92vw,44rem)] rounded-lg border border-[var(--hairline-strong)] bg-surface-1 p-0 text-ink shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-6 py-4">
          <p className="mono-label">Open roles · choose a track</p>
          <Link
            to="/intern#apply"
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted transition-colors duration-200 hover:text-ink"
          >
            All roles
            <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid divide-y divide-[var(--hairline)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {INTERNSHIP_ROLES.map((role) => (
            <Link
              key={role.slug}
              to={`/intern/${role.slug}`}
              className="group flex flex-col justify-between gap-3 px-6 py-5 text-left transition-colors duration-200 hover:bg-white/[0.03]"
            >
              <p className="mono-label">{role.category}</p>
              <h3 className="font-display text-base font-semibold leading-tight text-ink">{role.title}</h3>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-200 group-hover:text-ink">
                View role
                <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
