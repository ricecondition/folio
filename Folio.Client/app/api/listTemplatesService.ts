import type { Template } from "~/types/Template";
import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";

export const listTemplatesService = async (): Promise<Template[]> =>  {
  const res = await authFetch("/api/templates", {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
  });

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.title);
  }

  const payload: Template[] = await res.json();

  return payload;
};
