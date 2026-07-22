type EmptyStateProps = {
  filter: "all" | "active" | "completed";
};

export function EmptyState({ filter }: EmptyStateProps) {
  const messages = {
    all: {
      title: "Your list is empty",
      description: "Add your first item above to start building your grocery list.",
    },
    active: {
      title: "Nothing left to buy",
      description: "You've checked off everything — nice work!",
    },
    completed: {
      title: "No completed items",
      description: "Items you check off while shopping will appear here.",
    },
  };

  const { title, description } = messages[filter];

  return (
    <div className="rounded-xl border border-dashed border-gray-300 bg-white/60 px-6 py-12 text-center">
      <p className="text-4xl mb-3" aria-hidden="true">
        {filter === "all" ? "📝" : filter === "active" ? "✅" : "🛍️"}
      </p>
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  );
}
