import { OrderResponse } from "@/types/orders/response";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemHeader,
  ItemTitle,
} from "../ui/item";
import { Button } from "../ui/button";
import { Edit, Trash } from "lucide-react";
import { useOrderSlice } from "@/lib/store/slices/order-slice";

interface OrderProps {
  order: OrderResponse;
}

export default function Order({ order }: OrderProps) {
  const {
    orderDetails: { selectOrder, onOpenChange: onDetailsOpen },
    addPositionModal: { setToOrder, onOpenChange: onPositionOpen },
  } = useOrderSlice();

  return (
    <Item className="border border-accent p-0 gap-0">
      <ItemHeader className="bg-accent p-2 rounded-t-sm">
        <ItemTitle className="w-full justify-between text-background">
          <span>Заказ #{order.id}</span>
          <span>Организация: {order.organization.name}</span>
        </ItemTitle>
      </ItemHeader>
      <ItemContent>
        <ItemActions className="flex-row justify-between p-1">
          <div>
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
          </div>

          <div className="flex flex-row gap-2">
            <Button
              className="hover:bg-accent cursor-pointer"
              size="icon"
              variant="ghost"
            >
              <Edit />
            </Button>
            <Button
              className="hover:bg-accent cursor-pointer"
              size="icon"
              variant={"ghost"}
            >
              <Trash />
            </Button>
          </div>
        </ItemActions>
      </ItemContent>
    </Item>
  );
}
