import OrdersGrid from "@/components/orders/orders-grid";

export default function OrdersPage() {
  return (
    <div className="grid grid-cols-[1fr_max-content]">
      <OrdersGrid />
    </div>
  );
}
