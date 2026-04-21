'use server';
import { db } from "@/db";
import { orders } from "@/db/schema";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export async function processDemoCheckout(totalAmount: number) {
  // 1. Simulate complex network latency for the portfolio demo checkout
  await new Promise(resolve => setTimeout(resolve, 1800));

  // 2. Fetch authenticated user (if logged in)
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  // 3. Write directly to Neon DB to persist the order
  const [newOrder] = await db.insert(orders).values({
    userId: user ? user.id : null,
    totalAmount: totalAmount.toString(),
    status: 'paid', // Instantly marked paid for the demo
  }).returning();

  return { success: true, orderId: newOrder.id };
}
