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
export const signup = (data: { email: string; password: string }) =>
  request("/api/auth/signup", { method: "POST", body: JSON.stringify(data) });

export const login = (data: { email: string; password: string }) =>
  request("/api/auth/login", { method: "POST", body: JSON.stringify(data) });

// Tasks
export const getTasks = () => request("/api/tasks");
export const getTask = (id: string) => request(`/api/tasks/${id}`);
export const createTask = (data: { title: string; description: string }) =>
  request("/api/tasks", { method: "POST", body: JSON.stringify(data) });
export const updateTask = (id: string, data: any) =>
  request(`/api/tasks/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteTask = (id: string) =>
  request(`/api/tasks/${id}`, { method: "DELETE" });