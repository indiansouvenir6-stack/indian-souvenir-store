import { InputHTMLAttributes } from "react";
import clsx from "clsx";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={clsx(
        "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm outline-none",
        "placeholder:text-zinc-500 focus:border-amber-300/50 focus:ring-2 focus:ring-amber-300/20",
        className
      )}
    />
  );
}
