"use client";
import { RouteDescription } from "@/components/NavSidebar/NavSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/toast";
import { StoreProvider } from "@/lib/store/store";
import dynamic from "next/dynamic";
import { ReactNode } from "react";

const NavSidebar = dynamic(() => import("@/components/NavSidebar/NavSidebar"), {
  ssr: false,
});

const appRoutes: RouteDescription[] = [
  {
    name: "Главная",
    href: "/home",
  },
  {
    name: "Категории товаров",
    href: "/categories",
  },
  {
    name: "Перечисления",
    href: "/enumerations",
  },
  {
    name: "Параметры",
    href: "/parameters",
  },
  {
    name: "Изделия",
    href: "/products",
  },
  {
    name: "Заказы",
    href: "/orders",
  },
];

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <StoreProvider>
      <SidebarProvider defaultOpen={false} className="h-full min-h-0 flex-1">
        <NavSidebar routes={appRoutes} />
        <SidebarTrigger className="hover:bg-accent" size="lg" />
        {children}
      </SidebarProvider>
      <Toaster />
    </StoreProvider>
  );
}
