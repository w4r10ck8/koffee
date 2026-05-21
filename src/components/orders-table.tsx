"use client";

import { useState, useEffect } from "react";
import { Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getOrders, deleteOrder } from "@/lib/storage";
import { isToday } from "@/lib/date-utils";
import { CoffeeOrder } from "@/types/order";

/**
 * OrdersTable Component
 *
 * Displays today's coffee orders in a responsive table with delete functionality.
 * Auto-refreshes when orders change via storage events.
 */
export function OrdersTable() {
  const [orders, setOrders] = useState<Array<CoffeeOrder>>([]);

  // Load and filter orders
  const loadOrders = () => {
    try {
      const allOrders = getOrders();
      // Filter to show only today's orders
      const todayOrders = allOrders.filter((order) => isToday(order.timestamp));
      setOrders(todayOrders);
    } catch (error) {
      console.error("Failed to load orders:", error);
      setOrders([]);
    }
  };

  // Initial load
  useEffect(() => {
    loadOrders();
  }, []);

  // Auto-refresh on storage changes (cross-tab sync)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "koffee-orders") {
        loadOrders();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Handle delete
  const handleDelete = (id: string) => {
    try {
      deleteOrder(id);
      loadOrders(); // Refresh after deletion
    } catch (error) {
      console.error("Failed to delete order:", error);
    }
  };

  // Format time as HH:MM
  const formatTime = (timestamp: string): string => {
    const date = new Date(timestamp);
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  // Empty state
  if (orders.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-dashed p-8 text-center">
        <p className="text-muted-foreground">
          No coffee orders yet today. Add one to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Recipient</TableHead>
            <TableHead>Coffee Details</TableHead>
            <TableHead className="w-[100px]">Time</TableHead>
            <TableHead className="w-[80px] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-medium">{order.recipient}</TableCell>
              <TableCell>{order.coffeeDetails}</TableCell>
              <TableCell>{formatTime(order.timestamp)}</TableCell>
              <TableCell className="text-right">
                <button
                  onClick={() => handleDelete(order.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
                  aria-label={`Delete order for ${order.recipient}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
