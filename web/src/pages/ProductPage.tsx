import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";

import { useProduct } from "../features/products/queries";
import { useCartStore } from "../features/cart/cartStore";
import { Card, CardBody } from "../ui/Card";
import { Button, GhostButton } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { formatINR } from "../lib/money";

export function ProductPage() {
  const { id } = useParams();
  const { data: p, isLoading, error } = useProduct(id);
  const add = useCartStore((s) => s.add);

  if (isLoading) return <div className="h-40 animate-pulse rounded-3xl border border-white/10 bg-white/5" />;
  if (error || !p) return <ErrorState message={(error as any)?.message ?? "Not found"} />;

  return (
    <div className="space-y-6 pb-20 md:pb-8">
      <Link to="/products" className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white">
        <ArrowLeft size={16} />
        Back to shop
      </Link>

      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="aspect-[4/3] bg-zinc-900/50 md:aspect-auto">
            <img
              src={p.imageUrl}
              alt={p.name}
              className="h-full w-full object-cover"
              onError={(e) => ((e.currentTarget.src = "/images/placeholder.jpg"))}
            />
          </div>

          <CardBody className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-2xl font-semibold">{p.name}</div>
              <Badge className="text-sm">{formatINR(p.pricePaise)}</Badge>
            </div>
            <div className="text-sm text-zinc-400">{p.description}</div>
            <div className="text-xs text-zinc-500">{p.category}</div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={() => {
                  add({ productId: p.id, name: p.name, pricePaise: p.pricePaise, imageUrl: p.imageUrl }, 1);
                  toast.success("Added to cart");
                }}
              >
                <ShoppingBag size={16} />
                Add to cart
              </Button>
              <Link to="/cart">
                <GhostButton className="w-full sm:w-auto">Go to cart</GhostButton>
              </Link>
            </div>

            <div className="rounded-3xl border border-white/10 bg-zinc-950/40 p-4 text-sm text-zinc-300">
              <div className="font-semibold">Shipping & returns</div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-400">
                <li>Ships in 2–5 business days (demo copy).</li>
                <li>Easy 7‑day returns for unopened items (demo copy).</li>
                <li>Checkout powered by Stripe.</li>
              </ul>
            </div>
          </CardBody>
        </div>
      </Card>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <Card>
      <CardBody className="space-y-3">
        <div className="text-sm text-rose-200">Failed to load product: {message}</div>
        <Link to="/products">
          <GhostButton>Back</GhostButton>
        </Link>
      </CardBody>
    </Card>
  );
}
