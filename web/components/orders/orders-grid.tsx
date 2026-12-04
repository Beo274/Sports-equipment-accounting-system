"use client";

import { useOrderSlice } from "@/lib/store/slices/order-slice";
import { useEffect } from "react";
import Order from "./order";
import { ScrollArea } from "../ui/scroll-area";
import Loader from "../Loader/Loader";
import OrderDetailsModal from "./order-details-modal";
import AddPositionModal from "./add-position-modal";

export default function OrdersGrid() {
  const {
    orders,
    fetchOrders,
    clearOrders,
    loading,
    orderDetails,
    addPositionModal,
    addPosition,
  } = useOrderSlice();

  useEffect(() => {
    fetchOrders();

    return () => clearOrders();
  }, [fetchOrders, clearOrders]);

  return (
    <section className="p-1">
      {loading ? (
        <Loader />
      ) : (
        <ScrollArea>
          <ul>
            {orders.map((order) => (
              <li key={order.id}>
                <Order order={order} />
              </li>
            ))}
          </ul>
        </ScrollArea>
      )}
      <OrderDetailsModal
        isOpen={orderDetails.open}
        onOpenChange={orderDetails.onOpenChange}
        selectedOrderId={orderDetails.selectedOrderId}
      />
      <AddPositionModal
        isOpen={addPositionModal.open}
        onOpenChange={addPositionModal.onOpenChange}
        onSubmit={async (data) => {
          if (addPositionModal.toOrder !== null) {
            await addPosition(addPositionModal.toOrder, data);
            fetchOrders();
            addPositionModal.onOpenChange(false);
          }
        }}
      />
    </section>
  );
}
