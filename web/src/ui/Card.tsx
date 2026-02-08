import { PropsWithChildren } from "react";
import clsx from "clsx";

export function Card({ className, children }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={clsx("rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/30", className)}>
      {children}
    </div>
  );
}

export function CardBody({ className, children }: PropsWithChildren<{ className?: string }>) {
  return <div className={clsx("p-5", className)}>{children}</div>;
}
