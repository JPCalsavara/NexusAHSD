import { Platform } from "react-native";

import type { ApiTask, CreateTaskPayload } from "../types/tasks";

const DEFAULT_WEB_API = "http://localhost:8080";
const DEFAULT_NATIVE_API = "http://10.0.2.2:8080";

function resolveApiBaseUrl(): string {
  const envApi = process.env.EXPO_PUBLIC_API_URL;
  if (envApi && envApi.trim().length > 0) {
    return envApi;
  }

  return Platform.OS === "web" ? DEFAULT_WEB_API : DEFAULT_NATIVE_API;
}

const API_BASE_URL = resolveApiBaseUrl();

async function parseJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `HTTP ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function fetchTasks(): Promise<ApiTask[]> {
  const response = await fetch(`${API_BASE_URL}/api/tasks`);
  return parseJson<ApiTask[]>(response);
}

export async function createTask(payload: CreateTaskPayload): Promise<ApiTask> {
  const response = await fetch(`${API_BASE_URL}/api/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return parseJson<ApiTask>(response);
}
