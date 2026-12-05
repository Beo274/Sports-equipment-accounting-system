import { OrderItemResponse } from "@/types/orders/response";
import { Item, ItemActions, ItemContent } from "../ui/item";
import { Button } from "../ui/button";
import { Minus, Plus, Trash } from "lucide-react";
import EditableNumberLabel from "../ui/editable-number-label";
import { useStore } from "@/lib/store";

interface OrderItemProps {
  orderId: number;
  orderItem: OrderItemResponse;
}

const MAX_QUANTITY = 25;

export default function OrderItem({ orderId, orderItem }: OrderItemProps) {
  const {
    deleteOrderPosition,
    deleteOrderItem,
    updateOrderPosition,
    updateOrderItemQuantity,
    updateOrderItemPrice,
    ordersLoading: loading,
  } = useStore();

  const incrementQuantity = () => {
    if (orderItem.quantity < MAX_QUANTITY) {
      updateOrderItemQuantity(orderId, orderItem.id, orderItem.quantity + 1);

      updateOrderPosition(orderId, orderItem.position, {
        quantity: orderItem.quantity + 1,
      });
    }
  };

  const decrementQuantity = () => {
    if (orderItem.quantity > 1) {
      updateOrderItemQuantity(orderId, orderItem.id, orderItem.quantity - 1);

      updateOrderPosition(orderId, orderItem.position, {
        quantity: orderItem.quantity - 1,
      });
    }
  };

  const handleDeletePosition = () => {
    deleteOrderItem(orderId, orderItem.id);

    deleteOrderPosition(orderId, orderItem.position);
  };

  return (
    <Item>
      <ItemContent>
        <span>
          {orderItem.position}: {orderItem.product.name}
        </span>
        <span className="pl-4">
          Цена:{" "}
          <EditableNumberLabel
            value={orderItem.unitPrice}
            onChange={(price) => {
              updateOrderItemPrice(orderId, orderItem.id, price);

              updateOrderPosition(orderId, orderItem.position, {
                unitPrice: price,
              });
            }}
            disabled={loading}
          />
        </span>
      </ItemContent>
      <ItemActions>
        <Button
          size={"icon"}
          onClick={() => decrementQuantity()}
          variant={"ghost"}
          disabled={orderItem.quantity === 1 || loading}
          className={"cursor-pointer"}
        >
          <Minus />
        </Button>
        <span className="w-4 text-center">{orderItem.quantity}</span>
        <Button
          size={"icon"}
          onClick={() => incrementQuantity()}
          variant={"ghost"}
          disabled={orderItem.quantity === MAX_QUANTITY || loading}
          className={"cursor-pointer"}
        >
          <Plus />
        </Button>
        <Button
          className={"cursor-pointer hover:bg-accent"}
          variant={"ghost"}
          size={"icon"}
          onClick={() => handleDeletePosition()}
        >
          <Trash />
        </Button>
      </ItemActions>
    </Item>
  );
}
