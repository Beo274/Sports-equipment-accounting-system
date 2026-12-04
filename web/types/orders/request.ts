export interface CreateOrderDto {
  organizationId: number;
}

export interface CreateOrderPositionDto {
  productId: number;
  unitPrice: number;
  quantity?: number;
}

export interface UpdateOrderPositionDto {
  quantity?: number;
  unitPrice?: number;
}
