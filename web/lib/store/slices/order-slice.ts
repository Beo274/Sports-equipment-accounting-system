import { toast } from "@/components/ui/toast";
import { apiRequest, StatusMapping } from "@/lib/api/client";
import ApiError from "@/types/apiError";
import { OrderStatus } from "@/types/orders/order";
import {
  CreateOrderDto,
  CreateOrderPositionDto,
  UpdateOrderPositionDto,
} from "@/types/orders/request";
import { OrderResponse } from "@/types/orders/response";
import { StateCreator } from "zustand";
import { Store } from "..";

export interface OrderState {
  orders: OrderResponse[];

  error: ApiError | string | null;
  ordersLoading: boolean;
  clearError: () => void;

  orderDetails: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    selectedOrderId: number | null;

    selectOrder: (id: number) => void;
  };

  addPositionModal: {
    open: boolean;
    onOpenChange: (open: boolean) => void;

    toOrder: number | null;
    setToOrder: (id: number) => void;
  };

  fetchOrders: () => Promise<void>;
  createOrder: (req: CreateOrderDto) => Promise<OrderResponse | undefined>;
  addPosition: (
    id: number,
    req: CreateOrderPositionDto,
  ) => Promise<OrderResponse | undefined>;
  deleteOrder: (id: number) => Promise<void>;
  deleteOrderPosition: (orderId: number, position: number) => Promise<void>;
  updateOrderPosition: (
    id: number,
    position: number,
    req: UpdateOrderPositionDto,
  ) => Promise<OrderResponse | undefined>;
  changeOrderStatus: (
    id: number,
    status: OrderStatus,
  ) => Promise<OrderResponse | undefined>;

  updateOrderItemQuantity: (
    orderId: number,
    itemId: number,
    quantity: number,
  ) => void;
  updateOrderItemPrice: (
    orderId: number,
    itemId: number,
    unitPrice: number,
  ) => void;
  clearOrders: () => void;
  deleteOrderItem: (orderId: number, itemId: number) => void;
}

