"use client";

import { useStore } from "@/lib/store";
import { Item, ItemGroup } from "../ui/item";
import AddOrganizationForm from "./forms/add-organization-form";
import { ScrollArea } from "../ui/scroll-area";
import Loader from "../Loader/Loader";

export default function OrganizationsGrid() {
  const { organizations, organizationsLoading } = useStore();

  return (
    <div className="h-full flex flex-col justify-between">
      {organizationsLoading ? (
        <div className="flex justify-center items-center">
          <Loader />
        </div>
      ) : (
        <ScrollArea className={"h-full"}>
          {organizations.length !== 0 ? (
            <ItemGroup>
              {organizations.map((org) => (
                <Item key={org.id} className="border-input">
                  {org.name}
                </Item>
              ))}
            </ItemGroup>
          ) : (
            <p>Организации не добавлены</p>
          )}
        </ScrollArea>
      )}

      <AddOrganizationForm />
    </div>
  );
}
