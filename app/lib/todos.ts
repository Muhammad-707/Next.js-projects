import axios from "axios";

const API_URL = "https://to-dos-api.softclub.tj";

const api = axios.create({ baseURL: API_URL });

export type TodoImage = {
  id: number;
  imageName: string;
};

export type Todo = {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  images: TodoImage[];
};

export function imageUrl(imageName: string) {
  return `${API_URL}/images/${imageName}`;
}

export async function getTodos(): Promise<Todo[]> {
  try {
    const res = await api.get("/api/to-dos", {
      params: { PageNumber: 1, PageSize: 100 },
    });
    return res.data.data;
  } catch (error) {
    console.error("Failed to load todos:", error);
    return [];
  }
}

// The API answers with 200 and `data: null` when the todo does not exist.
export async function getTodo(id: number): Promise<Todo | null> {
  try {
    const res = await api.get(`/api/to-dos/${id}`);
    return res.data.data;
  } catch (error) {
    console.error("Failed to load todo:", error);
    return null;
  }
}

export async function createTodo(
  name: string,
  description: string,
  images: File[],
) {
  try {
    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", description);
    // The API rejects a todo that comes without at least one image.
    images.forEach((image) => formData.append("Images", image));

    await api.post("/api/to-dos", formData);
  } catch (error) {
    console.error("Failed to create todo:", error);
  }
}

export async function editTodo(id: number, name: string, description: string) {
  try {
    await api.put("/api/to-dos", { id, name, description });
  } catch (error) {
    console.error("Failed to edit todo:", error);
  }
}

export async function deleteTodo(id: number) {
  try {
    await api.delete("/api/to-dos", { params: { id } });
  } catch (error) {
    console.error("Failed to delete todo:", error);
  }
}

// Images cannot be changed through `editTodo`, they have their own endpoints.
export async function addTodoImages(todoId: number, images: File[]) {
  try {
    const formData = new FormData();
    images.forEach((image) => formData.append("Images", image));

    await api.post(`/api/to-dos/${todoId}/images`, formData);
  } catch (error) {
    console.error("Failed to add images:", error);
  }
}

export async function deleteTodoImage(imageId: number) {
  try {
    await api.delete(`/api/to-dos/images/${imageId}`);
  } catch (error) {
    console.error("Failed to delete image:", error);
  }
}
