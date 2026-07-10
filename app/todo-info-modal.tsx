"use client";

import Image from "next/image";
import { useState } from "react";
import { loadTodo, removeImage } from "./actions";
import Modal from "./modal";
import { imageUrl, type Todo } from "./lib/todos";

export default function TodoInfoModal({ todoId }: { todoId: number }) {
  const [open, setOpen] = useState(false);
  const [todo, setTodo] = useState<Todo | null>(null);

  async function openModal() {
    setOpen(true);
    setTodo(null);
    setTodo(await loadTodo(todoId));
  }

  return (
    <>
      <button
        onClick={openModal}
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
      >
        Info
      </button>

      {open && (
        <Modal>
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-5">
            <h2 className="text-lg font-semibold text-white">Todo info</h2>
          </div>

          {!todo ? (
            <p className="px-6 py-10 text-center text-sm text-slate-400">
              Loading...
            </p>
          ) : (
            <div className="space-y-5 px-6 py-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-semibold text-slate-900">
                  {todo.name}
                </h3>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                    todo.isCompleted
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-amber-50 text-amber-700"
                  }`}
                >
                  {todo.isCompleted ? "Completed" : "In progress"}
                </span>
              </div>

              <p className="text-sm text-slate-600">{todo.description}</p>

              <div>
                <p className="mb-2 text-sm font-medium text-slate-700">
                  Images ({todo.images.length})
                </p>

                {todo.images.length === 0 ? (
                  <p className="text-sm text-slate-400">Бе расм</p>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    {todo.images.map((image) => (
                      <div key={image.id} className="group relative">
                        <Image
                          src={imageUrl(image.imageName)}
                          alt={todo.name}
                          width={300}
                          height={200}
                          className="h-32 w-full rounded-lg border border-slate-200 object-cover"
                        />

                        <form
                          action={async (formData) => {
                            await removeImage(formData);
                            setTodo(await loadTodo(todoId));
                          }}
                        >
                          <input type="hidden" name="imageId" value={image.id} />
                          <button
                            type="submit"
                            title="Delete image"
                            className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-xs text-white opacity-0 transition group-hover:opacity-100 hover:bg-red-600"
                          >
                            ✕
                          </button>
                        </form>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex justify-end border-t border-slate-100 bg-slate-50 px-6 py-4">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-200"
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
