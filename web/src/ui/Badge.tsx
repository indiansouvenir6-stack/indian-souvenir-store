import { PropsWithChildren } from "react";
import clsx from "clsx";

export function Badge({ children, className }: PropsWithChildren<{ className?: string }>) {
  return (
    <span className={clsx("inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200", className)}>
      {children}
    </span>
  );
}
