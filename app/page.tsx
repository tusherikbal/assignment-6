"use client";

import { useEffect, useState } from "react";
import { getAllWorkouts } from "@/app/libs/api";
import { Workout } from "@/app/types/workout";
import Hero from "@/app/components/Hero";
import LibrarySkeleton from "@/app/components/LibrarySkeleton";

export default function HomePage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  return (
    <div>
      <Hero heroImage={workouts[0]?.image} />

      <section id="library" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
            THE LIBRARY
          </h2>
          <p className="mt-1 text-sm text-neutral-400 sm:text-base">
            Twelve lifts covering every major muscle group.
          </p>
        </div>

        {loading ? (
          <LibrarySkeleton />
        ) : error ? (
          <div className="rounded-xl border border-red-900/60 bg-red-950/30 p-6 text-sm text-red-300">
            {error}
          </div>
        ) : (
          <p className="text-sm text-neutral-400">
            Loaded {workouts.length} workouts — ready for library grid in next step.
          </p>
        )}
      </section>
    </div>
  );
}