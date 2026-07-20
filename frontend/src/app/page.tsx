import Link from "next/link";

const highlights = [
  { label: "SSR-ready storefront", value: "Next.js 16 + React 19" },
  { label: "Secure auth flow", value: "JWT access + refresh tokens" },
  { label: "API-first backend", value: "Express + TypeScript" },
];

export default function HomePage() {
  return (
    <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div className="space-y-8">
        <div className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-900">
          Production-minded commerce starter
        </div>
        <div className="space-y-4">
          <h1 className="font-[family-name:var(--font-heading)] text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl">
            Launch a store that feels sharp, fast, and real.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            A full-stack e-commerce starter with a polished storefront, token-based authentication, and a backend layout ready for PostgreSQL and Prisma.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/products" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Browse products
          </Link>
          <Link href="/register" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-500 hover:bg-white">
            Create account
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.label} className="glass rounded-3xl p-4 shadow-sm animate-rise">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">{item.label}</div>
              <div className="mt-2 text-sm font-medium text-slate-900">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass rounded-[2rem] p-6 shadow-glow animate-rise">
        <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
          <div className="text-sm uppercase tracking-[0.2em] text-slate-400">Store preview</div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
              <span>Raw denim overshirt</span>
              <span>$84</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
              <span>Leather tote</span>
              <span>$120</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
              <span>Minimal watch</span>
              <span>$199</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}