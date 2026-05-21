"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createOrder } from "@/lib/storage";

export function AddOrderModal() {
  const [open, setOpen] = useState(false);
  const [recipient, setRecipient] = useState("");
  const [coffeeDetails, setCoffeeDetails] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate required fields
    if (!recipient.trim()) {
      setError("Recipient name is required");
      return;
    }

    if (!coffeeDetails.trim()) {
      setError("Coffee details are required");
      return;
    }

    try {
      // Create order
      createOrder({
        recipient: recipient.trim(),
        coffeeDetails: coffeeDetails.trim(),
      });

      // Clear form and close modal
      setRecipient("");
      setCoffeeDetails("");
      setError("");
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create order");
    }
  };

  const handleCancel = () => {
    // Clear form and close modal
    setRecipient("");
    setCoffeeDetails("");
    setError("");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Order
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New Coffee Order</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="recipient">Recipient</Label>
              <Input
                id="recipient"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Enter recipient name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="coffeeDetails">Coffee Details</Label>
              <Textarea
                id="coffeeDetails"
                value={coffeeDetails}
                onChange={(e) => setCoffeeDetails(e.target.value)}
                placeholder="e.g., Flat White, Long Black"
                rows={3}
                required
              />
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit">Add Order</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
