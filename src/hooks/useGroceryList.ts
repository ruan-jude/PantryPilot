"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { GroceryItem, ListFilter, NewGroceryItem } from "@/types/grocery";

const STORAGE_KEY = "pantrypilot-grocery-list";

function loadItems(): GroceryItem[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as GroceryItem[];
  } catch {
    return [];
  }
}

function saveItems(items: GroceryItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function createId() {
  return crypto.randomUUID();
}

export function useGroceryList() {
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [filter, setFilter] = useState<ListFilter>("all");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(loadItems());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      saveItems(items);
    }
  }, [items, hydrated]);

  const addItem = useCallback((input: NewGroceryItem) => {
    const trimmed = input.name.trim();
    if (!trimmed) return;

    setItems((prev) => [
      {
        id: createId(),
        name: trimmed,
        quantity: input.quantity > 0 ? input.quantity : 1,
        unit: input.unit,
        category: input.category,
        checked: false,
        createdAt: Date.now(),
      },
      ...prev,
    ]);
  }, []);

  const toggleItem = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateItem = useCallback(
    (id: string, updates: Partial<Pick<GroceryItem, "name" | "quantity" | "unit" | "category">>) => {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
      );
    },
    []
  );

  const clearCompleted = useCallback(() => {
    setItems((prev) => prev.filter((item) => !item.checked));
  }, []);

  const filteredItems = useMemo(() => {
    switch (filter) {
      case "active":
        return items.filter((item) => !item.checked);
      case "completed":
        return items.filter((item) => item.checked);
      default:
        return items;
    }
  }, [items, filter]);

  const stats = useMemo(
    () => ({
      total: items.length,
      active: items.filter((item) => !item.checked).length,
      completed: items.filter((item) => item.checked).length,
    }),
    [items]
  );

  return {
    items: filteredItems,
    allItems: items,
    filter,
    setFilter,
    stats,
    hydrated,
    addItem,
    toggleItem,
    removeItem,
    updateItem,
    clearCompleted,
  };
}
