import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProgressCharts from "@/components/progress/ProgressCharts";
import GrowthPortfolio from "@/components/progress/GrowthPortfolio";
import { computeGrowthProfile } from "@/lib/radar-insights";

export default async function ProgressPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const [user, progress, recentSessions] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.user.id },
      select: { name: true, grade: true },
    }),
    prisma.progress.findMany({
      where: { userId: session.user.id },
      include: { topic: true },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.exerciseSession.findMany({
      where: { userId: session.user.id },
      include: { exercise: { include: { topic: true } } },
      orderBy: { completedAt: "desc" },
      take: 50,
    }),
  ]);

  const growthProfile = computeGrowthProfile({
    name: user?.name || "Learner",
    grade: user?.grade,
    progressList: progress,
  });

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12">
      {/* Growth Portfolio Suite */}
      <GrowthPortfolio profile={growthProfile} />

      {/* Detailed Activity & Topic Charts */}
      <div className="border-t-2 border-gray-100 pt-8">
        <div className="mb-6">
          <h3 className="text-xl font-black text-gray-900">Topic Drill-Down & Session History 📊</h3>
          <p className="text-xs text-gray-500">Comprehensive daily question accuracy and activity timeline.</p>
        </div>
        <ProgressCharts progress={progress} recentSessions={recentSessions} />
      </div>
    </div>
  );
}
