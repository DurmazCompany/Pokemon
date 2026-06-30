"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Product, Order } from "@/types";
import { mockProducts as initialProducts, mockOrders as initialOrders } from "@/data/mock";
import { useToast } from "@/components/ui/Toast";

interface AdminContextType {
  products: Product[];
  orders: Order[];
  addProduct: (product: Omit<Product, "id" | "createdAt">) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleProductActive: (id: string) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const { addToast } = useToast();

  const addProduct = (newProd: Omit<Product, "id" | "createdAt">) => {
    const id = "p" + Date.now();
    const createdAt = new Date().toISOString().split("T")[0];
    const product: Product = {
      ...newProd,
      id,
      createdAt,
    };
    setProducts((prev) => [product, ...prev]);
    addToast({
      message: `${product.name} ürünü başarıyla eklendi!`,
      type: "success",
    });
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
    addToast({
      message: "Ürün bilgileri güncellendi.",
      type: "success",
    });
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    addToast({
      message: `${target ? target.name : "Ürün"} başarıyla silindi.`,
      type: "success",
    });
  };

  const toggleProductActive = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p))
    );
    addToast({
      message: "Ürün yayın durumu değiştirildi.",
      type: "info",
    });
  };

  const updateOrderStatus = (id: string, status: Order["status"]) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
    addToast({
      message: "Sipariş durumu güncellendi.",
      type: "success",
    });
  };

  return (
    <AdminContext.Provider
      value={{
        products,
        orders,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductActive,
        updateOrderStatus,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
}
