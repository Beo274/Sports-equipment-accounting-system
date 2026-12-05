import { OrderResponse } from "@/types/orders/response";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemHeader,
  ItemTitle,
} from "../ui/item";
import { Button } from "../ui/button";
import { Trash } from "lucide-react";
import {
  OrderStatus,
  OrderStatusMapping,
  orderStatusValues,
} from "@/types/orders/order";
import { useStore } from "@/lib/store";
import { Select, SelectContent, SelectItem, SelectTrigger } from "../ui/select";
import { cn } from "@/lib/utils";

interface OrderProps {
  order: OrderResponse;
}

export default function Order({ order }: OrderProps) {
  const {
    orderDetails: { selectOrder, onOpenChange: onDetailsOpen },
    addPositionModal: { setToOrder, onOpenChange: onPositionOpen },
    ordersLoading: loading,
    changeOrderStatus,
    fetchOrders,
    deleteOrder,
  } = useStore();

  const handleStatusChange = async (status: OrderStatus | null) => {
    if (status !== null && status !== order.status) {
      await changeOrderStatus(order.id, status);
      fetchOrders();
    }
  };

  const handleDeleteOrder = async () => {
    await deleteOrder(order.id);
    fetchOrders();
  };

  return (
    <Item className="border border-accent p-0 gap-0">
      <ItemHeader className="bg-accent p-2 rounded-t-sm">
        <ItemTitle className="w-full justify-between text-warm-white">
          <span>Заказ #{order.id}</span>
          <span>Организация: {order.organization.name}</span>
        </ItemTitle>
      </ItemHeader>
      <ItemContent>
        <ItemActions className="flex-row justify-between py-2 px-1">
          <div className="flex">
            <Button
              onClick={() => {
                onDetailsOpen(true);
                selectOrder(order.id);
              }}
              className="border bg-transparent text-foreground hover:text-background hover:bg-accent cursor-pointer"
            >
              Детали
            </Button>
            <Button
              onClick={() => {
                onPositionOpen(true);
                setToOrder(order.id);
              }}
              className="border bg-transparent text-foreground hover:text-background hover:bg-accent cursor-pointer"
            >
              Добавить позицию
            </Button>
            <OrderStatusSelector
              orderId={order.id}
              value={order.status}
              onChange={handleStatusChange}
              disabled={loading}
            />
          </div>

          <Button
            className="hover:bg-accent cursor-pointer"
            size="icon"
            variant={"ghost"}
            disabled={loading}
            onClick={handleDeleteOrder}
          >
            <Trash />
          </Button>
        </ItemActions>
      </ItemContent>
    </Item>
  );
}

interface OrderStatusSelectorProps {
  orderId: number;
  value: OrderStatus;
  onChange: (status: OrderStatus | null) => void;
  disabled?: boolean;
}

function OrderStatusSelector({
  orderId,
  value,
  onChange,
  disabled = false,
}: OrderStatusSelectorProps) {
  return (
    <Select
      value={value}
      defaultValue={value}
      onValueChange={onChange}
      disabled={disabled}
    >
      <SelectTrigger value={value} className={cn("cursor-pointer")}>
        {OrderStatusMapping[value]}
      </SelectTrigger>
      <SelectContent>
        {orderStatusValues.map((status, i) => (
          <SelectItem
            key={`status_${orderId}_${i}`}
            value={status}
            className={"cursor-pointer"}
          >
            {OrderStatusMapping[status]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
