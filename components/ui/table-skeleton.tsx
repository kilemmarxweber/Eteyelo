"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function TableSkeleton() {
  return (
    <>
    {/* Téléphone : squelette en cartes, comme la vue finale. */}
    <div className="space-y-3 md:hidden" role="status" aria-label="Chargement">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          className="space-y-3 rounded-xl border bg-card p-4 shadow-card"
        >
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <div className="space-y-2 border-t pt-3">
            <div className="flex justify-between">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-3 w-28" />
            </div>
            <div className="flex justify-between">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="hidden space-y-4 overflow-hidden rounded-xl border bg-card pb-4 shadow-card md:block">
      {/* En-têtes */}
      <div className="flex space-x-4 border-b bg-muted/50 px-3 py-3">
        <Skeleton className="h-4 w-[200px]" />
        <Skeleton className="h-4 w-[150px]" />
        <Skeleton className="h-4 w-[100px]" />
        <Skeleton className="h-4 w-[80px]" />
      </div>
      
      {/* Lignes */}
      {Array.from({ length: 5 }).map((_, index) => (
        <div key={index} className="flex space-x-4 px-3">
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[150px]" />
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-4 w-[80px]" />
        </div>
      ))}
    </div>
    </>
  );
} 