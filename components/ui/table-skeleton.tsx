"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function TableSkeleton() {
  return (
    <div className="space-y-4 overflow-hidden rounded-xl border bg-card pb-4 shadow-card">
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
  );
} 