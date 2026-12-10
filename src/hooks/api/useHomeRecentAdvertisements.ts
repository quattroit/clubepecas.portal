"use client";

import { useQuery } from "@tanstack/react-query";

import { queryKeys } from "@/lib/queryKeys";
import { mapMarketplaceItemToAdvertisement } from "@/mappers/advertisement.mapper";
import { homeService } from "@/services/home.service";

type HomeRecentPriority = {
  priorityCity?: string;
  priorityState?: string;
};

/**
 * Anúncios recentes da Home (GET /api/v1/home/recent-advertisements).
 * Sem prioridade, o backend busca os 40 mais recentes e sorteia 4.
 */
export function useHomeRecentAdvertisements(
  priority?: HomeRecentPriority | null,
  options: { enabled?: boolean } = {},
) {
  const hasPriority = Boolean(priority?.priorityCity || priority?.priorityState);
  const { enabled = true } = options;

  return useQuery({
    queryKey: queryKeys.home.recentAdvertisements(
      hasPriority ? priority : undefined,
    ),
    queryFn: async () => {
      const response = await homeService.getRecentAdvertisements(
        hasPriority ? priority ?? undefined : undefined,
      );
      return (response.items ?? []).map(mapMarketplaceItemToAdvertisement);
    },
    enabled,
    // Sem cache: cada acesso à Home deve receber um novo sorteio.
    staleTime: 0,
    gcTime: 0,
    refetchOnMount: "always",
  });
}
