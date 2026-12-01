import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { ArrowLeft, Sparkles, HelpCircle } from "lucide-react";
import MathLabHub from "@/components/learn/math-lab/MathLabHub";

export const dynamic = "force-dynamic";

/**
 * Math Lab Hub — Hands-On Digital Manipulatives:
 * - Ten-Frames & Double Ten-Frames (Subitizing & Friends of 10)
 * - Analog & Digital Clock Lab (Hands-on time telling with Day/Night transitions)
 * - Balance Scale Station (Weight physics, algebraic balancing & mystery weights)
 */

export default async function MathLabPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/play"
            className="flex items-center gap-1.5 rounded-2xl bg-white px-3.5 py-2 text-sm font-bold text-gray-700 shadow-xs hover:bg-gray-100 border border-gray-200"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 flex items-center gap-2">
              <span>🧮 Math Manipulatives Lab</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Explore concrete math tools with interactive ten-frames, clock gears, and balance scales!
            </p>
          </div>
        </div>
      </div>

      {/* Main Interactive Studio */}
      <MathLabHub />
    </div>
  );
}
