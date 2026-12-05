export const orderStatusValues = [
  "CREATED",
  "ACCEPTED",
  "IN_PROGRESS",
  "DONE",
  "CANCELLED",
] as const;

export type OrderStatus = (typeof orderStatusValues)[number];

export const OrderStatusMapping: { [K in OrderStatus]: string } = {
  ACCEPTED: "Принят",
  CREATED: "Создан",
  IN_PROGRESS: "В процессе выполнения",
  DONE: "Завершён",
  CANCELLED: "Отменён",
} as const;
