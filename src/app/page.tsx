import { getTodos, addTodo, deleteTodo } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// Notice there is no "use client" here anymore! This entire page runs on the server.
export default async function Home() {
  // Fetch the data directly from AWS before the page even loads!
  const todos = await getTodos();

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Enterprise ToDo
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* We use a native HTML form to trigger the Server Action securely */}
          <form action={addTodo} className="flex space-x-2">
            <Input name="text" placeholder="Add a new task..." required />
            <Button type="submit">Add</Button>
          </form>

          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center justify-between p-3 bg-white border rounded-md shadow-sm"
              >
                <span>{todo.text}</span>
                {/* Another tiny form just to handle the delete button */}
                <form action={deleteTodo}>
                  <input type="hidden" name="id" value={todo.id} />
                  <Button variant="destructive" size="sm" type="submit">
                    Delete
                  </Button>
                </form>
              </li>
            ))}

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
