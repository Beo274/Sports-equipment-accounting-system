"use client";

import { useEffect } from "react";
import Order from "./order";
import { ScrollArea } from "../ui/scroll-area";
import Loader from "../Loader/Loader";
import OrderDetailsModal from "./order-details-modal";
import AddPositionModal from "./add-position-modal";
import { useStore } from "@/lib/store";
import OrganizationSelector from "./organization-selector";
import CreateOrderForm from "./forms/create-order-form";

export default function OrdersGrid() {
  const {
    orders,
    fetchOrders,
    ordersLoading: loading,
    orderDetails,
    addPositionModal,
    addPosition,
  } = useStore();
  const {
    organizationId,
    organizations,
    setOrganization,
    fetchOrganizations,
    organizationsLoading,
  } = useStore();

  useEffect(() => {
    fetchOrganizations();
    fetchOrders();
  }, [fetchOrders, fetchOrganizations]);

  return (
    <div className="h-full flex flex-col gap-2">
      <div className="flex justify-between">
        <OrganizationSelector
          value={organizationId}
          items={organizations}
          onChange={(value) => {
            setOrganization(value);
            fetchOrders();
          }}
          disabled={organizationsLoading}
        />
        <CreateOrderForm />
      </div>

      <ScrollArea className={"h-full"}>
        {loading ? (
          <div className="h-full w-full flex justify-center items-center">
            <Loader />
          </div>
        ) : (
          <ScrollArea>
            {orders.length !== 0 ? (
              <ul className="flex flex-col gap-2">
                {orders.map((order) => (
                  <li key={order.id}>
                    <Order order={order} />
                  </li>
                ))}
              </ul>
            ) : (
              <span>Заказы не найдены</span>
            )}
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
      </ScrollArea>
    </div>
  );
}
