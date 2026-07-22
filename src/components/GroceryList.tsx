"use client";

import { AddItemForm } from "@/components/AddItemForm";
import { EmptyState } from "@/components/EmptyState";
import { GroceryItemRow } from "@/components/GroceryItemRow";
import { ListHeader } from "@/components/ListHeader";
import { useGroceryList } from "@/hooks/useGroceryList";

export function GroceryList() {
  const {
    items,
    filter,
    setFilter,
    stats,
    hydrated,
    addItem,
    toggleItem,
    removeItem,
    clearCompleted,
  } = useGroceryList();

  if (!hydrated) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-20 rounded-xl bg-gray-200" />
        <div className="h-40 rounded-xl bg-gray-200" />
        <div className="h-32 rounded-xl bg-gray-200" />
      </div>
    );
  }

  return (
    <div>
      <ListHeader
        activeCount={stats.active}
        totalCount={stats.total}
        filter={filter}
        onFilterChange={setFilter}
        onClearCompleted={clearCompleted}
        completedCount={stats.completed}
      />

      <AddItemForm onAdd={addItem} />

      {items.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <ul className="space-y-2" aria-label="Grocery items">
          {items.map((item) => (
            <GroceryItemRow
              key={item.id}
              item={item}
              onToggle={toggleItem}
              onRemove={removeItem}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
