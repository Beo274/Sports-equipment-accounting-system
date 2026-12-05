import OrdersGrid from "@/components/orders/orders-grid";
import OrganizationsGrid from "@/components/organizations/organizations-grid";
import { Card, CardTitle } from "@/components/ui/card";

export default function OrdersPage() {
  return (
    <div className="w-full grid grid-cols-[minmax(800px,1fr)_auto] gap-4 p-2">
      <Card className="p-4 border border-accent">
        <CardTitle>Список заказов</CardTitle>
        <OrdersGrid />
      </Card>
      <Card className="p-4">
        <CardTitle>Доступные организации</CardTitle>
        <OrganizationsGrid />
      </Card>
    </div>
  );
}
