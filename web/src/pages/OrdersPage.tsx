import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { api } from "../lib/http";
import { formatINR } from "../lib/money";
import { Card, CardBody } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { GhostButton } from "../ui/Button";

type Order = {
  id: string;
  status: "pending" | "paid" | "canceled" | "failed";
  currency: string;
  totalPaise: number;
  createdAt: string;
  items: Array<{ id: string; name: string; unitPaise: number; quantity: number; imageUrl: string }>;
};

export function OrdersPage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["orders"],
    queryFn: () => api<{ orders: Order[] }>("/orders").then((r) => r.orders)
  });

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-2xl font-semibold">Orders</div>
          <div className="text-sm text-zinc-400">Payments update via Stripe webhooks.</div>
        </div>
        <Link to="/products">
          <GhostButton>Shop more</GhostButton>
        </Link>
      </div>

      {isLoading ? <div className="h-40 animate-pulse rounded-3xl border border-white/10 bg-white/5" /> : null}
      {error ? (
        <Card>
          <CardBody className="text-sm text-rose-200">Failed to load orders: {(error as any)?.message}</CardBody>
        </Card>
      ) : null}

      <div className="space-y-3">
        {(data ?? []).map((o) => (
          <Card key={o.id}>
            <CardBody className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm font-semibold">Order #{o.id.slice(-8)}</div>
                <div className="flex items-center gap-2">
                  <Badge className={statusClass(o.status)}>{o.status.toUpperCase()}</Badge>
                  <Badge>{formatINR(o.totalPaise)}</Badge>
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {o.items.map((it) => (
                  <div key={it.id} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-950/40 p-3">
                    <div className="h-12 w-14 overflow-hidden rounded-xl bg-zinc-900/50">
                      <img
                        src={it.imageUrl}
                        alt={it.name}
                        className="h-full w-full object-cover"
                        onError={(e) => ((e.currentTarget.src = "/images/placeholder.jpg"))}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{it.name}</div>
                      <div className="text-xs text-zinc-400">
                        {it.quantity} × {formatINR(it.unitPaise)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-xs text-zinc-500">Created: {new Date(o.createdAt).toLocaleString()}</div>
            </CardBody>
          </Card>
        ))}
      </div>

      {(data ?? []).length === 0 && !isLoading ? (
        <Card>
          <CardBody className="text-sm text-zinc-300">No orders yet. Place your first order from the cart.</CardBody>
        </Card>
      ) : null}
    </div>
  );
}

function statusClass(s: string) {
  switch (s) {
    case "paid":
      return "bg-emerald-400/15 text-emerald-200";
    case "pending":
      return "bg-amber-300/15 text-amber-200";
    case "canceled":
    case "failed":
      return "bg-rose-400/15 text-rose-200";
    default:
      return "";
  }
}
