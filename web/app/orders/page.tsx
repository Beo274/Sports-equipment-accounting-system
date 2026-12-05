import OrdersGrid from "@/components/orders/orders-grid";
import { Card, CardTitle } from "@/components/ui/card";

export default function OrdersPage() {
  return (
    <div className="grid grid-cols-[minmax(800px,1fr)_auto] p-2">
      <Card className="p-2 border border-accent">
        <CardTitle>Список заказов</CardTitle>
        <OrdersGrid />
      </Card>
    </div>
  );
}
