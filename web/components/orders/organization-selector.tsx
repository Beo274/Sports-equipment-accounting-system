"use client";

import { Select, SelectContent, SelectItem, SelectTrigger } from "../ui/select";
import { useMemo } from "react";
import { OrganizationResponse } from "@/types/organization/response";

interface OrganizationSelectorProps {
  value: number | null;
  onChange: (value: number | null) => void;
  items: OrganizationResponse[];
  disabled?: boolean;
}

export default function OrganizationSelector({
  value,
  onChange,
  items,
  disabled = false,
}: OrganizationSelectorProps) {
  const selectedOrganization = useMemo(
    () => items.find((org) => org.id === value) || null,
    [value, items],
  );

  return (
    <Select
      defaultValue={null}
      value={value}
      onValueChange={onChange}
      disabled={disabled}
    >
      <SelectTrigger>
        {selectedOrganization === null
          ? "Все организации"
          : selectedOrganization.name}
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={null}>Все организации</SelectItem>
        {items.map((org) => (
          <SelectItem key={org.id} value={org.id}>
            {org.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
