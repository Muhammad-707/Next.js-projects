"use client";

import Image from "next/image";
import { useState } from "react";
import { updateTodo, addImages, removeImage } from "./actions";
import Modal from "./modal";
import { imageUrl, type Todo } from "./lib/todos";

export default function EditTodoModal({ todo }: { todo: Todo }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
      >
        Edit
      </button>

      {open && (
        <Modal>
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-5">
            <h2 className="text-lg font-semibold text-white">Edit Todo</h2>
          </div>

          <form
            id={`edit-todo-${todo.id}`}
            action={async (formData) => {
              await updateTodo(formData);
              setOpen(false);
            }}
            className="space-y-4 px-6 pt-6"
          >
            <input type="hidden" name="id" value={todo.id} />

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Name
              </label>
              <input
                name="name"
                required
                defaultValue={todo.name}
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                name="description"
                required
                rows={3}
                defaultValue={todo.description}
                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </form>

          {/* Images have their own endpoints, so they are managed outside the
              form that updates the name and the description. */}
          <div className="px-6 pt-4 pb-6">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Images
            </label>

            {todo.images.length > 0 && (
              <div className="mb-3 flex flex-wrap gap-2">
                {todo.images.map((image) => (
                  <div key={image.id} className="group relative">
                    <Image
                      src={imageUrl(image.imageName)}
                      alt=""
                      width={72}
                      height={72}
                      className="h-18 w-18 rounded-lg border border-slate-200 object-cover"
                    />

                    <form action={removeImage}>
                      <input type="hidden" name="imageId" value={image.id} />
                      <button
                        type="submit"
                        title="Delete image"
                        className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs text-white opacity-0 transition group-hover:opacity-100 hover:bg-red-600"
                      >
                        ✕
                      </button>
                    </form>
                  </div>
                ))}
              </div>
            )}

            <form action={addImages} className="flex items-center gap-2">
              <input type="hidden" name="todoId" value={todo.id} />
              <input
                type="file"
                name="images"
                required
                multiple
                accept="image/*"
                className="min-w-0 flex-1 text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-500 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-emerald-600"
              />
              <button
                type="submit"
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Upload
              </button>
            </form>
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-100 bg-slate-50 px-6 py-4">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              form={`edit-todo-${todo.id}`}
              className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
            >
              Update
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
