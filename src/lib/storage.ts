/**
 * LocalStorage Wrapper for Coffee Orders
 *
 * Provides CRUD operations with error handling for localStorage quota/errors.
 */

import { CoffeeOrder } from "@/types/order";

const STORAGE_KEY = "koffee-orders";

/**
 * Storage error types for graceful handling
 */
export class StorageError extends Error {
  constructor(
    message: string,
    public readonly code: "QUOTA_EXCEEDED" | "NOT_AVAILABLE" | "PARSE_ERROR",
  ) {
    super(message);
    this.name = "StorageError";
  }
}

/**
 * Check if localStorage is available
 */
function isStorageAvailable(): boolean {
  try {
    const test = "__storage_test__";
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get all orders from localStorage
 * @returns Array of coffee orders, sorted by timestamp (newest first)
 * @throws StorageError if localStorage unavailable or parse error
 */
export function getOrders(): Array<CoffeeOrder> {
  if (!isStorageAvailable()) {
    throw new StorageError("localStorage is not available", "NOT_AVAILABLE");
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }

    const orders = JSON.parse(stored) as Array<CoffeeOrder>;
    // Sort by timestamp descending (newest first)
    return orders.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
  } catch (error) {
    throw new StorageError(
      `Failed to parse orders: ${error instanceof Error ? error.message : "unknown error"}`,
      "PARSE_ERROR",
    );
  }
}

/**
 * Create a new coffee order
 * @param order - Order to create (without id/timestamp - will be auto-generated)
 * @returns The created order with id and timestamp
 * @throws StorageError if quota exceeded or localStorage unavailable
 */
export function createOrder(
  order: Omit<CoffeeOrder, "id" | "timestamp">,
): CoffeeOrder {
  if (!isStorageAvailable()) {
    throw new StorageError("localStorage is not available", "NOT_AVAILABLE");
  }

  const newOrder: CoffeeOrder = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    ...order,
  };

  try {
    const orders = getOrders();
    orders.push(newOrder);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    
    // Dispatch custom event for same-tab updates
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("orders-updated"));
    }
    
    return newOrder;
  } catch (error) {
    // Check if it's a quota exceeded error
    if (
      error instanceof Error &&
      (error.name === "QuotaExceededError" || error.message.includes("quota"))
    ) {
      throw new StorageError("localStorage quota exceeded", "QUOTA_EXCEEDED");
    }
    throw error;
  }
}

/**
 * Delete an order by ID
 * @param id - Order ID to delete
 * @returns true if deleted, false if not found
 * @throws StorageError if localStorage unavailable
 */
export function deleteOrder(id: string): boolean {
  if (!isStorageAvailable()) {
    throw new StorageError("localStorage is not available", "NOT_AVAILABLE");
  }

  const orders = getOrders();
  const filteredOrders = orders.filter((order) => order.id !== id);

  if (filteredOrders.length === orders.length) {
    return false; // Order not found
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredOrders));
  
  // Dispatch custom event for same-tab updates
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("orders-updated"));
  }
  
  return true;
}

/**
 * Clear all orders
 * @throws StorageError if localStorage unavailable
 */
export function clearOrders(): void {
  if (!isStorageAvailable()) {
    throw new StorageError("localStorage is not available", "NOT_AVAILABLE");
  }

  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Get orders filtered by a predicate
 * @param predicate - Filter function
 * @returns Filtered orders
 */
export function getOrdersBy(
  predicate: (order: CoffeeOrder) => boolean,
): Array<CoffeeOrder> {
  return getOrders().filter(predicate);
}
