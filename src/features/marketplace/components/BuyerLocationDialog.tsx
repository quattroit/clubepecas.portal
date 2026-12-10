"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useBuyerLocation } from "@/hooks/useBuyerLocation";
import { useViaCepLookup } from "@/hooks/api/useViaCepLookup";
import { cityService } from "@/services/city.service";
import {
  formatPostalCodeInput,
  isValidPostalCode,
  normalizePostalCode,
} from "@/utils/postalCode";

type BuyerLocationDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function BuyerLocationDialog({ open, onOpenChange }: BuyerLocationDialogProps) {
  const { location, setLocation, clearLocation } = useBuyerLocation();
  const [cep, setCep] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const locationKey = location ? `${location.cityId}:${location.cep}` : "";
  const [synced, setSynced] = useState({ open: false, locationKey: "" });
  const viaCepQuery = useViaCepLookup(cep, open);

  if (synced.open !== open || synced.locationKey !== locationKey) {
    setSynced({ open, locationKey });
    if (open) {
      setCep(location ? formatPostalCodeInput(location.cep) : "");
      setMessage(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);

    if (!isValidPostalCode(cep)) {
      setMessage("Informe um CEP válido com 8 dígitos.");
      return;
    }

    setSubmitting(true);
    try {
      const lookup = await viaCepQuery.refetch();
      if (lookup.error || !lookup.data) {
        setMessage(
          lookup.error
            ? "Não foi possível consultar o CEP. Tente de novo."
            : "Não encontramos esse CEP. Confira o número e tente de novo.",
        );
        return;
      }

      const city = await cityService.findByNameAndState(
        lookup.data.city,
        lookup.data.state,
      );
      if (!city || city.isActive === false) {
        setMessage(
          "Não foi possível personalizar a sua região porque essa cidade ainda não está no catálogo. Você pode continuar navegando normalmente.",
        );
        return;
      }

      const saved = setLocation({
        cep: normalizePostalCode(cep),
        cityId: city.id,
        city: city.name,
        citySlug: city.slug,
        state: city.state,
      });

      if (!saved) {
        setMessage("Não foi possível salvar a região neste navegador.");
        return;
      }

      onOpenChange(false);
    } catch {
      setMessage("Não foi possível identificar a região. Tente de novo.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Encontre peças e lojas próximas de você.</DialogTitle>
          <DialogDescription>
            Informe seu CEP para priorizar anúncios e lojas da sua região. O
            uso do site continua livre, sem cadastro, e você pode alterar ou
            remover essa preferência quando quiser.
          </DialogDescription>
        </DialogHeader>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {location ? (
            <p className="text-sm">
              Região atual:{" "}
              <span className="font-medium">
                {location.city} - {location.state}
              </span>
            </p>
          ) : null}

          <div className="flex flex-col gap-2">
            <Label htmlFor="buyer-location-cep">CEP</Label>
            <Input
              id="buyer-location-cep"
              name="cep"
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="00000-000"
              value={cep}
              onChange={(event) => {
                setCep(formatPostalCodeInput(event.target.value));
                setMessage(null);
              }}
              aria-invalid={message ? true : undefined}
            />
            {message ? (
              <p className="text-destructive text-sm" role="alert">
                {message}
              </p>
            ) : (
              <p className="text-muted-foreground text-xs">
                Digite os 8 dígitos do CEP.
              </p>
            )}
          </div>

          <DialogFooter>
            {location ? (
              <Button
                type="button"
                variant="outline"
                disabled={submitting}
                onClick={() => {
                  clearLocation();
                  onOpenChange(false);
                }}
              >
                Remover região
              </Button>
            ) : (
              <DialogClose
                render={
                  <Button type="button" variant="outline" disabled={submitting} />
                }
              >
                Agora não
              </DialogClose>
            )}
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? "Consultando CEP…" : "Usar este CEP"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export { BuyerLocationDialog };
