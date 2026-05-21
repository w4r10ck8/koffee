"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { getOrders } from "@/lib/storage";
import { formatOrdersForExport, copyToClipboard } from "@/lib/export-utils";

/**
 * ExportButton Component
 *
 * Exports all orders to clipboard in a formatted plain text format.
 * Shows toast notification on success/failure.
 */
export function ExportButton() {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);

    try {
      // Get all orders
      const orders = getOrders();

      // Format for export
      const formattedText = formatOrdersForExport(orders);

      // Copy to clipboard
      await copyToClipboard(formattedText);

      // Show success toast
      toast.success("Orders copied to clipboard!", {
        description:
          orders.length === 0
            ? "No orders to export"
            : `${orders.length} order${orders.length === 1 ? "" : "s"} exported`,
      });
    } catch (error) {
      // Show error toast
      toast.error("Failed to export orders", {
        description:
          error instanceof Error ? error.message : "Unknown error occurred",
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button
      onClick={handleExport}
      disabled={isExporting}
      variant="outline"
      aria-label="Export orders to clipboard"
    >
      <Copy className="mr-2 h-4 w-4" />
      {isExporting ? "Exporting..." : "Export Orders"}
    </Button>
  );
}
