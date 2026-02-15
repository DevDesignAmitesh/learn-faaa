/**
 * 
 * - learning about asynd and sync things
 * - about promisies
 * - about file sysetem
 * - about basic express
 * - about basic react
 */

// take review from ai

import { useState } from "react";
import "./App.css";

type Todo = {
  id: string;
  title: string;
  isCompleted: boolean;
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState<string>("");

  const addTodo = (input: string) => {
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        title: input,
        isCompleted: false,
      },
    ]);

    setInput("");
  };

  const deleteTodo = (id: string) => {
    const filterdTodos = todos.filter((td) => td.id !== id);
    setTodos(filterdTodos);
  };

  const updateTodo = (id: string) => {
    // const todo = todos.find((td) => td.id === id);
    // if (!todo) return;
    // const newTodo: Todo = { ...todo, isCompleted: !todo.isCompleted };
    // const filterdTodos = todos.filter((td) => td.id !== id);
    // setTodos([newTodo, ...filterdTodos]);

    setTodos((prev) =>
      prev.map((pr) =>
        pr.id === id ? { ...pr, isCompleted: !pr.isCompleted } : pr,
      ),
    );
  };

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="enter todo"
      />

      <button onClick={() => addTodo(input)}>add todo</button>

      <div
        style={{
          display: "grid",
        }}
      >
        {todos.map((td) => (
          <div key={td.id}>
            <p>{td.title}</p>
            <input type="checkbox" checked={td.isCompleted} />
            <button onClick={() => updateTodo(td.id)}>
              {td.isCompleted ? "undo it" : "complete it"}
            </button>
            <button onClick={() => deleteTodo(td.id)}>delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