export const useOrderSlice: StateCreator<Store, [], [], OrderState> = (
  set,
  get,
) => ({
  orders: [],
  ordersLoading: false,
  organizationId: null,
  error: null,

  orderDetails: {
    open: false,
    selectedOrderId: null,

    onOpenChange(open) {
      if (open) {
        set((state) => ({
          ...state,
          orderDetails: { ...state.orderDetails, open: true },
        }));
      } else {
        set((state) => ({
          ...state,
          orderDetails: {
            ...state.orderDetails,
            open: false,
            selectedOrderId: null,
          },
        }));
      }
    },

    selectOrder(id) {
      set((state) => ({
        ...state,
        orderDetails: {
          ...state.orderDetails,
          selectedOrderId: id,
        },
      }));
    },
  },

  addPositionModal: {
    open: false,
    onOpenChange(open) {
      if (open) {
        set((state) => ({
          ...state,
          addPositionModal: { ...state.addPositionModal, open: true },
        }));
      } else {
        set((state) => ({
          ...state,
          addPositionModal: {
            ...state.addPositionModal,
            open: false,
            toOrder: null,
          },
        }));
      }
    },

    toOrder: null,
    setToOrder(id) {
      set((state) => ({
        addPositionModal: {
          ...state.addPositionModal,
          toOrder: id,
        },
      }));
    },
  },

  clearError() {
    set({ error: null });
  },

  async fetchOrders() {
    try {
      set({ ordersLoading: true });

      let orders: OrderResponse[];
      const organizationId = get().organizationId;
      if (organizationId !== null) {
        orders = await apiRequest(`/order/organization/${organizationId}`);
      } else {
        orders = await apiRequest(`/order`);
      }

      set({ orders: orders });
    } catch (error) {
      set({ error: error instanceof ApiError ? error : "Ошибка" });

      toast.add({
        title: "Ошибка получения заказов",
        description:
          error instanceof ApiError
            ? statusMapping.get[error.status]
            : "Неизвестная ошибка при запросе",
        onClose() {
          set({ error: null });
        },
        type: "error",
      });

      console.error(error);
    } finally {
      set({ ordersLoading: false });
    }
  },

  async createOrder(req) {
    try {
      set({ ordersLoading: true });

      const order: OrderResponse = await apiRequest(`/order`, {
        method: "POST",
        body: JSON.stringify(req),
      });

      return order;
    } catch (error) {
      set({ error: error instanceof ApiError ? error : "Ошибка" });

      toast.add({
        title: "Ошибка создания заказа",
        description:
          error instanceof ApiError
            ? statusMapping.createOrder[error.status]
            : "Неизвестная ошибка при запросе",
        onClose() {
          set({ error: null });
        },
        type: "error",
      });

      console.error(error);
    } finally {
      set({ ordersLoading: false });
    }
  },

  async addPosition(id, req) {
    try {
      set({ ordersLoading: true });

      const order: OrderResponse = await apiRequest(`/order/${id}`, {
        method: "POST",
        body: JSON.stringify(req),
      });

      return order;
    } catch (error) {
      set({ error: error instanceof ApiError ? error : "Ошибка" });

      toast.add({
        title: "Ошибка добавления позиции",
        description:
          error instanceof ApiError
            ? statusMapping.addPosition[error.status]
            : "Неизвестная ошибка при запросе",
        onClose() {
          set({ error: null });
        },
        type: "error",
      });

      console.error(error);
    } finally {
      set({ ordersLoading: false });
    }
  },

  async deleteOrder(id) {
    try {
      set({ ordersLoading: true });

      await apiRequest(`/order/${id}`, { method: "DELETE" });
    } catch (error) {
      set({ error: error instanceof ApiError ? error : "Ошибка" });

      toast.add({
        title: "Ошибка удаления заказа",
        description:
          error instanceof ApiError
            ? statusMapping.deleteOrder[error.status]
            : "Неизвестная ошибка при запросе",
        onClose() {
          set({ error: null });
        },
        type: "error",
      });

      console.error(error);
    } finally {
      set({ ordersLoading: false });
    }
  },

  async deleteOrderPosition(orderId, position) {
    try {
      set({ ordersLoading: true });

      await apiRequest(`/order/${orderId}/${position}`, { method: "DELETE" });
    } catch (error) {
      set({ error: error instanceof ApiError ? error : "Ошибка" });

      toast.add({
        title: "Ошибка получения заказов",
        description:
          error instanceof ApiError
            ? statusMapping.deleteOrderPosition[error.status]
            : "Неизвестная ошибка при запросе",
        onClose() {
          set({ error: null });
        },
        type: "error",
      });

      console.error(error);
    } finally {
      set({ ordersLoading: false });
    }
  },

  async updateOrderPosition(id, position, req) {
    try {
      set({ ordersLoading: true });

      const order: OrderResponse = await apiRequest(
        `/order/${id}/${position}`,
        { method: "PATCH", body: JSON.stringify(req) },
      );

      return order;
    } catch (error) {
      set({ error: error instanceof ApiError ? error : "Ошибка" });

      toast.add({
        title: "Ошибка обновления позиции",
        description:
          error instanceof ApiError
            ? statusMapping.updateOrderPosition[error.status]
            : "Неизвестная ошибка при запросе",
        onClose() {
          set({ error: null });
        },
        type: "error",
      });

      console.error(error);
    } finally {
      set({ ordersLoading: false });
    }
  },

  async changeOrderStatus(id, status) {
    try {
      set({ ordersLoading: true });

      const order: OrderResponse = await apiRequest(
        `/order/${id}?status=${status}`,
        { method: "PUT" },
      );

      return order;
    } catch (error) {
      set({ error: error instanceof ApiError ? error : "Ошибка" });

      toast.add({
        title: "Ошибка обновления позиции",
        description:
          error instanceof ApiError
            ? statusMapping.updateOrderPosition[error.status]
            : "Неизвестная ошибка при запросе",
        onClose() {
          set({ error: null });
        },
        type: "error",
      });

      console.error(error);
    } finally {
      set({ ordersLoading: false });
    }
  },

  updateOrderItemQuantity: (orderId, itemId, quantity) =>
    set((state) => {
      const order = state.orders.find((o) => o.id === orderId);

      if (!order || order.id !== orderId) {
        return state;
      }

      const items = order.items.map((item) =>
        item.id === itemId ? { ...item, quantity } : item,
      );

      const cost = items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0,
      );

      return {
        orders: state.orders.map((order) =>
          order.id === orderId ? { ...order, items, cost } : order,
        ),
      };
    }),

  clearOrders() {
    set({ orders: [] });
  },

  updateOrderItemPrice(orderId, itemId, unitPrice) {
    set((state) => {
      const order = state.orders.find((o) => o.id === orderId);

      if (!order || order.id !== orderId) {
        return state;
      }

      const items = order.items.map((item) =>
        item.id === itemId ? { ...item, unitPrice } : item,
      );

      const cost = items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0,
      );

      return {
        orders: state.orders.map((order) =>
          order.id === orderId ? { ...order, items, cost } : order,
        ),
      };
    });
  },

  deleteOrderItem(orderId, itemId) {
    set((state) => {
      const order = state.orders.find((o) => o.id === orderId);

      if (!order || order.id !== orderId) {
        return state;
      }

      const items = order.items.filter((item) => item.id !== itemId);

      return {
        orders: state.orders.map((order) =>
          order.id === orderId ? { ...order, items } : order,
        ),
      };
    });
  },
});

const statusMapping: StatusMapping = {
  get: {
    500: "Ошибка сервера",
  },
  createOrder: {
    500: "Ошибка сервера",
    400: "Некорректные параметры заказа",
    404: "Организация не найдена",
  },
  addPosition: {
    500: "Ошибка сервера",
    400: "Нельзя добавить типовой продукт",
    404: "Изделие не найдено",
  },
  deleteOrder: {
    500: "Ошибка сервера",
    404: "Заказ не найден",
  },
  deleteOrderPosition: {
    500: "Ошибка сервера",
    404: "Позиция или заказ не найдены",
  },
  updateOrderPosition: {
    500: "Ошибка сервера",
    404: "Позиция или заказ не найдены",
    400: "Некорректные параметры позиции",
  },
  changeOrderStatus: {
    500: "Ошибка сервера",
    404: "Заказ не найден",
    400: "Некорретный статус заказа",
  },
} as const;
