"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFitLog } from "@/context/FitlogContext";

function NavbarInner() {
  const pathname = usePathname();
  const { todayPlan, savedWorkouts } = useFitLog();

  const isWorkoutActive = pathname === "/" || pathname.startsWith("/workout");
  const isPlanActive = pathname.startsWith("/my-plan");

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800 bg-[#0a0a0a]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#ccff00] font-display text-sm font-bold text-black">
            FL
          </span>
          <span className="font-display text-xl font-bold tracking-wider text-white uppercase">
            FITLOG
          </span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              isWorkoutActive
                ? "bg-neutral-800 text-white"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            Workout
          </Link>

          <Link
            href="/my-plan"
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
              isPlanActive
                ? "bg-neutral-800 text-white"
                : "text-neutral-400 hover:text-white"
            }`}
          >
            My Plan
          </Link>

          <Link
            href="/my-plan"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#ccff00] px-3 py-1 text-xs font-extrabold text-black transition hover:brightness-95"
          >
            <span>Plan</span>
            <span className="rounded-full bg-black/15 px-1.5 py-0.5">
              {todayPlan.length}
            </span>
          </Link>

          <Link
            href="/my-plan#saved"
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-900 px-3 py-1 text-xs font-semibold text-neutral-200 transition hover:border-white hover:text-white"
          >
            <span>Saved</span>
            <span className="rounded-full bg-neutral-800 px-1.5 py-0.5 text-[#ccff00]">
              {savedWorkouts.length}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function Navbar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-40 h-16 border-b border-neutral-800 bg-[#0a0a0a]" />
      }
    >
      <NavbarInner />
    </Suspense>
  );
}