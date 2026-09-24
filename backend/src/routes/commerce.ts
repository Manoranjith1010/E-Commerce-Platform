import { Router, type Request, type Response } from "express";
import { body, validationResult } from "express-validator";
import { prisma } from "../lib/prisma.js";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth.js";
import { requireAdmin } from "../middleware/admin.js";

const router = Router();
const productFields = {
  id: true, name: true, slug: true, description: true, price: true,
  stock: true, imageUrl: true, category: true, isActive: true,
  createdAt: true, updatedAt: true,
} as const;

function errors(req: Request, res: Response): boolean {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    res.status(400).json({ error: result.array()[0]?.msg ?? "Invalid request" });
    return true;
  }
  return false;
}

router.get("/products", async (req, res) => {
  const search = typeof req.query.search === "string" ? req.query.search.trim() : undefined;
  const category = typeof req.query.category === "string" ? req.query.category : undefined;
  const products = await prisma.product.findMany({
    where: { isActive: true, ...(category ? { category } : {}),
      ...(search ? { OR: [{ name: { contains: search, mode: "insensitive" } }, { description: { contains: search, mode: "insensitive" } }] } : {}) },
    orderBy: { createdAt: "desc" }, select: productFields,
  });
  res.json({ products });
});

router.get("/products/:id", async (req, res) => {
  const product = await prisma.product.findFirst({ where: { id: String(req.params.id), isActive: true }, select: productFields });
  if (!product) { res.status(404).json({ error: "Product not found" }); return; }
  res.json({ product });
});

const productValidation = [
  body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
  body("description").trim().notEmpty().withMessage("Description is required"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("stock").isInt({ min: 0 }).withMessage("Stock must be a non-negative integer"),
  body("category").trim().notEmpty().withMessage("Category is required"),
];

router.post("/admin/products", requireAuth, requireAdmin, productValidation, async (req: Request, res: Response) => {
  if (errors(req, res)) return;
  const { name, description, price, stock, imageUrl, category } = req.body;
  const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${Date.now()}`;
  const product = await prisma.product.create({ data: { name, slug, description, price, stock, imageUrl: imageUrl || null, category } });
  res.status(201).json({ product });
});

router.patch("/admin/products/:id", requireAuth, requireAdmin, productValidation, async (req: Request, res: Response) => {
  if (errors(req, res)) return;
  try {
    const product = await prisma.product.update({ where: { id: String(req.params.id) }, data: req.body });
    res.json({ product });
  } catch {
    res.status(404).json({ error: "Product not found" });
  }
});

router.delete("/admin/products/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    await prisma.product.update({ where: { id: String(req.params.id) }, data: { isActive: false } });
    res.status(204).send();
  } catch {
    res.status(404).json({ error: "Product not found" });
  }
});

router.post("/orders", requireAuth, [
  body("shippingName").trim().notEmpty().withMessage("Shipping name is required"),
  body("shippingAddress").trim().notEmpty().withMessage("Shipping address is required"),
  body("items").isArray({ min: 1 }).withMessage("At least one item is required"),
], async (req: Request, res: Response) => {
  if (errors(req, res)) return;
  const authRequest = req as AuthenticatedRequest;
  const requestedItems = req.body.items as Array<{ productId: string; quantity: number }>;
  const uniqueIds = [...new Set(requestedItems.map((item) => item.productId))];
  const products = await prisma.product.findMany({ where: { id: { in: uniqueIds }, isActive: true } });
  const byId = new Map(products.map((product) => [product.id, product]));
  const items = requestedItems.map((item) => ({ item, product: byId.get(item.productId) }));
  if (items.some(({ item, product }) => !product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99 || product.stock < item.quantity)) {
    res.status(400).json({ error: "One or more items are unavailable or out of stock" });
    return;
  }
  const total = items.reduce((sum, { item, product }) => sum + Number(product!.price) * item.quantity, 0);
  const order = await prisma.$transaction(async (tx) => {
    for (const { item } of items) {
      await tx.product.update({ where: { id: item.productId }, data: { stock: { decrement: item.quantity } } });
    }
    return tx.order.create({
      data: {
        userId: authRequest.auth!.userId, total, shippingName: req.body.shippingName,
        shippingAddress: req.body.shippingAddress,
        items: { create: items.map(({ item, product }) => ({ productId: item.productId, quantity: item.quantity, unitPrice: product!.price })) },
      },
      include: { items: { include: { product: { select: { name: true, imageUrl: true } } } } },
    });
  });
  res.status(201).json({ order });
});

router.get("/orders", requireAuth, async (req: Request, res: Response) => {
  const authRequest = req as AuthenticatedRequest;
  const orders = await prisma.order.findMany({
    where: { userId: authRequest.auth!.userId }, orderBy: { createdAt: "desc" },
    include: { items: { include: { product: { select: { name: true, imageUrl: true } } } } },
  });
  res.json({ orders });
});

export default router;
