"use client";

// Interactive hover button (client-supplied component, adapted):
// shadcn tokens → brand palette, arrow direction configurable (up for the
// back-to-top use). Text slides out, arrow variant slides in, dot expands.
import React from "react";
import { ArrowRight, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface InteractiveHoverButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  direction?: "right" | "up";
}

export const InteractiveHoverButton = React.forwardRef<HTMLButtonElement, InteractiveHoverButtonProps>(
  ({ text = "Button", direction = "right", className, style, ...props }, ref) => {
    const Arrow = direction === "up" ? ArrowUp : ArrowRight;
    return (
      <button
        ref={ref}
        data-hover
        className={cn(
          "group relative cursor-pointer overflow-hidden rounded-[10px] border border-white/25 p-3 text-center text-xs uppercase tracking-[0.22em] text-white backdrop-blur-md",
          className
        )}
        style={{ background: "rgba(11,42,73,0.35)", ...style }}
        {...props}
      >
        <span className="inline-block translate-x-1 transition-all duration-300 group-hover:translate-x-12 group-hover:opacity-0">
          {text}
        </span>
        <div className="absolute top-0 z-10 flex h-full w-full translate-x-12 items-center justify-center gap-2 text-white opacity-0 transition-all duration-300 group-hover:-translate-x-1 group-hover:opacity-100">
          <span>{text}</span>
          <Arrow size={15} strokeWidth={1.5} />
        </div>
        {/* fill sweep. INVISIBLE at rest (no stray dot), floods on hover */}
        <div
          className="absolute left-[20%] top-[40%] h-2 w-2 scale-0 rounded-lg opacity-0 transition-all duration-300 group-hover:left-[0%] group-hover:top-[0%] group-hover:h-full group-hover:w-full group-hover:scale-[1.8] group-hover:opacity-100"
          style={{ background: "linear-gradient(135deg,#0a1f6b,#1e4dff)" }}
        />
      </button>
    );
  }
);

InteractiveHoverButton.displayName = "InteractiveHoverButton";
