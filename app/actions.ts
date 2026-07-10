"use server";

import { refresh } from "next/cache";
import {
  getTodo,
  createTodo,
  editTodo,
  deleteTodo,
  addTodoImages,
  deleteTodoImage,
} from "./lib/todos";

// Lets the info modal load a single todo (GET /api/to-dos/{todoId}) on open.
export async function loadTodo(id: number) {
  return getTodo(id);
}

function getImages(formData: FormData) {
  return formData
    .getAll("images")
    .filter((image): image is File => image instanceof File && image.size > 0);
}

export async function addTodo(formData: FormData) {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;

  await createTodo(name, description, getImages(formData));
  refresh();
}

export async function updateTodo(formData: FormData) {
  const id = Number(formData.get("id"));
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;

  await editTodo(id, name, description);
  refresh();
}

export async function removeTodo(formData: FormData) {
  const id = Number(formData.get("id"));

  await deleteTodo(id);
  refresh();
}

export async function addImages(formData: FormData) {
  const todoId = Number(formData.get("todoId"));

  await addTodoImages(todoId, getImages(formData));
  refresh();
}

export async function removeImage(formData: FormData) {
  const imageId = Number(formData.get("imageId"));

  await deleteTodoImage(imageId);
  refresh();
}
