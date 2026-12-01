"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getAllWorkouts } from "@/app/libs/api";
import { Workout } from "@/app/types/workout";
import { useFitLog } from "@/context/FitlogContext";

function WorkoutDetailContent() {
  const params = useParams<{ id: string }>();
  const workoutId = params?.id;

  const { addToPlan, toggleSave, isInPlan, isSaved } = useFitLog();

  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadSingleWorkout() {
      if (!workoutId) return;
      try {
        setLoading(true);
        const all = await getAllWorkouts();
        const found = all.find((item) => String(item.id) === String(workoutId));

        if (!active) return;
        if (found) {
          setWorkout(found);
          setNotFound(false);
        } else {
          setWorkout(null);
          setNotFound(true);
        }
      } catch {
        if (active) {
          setNotFound(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadSingleWorkout();
    return () => {
      active = false;
    };
  }, [workoutId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="mb-6 h-5 w-36 animate-pulse rounded bg-neutral-800" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="h-72 animate-pulse rounded-2xl bg-neutral-900 md:col-span-5" />
          <div className="space-y-4 md:col-span-7">
            <div className="h-8 w-2/3 animate-pulse rounded bg-neutral-800" />
            <div className="h-4 w-full animate-pulse rounded bg-neutral-800" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-neutral-800" />
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="h-20 animate-pulse rounded-xl bg-neutral-900" />
              <div className="h-20 animate-pulse rounded-xl bg-neutral-900" />
              <div className="h-20 animate-pulse rounded-xl bg-neutral-900" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || !workout) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-10">
          <h1 className="font-display text-3xl font-bold text-white uppercase">
            WORKOUT NOT FOUND
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            The lift you are looking for does not exist or may have moved.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#ccff00] px-5 py-2.5 text-sm font-bold text-black transition hover:brightness-95"
          >
            ← Back to Workouts
          </Link>
        </div>
      </div>
    );
  }

  const inPlan = isInPlan(workout.id);
  const saved = isSaved(workout.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14">
      <div className="mb-8">
        <Link
          href="/#library"
          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-400 transition hover:text-[#ccff00]"
        >
          <span>← Back to Workouts</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
            {!imgError && workout.image ? (
              <img
                src={workout.image}
                alt={workout.name}
                onError={() => setImgError(true)}
                className="h-72 w-full object-cover sm:h-80"
              />
            ) : (
              <div className="flex h-72 w-full items-center justify-center bg-neutral-950 p-6 text-center sm:h-80">
                <span className="font-display text-2xl font-bold text-[#ccff00] uppercase">
                  {workout.name}
                </span>
              </div>
            )}
          </div>

          <div className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-neutral-400">Equipment</span>
              <span className="font-semibold text-white">{workout.equipment}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Difficulty</span>
              <span className="font-semibold text-white">{workout.difficulty}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-400">Rating</span>
              <span className="font-semibold text-amber-400">★ {workout.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6 md:col-span-7">
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              {workout.categories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-[#ccff00]/30 bg-[#ccff00]/10 px-3 py-1 text-xs font-semibold text-[#ccff00]"
                >
                  {cat}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
              {workout.name}
            </h1>

            <p className="mt-3 text-base leading-relaxed text-neutral-300">
              {workout.description || workout.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 p-3.5">
              <p className="text-xs text-neutral-400">Sets</p>
              <p className="mt-1 font-display text-xl font-bold text-white">
                {workout.sets}
              </p>
            </div>
            <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 p-3.5">
              <p className="text-xs text-neutral-400">Reps</p>
              <p className="mt-1 font-display text-xl font-bold text-white">
                {workout.reps}
              </p>
            </div>
            <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 p-3.5">
              <p className="text-xs text-neutral-400">Duration</p>
              <p className="mt-1 font-display text-xl font-bold text-white">
                {workout.durationMinutes} min
              </p>
            </div>
            <div className="rounded-xl border border-neutral-800 bg-neutral-900/80 p-3.5">
              <p className="text-xs text-neutral-400">Est. Burn</p>
              <p className="mt-1 font-display text-xl font-bold text-[#ccff00]">
                {workout.calories} kcal
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => addToPlan(workout)}
              className={`rounded-lg px-5 py-3 text-sm font-extrabold tracking-wide uppercase transition ${
                inPlan
                  ? "border border-[#ccff00]/40 bg-[#ccff00]/15 text-[#ccff00]"
                  : "bg-[#ccff00] text-black hover:brightness-95"
              }`}
            >
              {inPlan ? "In Today's Plan ✓" : "Add to Today's Plan"}
            </button>

            <button
              type="button"
              onClick={() => toggleSave(workout)}
              className={`rounded-lg border px-5 py-3 text-sm font-semibold transition ${
                saved
                  ? "border-white bg-white text-black"
                  : "border-neutral-700 bg-neutral-900 text-neutral-200 hover:border-white hover:text-white"
              }`}
            >
              {saved ? "Saved ✓" : "Save for Later"}
            </button>
          </div>

          {workout.instructions.length > 0 && (
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6">
              <h2 className="font-display text-xl font-bold text-white uppercase">
                EXECUTION GUIDE
              </h2>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300">
                {workout.instructions.map((step, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-xs font-bold text-[#ccff00]">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function WorkoutDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
          <div className="h-72 animate-pulse rounded-2xl bg-neutral-900" />
        </div>
      }
    >
      <WorkoutDetailContent />
    </Suspense>
  );
}