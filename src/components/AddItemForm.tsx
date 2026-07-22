"use client";

import { FormEvent, useState } from "react";
import {
  DEFAULT_UNITS,
  GROCERY_CATEGORIES,
  type GroceryCategory,
  type NewGroceryItem,
} from "@/types/grocery";

type AddItemFormProps = {
  onAdd: (item: NewGroceryItem) => void;
};

export function AddItemForm({ onAdd }: AddItemFormProps) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [unit, setUnit] = useState("");
  const [category, setCategory] = useState<GroceryCategory>("other");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd({
      name,
      quantity: parseFloat(quantity) || 1,
      unit,
      category,
    });

    setName("");
    setQuantity("1");
    setUnit("");
    setCategory("other");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
      aria-label="Add grocery item"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="item-name" className="mb-1 block text-sm font-medium text-gray-700">
            Item name
          </label>
          <input
            id="item-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Organic milk"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            autoComplete="off"
          />
        </div>

        <div>
          <label htmlFor="item-quantity" className="mb-1 block text-sm font-medium text-gray-700">
            Quantity
          </label>
          <input
            id="item-quantity"
            type="number"
            min="0.1"
            step="0.1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        <div>
          <label htmlFor="item-unit" className="mb-1 block text-sm font-medium text-gray-700">
            Unit
          </label>
          <select
            id="item-unit"
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            {DEFAULT_UNITS.map((u) => (
              <option key={u || "none"} value={u}>
                {u || "— none —"}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="item-category" className="mb-1 block text-sm font-medium text-gray-700">
            Category
          </label>
          <select
            id="item-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as GroceryCategory)}
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            {GROCERY_CATEGORIES.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={!name.trim()}
        className="mt-4 w-full rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        Add to list
      </button>
    </form>
  );
}
