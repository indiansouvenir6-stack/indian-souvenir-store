import { PropsWithChildren } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, User, PackageSearch, ReceiptText } from "lucide-react";
import clsx from "clsx";

import { useAuthStore } from "../features/auth/authStore";
import { useCartStore } from "../features/cart/cartStore";

export function Shell({ children }: PropsWithChildren) {
  const user = useAuthStore((s) => s.user);
  const cartCount = useCartStore((s) => s.totalQuantity());

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="group flex items-center gap-2">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-amber-300 via-rose-300 to-sky-300" />
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide">Indian Souvenir Store</div>
              <div className="text-xs text-zinc-400 group-hover:text-zinc-300">Textiles • Handicrafts • Spices</div>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            <NavButton to="/products" icon={<PackageSearch size={16} />} label="Shop" />
            <NavButton to="/orders" icon={<ReceiptText size={16} />} label="Orders" />
            <NavButton to="/account" icon={<User size={16} />} label={user ? "Account" : "Login"} />
          </nav>

          <Link
            to="/cart"
            className="relative inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
          >
            <ShoppingBag size={16} />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 ? (
              <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-amber-300 px-2 text-xs font-semibold text-zinc-950">
                {cartCount}
              </span>
            ) : null}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} Indian Souvenir Store</div>
          <div className="flex gap-4">
            <a className="hover:text-zinc-200" href="https://stripe.com" target="_blank" rel="noreferrer">
              Payments by Stripe
            </a>
            <a className="hover:text-zinc-200" href="https://vite.dev" target="_blank" rel="noreferrer">
              Built with Vite
            </a>
          </div>
        </div>
      </footer>

      <MobileNav />
    </div>
  );
}

function NavButton({ to, icon, label }: { to: string; icon: JSX.Element; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx(
          "inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm transition",
          isActive ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5 hover:text-white"
        )
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}

function MobileNav() {
  const user = useAuthStore((s) => s.user);
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-zinc-950/90 backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-3 px-4 py-2">
        <MobileTab to="/products" label="Shop" />
        <MobileTab to="/orders" label="Orders" />
        <MobileTab to="/account" label={user ? "Account" : "Login"} />
      </div>
    </nav>
  );
}

function MobileTab({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx(
          "rounded-2xl px-3 py-2 text-center text-sm",
          isActive ? "bg-white/10 text-white" : "text-zinc-300"
        )
      }
    >
      {label}
    </NavLink>
  );
}
