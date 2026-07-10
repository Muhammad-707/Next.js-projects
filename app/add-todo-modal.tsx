"use client";

import { useState } from "react";
import { addTodo } from "./actions";
import Modal from "./modal";

export default function AddTodoModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
      >
        + Add Todo
      </button>

      {open && (
        <Modal>
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-5">
            <h2 className="text-lg font-semibold text-white">Add Todo</h2>
          </div>

          <form
            action={async (formData) => {
              await addTodo(formData);
              setOpen(false);
            }}
          >
            <div className="space-y-4 px-6 py-6">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Name
                </label>
                <input
                  name="name"
                  required
                  placeholder="Нон харидан"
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
                  placeholder="Тафсилот..."
                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Images
                </label>
                {/* The API rejects a todo that comes without at least one image. */}
                <input
                  type="file"
                  name="images"
                  required
                  multiple
                  accept="image/*"
                  className="w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-500 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-emerald-600"
                />
              </div>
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
                className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
              >
                Save
              </button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
