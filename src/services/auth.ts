import { invoke } from "@tauri-apps/api/core";

export async function login(correo: string, password: string) {
  try {
    const response = await invoke<string>("login", {
      correo,
      password,
    });

    return JSON.parse(response);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : typeof error === "string"
          ? error
          : JSON.stringify(error, null, 2);
    throw new Error(message);
  }
}
