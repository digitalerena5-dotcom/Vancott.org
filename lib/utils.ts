// Minimal conditional-classname helper (shadcn-style cn without extra deps)
export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}
