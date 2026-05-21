/**
 * Export Utilities for Coffee Orders
 *
 * Formats orders into a plain text, human-readable format
 * for copying to clipboard or sharing.
 */

import { CoffeeOrder } from "@/types/order";

/**
 * Format orders as plain text for export
 *
 * Format: "Coffee Orders - [Date]\n\n[Recipient]: [Coffee Details]\n..."
 *
 * @param orders - Array of coffee orders to format
 * @returns Formatted string ready for clipboard
 *
 * @example
 * ```
 * Coffee Orders - Tuesday, May 21, 2026
 *
 * John: Flat white, extra hot
 * Sarah: Cappuccino with oat milk
 * Mike: Long black
 * ```
 */
export function formatOrdersForExport(orders: Array<CoffeeOrder>): string {
  // Handle no orders case
  if (orders.length === 0) {
    return "No coffee orders to export.";
  }

  // Get current date and format nicely
  const now = new Date();
  const formattedDate = now.toLocaleDateString("en-AU", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Build header
  const header = `Coffee Orders - ${formattedDate}`;

  // Build order lines
  const orderLines = orders.map(
    (order) => `${order.recipient}: ${order.coffeeDetails}`,
  );

  // Combine with double newline separator
  return `${header}\n\n${orderLines.join("\n")}`;
}

/**
 * Copy text to clipboard using modern Clipboard API
 *
 * @param text - Text to copy
 * @returns Promise that resolves when copy succeeds
 * @throws Error if clipboard API unavailable or copy fails
 */
export async function copyToClipboard(text: string): Promise<void> {
  // Check if Clipboard API is available
  if (!navigator.clipboard) {
    throw new Error("Clipboard API not available");
  }

  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    throw new Error(
      `Failed to copy to clipboard: ${error instanceof Error ? error.message : "unknown error"}`,
    );
  }
}
