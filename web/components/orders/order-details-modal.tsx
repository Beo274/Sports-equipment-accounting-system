import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { useCallback } from "react";
import OrderItem from "./order-item";
import { ScrollArea } from "../ui/scroll-area";
import { useStore } from "@/lib/store";

interface OrderDetailsModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  selectedOrderId: number | null;
}

export default function OrderDetailsModal({
  isOpen,
  onOpenChange,
  selectedOrderId,
}: OrderDetailsModalProps) {
  const selectedOrder = useStore(
    (state) =>
      state.orders.find((order) => order.id === selectedOrderId) ?? null,
  );

  const renderDialogContent = useCallback(() => {
    if (selectedOrder === null) {
      return <p>Заказ не выбран</p>;
    }

    return (
      <>
        <DialogTitle>Детали заказа #{selectedOrder?.id}</DialogTitle>
        <ScrollArea className={"h-50"}>
          {selectedOrder.items.length !== 0 ? (
            <ul>
              {selectedOrder.items.map((item) => (
                <OrderItem
                  key={item.position}
                  orderItem={item}
                  orderId={selectedOrder.id}
                />
              ))}
            </ul>
          ) : (
            <p className="text-center">В заказ не добавлены позиции</p>
          )}
        </ScrollArea>

        <p>Итог: {selectedOrder.cost}</p>
      </>
    );
  }, [selectedOrder]);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>{renderDialogContent()}</DialogContent>
    </Dialog>
  );
}
