import { OrganizationResponse } from "../organization/response";
import { ProductResponse } from "../product/response";
import { OrderStatus } from "./order";

export interface OrderResponse {
  id: number;
  organization: OrganizationResponse;
  status: OrderStatus;
  items: OrderItemResponse[];
  cost: number;
  createdAt: Date;
}

export interface OrderItemResponse {
  id: number;
  product: ProductResponse;
  quantity: number;
  unitPrice: number;
  position: number;
}
