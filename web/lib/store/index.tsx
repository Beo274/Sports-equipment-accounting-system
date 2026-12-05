import { create } from "zustand";
import { OrderState, useOrderSlice } from "./slices/order-slice";
import {
  OrganizationState,
  useOrganizationSlice,
} from "./slices/organization-slice";
import { ProductState, useProductSlice } from "./slices/product-slice";

export interface Store extends OrderState, ProductState, OrganizationState {}

export const useStore = create<Store>()((...args) => ({
  ...useOrderSlice(...args),
  ...useOrganizationSlice(...args),
  ...useProductSlice(...args),
}));
