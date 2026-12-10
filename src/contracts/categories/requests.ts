/** Query params de GET /api/v1/marketplace */
export type GetMarketplaceRequest = {
  /** Busca livre (título, descrição, compatibilidade). */
  q?: string;
  /** Filtro legado só no título — preferir `q`. */
  title?: string;
  /** Guid da categoria. */
  categoryId?: number;
  /** Slug da categoria — alternativa ao `categoryId`. */
  categorySlug?: string;
  /** Guid da marca de veículo. */
  vehicleBrandId?: number;
  /** Slug da marca — alternativa ao `vehicleBrandId`. */
  vehicleBrandSlug?: string;
  /** Alias de `vehicleBrandSlug` (querystring pública `?brand=`). */
  brand?: string;
  /** Guid do modelo de veículo. */
  vehicleModelId?: number;
  /** Slug do modelo — alternativa ao `vehicleModelId`. */
  vehicleModelSlug?: string;
  /** Alias de `vehicleModelSlug` (querystring pública `?model=`). */
  model?: string;
  /** Ano de fabricação do veículo. */
  manufacturingYear?: number;
  /** Ano/modelo do veículo. */
  modelYear?: number;
  city?: string;
  state?: string;
  /** Slug usado só para ordenar. Não é filtro e não entra na URL. */
  priorityCity?: string;
  /** UF usada só para ordenar. Não é filtro e não entra na URL. */
  priorityState?: string;
  priceMin?: number;
  priceMax?: number;
  newOnly?: boolean;
  /** recent | price-asc | price-desc | random */
  sort?: string;
  /** Semente para ordenação aleatória estável entre páginas. */
  shuffleSeed?: string;
  page?: number;
  pageSize?: number;
};
