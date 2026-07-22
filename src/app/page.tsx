import { GroceryList } from "@/components/GroceryList";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-50 to-white px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <GroceryList />
      </div>
    </main>
  );
}
