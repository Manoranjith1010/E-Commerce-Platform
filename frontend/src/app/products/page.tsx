const products = [
  { name: "Urban Overshirt", price: "$84", description: "Relaxed fit, heavyweight cotton." },
  { name: "Canvas Weekender", price: "$132", description: "Carry-on friendly with internal pockets." },
  { name: "Field Watch", price: "$199", description: "Clean dial with a brushed steel case." },
  { name: "Ceramic Mug Set", price: "$48", description: "Matte finish with hand-glazed texture." },
  { name: "Linen Camp Shirt", price: "$72", description: "Breathable weave with corozo-style buttons." },
  { name: "Merino Beanie", price: "$36", description: "Soft knit for cool-weather layering." },
  { name: "Trail Runner", price: "$118", description: "Cushioned sole with grippy all-terrain tread." },
  { name: "Oak Desk Lamp", price: "$96", description: "Warm LED glow with an adjustable arm." },
  { name: "Waffle Throw Blanket", price: "$64", description: "Textured cotton blend for cozy evenings." },
  { name: "Aero Water Bottle", price: "$28", description: "Double-wall insulation keeps drinks cold for hours." },
];

export default function ProductsPage() {
  return (
    <section className="space-y-8">
      <div className="max-w-2xl space-y-4">
        <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-slate-950">Featured products</h1>
        <p className="text-slate-600">A curated sample catalog to anchor product listing and API integration work.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {products.map((product) => (
          <article key={product.name} className="glass rounded-[1.75rem] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-glow">
            <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 via-white to-amber-100 text-4xl font-bold text-slate-900">
              {product.name.charAt(0)}
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-950">{product.name}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{product.description}</p>
              </div>
              <div className="rounded-full bg-slate-950 px-3 py-1 text-sm font-semibold text-white">{product.price}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}