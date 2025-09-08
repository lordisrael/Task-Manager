import { API_URL } from "../lib/constants";
import { getToken } from "../lib/auth";

async function request(endpoint: string, options: RequestInit = {}) {
  const token = getToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    throw new Error(await res.text());
  }
  return res.json();
}

// Auth
export const signup = (data: { name: string; email: string; password: string }) =>
  request("/api/v1/auth/signup", { method: "POST", body: JSON.stringify(data) });

export const login = (data: { email: string; password: string }) =>
  request("/api/v1/auth/login", { method: "POST", body: JSON.stringify(data) });

// Tasks
export const getTasks = () => request("/api/v1/tasks");
export const getTask = (id: string) => request(`/api/v1/tasks/${id}`);
export const createTask = (data: { title: string; description: string }) =>
  request("/api/v1/tasks", { method: "POST", body: JSON.stringify(data) });
export const updateTask = (id: string, data: unknown) =>
  request(`/api/v1/tasks/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteTask = (id: string) =>
  request(`/api/v1/tasks/${id}`, { method: "DELETE" });