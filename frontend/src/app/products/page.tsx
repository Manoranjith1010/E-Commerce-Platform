"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { commerceApi, type Product } from "@/lib/api";
import { useCartStore } from "@/store/cartStore";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const add = useCartStore((state) => state.add);
  const count = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

  useEffect(() => {
    commerceApi.products(search).then((response) => setProducts(response.data.products)).catch(() => setError("Unable to load products. Start the backend and seed the database."));
  }, [search]);

  return (
    <section className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-3"><h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-slate-950">Featured products</h1><p className="text-slate-600">Everything you need for a considered everyday.</p></div>
        <Link href="/cart" className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">Cart ({count})</Link>
      </div>
      <input aria-label="Search products" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products..." className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-emerald-500" />
      {error ? <p className="rounded-2xl bg-rose-50 p-4 text-rose-700">{error}</p> : null}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <article key={product.id} className="glass rounded-[1.75rem] p-5 shadow-sm">
            <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 via-white to-amber-100 text-4xl font-bold">{product.name.charAt(0)}</div>
            <div className="mt-4"><div className="flex justify-between gap-3"><h2 className="text-lg font-semibold">{product.name}</h2><span className="font-semibold">${Number(product.price).toFixed(2)}</span></div><p className="mt-2 text-sm leading-6 text-slate-600">{product.description}</p><p className="mt-2 text-xs text-slate-500">{product.stock} in stock</p><button onClick={() => add(product)} disabled={!product.stock} className="mt-4 w-full rounded-2xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white disabled:bg-slate-300">Add to cart</button></div>
          </article>
        ))}
      </div>
    </section>
  );
}
