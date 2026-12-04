"use client";

import { Field, FieldLabel, FieldTitle } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Controller, useForm } from "react-hook-form";

interface AddBomFormSchema {
  parentProductId: number;
  componentId: number;
}

const NullProductId = "Не выбрано" as const;

export default function AddBom() {
  const {
    register,
    formState: { isValid, errors },
    handleSubmit,
    control,
  } = useForm<AddBomFormSchema>({ mode: "onChange" });

  return (
    <form className="flex flex-col gap-2 bg-dimmedblue rounded-md text-background p-2">
      <FieldTitle className="text-md font-bold">
        Добавление спецификации
      </FieldTitle>
      <Field>
        <FieldLabel htmlFor="parent-product">Изделие</FieldLabel>
        <Controller
          name="parentProductId"
          control={control}
          render={({ field }) => (
            <Select
              id="parent-product"
              value={field.value}
              onValueChange={field.onChange}
              defaultValue={NullProductId}
            >
              <SelectTrigger className="bg-background cursor-pointer">
                <SelectValue>Изделие</SelectValue>
              </SelectTrigger>
            </Select>
          )}
        />
      </Field>
      <Field>
        <FieldLabel htmlFor="component">Изделие</FieldLabel>
        <Controller
          name="componentId"
          control={control}
          render={({ field }) => (
            <Select
              id="component"
              value={field.value}
              onValueChange={field.onChange}
            >
              <SelectTrigger className="bg-background cursor-pointer">
                <SelectValue>Компонент</SelectValue>
              </SelectTrigger>
            </Select>
          )}
        />
      </Field>
    </form>
  );
}
