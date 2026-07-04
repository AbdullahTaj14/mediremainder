import { currentUser } from "@clerk/nextjs/server";
import { WelcomeHeader } from "@/components/dashboard/WelcomeHeader";
import { StatisticsCards } from "@/components/dashboard/StatisticsCards";
import { Timeline } from "@/components/dashboard/Timeline";

export default async function DashboardPage() {
  const user = await currentUser();

  return (
    <div className="flex flex-col gap-6">
      <WelcomeHeader firstName={user?.firstName ?? null} />
      <StatisticsCards />
      <Timeline />
    </div>
  );
}
