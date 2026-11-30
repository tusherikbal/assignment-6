"use client";

import { useState } from "react";
import Link from "next/link";
import { Workout } from "@/app/types/workout";
import { useFitLog } from "@/context/FitlogContext";

interface WorkoutCardProps {
  workout: Workout;
}

export default function WorkoutCard({ workout }: WorkoutCardProps) {
  const { addToPlan, isInPlan } = useFitLog();
  const [imgError, setImgError] = useState(false);

  const inPlan = isInPlan(workout.id);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/80 transition hover:border-neutral-600">
      <div>
        {/* Image Header */}
        <div className="relative h-48 w-full overflow-hidden bg-neutral-950">
          {!imgError && workout.image ? (
            <img
              src={workout.image}
              alt={workout.name}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-neutral-900 px-4 text-center">
              <span className="font-display text-lg font-bold tracking-wider text-[#ccff00] uppercase">
                {workout.name}
              </span>
            </div>
          )}

          {/* Category / Muscle Group Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {workout.categories.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="rounded-full bg-black/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#ccff00] backdrop-blur-sm"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Card Body */}
        <div className="space-y-3 p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-xl font-bold tracking-wide text-white uppercase">
              {workout.name}
            </h3>
            <span className="shrink-0 rounded bg-neutral-800 px-2 py-0.5 text-xs font-semibold text-amber-400">
              ★ {workout.rating.toFixed(1)}
            </span>
          </div>

          <p className="line-clamp-2 text-sm text-neutral-400">
            {workout.subtitle || workout.description}
          </p>

          {/* Workout Metrics */}
          <div className="grid grid-cols-3 gap-2 rounded-lg border border-neutral-800/90 bg-neutral-950/70 p-2.5 text-center text-xs">
            <div>
              <p className="text-neutral-500">Sets × Reps</p>
              <p className="mt-0.5 font-semibold text-neutral-200">
                {workout.sets} × {workout.reps}
              </p>
            </div>
            <div className="border-x border-neutral-800">
              <p className="text-neutral-500">Duration</p>
              <p className="mt-0.5 font-semibold text-neutral-200">
                {workout.durationMinutes} min
              </p>
            </div>
            <div>
              <p className="text-neutral-500">Calories</p>
              <p className="mt-0.5 font-semibold text-[#ccff00]">
                {workout.calories} kcal
              </p>
            </div>
          </div>

          <p className="text-xs text-neutral-400">
            <span className="font-medium text-neutral-300">Equipment:</span>{" "}
            {workout.equipment}
          </p>
        </div>
      </div>

      {/* Card Actions */}
      <div className="flex items-center gap-2.5 border-t border-neutral-800 bg-neutral-950/50 px-5 py-3.5">
        <button
          type="button"
          onClick={() => addToPlan(workout)}
          className={`flex-1 rounded-lg px-3.5 py-2 text-xs font-bold tracking-wide uppercase transition ${
            inPlan
              ? "border border-[#ccff00]/40 bg-[#ccff00]/15 text-[#ccff00]"
              : "bg-[#ccff00] text-black hover:brightness-95"
          }`}
        >
          {inPlan ? "In Plan ✓" : "Add to Plan"}
        </button>

        <Link
          href={`/workout/${workout.id}`}
          className="rounded-lg border border-neutral-700 px-3.5 py-2 text-xs font-semibold text-neutral-200 transition hover:border-white hover:text-white"
        >
          Details →
        </Link>
      </div>
    </article>
  );
}