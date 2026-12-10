"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { BuyerLocationDialog } from "@/features/marketplace/components/BuyerLocationDialog";
import { useBuyerLocation } from "@/hooks/useBuyerLocation";
import { cn } from "@/lib/utils";

type BuyerLocationControlProps = {
  className?: string;
};

function BuyerLocationControl({ className }: BuyerLocationControlProps) {
  const { location, promptOpen, dismissPrompt } = useBuyerLocation();
  const [manualOpen, setManualOpen] = useState(false);
  const open = manualOpen || promptOpen;
  const label = location ? `${location.city} - ${location.state}` : "Sua região";

  function handleOpenChange(next: boolean) {
    if (!next) {
      setManualOpen(false);
      dismissPrompt();
      return;
    }

    setManualOpen(true);
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        className={cn(
          "border-brand-border bg-transparent text-brand-foreground hover:bg-brand-foreground/10 max-w-[11rem]",
          className,
        )}
        aria-label={
          location
            ? `Região ${label}. Alterar CEP`
            : "Informar CEP para ver peças e lojas da sua região"
        }
        onClick={() => setManualOpen(true)}
      >
        <MapPin aria-hidden />
        <span className="truncate">{label}</span>
      </Button>
      <BuyerLocationDialog open={open} onOpenChange={handleOpenChange} />
    </>
  );
}

export { BuyerLocationControl };
