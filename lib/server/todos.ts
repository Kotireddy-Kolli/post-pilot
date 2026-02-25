// Server-only utilities for fetching/storing data.
// Keep server logic here so API route files remain thin and testable.

export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

// Example server-side data access function.
export async function getTodos(): Promise<Todo[]> {
  // Replace with real DB calls (Prisma / Postgres / Supabase / etc.)
  // This is a simple example using jsonplaceholder to illustrate
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
  if (!res.ok) throw new Error("Failed to fetch todos from upstream");
  return res.json();
}
