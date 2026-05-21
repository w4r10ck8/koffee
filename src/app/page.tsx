"use client";

import { useState, useEffect } from "react";
import { AddOrderModal } from "@/components/add-order-modal";
import { OrdersTable } from "@/components/orders-table";
import { ExportButton } from "@/components/export-button";

export default function Home() {
  // Force re-render when orders change
  const [refreshKey, setRefreshKey] = useState(0);

  // Listen for storage changes to refresh table
  useEffect(() => {
    const handleStorageChange = () => {
      setRefreshKey((k) => k + 1);
    };

    // Custom event for same-tab updates
    window.addEventListener("orders-updated", handleStorageChange);
    // Storage event for cross-tab updates
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("orders-updated", handleStorageChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <main className="min-h-screen p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-3xl font-bold tracking-tight">
            Coffee Orders — Today
          </h1>
          <div className="flex gap-2">
            <ExportButton />
            <AddOrderModal />
          </div>
        </div>

        <OrdersTable key={refreshKey} />
      </div>
    </main>
  );
}
