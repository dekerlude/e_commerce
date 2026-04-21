import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

async function main() {
  console.log("Seeding database...");
  
  // Create sample users
  const [user] = await db.insert(schema.users).values({
    id: "user_test_123",
    email: "shopper@terracottathreads.com",
    firstName: "Terra",
    lastName: "Cotta"
  }).returning();

  // Create products
  const productsToInsert = [
    {
      name: "Classic Terracotta Tee",
      description: "Our signature heavy-weight cotton tee in primary brand color.",
      price: "35.00",
      imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      isTopSeller: true
    },
    {
      name: "Alabaster Minimalist Hoodie",
      description: "A clean, off-white hoodie perfect for layering.",
      price: "65.00",
      imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
      isTopSeller: true
    },
    {
      name: "Indigo Accent Beanie",
      description: "Vibrant electric indigo beanie to complete the look.",
      price: "24.00",
      imageUrl: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80",
      isTopSeller: false
    }
  ];

  const insertedProducts = await db.insert(schema.products).values(productsToInsert).returning();

  // Create inventory variations
  await db.insert(schema.inventory).values([
    { productId: insertedProducts[0].id, size: "S", color: "Terracotta", stockQuantity: 50 },
    { productId: insertedProducts[0].id, size: "M", color: "Terracotta", stockQuantity: 100 },
    { productId: insertedProducts[0].id, size: "L", color: "Terracotta", stockQuantity: 75 },
    { productId: insertedProducts[1].id, size: "M", color: "Alabaster", stockQuantity: 20 },
    { productId: insertedProducts[2].id, size: "One Size", color: "Electric Indigo", stockQuantity: 200 },
  ]);

  console.log("Database seeded successfully!");
}

main().catch((err) => {
  console.error("Error seeding database:", err);
  process.exit(1);
});
