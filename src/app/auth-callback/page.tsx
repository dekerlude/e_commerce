import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export default async function AuthCallback() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user || user === null || !user.id) {
    redirect("/");
  }

  // Check if user exists in the Neon database
  const existingUser = await db.select().from(users).where(eq(users.id, user.id));
  
  if (!existingUser.length && user.email) {
    // Sync new user to Neon database
    await db.insert(users).values({
      id: user.id,
      email: user.email,
      firstName: user.given_name || "",
      lastName: user.family_name || "",
    });
  }

  redirect("/dashboard");
}
