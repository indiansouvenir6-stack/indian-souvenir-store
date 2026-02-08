import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Card, CardBody } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

export function HomePage() {
  return (
    <div className="space-y-8 pb-20 md:pb-8">
      <Hero />

      <div className="grid gap-4 md:grid-cols-3">
        <FeatureCard
          title="Textiles & Fabrics"
          desc="Pashmina, Banarasi silk, Chikankari stoles, Jaipur quilts."
        />
        <FeatureCard
          title="Handicrafts & Decor"
          desc="Blue pottery, print blocks, puppets, brass & copper ware."
        />
        <FeatureCard title="Spices & Food" desc="Darjeeling tea and curated Kerala spice mixes." />
      </div>

      <Card>
        <CardBody className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-lg font-semibold">Ready to shop?</div>
            <div className="text-sm text-zinc-400">Browse curated souvenirs inspired by local markets across India.</div>
          </div>
          <Link to="/products">
            <Button>
              Explore products <ArrowRight size={16} />
            </Button>
          </Link>
        </CardBody>
      </Card>
    </div>
  );
}

function Hero() {
  return (
    <div className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-br from-zinc-950 via-zinc-950 to-zinc-900 p-8 shadow-2xl shadow-black/40">
      <div className="absolute inset-0 opacity-60 [background:radial-gradient(circle_at_20%_20%,rgba(251,191,36,0.25),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(56,189,248,0.18),transparent_35%),radial-gradient(circle_at_50%_90%,rgba(244,63,94,0.15),transparent_40%)]" />
      <div className="relative grid gap-6 md:grid-cols-2 md:items-center">
        <div className="space-y-4">
          <Badge className="gap-2">
            <Sparkles size={14} />
            Modern, fast & secure checkout
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
            A premium <span className="text-amber-300">souvenir shop</span>—built end‑to‑end in React.
          </h1>
          <p className="max-w-prose text-zinc-300">
            Beautiful UI, authentication, product catalog, cart, orders—and Stripe payments. Perfect as a starter for
            your own e‑commerce brand.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/products">
              <Button className="w-full sm:w-auto">Shop now</Button>
            </Link>
            <a href="https://stripe.com/payments/checkout" target="_blank" rel="noreferrer" className="w-full sm:w-auto">
              <Button className="w-full bg-white/10 text-white hover:bg-white/15">About Stripe Checkout</Button>
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="text-sm text-zinc-300">Popular picks</div>
            <div className="grid gap-2">
              <MiniItem name="Kashmiri Pashmina Shawl" tag="Warm & soft" />
              <MiniItem name="Jaipur Blue Pottery Bowl" tag="Hand-painted" />
              <MiniItem name="Kerala Spice Box" tag="Fresh & aromatic" />
            </div>
            <div className="text-xs text-zinc-500">Sample catalog seeded in SQLite.</div>
          </div>
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-amber-300/10 blur-3xl" />
        </div>
      </div>
    </div>
  );
}

function MiniItem({ name, tag }: { name: string; tag: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-zinc-950/40 px-4 py-3">
      <div className="text-sm font-medium">{name}</div>
      <span className="text-xs text-zinc-400">{tag}</span>
    </div>
  );
}

function FeatureCard({ title, desc }: { title: string; desc: string }) {
  return (
    <Card>
      <CardBody className="space-y-2">
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-sm text-zinc-400">{desc}</div>
      </CardBody>
    </Card>
  );
}
