export type GroceryCategory =
  | "produce"
  | "dairy"
  | "meat"
  | "bakery"
  | "pantry"
  | "frozen"
  | "other";

export type GroceryItem = {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: GroceryCategory;
  checked: boolean;
  createdAt: number;
};

export type NewGroceryItem = {
  name: string;
  quantity: number;
  unit: string;
  category: GroceryCategory;
};

export type ListFilter = "all" | "active" | "completed";

export const GROCERY_CATEGORIES: { value: GroceryCategory; label: string }[] = [
  { value: "produce", label: "Produce" },
  { value: "dairy", label: "Dairy" },
  { value: "meat", label: "Meat & Seafood" },
  { value: "bakery", label: "Bakery" },
  { value: "pantry", label: "Pantry" },
  { value: "frozen", label: "Frozen" },
  { value: "other", label: "Other" },
];

export const DEFAULT_UNITS = ["", "lb", "oz", "kg", "g", "each", "pack", "bottle", "box"];
