// MOVING GRADIENT — the backdrop layer the bento cards sit on.
//
// The supplied bento code imported this from `@/animata/background/moving-gradient`,
// which does not exist in this project, so it is implemented here against the
// same API (animated / className / gradientClassName / children).
//
// MOTION LAW: when `animated` is on, the drift is a TRANSFORM on an oversized
// inner layer — never `background-position`, which repaints the whole card every
// frame. Same trick the dot-matrix shimmer uses.
//
// Server component: no hooks, no handlers, zero client JS.
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function MovingGradient({
  animated = true,
  className,
  gradientClassName,
  children,
}: {
  animated?: boolean;
  className?: string;
  gradientClassName?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("mg relative isolate overflow-hidden", className)}>
      <span aria-hidden className="mg__clip">
        <span
          className={cn(
            "mg__g bg-gradient-to-br",
            animated && "mg__g--anim",
            gradientClassName
          )}
        />
      </span>
      {children}
    </div>
  );
}
