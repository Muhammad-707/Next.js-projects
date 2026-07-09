"use client";

import axios from "axios";
import { useEffect, useState } from "react";

type Todo = {
  id: number;
  title: string;
};

const API = "https://jsonplaceholder.typicode.com/todos";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const [addModal, setAddModal] = useState(false);
  const [editModal, setEditModal] = useState(false);

  const [title, setTitle] = useState("");
  const [editTodo, setEditTodo] = useState<Todo>({ id: 0, title: "" });

  async function getTodos() {
    try {
      const res = await axios.get(API);
      setTodos(res.data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getTodos();
  }, []);

  async function addTodo() {
    try {
      await axios.post(API, { title });

      setTodos([...todos, { id: Date.now(), title }]);

      setTitle("");
      setAddModal(false);
    } catch (error) {
      console.log(error);
    }
  }

  async function updateTodo() {
    try {
      await axios.put(`${API}/${editTodo.id}`, editTodo);

      setTodos(todos.map((todo) => (todo.id === editTodo.id ? editTodo : todo)));

      setEditModal(false);
    } catch (error) {
      console.log(error);
    }
  }

  async function removeTodo(id: number) {
    try {
      await axios.delete(`${API}/${id}`);

      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-gray-800">Todo App</h1>

          <button
            onClick={() => {
              setTitle("");
              setAddModal(true);
            }}
            className="rounded-lg bg-black px-5 py-2 text-white hover:bg-gray-800"
          >
            + Add Todo
          </button>
        </header>

        <div className="grid grid-cols-2 gap-5">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-lg font-medium text-gray-800">
                {todo.title}
              </h2>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => {
                    setEditTodo(todo);
                    setEditModal(true);
                  }}
                  className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => removeTodo(todo.id)}
                  className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {addModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="w-[360px] overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-4">
              <h2 className="text-xl font-semibold text-white">Add Todo</h2>
            </div>

            <div className="p-5">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Todo name"
                className="w-full rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-gray-900 placeholder:text-gray-500 outline-none focus:border-emerald-500"
              />

              <div className="mt-4 flex gap-3">
                <button
                  onClick={addTodo}
                  className="rounded-lg bg-emerald-500 px-5 py-2 text-white hover:bg-emerald-600"
                >
                  Save
                </button>

                <button
                  onClick={() => setAddModal(false)}
                  className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {editModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="w-[360px] overflow-hidden rounded-xl bg-white shadow-xl">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 px-5 py-4">
              <h2 className="text-xl font-semibold text-white">Edit Todo</h2>
            </div>

            <div className="p-5">
              <input
                value={editTodo.title}
                onChange={(e) =>
                  setEditTodo({ ...editTodo, title: e.target.value })
                }
                placeholder="Todo name"
                className="w-full rounded-lg border border-blue-200 bg-blue-50 p-3 text-gray-900 placeholder:text-gray-500 outline-none focus:border-blue-500"
              />

              <div className="mt-4 flex gap-3">
                <button
                  onClick={updateTodo}
                  className="rounded-lg bg-blue-500 px-5 py-2 text-white hover:bg-blue-600"
                >
                  Update
                </button>

                <button
                  onClick={() => setEditModal(false)}
                  className="rounded-lg border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
