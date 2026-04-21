'use server';

import { db } from "@/db";
import { products, inventory, orders, addresses } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function getTopSellers() {
  const topSellers = await db.select().from(products).where(eq(products.isTopSeller, true)).limit(4);
  return topSellers;
}

export async function getProduct(id: string) {
  const [product] = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return product;
}

export async function getProductInventory(productId: string) {
  const stock = await db.select().from(inventory).where(eq(inventory.productId, productId));
  return stock;
}

export async function getUserOrders(userId: string) {
  const userOrders = await db.select().from(orders).where(eq(orders.userId, userId)).orderBy(desc(orders.createdAt));
  return userOrders;
}

export async function getUserAddresses(userId: string) {
  const userAddresses = await db.select().from(addresses).where(eq(addresses.userId, userId));
  return userAddresses;
}
