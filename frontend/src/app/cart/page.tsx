"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { commerceApi } from "@/lib/api";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";

export default function CartPage() {
  const router = useRouter();
  const { items, remove, clear } = useCartStore();
  const user = useAuthStore((state) => state.user);
  const [shippingName, setShippingName] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const total = items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);
  async function checkout(event: React.FormEvent) {
    event.preventDefault();
    if (!user) { router.push("/login"); return; }
    try {
      await commerceApi.createOrder({ shippingName, shippingAddress, items: items.map((item) => ({ productId: item.product.id, quantity: item.quantity })) });
      clear(); setMessage("Order placed successfully.");
    } catch { setMessage("Checkout failed. Please check stock and try again."); }
  }
  return <section className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.8fr]"><div className="space-y-4"><h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold">Your cart</h1>{items.length === 0 ? <p className="text-slate-600">Your cart is empty. <a className="font-semibold text-emerald-800" href="/products">Browse products.</a></p> : items.map((item) => <div key={item.product.id} className="glass flex items-center justify-between rounded-2xl p-4"><div><p className="font-semibold">{item.product.name}</p><p className="text-sm text-slate-600">{item.quantity} x ${Number(item.product.price).toFixed(2)}</p></div><button onClick={() => remove(item.product.id)} className="text-sm font-semibold text-rose-700">Remove</button></div>)}</div><form onSubmit={checkout} className="glass h-fit space-y-4 rounded-[2rem] p-6"><h2 className="text-xl font-semibold">Checkout</h2><p className="text-2xl font-bold">${total.toFixed(2)}</p><input required value={shippingName} onChange={(e) => setShippingName(e.target.value)} placeholder="Shipping name" className="w-full rounded-2xl border border-slate-200 px-4 py-3" /><textarea required value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} placeholder="Shipping address" className="min-h-28 w-full rounded-2xl border border-slate-200 px-4 py-3" /><button disabled={!items.length} className="w-full rounded-2xl bg-slate-950 px-4 py-3 font-semibold text-white disabled:bg-slate-300">Place order</button>{message ? <p className="text-sm text-slate-600">{message}</p> : null}</form></section>;
}
