import type { PostTemplateRequest } from "~/types/PostTemplateRequest";
import { authFetch } from "./api";
import type { ErrorPayload } from "~/types/ErrorPayload";
import type { Template } from "~/types/Template";

export const postTemplateService = async (payload: PostTemplateRequest) : Promise<Template> => {
  const res = await authFetch("/api/templates", {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: {
        'Content-Type': 'application/json'
    }
  });

  if (!res.ok) {
    const errorPayload: ErrorPayload = await res.json();
    throw Error(errorPayload.title);
  }

  const template: Template = await res.json();

  return template;
};
