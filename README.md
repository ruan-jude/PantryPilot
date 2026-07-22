# PantryPilot

A grocery list web app built with Next.js and React.

## Features

- Add items with name, quantity, unit, and category
- Check off items while shopping
- Filter by all, active, or completed items
- Clear completed items in one click
- Persists your list in the browser (localStorage)

## Getting started

Requires Node.js 18.17 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project structure

```
src/
├── app/              # Next.js App Router pages & layout
├── components/       # React UI components
│   ├── GroceryList.tsx      # Main list container
│   ├── AddItemForm.tsx      # Form to add new items
│   ├── GroceryItemRow.tsx   # Single list item row
│   ├── ListHeader.tsx       # Title, stats, filters
│   └── EmptyState.tsx       # Empty list messaging
├── hooks/
│   └── useGroceryList.ts    # List state & localStorage
└── types/
    └── grocery.ts           # TypeScript types
```

## Scripts

| Command       | Description              |
|---------------|--------------------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build       |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint              |
