import { prisma } from "../lib/prisma.js";

const products = [
  ["Urban Overshirt", "Relaxed fit, heavyweight cotton.", 84, 24, "Clothing"],
  ["Canvas Weekender", "Carry-on friendly with internal pockets.", 132, 12, "Bags"],
  ["Field Watch", "Clean dial with a brushed steel case.", 199, 18, "Accessories"],
  ["Ceramic Mug Set", "Matte finish with hand-glazed texture.", 48, 30, "Home"],
  ["Linen Camp Shirt", "Breathable weave with corozo-style buttons.", 72, 20, "Clothing"],
  ["Merino Beanie", "Soft knit for cool-weather layering.", 36, 40, "Accessories"],
];

export async function main(): Promise<void> {
  for (const [name, description, price, stock, category] of products) {
    const slug = String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    await prisma.product.upsert({
      where: { slug },
      update: { description: String(description), price: Number(price), stock: Number(stock), category: String(category), isActive: true },
      create: { name: String(name), slug, description: String(description), price: Number(price), stock: Number(stock), category: String(category) },
    });
  }
  console.log(`Seeded ${products.length} products.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
