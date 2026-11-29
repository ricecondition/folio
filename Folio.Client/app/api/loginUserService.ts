import type { LoginData } from "../types/LoginData";

export const loginUserService = async (loginData: LoginData): Promise<Response> => {
  return await fetch("/api/login", {
    method: 'POST',
    body: JSON.stringify(loginData),
    headers: {
        'Content-Type': 'application/json'
    }
  });
};
