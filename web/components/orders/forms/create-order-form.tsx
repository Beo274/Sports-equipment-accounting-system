"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { useStore } from "@/lib/store";
import { useMemo } from "react";

export default function CreateOrderForm() {
  const {
    organizationId,
    createOrder,
    fetchOrders,
    organizations,
    ordersLoading,
    organizationsLoading,
  } = useStore();

  const selectedOrganization = useMemo(
    () => organizations.find((org) => org.id === organizationId) || null,
    [organizationId, organizations],
  );

  const handleCreate = async () => {
    if (organizationId) {
      await createOrder({ organizationId });
      fetchOrders();
    }
  };

  return (
    <form>
      <Field orientation={"horizontal"}>
        <Button
          variant={"secondary"}
          className={"hover:bg-accent hover:text-warm-white cursor-pointer"}
          disabled={
            ordersLoading || organizationsLoading || !selectedOrganization
          }
          onClick={handleCreate}
        >
          {selectedOrganization ? "Новый заказ" : "Выберите организацию"}
        </Button>
        {selectedOrganization && (
          <FieldLabel>для {selectedOrganization.name}</FieldLabel>
        )}
      </Field>
    </form>
  );
}
