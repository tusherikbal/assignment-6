"use client";

import { useEffect, useMemo, useState } from "react";
import { getAllWorkouts } from "@/app/libs/api";
import { Workout } from "@/app/types/workout";
import Hero from "@/app/components/Hero";
import LibrarySkeleton from "@/app/components/LibrarySkeleton";
import WorkoutCard from "@/app/components/WorkoutCard";

type SortOption = "default" | "duration-asc" | "calories-desc" | "rating-desc";

export default function HomePage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("default");

  useEffect(() => {
    let active = true;
    async function loadWorkouts() {
      try {
        setLoading(true);
        const data = await getAllWorkouts();
        if (active) {
          setWorkouts(data);
          setError(null);
        }
      } catch {
        if (active) {
          setError("Failed to load workouts. Please refresh and try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    loadWorkouts();
    return () => {
      active = false;
    };
  }, []);

  const displayedWorkouts = useMemo(() => {
    const copy = [...workouts];
    if (sortBy === "duration-asc") {
      return copy.sort((a, b) => a.durationMinutes - b.durationMinutes);
    }
    if (sortBy === "calories-desc") {
      return copy.sort((a, b) => b.calories - a.calories);
    }
    if (sortBy === "rating-desc") {
      return copy.sort((a, b) => b.rating - a.rating);
    }
    return copy;
  }, [workouts, sortBy]);

  return (
    <div>
      <Hero heroImage={workouts[0]?.image} />

      <section id="library" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
              THE LIBRARY
            </h2>
            <p className="mt-1 text-sm text-neutral-400 sm:text-base">
              Twelve lifts covering every major muscle group.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="sort-workouts" className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Sort By
            </label>
            <select
              id="sort-workouts"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-lg border border-neutral-700 bg-neutral-900 px-3.5 py-2 text-sm font-medium text-white outline-none transition focus:border-[#ccff00]"
            >
              <option value="default">Default</option>
              <option value="duration-asc">Duration: Short to Long</option>
              <option value="calories-desc">Calories: High to Low</option>
              <option value="rating-desc">Rating: High to Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <LibrarySkeleton />
        ) : error ? (
          <div className="rounded-xl border border-red-900/60 bg-red-950/30 p-6 text-sm text-red-300">
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedWorkouts.map((workout) => (
              <WorkoutCard key={workout.id} workout={workout} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}