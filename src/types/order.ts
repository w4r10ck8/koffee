/**
 * Coffee Order Data Model
 *
 * Represents a coffee order with recipient and timestamp.
 * All dates stored as ISO strings for JSON safety.
 */

export interface CoffeeOrder {
  /** Unique identifier (UUID v4) */
  id: string;
  /** Coffee type/details (e.g., "Flat White", "Long Black") */
  coffeeDetails: string;
  /** Recipient name */
  recipient: string;
  /** Order timestamp as ISO 8601 string */
  timestamp: string;
}
