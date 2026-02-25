"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

async function fetchTodo(): Promise<Todo> {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  if (!res.ok) throw new Error("Failed to fetch todo");
  return res.json();
}

export default function ExampleQuery() {
  const { data, error, isLoading, isError, refetch } = useQuery<Todo>({
    queryKey: ["todo", 1],
    queryFn: fetchTodo,
  });

  return (
    <div className="max-w-md rounded-md border p-4">
      <h3 className="mb-2 text-lg font-medium">useQuery Example</h3>

      {isLoading && <div className="text-sm text-muted-foreground">Loading...</div>}

      {isError && (
        <div className="text-sm text-red-600">Error: {(error as Error)?.message}</div>
      )}

      {data && (
        <div className="space-y-2">
          <div className="text-sm">ID: {data.id}</div>
          <div className="text-sm">Title: {data.title}</div>
          <div className="text-sm">Completed: {data.completed ? "Yes" : "No"}</div>
        </div>
      )}

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => refetch()}
          className="rounded bg-primary px-3 py-1 text-sm text-white"
        >
          Refetch
        </button>
      </div>
    </div>
  );
}
