import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { MarketingHero } from "@/components/marketing/MarketingHero";

export default async function HomePage() {
  const { userId } = await auth();
  if (userId) redirect("/dashboard");

  return <MarketingHero />;
}
