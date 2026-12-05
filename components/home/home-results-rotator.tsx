"use client";

import { useEffect, useState } from "react";

import type { ResultSlide } from "@/lib/home/home-data";

/**
 * Meilleurs élèves par école : une école à la fois, quel que soit le nombre
 * d'écoles (l'ancienne animation CSS supposait exactement 3 diapositives).
 * Pause au survol / focus ; points cliquables pour changer d'école.
 */
export function HomeResultsRotator({
  slides,
  intervalMs = 4500,
}: {
  slides: ResultSlide[];
  intervalMs?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % slides.length),
      intervalMs,
    );
    return () => window.clearInterval(timer);
  }, [slides.length, paused, intervalMs]);

  if (slides.length === 0) {
    return (
      <div className="mt-6 flex min-h-[200px] items-center justify-center rounded-2xl border border-dashed border-blue-100 bg-blue-50/50 p-5 text-center text-sm text-slate-500">
        Aucun résultat disponible pour le moment.
      </div>
    );
  }

  const result = slides[Math.min(index, slides.length - 1)];

  return (
    <div
      className="mt-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        key={result.school}
        aria-live="polite"
        className="home-result-in"
      >
        <div className="mb-3">
          <p className="text-xs font-bold uppercase text-cyan-700">
            {result.city}
          </p>
          <h3 className="text-lg font-black text-blue-950">{result.school}</h3>
        </div>

        <ol className="grid grid-cols-3 gap-2 sm:gap-3">
          {result.students.map((student, rank) => (
            <li
              key={student.studentid}
              className="rounded-2xl border border-blue-100 bg-blue-50/50 p-2.5 sm:p-3"
            >
              <div
                role="img"
                aria-label={student.name}
                className="mb-2 h-10 w-10 rounded-full bg-slate-200 bg-cover bg-center ring-4 ring-white sm:h-12 sm:w-12"
                style={
                  student.image
                    ? { backgroundImage: `url('${student.image}')` }
                    : undefined
                }
              />
              <p className="truncate text-xs font-black sm:text-sm">
                #{rank + 1} {student.name}
              </p>
              <p className="text-sm font-bold text-cyan-700">
                {student.percent}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {slides.length > 1 ? (
        <div className="mt-4 flex justify-center gap-1.5">
          {slides.map((slide, i) => (
            <button
              key={slide.school}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Voir les résultats de ${slide.school}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-blue-700" : "w-2 bg-blue-200 hover:bg-blue-300"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
