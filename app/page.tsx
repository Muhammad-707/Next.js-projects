import Image from "next/image";
import { removeTodo } from "./actions";
import AddTodoModal from "./add-todo-modal";
import EditTodoModal from "./edit-todo-modal";
import TodoInfoModal from "./todo-info-modal";
import { getTodos, imageUrl } from "./lib/todos";

// The todo list lives in an external API, so it must be fetched on every request
// instead of being prerendered at build time.
export const dynamic = "force-dynamic";

export default async function Home() {
  const todos = await getTodos();

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Todo App
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {todos.length} todo{todos.length === 1 ? "" : "s"}
            </p>
          </div>

          <AddTodoModal />
        </header>

        {todos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-16 text-center">
            <p className="text-slate-500">Ҳоло todo нест</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {todos.map((todo) => (
              <article
                key={todo.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative h-44 bg-slate-100">
                  {todo.images[0] ? (
                    <Image
                      src={imageUrl(todo.images[0].imageName)}
                      alt={todo.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-slate-400">
                      Бе расм
                    </div>
                  )}

                  {todo.images.length > 1 && (
                    <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white">
                      +{todo.images.length - 1}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="line-clamp-1 font-medium text-slate-900">
                    {todo.name}
                  </h2>
                  <p className="mt-1 line-clamp-2 flex-1 text-sm text-slate-500">
                    {todo.description}
                  </p>

                  <div className="mt-5 flex gap-2">
                    <TodoInfoModal todoId={todo.id} />

                    <EditTodoModal todo={todo} />

                    <form action={removeTodo}>
                      <input type="hidden" name="id" value={todo.id} />
                      <button
                        type="submit"
                        className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:border-red-200 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
