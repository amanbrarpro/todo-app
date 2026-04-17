"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  // These are "states". They store data temporarily while the app is running.
  const [todos, setTodos] = useState<{ id: number; text: string }[]>([]);
  const [inputValue, setInputValue] = useState("");

  // This function runs when you click "Add"
  const handleAddTodo = () => {
    if (!inputValue.trim()) return; // Prevent adding empty tasks
    setTodos([...todos, { id: Date.now(), text: inputValue }]);
    setInputValue(""); // Clear the input box
  };

  // This function runs when you click "Delete"
  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Enterprise ToDo
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* The Input Area */}
          <div className="flex space-x-2">
            <Input
              placeholder="Add a new task..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
            />
            <Button onClick={handleAddTodo}>Add</Button>
          </div>

          {/* The List of Tasks */}
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between p-3 bg-white border rounded-md shadow-sm"
              >
                <span>{todo.text}</span>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDeleteTodo(todo.id)}
                >
                  Delete
                </Button>
              </li>
            ))}

            {/* What to show if the list is empty */}
            {todos.length === 0 && (
              <p className="text-center text-sm text-zinc-500 mt-4">
                No tasks yet. Add one above!
              </p>
            )}
          </ul>
        </CardContent>
      </Card>
    </main>
  );
}
