"use client";

import { Search, Inbox } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyTableStateProps {
  message?: string;
  searchTerm?: string;
  onClearSearch?: () => void;
}

export function EmptyTableState({ 
  message = "Aucune donnée trouvée", 
  searchTerm = "",
  onClearSearch 
}: EmptyTableStateProps) {
  if (searchTerm) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card px-4 py-12 text-center">
        <div className="mb-4 rounded-full bg-primary/10 p-3">
          <Search className="size-6 text-primary" />
        </div>
        <h3 className="text-lg font-semibold mb-2">
          Aucun résultat trouvé
        </h3>
        <p className="text-muted-foreground mb-4">
          Aucune donnée ne correspond à votre recherche "{searchTerm}"
        </p>
        {onClearSearch && (
          <Button variant="outline" onClick={onClearSearch}>
            Effacer la recherche
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card px-4 py-12 text-center">
      <div className="mb-4 rounded-full bg-primary/10 p-3">
        <Inbox className="size-6 text-primary" />
      </div>
      <h3 className="text-lg font-semibold mb-2">
        {message}
      </h3>
      <p className="text-muted-foreground">
        Commencez par ajouter des données pour les voir apparaître ici.
      </p>
    </div>
  );
} 