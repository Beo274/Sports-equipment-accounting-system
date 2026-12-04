import { useEffect } from "react";
import { Dialog, DialogContent, DialogFooter, DialogTitle } from "../ui/dialog";
import { useProductSlice } from "@/lib/store/slices/product-slice";
import { CreateOrderPositionDto } from "@/types/orders/request";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Field } from "../ui/field";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "../ui/combobox";
import { ProductResponse } from "@/types/product/response";

interface AddPositionModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;

  onSubmit: (data: CreateOrderPositionDto) => Promise<void>;
}

interface FormValues {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export default function AddPositionModal({
  isOpen,
  onOpenChange,
  onSubmit,
}: AddPositionModalProps) {
  const { products, fetchAll, loading } = useProductSlice();

  const form = useForm<FormValues>({
    defaultValues: {
      productId: "",
      quantity: 1,
      unitPrice: 1,
    },
  });

  const productId = useWatch(form).productId;

  useEffect(() => {
    if (isOpen) {
      fetchAll();
    }
  }, [isOpen, fetchAll]);

  const handleSubmit = async (values: FormValues) => {
    await onSubmit({
      productId: Number(values.productId),
      quantity: values.quantity,
      unitPrice: values.unitPrice,
    });

    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle>Добавить позицию заказа</DialogTitle>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <Field>
            <Label htmlFor="productId">Изделие</Label>

            <Controller
              name="productId"
              control={form.control}
              rules={{ required: "Выберите изделие" }}
              render={({ field }) => {
                const selectedProduct =
                  products.find(
                    (product) => String(product.id) === field.value,
                  ) ?? null;

                return (
                  <Combobox
                    items={products}
                    value={selectedProduct}
                    onValueChange={(product) => {
                      field.onChange(product ? String(product.id) : "");
                    }}
                    disabled={loading}
                    itemToStringLabel={(product: ProductResponse) =>
                      product.name
                    }
                  >
                    <ComboboxInput placeholder="Выберите изделие" />
                    <ComboboxContent>
                      <ComboboxEmpty>Изделия не найдены</ComboboxEmpty>
                      <ComboboxList>
                        {(item: ProductResponse) => (
                          <ComboboxItem key={item.id} value={item}>
                            {item.name}
                          </ComboboxItem>
                        )}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                );
              }}
            />

            {/* <Controller
              control={form.control}
              name="productId"
              rules={{ required: "Выберите изделие" }}
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={loading}
                >
                  <SelectTrigger id="productId">
                    <SelectValue placeholder="Выберите изделие">
                      {
                        products.find(
                          (product) => String(product.id) === productId,
                        )?.name
                      }
                    </SelectValue>
                  </SelectTrigger>

                  <SelectContent>
                    {products.map((product) => (
                      <SelectItem key={product.id} value={String(product.id)}>
                        {product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            /> */}

            {form.formState.errors.productId && (
              <p className="text-sm text-destructive">
                {form.formState.errors.productId.message}
              </p>
            )}
          </Field>

          <Field>
            <Label htmlFor="quantity">Количество</Label>

            <Input
              id="quantity"
              type="number"
              min={1}
              step={1}
              {...form.register("quantity", {
                valueAsNumber: true,
                required: "Укажите количество",
                min: {
                  value: 1,
                  message: "Количество должно быть больше нуля",
                },
                max: {
                  value: 25,
                  message: "Количество должно быть меньше или равно 25",
                },
              })}
            />

            {form.formState.errors.quantity && (
              <p className="text-sm text-destructive">
                {form.formState.errors.quantity.message}
              </p>
            )}
          </Field>

          <Field>
            <Label htmlFor="unitPrice">Цена за единицу</Label>

            <Input
              id="unitPrice"
              type="number"
              min={1}
              step="1"
              {...form.register("unitPrice", {
                valueAsNumber: true,
                required: "Укажите цену",
                min: {
                  value: 1,
                  message: "Цена не может быть отрицательной",
                },
                max: {
                  value: 1_000_000_000,
                  message: "Цена должна быть меньше 1_000_000_000",
                },
              })}
            />

            {form.formState.errors.unitPrice && (
              <p className="text-sm text-destructive">
                {form.formState.errors.unitPrice.message}
              </p>
            )}
          </Field>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Отмена
            </Button>

            <Button type="submit" disabled={form.formState.isSubmitting}>
              Добавить
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
