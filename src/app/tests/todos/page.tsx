"use client";

import React, { useEffect, useState } from "react";

interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export async function getAllTodos(): Promise<Todo[]> {
  const { todos } = await fetch(`https://dummyjson.com/todos`).then((res) =>
    res.json()
  );
  return todos;
}

const TodosPage = () => {
  return (
    <React.Fragment>
      <main className="w-full min-h-screen">
        <TodoLists />
      </main>
    </React.Fragment>
  );
};

export default TodosPage;

export function TodoLists() {
  const [isLoading, setLoading] = useState<boolean>(true);
  const [todos, setTodo] = useState<Todo[] | []>([]);
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const todos = await getAllTodos();
        setTodo(todos);
        setLoading(false);
      } catch (error) {
        console.error(
          error instanceof Error ? error?.message : "todos data fetching err"
        );
      }
    })();
  }, []);

  if (isLoading) return <>Loading ... </>;
  return (
    <>
      <div className="lists">
        <pre>{JSON.stringify(todos, null, 2)}</pre>
      </div>
    </>
  );
}
