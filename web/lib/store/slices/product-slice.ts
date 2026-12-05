import { toast } from "@/components/ui/toast";
import { apiRequest, StatusMapping } from "@/lib/api/client";
import ApiError from "@/types/apiError";
import { ProductPage, ProductResponse } from "@/types/product/response";
import { StateCreator } from "zustand";
import { Store } from "..";

export interface ProductState {
  products: ProductResponse[];
  productLoading: boolean;
  error: ApiError | null | string;

  fetchAll: () => Promise<void>;
}

const DEFAULT_LIMIT = 100;

export const useProductSlice: StateCreator<Store, [], [], ProductState> = (
  set,
) => ({
  productLoading: false,
  products: [],
  error: null,

  async fetchAll() {
    try {
      set({ productLoading: true });
      const page: ProductPage = await apiRequest(
        `/product/getAll?limit=${DEFAULT_LIMIT}`,
      );

      set({ products: page.items });
    } catch (error) {
      set({ error: error instanceof ApiError ? error : "Ошибка" });

      toast.add({
        title: "Ошибка получения изделий",
        description:
          error instanceof ApiError
            ? `${statusMapping.fetch[error.status]}: ${error.message}`
            : "Неизвестная ошибка при запросе",
        onClose() {
          set({ error: null });
        },
        type: "error",
      });

      console.error(error);
    } finally {
      set({ productLoading: false });
    }
  },
});

const statusMapping: StatusMapping = {
  fetch: {
    500: "Ошибка сервера",
  },
};
