"use client";

// Copie pour le site public (design d'origine). Le design de l'espace
// organisation est dans components/ui.

import React from "react";
import { Check, ChevronDown, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/site-ui/button";
import { Badge } from "@/components/site-ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/site-ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";

export interface MultiSelectOption {
  label: string;
  value: string;
  disabled?: boolean;
  /** Texte additionnel pour la recherche (ex. cycle + classe). */
  search?: string;
}

interface MultiSelectProps {
  options: MultiSelectOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
  placeholder?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  maxCount?: number;
  closeOnSelect?: boolean;
  className?: string;
  disabled?: boolean;
  /** Affiche uniquement le placeholder (ou un compteur), pas les badges des éléments sélectionnés */
  hideSelected?: boolean;
  /** Libellé du compteur quand hideSelected est actif (défaut : frais). */
  selectedCountLabel?: (count: number) => string;
  /** Bouton « tout sélectionner » en bas de liste. */
  showSelectAll?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Désactive le mode modal (nécessaire dans une Dialog pour scroller la liste). */
  modal?: boolean;
}

export function MultiSelect({
  options,
  value,
  onValueChange,
  placeholder = "Select options",
  searchable = true,
  searchPlaceholder = "Rechercher…",
  maxCount = 1,
  closeOnSelect = false,
  className,
  disabled = false,
  hideSelected = false,
  selectedCountLabel = (count) =>
    `${count} frais sélectionné${count > 1 ? "s" : ""}`,
  showSelectAll = false,
  onOpenChange,
  modal = true,
}: MultiSelectProps) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");

  function setOpenState(next: boolean) {
    setOpen(next);
    if (!next) setSearch("");
    onOpenChange?.(next);
  }

  const selected = value || [];

  const filteredOptions = React.useMemo(() => {
    if (!search) return options;
    const needle = search.toLowerCase().trim();
    return options.filter((o) => {
      const haystack = [o.label, o.value, o.search]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [options, search]);

  const toggle = (val: string) => {
    if (disabled) return;

    const next = selected.includes(val)
      ? selected.filter((v) => v !== val)
      : [...selected, val];

    onValueChange(next);

    if (closeOnSelect) setOpenState(false);
  };

  const clear = () => {
    onValueChange([]);
  };

  const enabledOptions = options.filter((o) => !o.disabled);
  const allSelected =
    enabledOptions.length > 0 &&
    enabledOptions.every((o) => selected.includes(o.value));

  return (
    <Popover open={open} onOpenChange={setOpenState} modal={modal}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          disabled={disabled}
          className={cn("w-full justify-between min-h-9 text-sm", className)}
        >
          <div className="flex min-w-0 gap-1 flex-wrap items-center">
            {selected.length === 0 || hideSelected ? (
              <span
                className={cn(
                  "truncate",
                  (selected.length === 0 || hideSelected) &&
                    selected.length === 0 &&
                    "text-muted-foreground",
                )}
              >
                {selected.length > 0 && hideSelected
                  ? selectedCountLabel(selected.length)
                  : placeholder}
              </span>
            ) : (
              <>
                {selected.slice(0, maxCount).map((val) => {
                  const opt = options.find((o) => o.value === val);
                  if (!opt) return null;

                  return (
                    <Badge key={val} variant="secondary">
                      {opt.label}
                      <X
                        className="ml-1 h-3 w-3 cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggle(val);
                        }}
                      />
                    </Badge>
                  );
                })}

                {selected.length > maxCount && (
                  <Badge variant="outline" className="ml-1 flex ">
                    +{selected.length - maxCount} autres
                  </Badge>
                )}
              </>
            )}
          </div>

          <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        className="w-[var(--radix-popover-trigger-width)] min-w-[16rem] max-w-[min(24rem,calc(100vw-2rem))] p-0"
        align="start"
        collisionPadding={16}
        onWheel={(event) => event.stopPropagation()}
        onTouchMove={(event) => event.stopPropagation()}
      >
        <Command shouldFilter={false} className="flex max-h-[min(20rem,50dvh)] flex-col overflow-hidden">
          <div className="flex items-center border-b px-2">
            {searchable && (
              <CommandInput
                placeholder={searchPlaceholder}
                value={search}
                onValueChange={setSearch}
                className="flex-1 h-9 text-sm border-none shadow-none focus-visible:ring-0"
              />
            )}
            {selected.length > maxCount && (
              <Badge
                variant="outline"
                className="ml-1 flex whitespace-nowrap h-6 shrink-0"
              >
                +{selected.length - maxCount} autres
              </Badge>
            )}
          </div>

          <CommandList className="max-h-none min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <CommandEmpty>Aucun résultat.</CommandEmpty>

            <CommandGroup>
              {filteredOptions.map((opt) => {
                const isSelected = selected.includes(opt.value);

                return (
                  <CommandItem
                    key={opt.value}
                    value={opt.value}
                    onSelect={() => toggle(opt.value)}
                    disabled={opt.disabled}
                  >
                    <div
                      className={cn(
                        "mr-2 flex h-4 w-4 items-center justify-center border rounded-sm",
                        isSelected ? "bg-primary text-white" : "opacity-50",
                      )}
                    >
                      <Check className="h-3 w-3" />
                    </div>

                    {opt.label}
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>

          {(selected.length > 0 || showSelectAll) && (
            <div className="flex shrink-0 flex-col gap-1 border-t p-2">
              {showSelectAll && enabledOptions.length > 0 && !allSelected && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="w-full"
                  onClick={() =>
                    onValueChange(enabledOptions.map((o) => o.value))
                  }
                >
                  Tout sélectionner
                </Button>
              )}
              {selected.length > 0 && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="w-full"
                  onClick={clear}
                >
                  Effacer la sélection
                </Button>
              )}
            </div>
          )}
        </Command>
      </PopoverContent>
    </Popover>
  );
}
