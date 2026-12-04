import { ClassResponse } from "../category/response";
import { ProductType } from "./product";

export interface ProductResponse {
  id: number;
  name: string;
  shortName?: string;
  baseClass: ClassResponse;
  baseProductId?: number;
  type: ProductType;
}

export interface ProductPage {
  items: ProductResponse[];
  total: number;
  limit: number;
  offset: number;
}
